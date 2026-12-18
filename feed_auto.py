# ============================================================
# MOONCHARTS AUTOMATIC FEED - runs on GitHub Actions, no daily login
# ============================================================
# Uses the Upstox Analytics Token (read-only, valid one year), stored
# as the repository secret UPSTOX_TOKEN. Publishes data.json to the
# "data" branch of this repository, which the website reads.
# Covers: 5 indices with option chains, index and stock futures,
# every NSE F&O stock, and the main sector indices.
# Local test:  set UPSTOX_TOKEN=...  then  python feed_auto.py --no-push
# ============================================================
import gzip, json, os, subprocess, sys, time
from datetime import datetime, date, timedelta
from pathlib import Path
from urllib.parse import quote
from zoneinfo import ZoneInfo
import requests

OUT_FILE = Path("data.json")
INTERVAL = 180                 # seconds between updates
STRIKES_EACH_SIDE = 25
BASE = "https://api.upstox.com/v2"
IST = ZoneInfo("Asia/Kolkata")

INDICES = [  # id, display name, exchange, Upstox instrument key, strike step
    ("nifty",     "Nifty 50",      "NSE", "NSE_INDEX|Nifty 50",           50),
    ("banknifty", "Bank Nifty",    "NSE", "NSE_INDEX|Nifty Bank",        100),
    ("sensex",    "Sensex",        "BSE", "BSE_INDEX|SENSEX",            100),
    ("finnifty",  "Fin Nifty",     "NSE", "NSE_INDEX|Nifty Fin Service",  50),
    ("midcap",    "Midcap Select", "NSE", "NSE_INDEX|NIFTY MID SELECT",   25),
]
SECTORS = ["Nifty Bank", "Nifty IT", "Nifty Auto", "Nifty Pharma", "Nifty FMCG", "Nifty Metal",
           "Nifty Realty", "Nifty Energy", "Nifty PSU Bank", "Nifty Fin Service", "Nifty Media", "Nifty Infra"]

M = {}        # instrument master, loaded once per run
HIST = {}     # daily-candle statistics, loaded once per run
EXP = {}      # nearest option expiry per index, per day

def headers():
    tok = os.environ.get("UPSTOX_TOKEN", "").strip()
    if not tok:
        sys.exit("UPSTOX_TOKEN is not set. Add it as a repository secret (Settings > Secrets and variables > Actions).")
    return {"Accept": "application/json", "Authorization": f"Bearer {tok}"}

def get(path, **params):
    for attempt in range(4):
        r = requests.get(BASE + path, headers=headers(), params=params, timeout=20)
        if r.status_code == 429:
            time.sleep(3 * (attempt + 1)); continue
        if r.status_code == 401:
            sys.exit("Upstox rejected the token (expired or revoked). Create a new Analytics Token and update the UPSTOX_TOKEN secret.")
        if r.status_code != 200:
            raise RuntimeError(f"{path} -> HTTP {r.status_code}: {r.text[:200]}")
        return r.json()["data"]
    raise RuntimeError(f"{path} -> rate limited")

def load_master():
    raw = requests.get("https://assets.upstox.com/market-quote/instruments/exchange/NSE.json.gz", timeout=90).content
    rows = json.loads(gzip.decompress(raw))
    today_ms = datetime.now(IST).replace(hour=0, minute=0, second=0, microsecond=0).timestamp() * 1000
    eq, futs, sect = {}, {}, {}
    want = {("NSE_INDEX|" + s).lower(): s for s in SECTORS}
    for i in rows:
        seg, typ, key = i.get("segment"), i.get("instrument_type"), i.get("instrument_key", "")
        if seg == "NSE_EQ" and typ == "EQ":
            eq[key] = (i.get("trading_symbol"), i.get("name") or i.get("trading_symbol"))
        elif seg == "NSE_FO" and typ == "FUT" and i.get("underlying_key") and (i.get("expiry") or 0) >= today_ms:
            u = i["underlying_key"]
            if u not in futs or i["expiry"] < futs[u]["expiry"]:
                futs[u] = {"key": key, "expiry": i["expiry"], "lot": i.get("lot_size")}
        elif seg == "NSE_INDEX" and key.lower() in want:
            sect[want[key.lower()]] = key
    M.update(eq=eq, futs=futs, sect=sect, stocks=sorted(u for u in futs if u in eq))
    print(f"master: {len(M['stocks'])} F&O stocks, {len(futs)} futures, {len(sect)} sector indices")
    if not futs:
        s = next((i for i in rows if i.get("segment") == "NSE_FO"), None)
        print("  no futures matched; sample NSE_FO record fields:", sorted(s.keys()) if s else "none")

def quotes(keys):
    out = {}
    for n in range(0, len(keys), 400):
        for q in get("/market-quote/quotes", instrument_key=",".join(keys[n:n + 400])).values():
            out[q["instrument_token"]] = q
    return out

def load_history(keys, now):
    """Per instrument: previous session, 52-week range, averages, previous open interest."""
    today, frm = now.date().isoformat(), (now.date() - timedelta(days=370)).isoformat()
    for n, key in enumerate(keys):
        try:
            c = get(f"/historical-candle/{quote(key, safe='')}/day/{today}/{frm}")["candles"]
            past = [x for x in c if x[0][:10] < today]      # newest first
            if not past:
                continue
            cl = [x[4] for x in past]
            HIST[key] = {"yday": {"h": past[0][2], "l": past[0][3], "c": past[0][4]},
                         "w52": {"h": max(x[2] for x in past[:250]), "l": min(x[3] for x in past[:250])},
                         "avg_vol": round(sum(x[5] for x in past[:20]) / min(20, len(past))),
                         "dma20": round(sum(cl[:20]) / min(20, len(cl)), 2),
                         "dma50": round(sum(cl[:50]) / min(50, len(cl)), 2),
                         "prev_oi": past[0][6] if len(past[0]) > 6 else None}
        except Exception as e:
            if n < 3:
                print(f"  history failed for {key}: {e}")
        time.sleep(0.15)
    print(f"history: {len(HIST)} of {len(keys)} instruments")

def after_close(now):
    return now.weekday() < 5 and (now.hour, now.minute) >= (15, 35)

def price_row(key, q, now):
    """Fields shared by indices and stocks. 'prev' is the session the levels are built from."""
    h, o = HIST.get(key), q.get("ohlc") or {}
    ltp = q["last_price"]
    day = {"o": o.get("open"), "h": o.get("high"), "l": o.get("low")}
    yday = h["yday"] if h else None
    prev = {"h": day["h"], "l": day["l"], "c": ltp} if (after_close(now) and day["h"] and day["l"]) or not yday else yday
    return {"prev_close": round(ltp - (q.get("net_change") or 0), 2), "day": day, "yday": yday, "prev": prev,
            "w52": h["w52"] if h else None}

def fut_row(ukey, spot, fq):
    f = M["futs"].get(ukey)
    q = fq.get(f["key"]) if f else None
    if not q or not q.get("last_price"):
        return None
    ltp, oi, h = q["last_price"], q.get("oi"), HIST.get(f["key"]) or {}
    poi, pc = h.get("prev_oi"), ltp - (q.get("net_change") or 0)
    return {"ltp": ltp, "chg_pct": round((ltp - pc) / pc * 100, 2) if pc else None, "oi": oi,
            "oi_chg_pct": round((oi - poi) / poi * 100, 2) if oi and poi else None,
            "basis_pct": round((ltp - spot) / spot * 100, 3) if spot else None,
            "expiry": datetime.fromtimestamp(f["expiry"] / 1000, IST).date().isoformat(), "lot": f["lot"]}

def nearest_expiry(key, now):
    d = now.date().isoformat()
    if EXP.get(key, ("", ""))[0] != d:
        exps = sorted({c["expiry"] for c in get("/option/contract", instrument_key=key)})
        EXP[key] = (d, next((e for e in exps if e >= d), None))
    return EXP[key][1]

def chain(key, expiry, spot, step):
    rows = []
    for r in get("/option/chain", instrument_key=key, expiry_date=expiry):
        k = r["strike_price"]
        if abs(k - spot) > STRIKES_EACH_SIDE * step:
            continue
        ce, pe = r.get("call_options") or {}, r.get("put_options") or {}
        cm, pm = ce.get("market_data") or {}, pe.get("market_data") or {}
        cg, pg = ce.get("option_greeks") or {}, pe.get("option_greeks") or {}
        rows.append({"k": k, "c_oi": cm.get("oi", 0), "p_oi": pm.get("oi", 0),
            "c_chg": cm.get("oi", 0) - cm.get("prev_oi", 0), "p_chg": pm.get("oi", 0) - pm.get("prev_oi", 0),
            "c_ltp": cm.get("ltp"), "p_ltp": pm.get("ltp"), "c_iv": cg.get("iv") or None, "p_iv": pg.get("iv") or None})
    return sorted(rows, key=lambda x: x["k"])

def build():
    now = datetime.now(IST)
    if not M:
        load_master()
    ikeys = [i[3] for i in INDICES]
    fkeys = [f["key"] for u, f in M["futs"].items() if u in M["stocks"] or u in ikeys]
    if not HIST:
        load_history(ikeys + M["stocks"] + fkeys, now)
    q = quotes(ikeys + M["stocks"] + list(M["sect"].values()))
    fq = quotes(fkeys) if fkeys else {}
    out = {"updated": now.isoformat(timespec="seconds"), "source": "Upstox API", "indices": [], "stocks": [], "sectors": []}
    for id_, name, exch, key, step in INDICES:
        try:
            x = q[key]; row = {"id": id_, "name": name, "exch": exch, "step": step, "spot": x["last_price"]}
            row.update(price_row(key, x, now)); row["fut"] = fut_row(key, x["last_price"], fq)
            exp = nearest_expiry(key, now); dte = None
            if exp:
                end = datetime.fromisoformat(exp + "T15:30:00").replace(tzinfo=IST)
                dte = max(0.05, round((end - now).total_seconds() / 86400, 2))
            row.update(expiry=exp, dte=dte, chain=chain(key, exp, x["last_price"], step) if exp else [])
            out["indices"].append(row)
        except Exception as e:
            print(f"  skipped {name}: {e}")
    for key in M["stocks"]:
        x = q.get(key)
        if not x or not x.get("last_price"):
            continue
        sym, name = M["eq"][key]; h = HIST.get(key) or {}
        row = {"sym": sym, "name": name, "ltp": x["last_price"], "vol": x.get("volume"),
               "avg_vol": h.get("avg_vol"), "dma20": h.get("dma20"), "dma50": h.get("dma50")}
        row.update(price_row(key, x, now)); row["fut"] = fut_row(key, x["last_price"], fq)
        out["stocks"].append(row)
    for name, key in M["sect"].items():
        x = q.get(key)
        if x and x.get("last_price"):
            pc = x["last_price"] - (x.get("net_change") or 0)
            out["sectors"].append({"name": name.replace("Nifty ", ""), "chg_pct": round((x["last_price"] - pc) / pc * 100, 2)})
    if not out["indices"]:
        raise RuntimeError("no index data returned")
    tmp = OUT_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps(out, separators=(",", ":")))
    tmp.replace(OUT_FILE)
    nf = sum(1 for s in out["stocks"] if s["fut"])
    print(f"{now:%H:%M:%S}  {len(out['indices'])} indices, {len(out['stocks'])} stocks ({nf} with futures), {len(out['sectors'])} sectors")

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
