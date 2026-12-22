# ============================================================
# MOONCHARTS AUTOMATIC FEED - runs on GitHub Actions, no daily login
# ============================================================
# Uses the Upstox Analytics Token (read-only), stored as the repository
# secret UPSTOX_TOKEN, and publishes three files to the "data" branch:
#   data.json    indices with option chains, F&O stocks with futures, sectors
#   stocks.json  every NSE equity (series EQ) for the screener
#   hist.json    daily statistics and fundamentals, rebuilt once a day
#
#   python feed_auto.py                 live loop (every 3 min in market hours)
#   python feed_auto.py --history       rebuild hist.json (about 1-2 hours)
#   python feed_auto.py --history --limit 30    quick test on 30 stocks
#   add --no-push to test locally without publishing
# ============================================================
import gzip, json, os, subprocess, sys, time
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import quote
from zoneinfo import ZoneInfo
import requests

INTERVAL = 180
MAX_RUN_MIN = 325      # hand over to a fresh run before the GitHub job limit
STRIKES_EACH_SIDE = 25
BASE = "https://api.upstox.com/v2"
RAW = "https://raw.githubusercontent.com/Mulumathi/mooncharts/data/"
IST = ZoneInfo("Asia/Kolkata")
FILES = ["data.json", "stocks.json", "hist.json", "co.json"]
CO_PER_RUN = 900      # company profiles and yearly results refreshed per history run (fills all stocks in about 3 days)

INDICES = [  # id, display name, exchange, Upstox instrument key, strike step
    ("nifty",     "Nifty 50",      "NSE", "NSE_INDEX|Nifty 50",           50),
    ("banknifty", "Bank Nifty",    "NSE", "NSE_INDEX|Nifty Bank",        100),
    ("sensex",    "Sensex",        "BSE", "BSE_INDEX|SENSEX",            100),
    ("finnifty",  "Fin Nifty",     "NSE", "NSE_INDEX|Nifty Fin Service",  50),
    ("midcap",    "Midcap Select", "NSE", "NSE_INDEX|NIFTY MID SELECT",   25),
]
SECTORS = ["Nifty Bank", "Nifty IT", "Nifty Auto", "Nifty Pharma", "Nifty FMCG", "Nifty Metal",
           "Nifty Realty", "Nifty Energy", "Nifty PSU Bank", "Nifty Fin Service", "Nifty Media", "Nifty Infra"]
STOCK_COLS = ["sym", "name", "ltp", "pc", "o", "h", "l", "vol", "av", "d20", "d50", "d200", "rsi", "wh", "wl",
              "c5", "c21", "c63", "c250", "yh", "yl", "yc", "ph", "pl", "pcl", "fo", "sec", "pe", "pb", "roe", "roce"]

M, HIST, FUND, EXP = {}, {}, {}, {}
VIX_KEY = "NSE_INDEX|India VIX"
VIXH, INTRA = {}, {}   # VIX one-year range (cached per day); intraday series per index

def headers():
    tok = os.environ.get("UPSTOX_TOKEN", "").strip()
    if not tok:
        sys.exit("UPSTOX_TOKEN is not set. Add it as a repository secret (Settings > Secrets and variables > Actions).")
    return {"Accept": "application/json", "Authorization": f"Bearer {tok}"}

def get(path, **params):
    for attempt in range(5):
        r = requests.get(BASE + path, headers=headers(), params=params, timeout=25)
        if r.status_code == 429:
            time.sleep(5 * (attempt + 1)); continue
        if r.status_code == 401:
            sys.exit("Upstox rejected the token (expired or revoked). Create a new Analytics Token and update the UPSTOX_TOKEN secret.")
        if r.status_code != 200:
            raise RuntimeError(f"{path} -> HTTP {r.status_code}: {r.text[:160]}")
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
        if seg == "NSE_EQ" and typ == "EQ" and key.split("|")[-1].startswith("INE"):
            eq[key] = (i.get("trading_symbol"), i.get("name") or i.get("trading_symbol"))
        elif seg == "NSE_FO" and typ == "FUT" and i.get("underlying_key") and (i.get("expiry") or 0) >= today_ms:
            u = i["underlying_key"]
            if u not in futs or i["expiry"] < futs[u]["expiry"]:
                futs[u] = {"key": key, "expiry": i["expiry"], "lot": i.get("lot_size")}
        elif seg == "NSE_INDEX" and key.lower() in want:
            sect[want[key.lower()]] = key
    M.update(eq=eq, futs=futs, sect=sect, all=sorted(eq), fo=sorted(u for u in futs if u in eq))
    print(f"master: {len(M['all'])} NSE equities, {len(M['fo'])} F&O stocks, {len(sect)} sector indices")

def quotes(keys):
    out = {}
    for n in range(0, len(keys), 400):
        try:
            for q in get("/market-quote/quotes", instrument_key=",".join(keys[n:n + 400])).values():
                out[q["instrument_token"]] = q
        except Exception as e:
            print(f"  quote batch {n} failed: {e}")
    return out

# ---------- daily statistics ----------
def rsi14(closes):               # closes oldest -> newest
    if len(closes) < 16:
        return None
    g = l = 0.0
    for i in range(1, 15):
        d = closes[i] - closes[i - 1]; g += max(d, 0); l += max(-d, 0)
    g /= 14; l /= 14
    for i in range(15, len(closes)):
        d = closes[i] - closes[i - 1]
        g = (g * 13 + max(d, 0)) / 14; l = (l * 13 + max(-d, 0)) / 14
    return 100.0 if l == 0 else round(100 - 100 / (1 + g / l), 1)

def stats(c):                    # c: daily candles, newest first
    if len(c) < 2:
        return None
    cl = [x[4] for x in c]
    ses = lambda x: {"d": x[0][:10], "h": x[2], "l": x[3], "c": x[4], "oi": x[6] if len(x) > 6 else None}
    avg = lambda n: round(sum(cl[:n]) / n, 2) if len(cl) >= n else None
    back = lambda n: cl[n] if len(cl) > n else None
    return {"s0": ses(c[0]), "s1": ses(c[1]), "wh": max(x[2] for x in c[:250]), "wl": min(x[3] for x in c[:250]),
            "av": round(sum(x[5] for x in c[:20]) / min(20, len(c))), "d20": avg(20), "d50": avg(50), "d200": avg(200),
            "rsi": rsi14(cl[:120][::-1]), "c5": back(5), "c21": back(21), "c63": back(63), "c250": back(250)}

def candles(key, now):
    to, frm = now.date().isoformat(), (now.date() - timedelta(days=400)).isoformat()
    return get(f"/historical-candle/{quote(key, safe='')}/day/{to}/{frm}")["candles"]

def num(v):
    try:
        return round(float(str(v).replace("%", "").replace(",", "")), 2)
    except Exception:
        return None

def fundamentals(isin, old):
    f = dict(old or {})
    r = {x.get("name"): x.get("company_value") for x in get(f"/fundamentals/{isin}/key-ratios")}
    f.update(pe=num(r.get("P/E")), pb=num(r.get("P/B")), roe=num(r.get("ROE")), roce=num(r.get("ROCE")))
    if not f.get("sec"):
        try:
            p = get(f"/fundamentals/{isin}/profile")
            f["sec"] = p.get("sector") or p.get("sector_name") or None
        except Exception:
            pass
    return f

def fetch_published(name):
    try:
        r = requests.get(RAW + name, timeout=60)
        if r.status_code == 200 and r.content[:1] in (b"{", b"["):
            Path(name).write_bytes(r.content); return True
    except Exception:
        pass
    return False

def company(isin):
    """Business description and the last five years of revenue and net profit (Rs crore)."""
    c = {"t": datetime.now(IST).date().isoformat()}
    try:
        p = get(f"/fundamentals/{isin}/profile")
        about = (p.get("company_profile") if isinstance(p, dict) else None) or ""
        c["about"] = about.strip()[:700]
    except Exception:
        pass
    time.sleep(0.6)
    for typ in ("consolidated", "standalone"):
        try:
            d = get(f"/fundamentals/{isin}/income-statement", type=typ, time_period="yearly")
            cat = {x.get("category"): x.get("history") or [] for x in d.get("income_statement") or []}
            rev = cat.get("revenue") or []
            if rev:
                per = [h.get("period") for h in rev][:5]
                pick = lambda k: [next((h.get("value") for h in cat.get(k) or [] if h.get("period") == q), None) for q in per]
                c["inc"] = {"type": typ, "per": per[::-1], "rev": pick("revenue")[::-1], "op": pick("operating_profit")[::-1], "np": pick("net_profit")[::-1]}
                break
        except Exception:
            pass
        time.sleep(0.6)
    return c

def run_companies(eqs, now):
    old = json.loads(Path("co.json").read_text()) if fetch_published("co.json") else {}
    co = old.get("c") or {}
    stale = lambda k: k not in co or (now.date() - datetime.fromisoformat(co[k]["t"]).date()).days > 45
    todo = [k for k in eqs if stale(M["eq"][k][0])][:CO_PER_RUN]
    for n, key in enumerate(todo):
        sym = M["eq"][key][0]
        try:
            co[sym] = company(key.split("|")[1])
        except SystemExit:
            raise
        except Exception as e:
            if n < 3:
                print(f"  company failed for {sym}: {e}")
        if n and n % 200 == 0:
            print(f"  companies {n}/{len(todo)}")
    Path("co.json").write_text(json.dumps({"built": now.isoformat(timespec="seconds"), "c": co}, separators=(",", ":"), ensure_ascii=False))
    print(f"companies: {len(todo)} refreshed, {len(co)} on file, {sum(1 for v in co.values() if v.get('inc'))} with yearly results")

def run_history(limit):
    now = datetime.now(IST); load_master()
    old = json.loads(Path("hist.json").read_text()) if fetch_published("hist.json") else {}
    eqs = M["all"][:limit] if limit else M["all"]
    keys = [i[3] for i in INDICES] + eqs + [M["futs"][u]["key"] for u in M["futs"] if u in eqs or u.startswith("NSE_INDEX")]
    h, f, bad = {}, {}, 0
    for n, key in enumerate(keys):
        try:
            s = stats(candles(key, now))
            if s:
                h[key] = s
        except Exception as e:
            bad += 1
            if bad <= 3:
                print(f"  history failed for {key}: {e}")
        time.sleep(0.9)
        if n and n % 250 == 0:
            print(f"  history {n}/{len(keys)}")
    print(f"history: {len(h)} of {len(keys)} instruments")
    fund_ok, fails = True, 0
    for n, key in enumerate(eqs):
        if not fund_ok:
            break
        try:
            f[key] = fundamentals(key.split("|")[1], (old.get("f") or {}).get(key))
            fails = 0
            if n < 2:
                print("  fundamentals sample:", M["eq"][key][0], f[key])
        except SystemExit:
            raise
        except Exception as e:
            fails += 1
            if fails <= 2:
                print(f"  fundamentals failed for {M['eq'][key][0]}: {e}")
            if fails >= 15 and not any(v.get("pe") is not None for v in f.values()):
                fund_ok = False; print("  fundamentals are not available with this token; continuing without them")
        time.sleep(0.9)
        if n and n % 250 == 0:
            print(f"  fundamentals {n}/{len(eqs)}")
    if not f:
        f = old.get("f") or {}
    print(f"fundamentals: {sum(1 for v in f.values() if v.get('pe') is not None)} stocks with P/E, {sum(1 for v in f.values() if v.get('sec'))} with sector")
    Path("hist.json").write_text(json.dumps({"built": now.isoformat(timespec="seconds"), "partial": bool(limit), "h": h, "f": f}, separators=(",", ":")))
    try:
        run_companies(eqs, now)
    except SystemExit:
        raise
    except Exception as e:
        print("companies failed:", e)

def load_hist(now):
    """Use the published hist.json when it is recent; otherwise build a small one for indices and F&O stocks."""
    fetch_published("co.json")      # keep it on the data branch when the live loop republishes
    if fetch_published("hist.json"):
        d = json.loads(Path("hist.json").read_text())
        age = (now - datetime.fromisoformat(d["built"])).days
        if age <= 5 and d.get("h"):
            HIST.update(d["h"]); FUND.update(d.get("f") or {})
            print(f"hist.json: {len(HIST)} instruments, built {d['built']}"); return
    keys = [i[3] for i in INDICES] + M["fo"] + [M["futs"][u]["key"] for u in M["futs"] if u in M["fo"] or u.startswith("NSE_INDEX")]
    for key in keys:
        try:
            s = stats(candles(key, now))
            if s:
                HIST[key] = s
        except Exception:
            pass
        time.sleep(0.15)
    print(f"no recent hist.json; loaded history for {len(HIST)} instruments (run the history workflow for all NSE)")

# ---------- live build ----------
def after_close(now):
    return now.weekday() < 5 and (now.hour, now.minute) >= (15, 35)

def yday_of(h, today):
    return (h["s1"] if h["s0"]["d"] == today else h["s0"]) if h else None

def price_row(key, q, now):
    h, o, ltp = HIST.get(key), q.get("ohlc") or {}, q["last_price"]
    day = {"o": o.get("open"), "h": o.get("high"), "l": o.get("low")}
    y = yday_of(h, now.date().isoformat())
    yday = {"h": y["h"], "l": y["l"], "c": y["c"]} if y else None
    prev = {"h": day["h"], "l": day["l"], "c": ltp} if (after_close(now) and day["h"] and day["l"]) or not yday else yday
    return {"prev_close": round(ltp - (q.get("net_change") or 0), 2), "day": day, "yday": yday, "prev": prev,
            "w52": {"h": h["wh"], "l": h["wl"]} if h else None}

def fut_row(ukey, spot, fq, today):
    f = M["futs"].get(ukey)
    q = fq.get(f["key"]) if f else None
    if not q or not q.get("last_price"):
        return None
    ltp, oi, y = q["last_price"], q.get("oi"), yday_of(HIST.get(f["key"]), today)
    poi, pc = (y or {}).get("oi"), ltp - (q.get("net_change") or 0)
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

def vix_row(x, now):
    """India VIX now, its change, and where it sits in the past year's range."""
    if not x or not x.get("last_price"):
        return None
    v = x["last_price"]; pc = v - (x.get("net_change") or 0); d = now.date().isoformat()
    if VIXH.get("d") != d:
        try:
            cl = [c[4] for c in candles(VIX_KEY, now)[:250]]
            VIXH.update(d=d, lo=min(cl), hi=max(cl), cl=cl)
        except Exception as e:
            print("  VIX history failed:", e); VIXH.update(d=d, cl=[])
    cl = VIXH.get("cl") or []
    return {"v": v, "chg": round(v - pc, 2), "chg_pct": round((v - pc) / pc * 100, 2) if pc else None,
            "lo": VIXH.get("lo"), "hi": VIXH.get("hi"),
            "pct": round(sum(1 for c in cl if c < v) / len(cl) * 100) if cl else None}

def seed_intra(today):
    """After a restart, keep today's intraday points from the published file."""
    try:
        r = requests.get(RAW + "data.json", timeout=30).json()
        if str(r.get("updated", ""))[:10] == today:
            for i in r.get("indices", []):
                if i.get("intra"):
                    INTRA[i["id"]] = i["intra"]
    except Exception:
        pass
    INTRA["_d"] = today

def add_intra(row, now):
    """One point per run in market hours: time, spot, ATM straddle, total call OI, total put OI."""
    ch = row.get("chain") or []
    if not ch or not ((9, 15) <= (now.hour, now.minute) <= (15, 30)):
        return
    s = row["spot"]; atm = min(ch, key=lambda r: abs(r["k"] - s))
    st = (atm.get("c_ltp") or 0) + (atm.get("p_ltp") or 0) if atm.get("c_ltp") and atm.get("p_ltp") else None
    pt = [now.strftime("%H:%M"), s, round(st, 2) if st else None, sum(r["c_oi"] or 0 for r in ch), sum(r["p_oi"] or 0 for r in ch)]
    lst = INTRA.setdefault(row["id"], [])
    if not lst or lst[-1][0] != pt[0]:
        lst.append(pt)
    row["intra"] = lst[-140:]

def build():
    now = datetime.now(IST); today = now.date().isoformat()
    if INTRA.get("_d") != today:
        INTRA.clear(); seed_intra(today)
    if not M:
        load_master()
    if not HIST:
        load_hist(now)
    ikeys = [i[3] for i in INDICES]
    fkeys = [f["key"] for u, f in M["futs"].items() if u in M["fo"] or u in ikeys]
    q = quotes(ikeys + M["all"] + list(M["sect"].values()))
    fq = quotes(fkeys) if fkeys else {}
    stamp = now.isoformat(timespec="seconds")
    out = {"updated": stamp, "source": "Upstox API", "indices": [], "stocks": [], "sectors": []}
    try:
        out["vix"] = vix_row(quotes([VIX_KEY]).get(VIX_KEY), now)   # separate call: a bad key cannot break the main batch
    except Exception as e:
        print("  VIX failed:", e)
    for id_, name, exch, key, step in INDICES:
        try:
            x = q[key]; row = {"id": id_, "name": name, "exch": exch, "step": step, "spot": x["last_price"]}
            row.update(price_row(key, x, now)); row["fut"] = fut_row(key, x["last_price"], fq, today)
            exp = nearest_expiry(key, now); dte = None
            if exp:
                end = datetime.fromisoformat(exp + "T15:30:00").replace(tzinfo=IST)
                dte = max(0.05, round((end - now).total_seconds() / 86400, 2))
            row.update(expiry=exp, dte=dte, chain=chain(key, exp, x["last_price"], step) if exp else [])
            add_intra(row, now)
            out["indices"].append(row)
        except Exception as e:
            print(f"  skipped {name}: {e}")
    rows, fo = [], set(M["fo"])
    for key in M["all"]:
        x = q.get(key)
        if not x or not x.get("last_price"):
            continue
        sym, name = M["eq"][key]; h = HIST.get(key) or {}; f = FUND.get(key) or {}
        p = price_row(key, x, now); y, d, pv = p["yday"] or {}, p["day"], p["prev"] or {}
        rows.append([sym, name, x["last_price"], p["prev_close"], d["o"], d["h"], d["l"], x.get("volume"), h.get("av"),
                     h.get("d20"), h.get("d50"), h.get("d200"), h.get("rsi"), h.get("wh"), h.get("wl"),
                     h.get("c5"), h.get("c21"), h.get("c63"), h.get("c250"), y.get("h"), y.get("l"), y.get("c"),
                     pv.get("h"), pv.get("l"), pv.get("c"), 1 if key in fo else 0, f.get("sec"), f.get("pe"), f.get("pb"), f.get("roe"), f.get("roce")])
        if key in fo:
            r = {"sym": sym, "name": name, "ltp": x["last_price"], "vol": x.get("volume"),
                 "avg_vol": h.get("av"), "dma20": h.get("d20"), "dma50": h.get("d50")}
            r.update(p); r["fut"] = fut_row(key, x["last_price"], fq, today)
            out["stocks"].append(r)
    for name, key in M["sect"].items():
        x = q.get(key)
        if x and x.get("last_price"):
            pc = x["last_price"] - (x.get("net_change") or 0)
            out["sectors"].append({"name": name.replace("Nifty ", ""), "chg_pct": round((x["last_price"] - pc) / pc * 100, 2)})
    if not out["indices"]:
        raise RuntimeError("no index data returned")
    Path("data.json").write_text(json.dumps(out, separators=(",", ":")))
    Path("stocks.json").write_text(json.dumps({"updated": stamp, "cols": STOCK_COLS, "rows": rows}, separators=(",", ":")))
    print(f"{now:%H:%M:%S}  {len(out['indices'])} indices, {len(out['stocks'])} F&O stocks, {len(rows)} NSE stocks, {len(out['sectors'])} sectors")

def publish():
    """Put the data files on the 'data' branch as a single commit (no history build-up)."""
    g = lambda *a, **k: subprocess.run(["git", *a], check=True, capture_output=True, text=True, **k).stdout.strip()
    tree = g("mktree", input="".join(f"100644 blob {g('hash-object', '-w', n)}\t{n}\n" for n in FILES if Path(n).exists()))
    g("push", "-f", "origin", f"{g('commit-tree', tree, '-m', 'data')}:refs/heads/data")

if __name__ == "__main__":
    push = "--no-push" not in sys.argv
    if "--history" in sys.argv:
        lim = int(sys.argv[sys.argv.index("--limit") + 1]) if "--limit" in sys.argv else 0
        run_history(lim)
        if push and not lim:      # a --limit run is a test and is not published
            for n in ("data.json", "stocks.json"):
                fetch_published(n)
            publish()
        sys.exit()
    started, n = time.time(), datetime.now(IST)
    if os.environ.get("GITHUB_EVENT_NAME") == "schedule" and "--once" not in sys.argv:
        if n.weekday() > 4 or not (7, 0) <= (n.hour, n.minute) <= (15, 40):
            sys.exit(0)    # an early or late scheduled start: nothing to do
        wait = (n.replace(hour=8, minute=55, second=0, microsecond=0) - n).total_seconds()
        if wait > 0:
            print(f"waiting {wait / 60:.0f} min for 08:55 IST", flush=True)
            time.sleep(wait)
    while True:
        try:
            build()
            if push:
                publish()
        except Exception as e:
            print("update failed:", type(e).__name__, e)
        n = datetime.now(IST)
        if not (n.weekday() < 5 and (8, 30) <= (n.hour, n.minute) <= (15, 40)):
            break          # outside market hours: one update, then stop
        if time.time() - started > MAX_RUN_MIN * 60:
            if os.environ.get("GITHUB_OUTPUT"):
                with open(os.environ["GITHUB_OUTPUT"], "a") as fh:
                    fh.write("handover=1\n")
            break
        time.sleep(INTERVAL)
