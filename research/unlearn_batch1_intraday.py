"""Mooncharts 'Unlearn' Batch 1: opening range breakout (5-minute candles) and Fibonacci 61.8% pullback (daily).
Rules fixed before running (19 Dec 2026):
ORB: opening range = first 15 minutes (NSE 09:15-09:30 IST; crypto 09:30-09:45 New York, the US open).
  First 5-minute CLOSE above the range high (below the low) before 11:00 NSE / 12:00 NY -> enter at the next open.
  Stop = other side of the range. Target = 2x the risk. Otherwise exit at 15:20 IST / 16:00 NY. One trade a day.
Fibonacci: up-trend = daily close above its 50-day EMA. Swing = lowest low then highest high of the last 20 days
  (low before high). Buy limit at the 61.8% retracement, valid 5 days. Stop below the swing low, target the swing high,
  exit after 20 days. Mirror for down-trends. Same-day stop and target = stop.
Costs per round trip: NSE 0.04%, crypto 0.12%. Control: random entries, same side, same stop/target distances.
"""
import json, random, statistics as st
from collections import defaultdict
import pandas as pd
random.seed(7)
nse = json.load(open('/tmp/candles.json')); cr = json.load(open('/tmp/crypto.json'))


def ny(rows):
    df = pd.DataFrame(rows, columns='t o h l c'.split())
    df['t'] = pd.to_datetime(df.t).dt.tz_localize('UTC').dt.tz_convert('America/New_York').dt.tz_localize(None)
    return df


def ist(rows):
    df = pd.DataFrame(rows, columns='t o h l c'.split()); df['t'] = pd.to_datetime(df.t); return df


M = {'Nifty': (ist(nse['Nifty 50']['m5']), '09:15', '09:30', '11:00', '15:20', 0.0004),
     'Bank Nifty': (ist(nse['Bank Nifty']['m5']), '09:15', '09:30', '11:00', '15:20', 0.0004),
     'BTC': (ny(cr['BTCUSDT']['5m']), '09:30', '09:45', '12:00', '16:00', 0.0012),
     'ETH': (ny(cr['ETHUSDT']['5m']), '09:30', '09:45', '12:00', '16:00', 0.0012)}
import os
FX = json.load(open('/tmp/fx.json')) if os.path.exists('/tmp/fx.json') else {}
for k, cst in (('EURUSD', 0.00015), ('GBPUSD', 0.0002)):
    if k in FX: M[k[:3] + '/' + k[3:]] = (ny(FX[k]['5m']), '09:30', '09:45', '12:00', '16:00', cst)


def sim(o, h, l, c, i0, side, entry, stop, tgt, last):
    """walk bars i0..last (inclusive); returns exit price. Stop checked before target."""
    for k in range(i0, last + 1):
        if side == 1:
            if l[k] <= stop: return stop
            if h[k] >= tgt: return tgt
        else:
            if h[k] >= stop: return stop
            if l[k] <= tgt: return tgt
    return c[last]


def orb(df, a, b, end, ex, cost):
    df = df.reset_index(drop=True); df['d'] = df.t.dt.date; df['hm'] = df.t.dt.strftime('%H:%M')
    o, h, l, c = df.o.values, df.h.values, df.l.values, df.c.values
    T, R = [], []
    for d, g in df.groupby('d'):
        ix = list(g.index); hm = g.hm.values
        rng = [ix[j] for j in range(len(ix)) if a <= hm[j] < b]
        if len(rng) < 3: continue
        hi, lo = h[rng].max(), l[rng].min()
        after = [ix[j] for j in range(len(ix)) if b <= hm[j] < ex]
        if not after: continue
        last = after[-1]
        for k in after:
            if df.hm[k] >= end or k == last: break
            side = 1 if c[k] > hi else -1 if c[k] < lo else 0
            if side:
                e = o[k + 1]; stop = lo if side == 1 else hi; risk = (e - stop) * side
                if risk <= 0: break
                tgt = e + 2 * risk * side
                px = sim(o, h, l, c, k + 1, side, e, stop, tgt, last)
                T.append(dict(d=str(d), side=side, ret=(px / e - 1) * side - cost))
                # control: random bar in the same entry window, same side, same % stop and target
                cand = [x for x in after if df.hm[x] < end and x < last]
                rr = []
                for _ in range(20):
                    k2 = random.choice(cand); e2 = o[k2 + 1]; f = e2 / e
                    px2 = sim(o, h, l, c, k2 + 1, side, e2, e2 - risk * f * side, e2 + 2 * risk * f * side, last)
                    rr.append((px2 / e2 - 1) * side - cost)
                R.append(st.mean(rr))
                break
    return T, R


def daily(df):
    df = df.copy(); df['d'] = df.t.dt.date
    g = df.groupby('d').agg(o=('o', 'first'), h=('h', 'max'), l=('l', 'min'), c=('c', 'last'), n=('o', 'size'))
    return g[g.n >= 60]


def ema(x, n):
    k = 2 / (n + 1); out = [x[0]]
    for v in x[1:]: out.append(out[-1] + k * (v - out[-1]))
    return out


def fib(dd, cost):
    o, h, l, c = dd.o.values, dd.h.values, dd.l.values, dd.c.values; days = [str(x) for x in dd.index]
    e50 = ema(list(c), 50); T, R = [], []; i = 60; n = len(c)
    while i < n - 2:
        lo_i = i - 19 + int(min(range(20), key=lambda j: l[i - 19 + j])); hi_i = i - 19 + int(max(range(20), key=lambda j: h[i - 19 + j]))
        side = 0
        if c[i] > e50[i] and lo_i < hi_i: side, A, B = 1, l[lo_i], h[hi_i]          # A = stop end, B = target end
        elif c[i] < e50[i] and hi_i < lo_i: side, A, B = -1, h[hi_i], l[lo_i]
        if not side:
            i += 1; continue
        lvl = B - 0.618 * (B - A)
        f = None
        for k in range(i + 1, min(i + 6, n)):
            if (side == 1 and l[k] <= lvl) or (side == -1 and h[k] >= lvl):
                f = k; e = min(o[k], lvl) if side == 1 else max(o[k], lvl); break
            if (side == 1 and h[k] >= B) or (side == -1 and l[k] <= B): break
        if f is None:
            i += 1; continue
        last = min(f + 20, n - 1)
        if (side == 1 and l[f] <= A) or (side == -1 and h[f] >= A): px, xk = A, f
        else:
            px, xk = c[last], last
            for k in range(f + 1, last + 1):
                if (side == 1 and l[k] <= A) or (side == -1 and h[k] >= A): px, xk = A, k; break
                if (side == 1 and h[k] >= B) or (side == -1 and l[k] <= B): px, xk = B, k; break
        T.append(dict(d=days[f], side=side, ret=(px / e - 1) * side - cost))
        rr = []
        for _ in range(20):
            k2 = random.randrange(60, n - 22); e2 = o[k2]; fct = e2 / e; A2 = e2 + (A - e) * fct; B2 = e2 + (B - e) * fct
            px2 = c[k2 + 20]
            for k in range(k2, k2 + 21):
                if (side == 1 and l[k] <= A2) or (side == -1 and h[k] >= A2): px2 = A2; break
                if (side == 1 and h[k] >= B2) or (side == -1 and l[k] <= B2): px2 = B2; break
            rr.append((px2 / e2 - 1) * side - cost)
        R.append(st.mean(rr))
        i = xk + 1
    return T, R


def stats(T, R=None):
    if not T: return dict(trades=0)
    r = [t['ret'] for t in T]; eq = 1; pk = 1; dd = 0
    for x in r: eq *= 1 + x; pk = max(pk, eq); dd = min(dd, eq / pk - 1)
    s = dict(trades=len(r), win_pct=round(100 * sum(x > 0 for x in r) / len(r)), total_pct=round((eq - 1) * 100, 1),
             avg_pct=round(st.mean(r) * 100, 3), max_dd_pct=round(dd * 100, 1))
    if R: s['random_avg_pct'] = round(st.mean(R) * 100, 3)
    return s


out = {}
for mk, (df, a, b, end, ex, cost) in M.items():
    df = df[df.t >= '2022-01-01']
    out[mk] = {}
    for name, (T, R) in (('Opening range breakout (15 min)', orb(df, a, b, end, ex, cost)), ('Fibonacci 61.8% pullback', fib(daily(df), cost))):
        s = stats(T, R)
        s['2022_24'] = stats([t for t in T if t['d'] < '2025']); s['2025_26'] = stats([t for t in T if t['d'] >= '2025'])
        out[mk][name] = s
        print(f"{mk:10s} {name:32s} trades={s['trades']} win={s.get('win_pct')}% total={s.get('total_pct')}% avg={s.get('avg_pct')}% rand_avg={s.get('random_avg_pct')}% dd={s.get('max_dd_pct')}% | 22-24 {s['2022_24'].get('total_pct')}% 25-26 {s['2025_26'].get('total_pct')}%", flush=True)
json.dump(out, open('/home/claude/work/unlearn_batch1_intraday.json', 'w'), indent=1)
