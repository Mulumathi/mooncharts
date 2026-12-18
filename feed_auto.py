# ============================================================
# MOONCHARTS AUTOMATIC FEED - runs on GitHub Actions, no daily login
# ============================================================
# Uses the Upstox Analytics Token (read-only, valid one year), stored
# as the repository secret UPSTOX_TOKEN. Publishes data.json to the
# "data" branch of this repository, which the website reads.
# Local test:  set UPSTOX_TOKEN=...  then  python feed_auto.py --no-push
# ============================================================
import os
import gzip, json, subprocess, sys, time
from datetime import datetime, date, timedelta
from pathlib import Path
from urllib.parse import quote
from zoneinfo import ZoneInfo
import requests

OUT_FILE   = Path("data.json")
INTERVAL   = 180                         # seconds between updates
STRIKES_EACH_SIDE = 25                   # strikes kept around ATM
BASE = "https://api.upstox.com/v2"
IST  = ZoneInfo("Asia/Kolkata")

INDICES = [  # id, display name, exchange, Upstox instrument key, strike step
    ("nifty",     "Nifty 50",      "NSE", "NSE_INDEX|Nifty 50",           50),
    ("banknifty", "Bank Nifty",    "NSE", "NSE_INDEX|Nifty Bank",        100),
    ("sensex",    "Sensex",        "BSE", "BSE_INDEX|SENSEX",            100),
    ("finnifty",  "Fin Nifty",     "NSE", "NSE_INDEX|Nifty Fin Service",  50),
    ("midcap",    "Midcap Select", "NSE", "NSE_INDEX|NIFTY MID SELECT",   25),
]
STOCKS = {  # NSE symbol: sector. Add any F&O stock here.
    "RELIANCE": "Energy", "HDFCBANK": "Banks", "ICICIBANK": "Banks", "SBIN": "Banks",
    "AXISBANK": "Banks", "KOTAKBANK": "Banks", "INFY": "IT", "TCS": "IT", "HCLTECH": "IT",
    "ITC": "FMCG", "HINDUNILVR": "FMCG", "LT": "Capital goods", "BHARTIARTL": "Telecom",
    "MARUTI": "Auto", "M&M": "Auto", "SUNPHARMA": "Pharma", "BAJFINANCE": "Finance",
    "TATASTEEL": "Metals", "NTPC": "Power", "TITAN": "Consumer",
}

def headers():
    tok = os.environ.get("UPSTOX_TOKEN", "").strip()
    if not tok:
        sys.exit("UPSTOX_TOKEN is not set. Add it as a repository secret (Settings > Secrets and variables > Actions).")
    return {"Accept": "application/json", "Authorization": f"Bearer {tok}"}

def get(path, **params):
    r = requests.get(BASE + path, headers=headers(), params=params, timeout=15)
    if r.status_code == 401:
        sys.exit("Upstox rejected the token (expired or revoked). Create a new Analytics Token and update the UPSTOX_TOKEN secret.")
    if r.status_code != 200:
        raise RuntimeError(f"{path} -> HTTP {r.status_code}: {r.text[:200]}")
    return r.json()["data"]

def stock_keys():
    """Symbol -> (instrument_key, name) from the Upstox instrument file, cached for the day."""
    cache = Path("mooncharts_instruments.json")
    if cache.exists() and date.fromtimestamp(cache.stat().st_mtime) == date.today():
        return json.loads(cache.read_text())
    raw = requests.get("https://assets.upstox.com/market-quote/instruments/exchange/NSE.json.gz", timeout=60).content
    out = {}
    for i in json.loads(gzip.decompress(raw)):
        if i.get("segment") == "NSE_EQ" and i.get("instrument_type") == "EQ" and i.get("trading_symbol") in STOCKS:
            out[i["trading_symbol"]] = [i["instrument_key"], i.get("name", i["trading_symbol"])]
    cache.write_text(json.dumps(out))
    return out

def quotes(keys):
    """instrument_key -> quote. The response is keyed 'SEGMENT:SYMBOL', so map back by instrument_token."""
    out = {}
    for n in range(0, len(keys), 400):
        for q in get("/market-quote/quotes", instrument_key=",".join(keys[n:n + 400])).values():
            out[q["instrument_token"]] = q
    return out

def daily(key, days=370):
    """Completed daily candles, newest first: [timestamp, open, high, low, close, volume, oi]."""
    to, frm = date.today(), date.today() - timedelta(days=days)
    return get(f"/historical-candle/{quote(key, safe='')}/day/{to}/{frm}")["candles"]

def session_for_levels(key, q, now):
    """High/low/close the levels are built from, plus the 52-week range.
    During the session: the previous trading day. After 15:35: today's session, for tomorrow."""
    today = now.date().isoformat()
    past = [c for c in daily(key) if c[0][:10] < today]
    w52 = {"h": max(c[2] for c in past[:250]), "l": min(c[3] for c in past[:250])} if past else None
    o = q.get("ohlc") or {}
    after_close = (now.hour, now.minute) >= (15, 35) and o.get("high") and o.get("low")
    if after_close:
        return {"h": o["high"], "l": o["low"], "c": q["last_price"]}, w52
    c = past[0]
    return {"h": c[2], "l": c[3], "c": c[4]}, w52

def nearest_expiry(key, now):
    exps = sorted({c["expiry"] for c in get("/option/contract", instrument_key=key)})
    live = [e for e in exps if e >= now.date().isoformat()]
    return live[0] if live else None

def chain(key, expiry, spot, step):
    rows = []
    for r in get("/option/chain", instrument_key=key, expiry_date=expiry):
        k = r["strike_price"]
        if abs(k - spot) > STRIKES_EACH_SIDE * step:
            continue
        ce, pe = r.get("call_options") or {}, r.get("put_options") or {}
        cm, pm = ce.get("market_data") or {}, pe.get("market_data") or {}
        cg, pg = ce.get("option_greeks") or {}, pe.get("option_greeks") or {}
        rows.append({"k": k,
            "c_oi": cm.get("oi", 0), "p_oi": pm.get("oi", 0),
            "c_chg": cm.get("oi", 0) - cm.get("prev_oi", 0), "p_chg": pm.get("oi", 0) - pm.get("prev_oi", 0),
            "c_ltp": cm.get("ltp"), "p_ltp": pm.get("ltp"), "c_iv": cg.get("iv"), "p_iv": pg.get("iv")})
    return sorted(rows, key=lambda x: x["k"])

def build():
    now = datetime.now(IST)
    sk = stock_keys()
    q = quotes([i[3] for i in INDICES] + [v[0] for v in sk.values()])
    out = {"updated": now.isoformat(timespec="seconds"), "source": "Upstox API", "indices": [], "stocks": []}
    for id_, name, exch, key, step in INDICES:
        try:
            x = q[key]; prev, w52 = session_for_levels(key, x, now)
            exp = nearest_expiry(key, now)
            dte = None
            if exp:
                end = datetime.fromisoformat(exp + "T15:30:00").replace(tzinfo=IST)
                dte = max(0.05, round((end - now).total_seconds() / 86400, 2))
            out["indices"].append({"id": id_, "name": name, "exch": exch, "step": step,
                "spot": x["last_price"], "prev_close": x["last_price"] - x["net_change"],
                "prev": prev, "w52": w52, "expiry": exp, "dte": dte,
                "chain": chain(key, exp, x["last_price"], step) if exp else []})
        except Exception as e:
            print(f"  skipped {name}: {e}")
    for sym, (key, name) in sk.items():
        try:
            x = q[key]; prev, w52 = session_for_levels(key, x, now)
            out["stocks"].append({"sym": sym, "name": name, "sector": STOCKS[sym], "ltp": x["last_price"],
                "prev_close": x["last_price"] - x["net_change"], "prev": prev, "w52": w52})
        except Exception as e:
            print(f"  skipped {sym}: {e}")
    if not out["indices"]:
        raise RuntimeError("no index data returned")
    tmp = OUT_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(out, separators=(",", ":")))
    tmp.replace(OUT_FILE)
    print(f"{now:%H:%M:%S}  wrote {OUT_FILE}  ({len(out['indices'])} indices, {len(out['stocks'])} stocks)")

def publish():
    """Put data.json on the 'data' branch as a single commit (no history build-up)."""
    g = lambda *a, **k: subprocess.run(["git", *a], check=True, capture_output=True, text=True, **k).stdout.strip()
    blob = g("hash-object", "-w", str(OUT_FILE))
    tree = g("mktree", input=f"100644 blob {blob}\tdata.json\n")
    g("push", "-f", "origin", f"{g('commit-tree', tree, '-m', 'data')}:refs/heads/data")

if __name__ == "__main__":
    while True:
        try:
            build()
            if "--no-push" not in sys.argv:
                publish()
        except Exception as e:
            print("update failed:", type(e).__name__, e)
        n = datetime.now(IST)
        if not (n.weekday() < 5 and (8, 30) <= (n.hour, n.minute) <= (15, 40)):
            break          # outside market hours: one update, then stop
        time.sleep(INTERVAL)
