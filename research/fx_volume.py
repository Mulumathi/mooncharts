"""Download Dukascopy 1-minute BID candles WITH volume for EURUSD and GBPUSD, resample to 5-minute and publish
{sym}.json to the 'tests-fxvol' branch. Rows: [UTC 'YYYY-MM-DDTHH:MM', open, high, low, close, volume].
Volume is Dukascopy's own traded volume (one venue), used as a proxy: forex has no central exchange volume.
Kept separate from fx_candles.py so the ICT data download is not changed."""
import json, lzma, os, struct, subprocess, time
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
import requests
URL = "https://datafeed.dukascopy.com/datafeed/{s}/{y}/{m:02d}/{d:02d}/BID_candles_min_1.bi5"
SYMBOLS = ["EURUSD", "GBPUSD"]
START, END = date(2022, 1, 1), date.today() - timedelta(days=1)
S = requests.Session()

def get(sym, day):
    url = URL.format(s=sym, y=day.year, m=day.month - 1, d=day.day)
    for attempt in range(5):
        try:
            r = S.get(url, timeout=60)
            if r.status_code == 404 or (r.status_code == 200 and not r.content): return day, []
            if r.status_code == 200:
                raw = lzma.decompress(r.content)
                return day, [struct.unpack(">5if", raw[i:i + 24]) for i in range(0, len(raw), 24)]
        except Exception:
            pass
        time.sleep(2 + attempt * 3)
    print("FAILED", sym, day, flush=True); return day, None

def fetch(sym):
    days = [START + timedelta(days=i) for i in range((END - START).days + 1)]
    days = [d for d in days if d.weekday() != 5]
    with ThreadPoolExecutor(12) as ex: res = list(ex.map(lambda d: get(sym, d), days))
    scale = 1e5
    out, cur, failed = [], None, 0
    for day, recs in res:
        if recs is None: failed += 1; continue
        for t, o, c, l, h, v in recs:
            if v <= 0: continue
            b = day.isoformat() + "T%02d:%02d" % (t // 3600, (t % 3600) // 60 // 5 * 5)
            o, h, l, c = o / scale, h / scale, l / scale, c / scale
            if cur and cur[0] == b:
                cur[2] = max(cur[2], h); cur[3] = min(cur[3], l); cur[4] = c; cur[5] += v
            else:
                if cur: out.append(cur)
                cur = [b, o, h, l, c, v]
    if cur: out.append(cur)
    out = [[r[0]] + [round(x, 6) for x in r[1:5]] + [round(r[5], 2)] for r in out]
    print(sym, "5m rows", len(out), "failed days", failed, "first", out[0], "last", out[-1], flush=True)
    return out

def main():
    os.makedirs("/tmp/fxv", exist_ok=True)
    for sym in SYMBOLS: json.dump(fetch(sym), open(f"/tmp/fxv/{sym}.json", "w"), separators=(",", ":"))
    sh = lambda c: subprocess.run(c, shell=True, check=True)
    sh("git checkout --orphan tests-fxvol && git rm -rqf . && cp /tmp/fxv/*.json . && git add *.json"
       " && git commit -qm 'Dukascopy 5m candles with volume (EURUSD, GBPUSD)' && git push -f origin tests-fxvol")

if __name__ == "__main__":
    main()
