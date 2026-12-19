"""Mooncharts 'Unlearn' tab, Batch 1 (adds EMA 9/21, 50/200 golden cross, Stochastic 20/80, Fibonacci 61.8% pullback to the six published rules, unchanged): popular swing-trading indicators tested on daily candles.
Markets: Nifty 50, Bank Nifty (NSE daily, Dec 2021 - Dec 2026), BTCUSDT, ETHUSDT (Binance perpetuals, UTC days, Jan 2022 - Dec 2026).
Rules fixed before running. Signal on a daily close, trade at the next day's open.
Costs per round trip: NSE futures 0.04%; Binance 0.12% plus funding 0.03% a day paid by longs, received by shorts.
Control: random trades with the same number of trades, same holding days and same long/short mix.
"""
import json, random, statistics as st
from collections import defaultdict
random.seed(11)
nse = json.load(open('/tmp/candles.json')); cr = json.load(open('/tmp/crypto.json'))

def crypto_daily(rows):
    d = defaultdict(list)
    for r in rows: d[r[0][:10]].append(r)
    return [[k, v[0][1], max(x[2] for x in v), min(x[3] for x in v), v[-1][4]] for k, v in sorted(d.items()) if len(v) >= 280]

M = {'Nifty': (nse['Nifty 50']['d1'], 0.0004, 0), 'Bank Nifty': (nse['Bank Nifty']['d1'], 0.0004, 0),
     'BTC': (crypto_daily(cr['BTCUSDT']['5m']), 0.0012, 0.0003), 'ETH': (crypto_daily(cr['ETHUSDT']['5m']), 0.0012, 0.0003)}
import os
FX = json.load(open('/tmp/fx.json')) if os.path.exists('/tmp/fx.json') else {}
def fx_daily(rows):  # forex: UTC days with at least 200 of 288 five-minute bars (Friday closes early)
    d = defaultdict(list)
    for r in rows: d[r[0][:10]].append(r)
    return [[k, v[0][1], max(x[2] for x in v), min(x[3] for x in v), v[-1][4]] for k, v in sorted(d.items()) if len(v) >= 200]
for k, cst in (('EURUSD', 0.00015), ('GBPUSD', 0.0002)):
    if k in FX: M[k[:3] + '/' + k[3:]] = (fx_daily(FX[k]['5m']), cst, 0)

def ema(x, n):
    k = 2 / (n + 1); out = [x[0]]
    for v in x[1:]: out.append(out[-1] + k * (v - out[-1]))
    return out

def rsi(c, n=14):
    g = [0] + [max(c[i] - c[i - 1], 0) for i in range(1, len(c))]; l = [0] + [max(c[i - 1] - c[i], 0) for i in range(1, len(c))]
    ag = al = None; out = [None] * len(c)
    for i in range(1, len(c)):
        if i == n: ag = st.mean(g[1:n + 1]); al = st.mean(l[1:n + 1])
        elif i > n: ag = (ag * (n - 1) + g[i]) / n; al = (al * (n - 1) + l[i]) / n
        if i >= n: out[i] = 100 if al == 0 else 100 - 100 / (1 + ag / al)
    return out

def supertrend(h, l, c, n=10, m=3):
    tr = [h[0] - l[0]] + [max(h[i] - l[i], abs(h[i] - c[i - 1]), abs(l[i] - c[i - 1])) for i in range(1, len(c))]
    atr = [None] * len(c); a = None
    for i in range(len(c)):
        if i == n - 1: a = st.mean(tr[:n])
        elif i >= n: a = (a * (n - 1) + tr[i]) / n
        atr[i] = a
    up = [None] * len(c); dn = [None] * len(c); trend = [0] * len(c)
    for i in range(n, len(c)):
        mid = (h[i] + l[i]) / 2; bu = mid + m * atr[i]; bl = mid - m * atr[i]
        up[i] = bu if up[i - 1] is None or bu < up[i - 1] or c[i - 1] > up[i - 1] else up[i - 1]
        dn[i] = bl if dn[i - 1] is None or bl > dn[i - 1] or c[i - 1] < dn[i - 1] else dn[i - 1]
        prev = trend[i - 1] or 1
        if up[i - 1] is None: trend[i] = prev; continue
        trend[i] = 1 if (prev == -1 and c[i] > up[i - 1]) else -1 if (prev == 1 and c[i] < dn[i - 1]) else prev
    return trend

def signals(rows):
    """Return dict name -> list of target positions per day (1 long, -1 short, 0 flat), decided at that day's close."""
    o = [r[1] for r in rows]; h = [r[2] for r in rows]; l = [r[3] for r in rows]; c = [r[4] for r in rows]; n = len(c)
    S = {}
    # 1 RSI: buy when RSI(14) crosses up through 30, sell when it crosses down through 70; mirror for shorts
    r = rsi(c); pos = 0; p = []
    for i in range(n):
        if i and r[i] is not None and r[i - 1] is not None:
            if r[i - 1] < 30 <= r[i]: pos = 1
            elif r[i - 1] > 70 >= r[i]: pos = -1
        p.append(pos)
    S['RSI 30/70'] = p
    # 2 Supertrend (10, 3): long when green, short when red
    S['Supertrend (10,3)'] = supertrend(h, l, c)
    # 3 Buy the 20-day high, sell the 20-day low (breakout)
    pos = 0; p = []
    for i in range(n):
        if i >= 20:
            if c[i] > max(h[i - 20:i]): pos = 1
            elif c[i] < min(l[i - 20:i]): pos = -1
        p.append(pos)
    S['20-day breakout'] = p
    # 4 Moving average crossover 20 / 50
    e20, e50 = ema(c, 20), ema(c, 50)
    S['20/50 EMA cross'] = [0 if i < 50 else (1 if e20[i] > e50[i] else -1) for i in range(n)]
    # 5 MACD (12, 26, 9) line vs signal
    m = [a - b for a, b in zip(ema(c, 12), ema(c, 26))]; sg = ema(m, 9)
    S['MACD (12,26,9)'] = [0 if i < 35 else (1 if m[i] > sg[i] else -1) for i in range(n)]
    # 6 Bollinger (20, 2) reversal: buy a close below the lower band, sell a close above the upper band, exit at the middle
    pos = 0; p = []
    for i in range(n):
        if i >= 20:
            w = c[i - 19:i + 1]; mid = st.mean(w); sd = st.pstdev(w)
            if pos == 0:
                if c[i] < mid - 2 * sd: pos = 1
                elif c[i] > mid + 2 * sd: pos = -1
            elif (pos == 1 and c[i] >= mid) or (pos == -1 and c[i] <= mid): pos = 0
        p.append(pos)
    S['Bollinger (20,2) reversal'] = p
    # 7 EMA 9/21 cross
    e9, e21 = ema(c, 9), ema(c, 21)
    S['9/21 EMA cross'] = [0 if i < 21 else (1 if e9[i] > e21[i] else -1) for i in range(n)]
    # 8 Golden / death cross: 50-day vs 200-day simple average
    sma = lambda k, i: sum(c[i - k + 1:i + 1]) / k
    S['50/200 golden cross'] = [0 if i < 200 else (1 if sma(50, i) > sma(200, i) else -1) for i in range(n)]
    # 9 Stochastic (14,3,3): buy when %K crosses up through 20, sell when it crosses down through 80
    k_raw = [None] * n
    for i in range(13, n):
        hh, ll = max(h[i - 13:i + 1]), min(l[i - 13:i + 1]); k_raw[i] = 50 if hh == ll else 100 * (c[i] - ll) / (hh - ll)
    kk = [None] * n
    for i in range(15, n): kk[i] = sum(k_raw[i - 2:i + 1]) / 3
    pos = 0; p = []
    for i in range(n):
        if i > 15:
            if kk[i - 1] < 20 <= kk[i]: pos = 1
            elif kk[i - 1] > 80 >= kk[i]: pos = -1
        p.append(pos)
    S['Stochastic 20/80'] = p
    return S

def trades_from(rows, pos, cost, fund, long_only=False):
    """Trade at the next day's open whenever the target position changes."""
    o = [r[1] for r in rows]; T = []; cur = 0; ent = None; ed = None
    for i in range(len(rows) - 1):
        tgt = max(pos[i], 0) if long_only else pos[i]
        if tgt != cur:
            px = o[i + 1]
            if cur != 0:
                days = i + 1 - ed; ret = (px / ent - 1) * cur - cost - fund * days * cur
                T.append(dict(d=rows[ed][0], side=cur, days=days, ret=ret))
            cur = tgt; ent = px; ed = i + 1
    return T

def stats(T):
    if not T: return dict(trades=0)
    r = [t['ret'] for t in T]; eq = 1; peak = 1; dd = 0
    for x in r: eq *= 1 + x; peak = max(peak, eq); dd = min(dd, eq / peak - 1)
    return dict(trades=len(r), win_pct=round(100 * sum(x > 0 for x in r) / len(r)), total_pct=round((eq - 1) * 100, 1), max_dd_pct=round(dd * 100, 1),
                avg_days=round(st.mean(t['days'] for t in T), 1))

def control(rows, T, cost, fund, n=500):
    """Random entry days, same holding days and sides as the real trades. Returns median total % and share of runs beaten."""
    o = [r[1] for r in rows]; tot = []
    for _ in range(n):
        eq = 1
        for t in T:
            s = random.randrange(1, len(rows) - t['days'] - 1)
            eq *= 1 + (o[s + t['days']] / o[s] - 1) * t['side'] - cost - fund * t['days'] * t['side']
        tot.append((eq - 1) * 100)
    return tot

out = {}
for mk, (rows, cost, fund) in M.items():
    rows = [r for r in rows if r[0] >= '2021-12-01']
    bh = round((rows[-1][4] / rows[60][1] - 1) * 100, 1)
    S = signals(rows); out[mk] = {'buy_and_hold_pct': bh, 'from': rows[60][0], 'to': rows[-1][0]}
    for name, pos in S.items():
        pos = [0] * 60 + pos[60:]  # same start for every rule (indicators warmed up)
        res = {}
        for lab, lo in (('long and short', False), ('long only', True)):
            T = trades_from(rows, pos, cost, fund, lo)
            s = stats(T)
            if T:
                ctl = control(rows, T, cost, fund)
                s['random_median_pct'] = round(st.median(ctl), 1)
                s['beats_random_pct_of_runs'] = round(100 * sum(s['total_pct'] > x for x in ctl) / len(ctl))
                s['2022_24'] = stats([t for t in T if t['d'] < '2025']); s['2025_26'] = stats([t for t in T if t['d'] >= '2025'])
            res[lab] = s
        out[mk][name] = res
json.dump(out, open('/home/claude/work/unlearn_batch1_results.json', 'w'), indent=1)
for mk, d in out.items():
    print(f"\n===== {mk}  buy&hold {d['buy_and_hold_pct']}%  ({d['from']} to {d['to']})")
    for k, v in d.items():
        if not isinstance(v, dict): continue
        for lab, s in v.items():
            print(f"{k:26s} {lab:14s} trades={s.get('trades')} win={s.get('win_pct')}% total={s.get('total_pct')}% dd={s.get('max_dd_pct')}% random_med={s.get('random_median_pct')}% beats={s.get('beats_random_pct_of_runs')}% | 22-24 {s.get('2022_24',{}).get('total_pct')}% 25-26 {s.get('2025_26',{}).get('total_pct')}%")
