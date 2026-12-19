# Data: tests branch candles.json (NSE) and tests-crypto branch crypto_candles.json (Binance), saved locally as /tmp/candles.json and /tmp/crypto.json.
"""Pivot Boss setups traded as the book describes them, with costs, a time split, a volatility split,
a random-entry control, and the last 50 sessions of every market locked away for chart replay.

Rules were fixed before running (see RULES). Do not edit them after looking at results.
"""
import json, random, statistics as st
from collections import defaultdict

RULES = """
Common: 15-minute bars. Levels from the prior session's high, low, close. Exit 15 minutes before session end.
ATR = average 15-min bar range of the last 14 bars. Costs per round trip: NSE index futures 0.04% of price
(STT, exchange, stamp, brokerage, ~1-2 pts slippage); Binance perpetuals 0.12% (0.05% taker x2 + slippage).
1 BREAKAWAY (NSE only, Ch 5): open beyond prior day's range AND beyond R1 (S1), but not beyond R2 (S2).
  First 15-min bar touches the surpassed pivot and closes on the gap side of it. Long (short) at the next bar's open.
  Stop: low (high) of the day so far. Trailing stop 1.5 x ATR from the best close. Exit 15 min before close.
  Variant B: same, and today's CPR is in the narrowest 20% of the last 20 days.
2 MAGNET (NSE only, Ch 6): gap up (down) of 0.1%-0.7%, the CPR lies between the open and the prior close.
  First 15-min bar closes against the gap (C<O after a gap up). Short (long) at the next bar's open.
  Stop: beyond the first bar's extreme. Target: near edge of the CPR. Time stop: 60 minutes after entry.
3 GOLDEN PIVOT ZONE (all, Ch 10): bullish when Camarilla L3 lies inside the CPR and the session opens above TC.
  First 15-min bar that trades into the CPR and closes back above TC = long at its close. Stop below BC.
  Target R1. Bearish mirror with H3 inside the CPR, open below BC, target S1. One trade per day.
4 CAMARILLA H3/L3 REVERSAL (all, Ch 7) on 5-min bars: bar pierces L3 and closes back above, next bar closes higher
  without trading below L3 = long at close. Stop L4, target H3. Mirror at H3.
5 CAMARILLA H4/L4 BREAKOUT (all, Ch 7) on 5-min bars: first close above H4 = long at close, stop H3, target H5.
Control: for every real trade, 20 random trades on random sessions of the same market, same entry time,
  random direction, same stop distance (%), same target multiple and same exit rules.
Split: design 2022-2024, check 2025 onward; the last 50 sessions of every market are excluded (locked for replay).
Volatility: average daily range of the last 20 sessions vs the median of the prior 250 sessions.
"""
random.seed(7)
nse = json.load(open('/tmp/candles.json')); cr = json.load(open('/tmp/crypto.json'))
MARKETS = {'Nifty': (nse['Nifty 50']['m5'], 'nse'), 'BankNifty': (nse['Bank Nifty']['m5'], 'nse'),
           'BTC': (cr['BTCUSDT']['5m'], 'cr'), 'ETH': (cr['ETHUSDT']['5m'], 'cr')}
COST = {'nse': 0.0004, 'cr': 0.0012, 'fx': 0.00015, 'fx2': 0.0002}
END = {'nse': '15:15', 'cr': '23:45', 'fx': '20:45', 'fx2': '20:45'}
import os
FX = json.load(open('/tmp/fx.json')) if os.path.exists('/tmp/fx.json') else {}
if 'EURUSD' in FX: MARKETS['EURUSD'] = (FX['EURUSD']['5m'], 'fx')
if 'GBPUSD' in FX: MARKETS['GBPUSD'] = (FX['GBPUSD']['5m'], 'fx2')

def sessions(rows, kind):
    d = defaultdict(list)
    for r in rows:
        if kind == 'nse' and r[0][11:] >= '15:30': continue
        d[r[0][:10]].append(r)
    out = []
    for k in sorted(d):
        b5 = d[k]
        if len(b5) < 60: continue
        b15 = [(g[0][0], g[0][1], max(q[2] for q in g), min(q[3] for q in g), g[-1][4]) for g in (b5[i:i + 3] for i in range(0, len(b5), 3))]
        out.append(dict(d=k, b5=b5, b15=b15, O=b5[0][1], H=max(q[2] for q in b5), L=min(q[3] for q in b5), C=b5[-1][4]))
    return out

def levels(p):
    H, L, C = p['H'], p['L'], p['C']; P = (H + L + C) / 3; BC = (H + L) / 2; TC = 2 * P - BC
    TC, BC = max(TC, BC), min(TC, BC); rg = H - L
    return dict(P=P, TC=TC, BC=BC, R1=2 * P - L, S1=2 * P - H, R2=P + rg, S2=P - rg, w=(TC - BC) / P,
                H3=C + rg * 1.1 / 4, L3=C - rg * 1.1 / 4, H4=C + rg * 1.1 / 2, L4=C - rg * 1.1 / 2, H5=H / L * C, L5=2 * C - H / L * C)

def simulate(bars, k, side, entry, stop, target=None, trail=None, atr=None, end='15:15', max_bars=None):
    """Walk bars from index k. Stop is checked before target inside a bar (conservative). Returns gross R."""
    risk = abs(entry - stop)
    if risk <= 0: return None
    best = entry; cur = stop
    for j in range(k, len(bars)):
        t, o, h, l, c = bars[j]
        if t[11:] >= end or (max_bars and j - k >= max_bars): return (o - entry) * side / risk
        if (side == 1 and l <= cur) or (side == -1 and h >= cur): return (cur - entry) * side / risk
        if target is not None and ((side == 1 and h >= target) or (side == -1 and l <= target)): return (target - entry) * side / risk
        if trail:
            best = max(best, c) if side == 1 else min(best, c)
            ts = best - trail * atr if side == 1 else best + trail * atr
            cur = max(cur, ts) if side == 1 else min(cur, ts)
    return (bars[-1][4] - entry) * side / risk

def atr15(S, i, j):
    prev = S[i - 1]['b15'] + S[i]['b15'][:j]
    return st.mean(q[2] - q[3] for q in prev[-14:])

def find(S, kind):
    """Return list of trades: dict(setup, i, d, side, entry, stop, target, trail, atr, k, tf, maxb)."""
    T = []
    for i in range(21, len(S)):
        x, p = S[i], S[i - 1]; v = levels(p); x['lv'] = v; b = x['b15']
        wrel = sum(levels(S[j - 1])['w'] < v['w'] for j in range(i - 20, i)) / 20
        base = dict(i=i, d=x['d'])
        if kind == 'nse':
            # 1 breakaway
            for side in (1, -1):
                if side == 1: ok = x['O'] > p['H'] and v['R1'] < x['O'] <= v['R2']; lvl = v['R1']
                else: ok = x['O'] < p['L'] and v['S2'] <= x['O'] < v['S1']; lvl = v['S1']
                f = b[0]
                if ok and ((side == 1 and f[3] <= lvl < f[4]) or (side == -1 and f[2] >= lvl > f[4])):
                    tr = dict(base, side=side, entry=b[1][1], stop=f[3] if side == 1 else f[2], target=None, trail=1.5, atr=atr15(S, i, 1), k=1, tf='b15', maxb=None)
                    T.append(dict(tr, setup='1 Breakaway'))
                    if wrel <= .2: T.append(dict(tr, setup='1b Breakaway + narrow CPR'))
            # 2 magnet
            gap = (x['O'] - p['C']) / p['C']; f = b[0]
            if .001 <= gap <= .007 and p['C'] <= v['TC'] < x['O'] and f[4] < f[1]:
                T.append(dict(base, setup='2 Magnet', side=-1, entry=b[1][1], stop=f[2], target=v['TC'], trail=None, atr=None, k=1, tf='b15', maxb=4))
            if -.007 <= gap <= -.001 and x['O'] < v['BC'] <= p['C'] and f[4] > f[1]:
                T.append(dict(base, setup='2 Magnet', side=1, entry=b[1][1], stop=f[3], target=v['BC'], trail=None, atr=None, k=1, tf='b15', maxb=4))
        # 3 golden pivot zone
        for side in (1, -1):
            gz = v['BC'] <= (v['L3'] if side == 1 else v['H3']) <= v['TC']
            if not gz or not ((side == 1 and x['O'] > v['TC']) or (side == -1 and x['O'] < v['BC'])): continue
            for j, q in enumerate(b):
                if q[0][11:] >= END[kind]: break
                if side == 1 and q[3] <= v['TC']:
                    if q[4] > v['TC'] and q[3] > v['BC']:
                        T.append(dict(base, setup='3 Golden pivot zone', side=1, entry=q[4], stop=v['BC'], target=v['R1'], trail=None, atr=None, k=j + 1, tf='b15', maxb=None))
                    break
                if side == -1 and q[2] >= v['BC']:
                    if q[4] < v['BC'] and q[2] < v['TC']:
                        T.append(dict(base, setup='3 Golden pivot zone', side=-1, entry=q[4], stop=v['TC'], target=v['S1'], trail=None, atr=None, k=j + 1, tf='b15', maxb=None))
                    break
        # 4/5 Camarilla on 5-min bars
        c = x['b5']
        for side in (1, -1):
            for j in range(1, len(c) - 2):
                q, nq = c[j], c[j + 1]
                if nq[0][11:] >= END[kind]: break
                lvl, stp, tgt = (v['L3'], v['L4'], v['H3']) if side == 1 else (v['H3'], v['H4'], v['L3'])
                if (side == 1 and q[3] <= lvl < q[4] and nq[4] > q[4] and nq[3] > lvl) or (side == -1 and q[2] >= lvl > q[4] and nq[4] < q[4] and nq[2] < lvl):
                    T.append(dict(base, setup='4 Camarilla reversal', side=side, entry=nq[4], stop=stp, target=tgt, trail=None, atr=None, k=j + 2, tf='b5', maxb=None)); break
            for j in range(1, len(c) - 1):
                q = c[j]
                if q[0][11:] >= END[kind]: break
                lvl, stp, tgt = (v['H4'], v['H3'], v['H5']) if side == 1 else (v['L4'], v['L3'], v['L5'])
                if (side == 1 and q[4] > lvl >= c[j - 1][4]) or (side == -1 and q[4] < lvl <= c[j - 1][4]):
                    T.append(dict(base, setup='5 Camarilla breakout', side=side, entry=q[4], stop=stp, target=tgt, trail=None, atr=None, k=j + 1, tf='b5', maxb=None)); break
    return T

def run_trade(S, t, kind):
    bars = S[t['i']][t['tf']]
    if (t['side'] == 1 and t['entry'] <= t['stop']) or (t['side'] == -1 and t['entry'] >= t['stop']): return None
    if t['target'] is not None and (t['target'] - t['entry']) * t['side'] <= 0: return None
    g = simulate(bars, t['k'], t['side'], t['entry'], t['stop'], t['target'], t['trail'], t['atr'], END[kind], t['maxb'])
    if g is None: return None
    cost_r = COST[kind] * t['entry'] / abs(t['entry'] - t['stop'])
    return g, g - cost_r

def control(S, t, kind, valid, n=20):
    """Same mechanics, random session, same bar index, random direction."""
    out = []
    riskp = abs(t['entry'] - t['stop']) / t['entry']
    tmult = abs(t['target'] - t['entry']) / abs(t['entry'] - t['stop']) if t['target'] is not None else None
    atrp = t['atr'] / t['entry'] if t['atr'] else None
    for _ in range(n):
        i = random.choice(valid); bars = S[i][t['tf']]
        if t['k'] >= len(bars): continue
        side = random.choice((1, -1)); e = bars[t['k']][1] if t['setup'].startswith(('1', '2')) else bars[t['k'] - 1][4]
        stop = e - side * riskp * e; tgt = e + side * tmult * riskp * e if tmult else None
        g = simulate(bars, t['k'], side, e, stop, tgt, t['trail'], atrp * e if atrp else None, END[kind], t['maxb'])
        if g is not None: out.append(g - COST[kind] / riskp)
    return out

def summ(r):
    if not r: return dict(trades=0)
    return dict(trades=len(r), win_pct=round(100 * sum(x > 0 for x in r) / len(r), 1), avg_R=round(st.mean(r), 3), total_R=round(sum(r), 1))

res = {}; locked = {}
for name, (rows, kind) in MARKETS.items():
    S = sessions(rows, kind)
    lock_from = S[-50]['d']; locked[name] = dict(first=S[-50]['d'], last=S[-1]['d'], sessions=50)
    # volatility regime: avg daily range of last 20 sessions vs median of the prior 250 values
    rng = [(S[i]['H'] - S[i]['L']) / S[i - 1]['C'] for i in range(1, len(S))]; rng.insert(0, None)
    a20 = [None] * len(S)
    for i in range(21, len(S)): a20[i] = st.mean(rng[i - 20:i])
    reg = {}
    for i in range(271, len(S)): reg[i] = 'high vol' if a20[i] > st.median(a20[i - 250:i]) else 'low vol'
    trades = [t for t in find(S, kind) if t['d'] < lock_from]
    valid = [i for i in range(22, len(S)) if S[i]['d'] < lock_from]
    R = defaultdict(lambda: defaultdict(list))
    for t in trades:
        r = run_trade(S, t, kind)
        if r is None: continue
        g, net = r; per = 'design 2022-24' if t['d'] < '2025' else 'check 2025-26'
        for key in ('all', per, reg.get(t['i'], 'vol n/a')):
            R[t['setup']][key + '|gross'].append(g); R[t['setup']][key + '|net'].append(net)
        R[t['setup']]['control|net'].extend(control(S, t, kind, valid))
    res[name] = {s: {k: summ(v) for k, v in sorted(d.items())} for s, d in sorted(R.items())}
json.dump(dict(rules=RULES, locked=locked, results=res), open('/home/claude/work/book_setups_results.json', 'w'), indent=1)
print(json.dumps(locked, indent=1))
for m, d in res.items():
    print('\n=====', m)
    for s, v in d.items():
        a = v.get('all|net', {}); c = v.get('control|net', {})
        print(f"{s:28s} n={a.get('trades',0):4d} gross={v.get('all|gross',{}).get('avg_R')} net={a.get('avg_R')} win={a.get('win_pct')} | control net={c.get('avg_R')}")
        for k in ('design 2022-24|net', 'check 2025-26|net', 'high vol|net', 'low vol|net'):
            if k in v: print(f"      {k:22s} n={v[k]['trades']:4d} avgR={v[k]['avg_R']} win={v[k]['win_pct']}")
