"""Download Binance USDT-M perpetual futures candles (BTCUSDT, ETHUSDT) from the public archive
data.binance.vision (no login, no API key) and publish crypto_candles.json to the 'tests-crypto' branch.
Rows: [UTC time 'YYYY-MM-DDTHH:MM', open, high, low, close]."""
import io, json, subprocess, sys, zipfile
import requests
BASE = "https://data.binance.vision/data/futures/um/monthly/klines/{s}/{tf}/{s}-{tf}-{y}-{m:02d}.zip"
DAILY = "https://data.binance.vision/data/futures/um/daily/klines/{s}/{tf}/{s}-{tf}-{d}.zip"
from datetime import date, datetime, timedelta, timezone

def rows_from_zip(content):
    out = []
    with zipfile.ZipFile(io.BytesIO(content)) as z:
        for line in z.read(z.namelist()[0]).decode().splitlines():
            p = line.split(",")
            if not p[0].isdigit():
                continue  # header
            t = datetime.fromtimestamp(int(p[0]) / 1000, timezone.utc).strftime("%Y-%m-%dT%H:%M")
            out.append([t, float(p[1]), float(p[2]), float(p[3]), float(p[4])])
    return out

def fetch(sym, tf):
    rows, today = {}, date.today()
    for y in range(2022, today.year + 1):
        for m in range(1, 13):
            if (y, m) >= (today.year, today.month):
                break
            r = requests.get(BASE.format(s=sym, tf=tf, y=y, m=m), timeout=60)
            if r.status_code == 200:
                for x in rows_from_zip(r.content): rows[x[0]] = x
            else:
                print("missing", sym, tf, y, m, r.status_code)
    d = date(today.year, today.month, 1)
    while d < today:
        r = requests.get(DAILY.format(s=sym, tf=tf, d=d.isoformat()), timeout=60)
        if r.status_code == 200:
            for x in rows_from_zip(r.content): rows[x[0]] = x
        d += timedelta(days=1)
    return [rows[k] for k in sorted(rows)]

out = {}
for s in ("BTCUSDT", "ETHUSDT"):
    out[s] = {tf: fetch(s, tf) for tf in ("15m", "5m")}
    print(s, {tf: (len(v), v[0][0], v[-1][0]) for tf, v in out[s].items()})
open("crypto_candles.json", "w").write(json.dumps(out, separators=(",", ":")))
if "--no-push" not in sys.argv:
    g = lambda *a, **k: subprocess.run(["git", *a], check=True, capture_output=True, text=True, **k).stdout.strip()
    tree = g("mktree", input=f"100644 blob {g('hash-object', '-w', 'crypto_candles.json')}\tcrypto_candles.json\n")
    g("push", "-f", "origin", f"{g('commit-tree', tree, '-m', 'crypto candles')}:refs/heads/tests-crypto")
