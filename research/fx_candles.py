"""Download 1-minute BID candles from Dukascopy's public datafeed (no login) for forex, metals and
US index CFDs, resample to 5-minute, and publish one JSON file per symbol to the 'tests-fx' branch.
Rows: [UTC time 'YYYY-MM-DDTHH:MM', open, high, low, close]. Used for the ICT 2022 model test.
"""
import json, lzma, os, struct, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
import requests

URL = "https://datafeed.dukascopy.com/datafeed/{s}/{y}/{m:02d}/{d:02d}/BID_candles_min_1.bi5"
# symbol -> (plausible price range used to pick the integer scale)
SYMBOLS = {
    "EURUSD": (0.8, 1.4), "GBPUSD": (0.9, 1.6),
    "XAUUSD": (1000, 6000), "XAGUSD": (10, 120),
    "USA500IDXUSD": (2500, 9000), "USATECHIDXUSD": (8000, 30000),
}
START = date(2022, 1, 1)
END = date.today() - timedelta(days=1)
S = requests.Session()


def get(sym, day):
    url = URL.format(s=sym, y=day.year, m=day.month - 1, d=day.day)
    for attempt in range(5):
        try:
            r = S.get(url, timeout=60)
            if r.status_code == 404:
                return day, []
            if r.status_code == 200:
                if not r.content:
                    return day, []
                raw = lzma.decompress(r.content)
                recs = [struct.unpack(">5if", raw[i:i + 24]) for i in range(0, len(raw), 24)]
                return day, recs
        except Exception as e:  # network or decode error: retry
            err = e
        time.sleep(2 + attempt * 3)
    print("FAILED", sym, day, flush=True)
    return day, None


def fetch(sym):
    days = [START + timedelta(days=i) for i in range((END - START).days + 1)]
    days = [d for d in days if d.weekday() != 5]  # Saturday has no data
    with ThreadPoolExecutor(12) as ex:
        res = list(ex.map(lambda d: get(sym, d), days))
    lo, hi = SYMBOLS[sym]
    sample = [r[1] for _, recs in res if recs for r in recs[:1]]
    sample.sort()
    med = sample[len(sample) // 2]
    scale = next(s for s in (1e5, 1e4, 1e3, 1e2, 1e1, 1) if lo <= med / s <= hi)
    m1, failed = [], 0
    for day, recs in res:
        if recs is None:
            failed += 1
            continue
        for t, o, c, l, h, v in recs:
            if v <= 0:  # flat filler minute outside trading hours
                continue
            ts = day.isoformat() + "T%02d:%02d" % (t // 3600, (t % 3600) // 60)
            m1.append([ts, o / scale, h / scale, l / scale, c / scale])
    # resample to 5-minute
    out, cur = [], None
    for ts, o, h, l, c in m1:
        b = ts[:14] + "%02d" % (int(ts[14:16]) // 5 * 5)
        if cur and cur[0] == b:
            cur[2] = max(cur[2], h); cur[3] = min(cur[3], l); cur[4] = c
        else:
            if cur: out.append(cur)
            cur = [b, o, h, l, c]
    if cur: out.append(cur)
    out = [[r[0]] + [round(x, 6) for x in r[1:]] for r in out]
    print(sym, "scale", scale, "1m rows", len(m1), "5m rows", len(out), "failed days", failed,
          "first", out[0], "last", out[-1], flush=True)
    return out


def main():
    os.makedirs("/tmp/fxout", exist_ok=True)
    for sym in SYMBOLS:
        rows = fetch(sym)
        json.dump(rows, open(f"/tmp/fxout/{sym}.json", "w"), separators=(",", ":"))
    sh = lambda c: subprocess.run(c, shell=True, check=True)
    sh("git checkout --orphan tests-fx && git rm -rqf . && cp /tmp/fxout/*.json . && git add *.json"
       " && git commit -qm 'Dukascopy 5m candles for ICT test' && git push -f origin tests-fx")


if __name__ == "__main__":
    main()
