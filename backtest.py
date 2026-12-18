# ============================================================
# MOONCHARTS "DOES IT WORK ON NSE?" TESTS
# ============================================================
# Daily-candle tests of market-structure ideas on NSE instruments.
# Runs on GitHub Actions with the same UPSTOX_TOKEN secret as the feed,
# writes tests.json and publishes it to the "tests" branch.
#
#   python backtest.py              all tests, publish
#   python backtest.py --no-push    run without publishing
#
# Every forward return is measured from the CLOSE of the signal day,
# so nothing uses information that was not known at that close.
# ============================================================
import json, math, statistics as st, subprocess, sys, time
from datetime import datetime, timedelta
from pathlib import Path
from urllib.parse import quote
import feed_auto as fa

YEARS = 5
NAMED = ["RELIANCE", "HDFCBANK", "ICICIBANK", "INFY", "TCS", "SBIN", "AXISBANK", "LT", "ITC", "BHARTIARTL"]
INDEX_KEYS = {"Nifty 50": "NSE_INDEX|Nifty 50", "Bank Nifty": "NSE_INDEX|Nifty Bank"}

def daily(key):
    """Oldest -> newest list of (date, o, h, l, c) for YEARS years, fetched a year at a time."""
    end, rows = datetime.now(fa.IST).date(), {}
    for y in range(YEARS):
        to, frm = end - timedelta(days=365 * y), end - timedelta(days=365 * (y + 1) - 1)
        for c in fa.get(f"/historical-candle/{quote(key, safe='')}/day/{to.isoformat()}/{frm.isoformat()}")["candles"]:
            rows[c[0][:10]] = (c[0][:10], c[1], c[2], c[3], c[4])
        time.sleep(0.6)
    return [rows[d] for d in sorted(rows)]

def intraday(key, mins=15, start="2022-01-03"):
    """Oldest -> newest (time, o, h, l, c) intraday candles via the v3 API, ~4 weeks per request, from January 2022."""
    end, rows, first = datetime.now(fa.IST).date(), {}, datetime.fromisoformat(start).date()
    to = end
    while to > first:
        frm = max(first, to - timedelta(days=27))
        r = fa.requests.get(f"https://api.upstox.com/v3/historical-candle/{quote(key, safe='')}/minutes/{mins}/{to.isoformat()}/{frm.isoformat()}",
                            headers=fa.headers(), timeout=30)
        if r.status_code != 200:
            print("intraday failed", key, frm, r.status_code, r.text[:150])
        else:
            for c in r.json()["data"]["candles"]:
                rows[c[0][:16]] = (c[0][:16], c[1], c[2], c[3], c[4])
        to = frm - timedelta(days=1)
        time.sleep(0.6)
    return [rows[d] for d in sorted(rows)]

def summary(xs):
    if len(xs) < 2:
        return {"n": len(xs)}
    return {"n": len(xs), "mean": round(st.mean(xs), 3), "median": round(st.median(xs), 3),
            "up": round(100 * sum(x > 0 for x in xs) / len(xs), 1)}

def tstat(a, b):
    """Welch t-statistic of mean(a) - mean(b). |t| above ~2 is unlikely to be luck."""
    if len(a) < 5 or len(b) < 5:
        return None
    va, vb = st.variance(a), st.variance(b)
    return round((st.mean(a) - st.mean(b)) / math.sqrt(va / len(a) + vb / len(b)), 2)

def fwd(c, i, k):
    return 100 * (c[i + k][4] / c[i][4] - 1) if i + k < len(c) else None

def swings(c, w=2):
    """Confirmed swing points: (index, price, confirm_index). A swing high is higher than w bars each side."""
    hi, lo = [], []
    for i in range(w, len(c) - w):
        if all(c[i][2] > c[j][2] for j in range(i - w, i + w + 1) if j != i):
            hi.append((i, c[i][2], i + w))
        if all(c[i][3] < c[j][3] for j in range(i - w, i + w + 1) if j != i):
            lo.append((i, c[i][3], i + w))
    return hi, lo

def run(c):
    out, n = {}, len(c)
    base = {k: [fwd(c, i, k) for i in range(1, n) if fwd(c, i, k) is not None] for k in (1, 5, 10)}
    out["days"] = n
    out["from"], out["to"] = c[0][0], c[-1][0]
    out["base"] = {f"d{k}": summary(v) for k, v in base.items()}

    # 1. Previous-day low swept, close back above it (and the mirror for highs)
    for name, hit, sign in (("pdl_sweep", lambda i: c[i][3] < c[i-1][3] and c[i][4] > c[i-1][3], 1),
                            ("pdh_sweep", lambda i: c[i][2] > c[i-1][2] and c[i][4] < c[i-1][2], -1)):
        idx = [i for i in range(1, n) if hit(i)]
        r = {"count": len(idx), "per_year": round(len(idx) / (n / 248), 1)}
        lvl = 3 if sign > 0 else 2
        r["at_open"] = round(100 * sum((c[i][1] < c[i-1][3]) if sign > 0 else (c[i][1] > c[i-1][2]) for i in idx) / max(1, len(idx)), 1)
        held = [i for i in idx if i + 5 < n]
        r["extreme_held_5d"] = round(100 * sum(
            (min(x[3] for x in c[i+1:i+6]) > c[i][3]) if sign > 0 else (max(x[2] for x in c[i+1:i+6]) < c[i][2])
            for i in held) / max(1, len(held)), 1)
        for k in (1, 5, 10):
            xs = [fwd(c, i, k) for i in idx if fwd(c, i, k) is not None]
            r[f"d{k}"] = summary(xs); r[f"d{k}"]["t"] = tstat(xs, base[k])
        out[name] = r

    # 2. Break of structure and change of character on confirmed 2-bar swings
    hi, lo = swings(c)
    def known(points, i):       # swings confirmed by the close of day i
        return [p for p in points if p[2] <= i]
    ev = {"bos_up": [], "bos_dn": [], "choch_up": [], "choch_dn": []}
    used_h, used_l = set(), set()
    for i in range(10, n):
        kh, kl = known(hi, i), known(lo, i)
        if len(kh) < 2 or len(kl) < 2:
            continue
        lh, ll = kh[-1], kl[-1]
        down = kh[-1][1] < kh[-2][1] and kl[-1][1] < kl[-2][1]
        up = kh[-1][1] > kh[-2][1] and kl[-1][1] > kl[-2][1]
        if lh[0] not in used_h and c[i][4] > lh[1] and c[i-1][4] <= lh[1]:
            used_h.add(lh[0]); ev["choch_up" if down else "bos_up"].append(i)
        if ll[0] not in used_l and c[i][4] < ll[1] and c[i-1][4] >= ll[1]:
            used_l.add(ll[0]); ev["choch_dn" if up else "bos_dn"].append(i)
    for name, idx in ev.items():
        r = {"count": len(idx), "per_year": round(len(idx) / (n / 248), 1)}
        sign = 1 if name.endswith("up") else -1
        ft = [i for i in idx if i + 10 < n]
        r["follow_through_10d"] = round(100 * sum(
            (max(x[2] for x in c[i+1:i+11]) > c[i][2]) if sign > 0 else (min(x[3] for x in c[i+1:i+11]) < c[i][3])
            for i in ft) / max(1, len(ft)), 1)
        for k in (5, 10):
            xs = [fwd(c, i, k) for i in idx if fwd(c, i, k) is not None]
            r[f"d{k}"] = summary(xs); r[f"d{k}"]["t"] = tstat(xs, base[k])
        out[name] = r

    # 3. Fair value gaps: how often price comes back into the gap within 20 days
    for name, cond in (("fvg_up", lambda i: c[i][3] > c[i-2][2]), ("fvg_dn", lambda i: c[i][2] < c[i-2][3])):
        idx = [i for i in range(2, n - 20) if cond(i)]
        touch, fill, days = 0, 0, []
        for i in idx:
            top, bot = (c[i][3], c[i-2][2]) if name == "fvg_up" else (c[i-2][3], c[i][2])
            t = f = None
            for j in range(i + 1, i + 21):
                into = c[j][3] <= top if name == "fvg_up" else c[j][2] >= bot
                full = c[j][3] <= bot if name == "fvg_up" else c[j][2] >= top
                if into and t is None:
                    t = j - i
                if full:
                    f = j - i; break
            touch += t is not None; fill += f is not None
            if t is not None:
                days.append(t)
        out[name] = {"count": len(idx), "per_year": round(len(idx) / (n / 248), 1),
                     "touched_20d": round(100 * touch / max(1, len(idx)), 1),
                     "filled_20d": round(100 * fill / max(1, len(idx)), 1),
                     "median_days_to_touch": st.median(days) if days else None}

    # 4. Gaps at the open beyond the previous day's range (the 9:15 jump)
    gu = sum(c[i][1] > c[i-1][2] for i in range(1, n)); gd = sum(c[i][1] < c[i-1][3] for i in range(1, n))
    out["open_gaps"] = {"above_pdh_pct": round(100 * gu / (n - 1), 1), "below_pdl_pct": round(100 * gd / (n - 1), 1)}
    return out

def pooled(results):
    """Count-weighted pooling of the headline numbers across many stocks."""
    keys = ["pdl_sweep", "pdh_sweep", "bos_up", "bos_dn", "choch_up", "choch_dn"]
    out = {}
    for k in keys:
        rs = [r[k] for r in results if k in r and r[k]["count"]]
        tot = sum(r["count"] for r in rs)
        if not tot:
            continue
        o = {"count": tot}
        for d in ("d1", "d5", "d10"):
            w = [(r[d]["n"], r[d].get("mean"), r[d].get("up")) for r in rs if d in r and r[d].get("mean") is not None]
            if w:
                nn = sum(x[0] for x in w)
                o[d] = {"n": nn, "mean": round(sum(x[0] * x[1] for x in w) / nn, 3), "up": round(sum(x[0] * x[2] for x in w) / nn, 1)}
        out[k] = o
    b = [(r["base"]["d5"]["n"], r["base"]["d5"]["mean"], r["base"]["d5"]["up"]) for r in results]
    nn = sum(x[0] for x in b)
    out["base_d5"] = {"n": nn, "mean": round(sum(x[0] * x[1] for x in b) / nn, 3), "up": round(sum(x[0] * x[2] for x in b) / nn, 1)}
    for k in ("fvg_up", "fvg_dn"):
        rs = [r[k] for r in results if r[k]["count"]]
        tot = sum(r["count"] for r in rs)
        out[k] = {"count": tot, "touched_20d": round(sum(r["count"] * r["touched_20d"] for r in rs) / tot, 1),
                  "filled_20d": round(sum(r["count"] * r["filled_20d"] for r in rs) / tot, 1)}
    return out

def main():
    fa.load_master()
    sym = {v[0]: k for k, v in fa.M["eq"].items()}
    res = {"built": datetime.now(fa.IST).isoformat(timespec="seconds"), "years": YEARS, "instruments": {}, "groups": {}}
    raw = {}
    for name, key in INDEX_KEYS.items():          # real candles for the Learn chart examples
        raw[name] = {"d1": daily(key), "m15": intraday(key, 15), "m5": intraday(key, 5)}
        print(name, len(raw[name]["d1"]), "daily,", len(raw[name]["m15"]), "15-min,", len(raw[name]["m5"]), "5-min candles", raw[name]["m15"][:1])
    if "--candles-only" in sys.argv:
        Path("tests.json").write_text(json.dumps(json.loads(fa.requests.get("https://raw.githubusercontent.com/Mulumathi/mooncharts/tests/tests.json", timeout=60).text)))
        Path("candles.json").write_text(json.dumps(raw, separators=(",", ":")))
        publish_tests(); return
    Path("candles.json").write_text(json.dumps(raw, separators=(",", ":")))
    for name, key in list(INDEX_KEYS.items()) + [(s, sym[s]) for s in NAMED if s in sym]:
        try:
            res["instruments"][name] = run(daily(key)); print("done", name)
        except Exception as e:
            print("failed", name, e)
    fo = []
    for n, key in enumerate(fa.M["fo"]):
        try:
            c = daily(key)
            if len(c) > 600:
                fo.append(run(c))
        except Exception as e:
            print("failed", key, e)
        if n % 25 == 0:
            print(f"F&O {n}/{len(fa.M['fo'])}")
    res["groups"]["fo_stocks"] = {"stocks": len(fo), **pooled(fo)}
    Path("tests.json").write_text(json.dumps(res, indent=1))
    print("wrote tests.json")
    publish_tests()

def publish_tests():
    if "--no-push" not in sys.argv:
        g = lambda *a, **k: subprocess.run(["git", *a], check=True, capture_output=True, text=True, **k).stdout.strip()
        tree = g("mktree", input="".join(f"100644 blob {g('hash-object', '-w', n)}\t{n}\n" for n in ("tests.json", "candles.json")))
        g("push", "-f", "origin", f"{g('commit-tree', tree, '-m', 'tests')}:refs/heads/tests")

if __name__ == "__main__":
    main()
