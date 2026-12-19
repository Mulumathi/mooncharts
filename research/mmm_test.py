"""Mooncharts Unlearn: the market maker model, tested exactly as the Learn course 'The market maker model' teaches it.
Rules fixed before running (buy model; the sell model is the mirror):
 1. Left side: on 15-minute bars, at least two lower highs in a row (swing = highest high of 3 bars each side).
 2. Higher-timeframe level: a daily swing low from the last 60 sessions (lowest low of 2 days each side), zone = level +/- 0.25 x daily ATR(14).
 3. Sweep: a 15-minute bar trades below the last 15-minute swing low and closes back above it, with its low inside the daily zone.
 4. Change in structure: a 15-minute close above the last lower high within 32 bars (8 hours of bars) of the sweep.
 5. Entry: the first pullback to the broken lower high (limit order) within the next 16 bars; skipped if the first target is hit first.
 6. Stop just below the reversal low (0.05% buffer). Targets: the next lower high up (T1), then the top of the staircase (final).
    Skip the trade if T1 is less than 1.5 x the risk. Half off at T1, stop to entry, rest to the final target; exit after 5 sessions at the close.
Costs: 0.04% per round trip NSE futures, 0.12% Binance futures (charged in R). Last 50 sessions locked. Design 2022-24, check 2025-26.
Control: for every trade, 10 random entry bars with the same side, the same stop and target distances (in % of price), same management."""
import json, random, statistics as st, math
from collections import defaultdict
random.seed(5)
NSE = json.load(open('/home/claude/data/candles.json')); CR = json.load(open('/home/claude/data/crypto.json'))
COST = {'Nifty': 0.0004, 'Bank Nifty': 0.0004, 'BTC': 0.0012, 'ETH': 0.0012, 'EUR/USD': 0.00015, 'GBP/USD': 0.0002}
import os
FX = json.load(open('/tmp/fx.json')) if os.path.exists('/tmp/fx.json') else {}
SPLIT = '2025-01-01'

def sessions(name, src):
    days = defaultdict(list)
    if src in NSE:
        for t, o, h, l, c in NSE[src]['m5']:
            if t[11:] < '15:30': days[t[:10]].append((t, o, h, l, c))
        mn = 60
    elif src in FX:
        for r in FX[src]['5m']: days[r[0][:10]].append(tuple(r))
        mn = 200
    else:
        for r in CR[src]['5m']: days[r[0][:10]].append(tuple(r))
        mn = 280
    ds = sorted(d for d, b in days.items() if len(b) >= mn); lock = ds[-50]
    return [(d, days[d]) for d in ds if d < lock]

def agg(bars, k):
    return [(bars[i][0], bars[i][1], max(x[2] for x in bars[i:i + k]), min(x[3] for x in bars[i:i + k]), bars[i + k - 1][4]) for i in range(0, len(bars) - k + 1, k)]

def atr(h, l, c, n=14):
    tr = [h[0] - l[0]] + [max(h[i] - l[i], abs(h[i] - c[i - 1]), abs(l[i] - c[i - 1])) for i in range(1, len(c))]
    out = [None] * len(c); a = None
    for i in range(len(c)):
        if i == n - 1: a = sum(tr[:n]) / n
        elif i >= n: a = (a * (n - 1) + tr[i]) / n
        out[i] = a
    return out

def manage(B, k0, side, ent, stop, t1, tf, day_of, max_days=5):
    """From bar k0 (entry bar, filled at ent), return R result (before costs)."""
    risk = abs(ent - stop); half = False; res = 0.0; cur_stop = stop
    d0 = day_of[k0]; last = k0
    for k in range(k0, len(B)):
        if day_of[k] - d0 >= max_days: break
        last = k
        _, o, h, l, c = B[k]
        hit_s = (l <= cur_stop) if side == 1 else (h >= cur_stop)
        if not half:
            hit_t = (h >= t1) if side == 1 else (l <= t1)
            if hit_s: return -1.0
            if hit_t:
                half = True; res += 0.5 * abs(t1 - ent) / risk; cur_stop = ent
                if (h >= tf) if side == 1 else (l <= tf): return res + 0.5 * abs(tf - ent) / risk
                continue
        else:
            if hit_s: return res
            if (h >= tf) if side == 1 else (l <= tf): return res + 0.5 * abs(tf - ent) / risk
    c = B[last][4]; rem = (c - ent) * side / risk
    return res + (0.5 if half else 1.0) * rem

def run(name, src):
    S = sessions(name, src)
    B = []; day_of = []
    for j, (d, b) in enumerate(S):
        for x in agg(b, 3): B.append(x); day_of.append(j)
    D = [(d, b[0][1], max(x[2] for x in b), min(x[3] for x in b), b[-1][4]) for d, b in S]
    dh = [x[2] for x in D]; dl = [x[3] for x in D]; dc = [x[4] for x in D]; dA = atr(dh, dl, dc)
    # daily swing lows/highs known 2 days after they form
    dsl = [(j, dl[j]) for j in range(2, len(D) - 2) if dl[j] == min(dl[j - 2:j + 3])]
    dsh = [(j, dh[j]) for j in range(2, len(D) - 2) if dh[j] == max(dh[j - 2:j + 3])]
    h = [x[2] for x in B]; l = [x[3] for x in B]; c = [x[4] for x in B]; N = len(B); W = 3
    swH = [i for i in range(W, N - W) if h[i] == max(h[i - W:i + W + 1])]
    swL = [i for i in range(W, N - W) if l[i] == min(l[i - W:i + W + 1])]
    T = []; funnel = defaultdict(int)
    for side in (1, -1):
        # side 1 = buy model (lower highs, sweep of a low at support); side -1 = sell model (mirror)
        stair_src = swH if side == 1 else swL      # the steps of the left side
        low_src = swL if side == 1 else swH        # the obvious low/high that gets swept
        lv_src = dsl if side == 1 else dsh
        ext = (lambda i: h[i]) if side == 1 else (lambda i: l[i])
        sw = (lambda i: l[i]) if side == 1 else (lambda i: h[i])
        busy_until = -1; si = 0; li = 0
        known_st = []; known_lo = []
        for t in range(N):
            while si < len(stair_src) and stair_src[si] + W <= t - 1: known_st.append(stair_src[si]); si += 1
            while li < len(low_src) and low_src[li] + W <= t - 1: known_lo.append(low_src[li]); li += 1
            if t <= busy_until or len(known_st) < 3 or not known_lo: continue
            obvious = sw(known_lo[-1])
            # 3. sweep that closes back
            if side == 1 and not (l[t] < obvious < c[t]): continue
            if side == -1 and not (h[t] > obvious > c[t]): continue
            funnel['sweeps'] += 1
            # 1. staircase: walk back through the steps while each is beyond the next (lower highs / higher lows)
            steps = [ext(known_st[-1])]; k = len(known_st) - 2
            while k >= 0 and ((ext(known_st[k]) > steps[-1]) if side == 1 else (ext(known_st[k]) < steps[-1])):
                steps.append(ext(known_st[k])); k -= 1
            if len(steps) < 3: continue  # range high + at least two lower highs
            funnel['with_staircase'] += 1
            # 2. inside a daily level known before today
            j = day_of[t]; z = 0.25 * (dA[j - 1] or 0) if j else 0
            lvls = [v for (jj, v) in lv_src if j - 60 <= jj and jj + 2 < j]
            if not z or not any(abs(sw(t) - v) <= z for v in lvls): continue
            funnel['at_daily_level'] += 1
            # 4. change in structure within 32 bars
            brk = steps[0]; rev = sw(t); cb = None
            for k2 in range(t + 1, min(N, t + 33)):
                rev = min(rev, l[k2]) if side == 1 else max(rev, h[k2])
                if (c[k2] > brk) if side == 1 else (c[k2] < brk): cb = k2; break
            if cb is None: continue
            funnel['structure_break'] += 1
            # targets
            stop = rev * (1 - 0.0005 * side)
            ent = brk; risk = abs(ent - stop)
            above = [s for s in steps[1:] if (s > ent * (1 + 1e-9)) if side == 1] if side == 1 else [s for s in steps[1:] if s < ent]
            if not above or risk <= 0: busy_until = cb; continue
            t1 = above[0]; tf = steps[-1]
            if abs(t1 - ent) < 1.5 * risk: funnel['skipped_target_under_1.5R'] += 1; busy_until = cb; continue
            # 5. first pullback to the broken level within 16 bars
            kfill = None
            for k3 in range(cb + 1, min(N, cb + 17)):
                if (h[k3] >= t1) if side == 1 else (l[k3] <= t1): break
                if (l[k3] <= ent) if side == 1 else (h[k3] >= ent): kfill = k3; break
            if kfill is None: funnel['no_pullback_fill'] += 1; busy_until = cb + 16; continue
            funnel['trades'] += 1
            r = manage(B, kfill, side, ent, stop, t1, tf, day_of) - COST[name] * ent / risk
            # control
            ctl = []
            for _ in range(10):
                k4 = random.randrange(0, N - 2); e2 = B[k4][1]; f = e2 / ent
                s2 = e2 - side * risk * f; a1 = e2 + side * abs(t1 - ent) * f; af = e2 + side * abs(tf - ent) * f
                ctl.append(manage(B, k4, side, e2, s2, a1, af, day_of) - COST[name] * e2 / (risk * f))
            T.append(dict(d=B[kfill][0][:10], side=side, R=r, ctl=st.mean(ctl), rr1=abs(t1 - ent) / risk))
            busy_until = kfill
    return T, dict(funnel), S[0][0], S[-1][0]

def tst(x):
    if len(x) < 3: return 0
    s = st.pstdev(x); return 0 if not s else st.mean(x) / (s / math.sqrt(len(x)))
OUT = {}
for name, src in [('Nifty', 'Nifty 50'), ('Bank Nifty', 'Bank Nifty'), ('BTC', 'BTCUSDT'), ('ETH', 'ETHUSDT')] + [(k[:3] + '/' + k[3:], k) for k in ('EURUSD', 'GBPUSD') if k in FX]:
    T, f, a, b = run(name, src)
    R = [t['R'] for t in T]; C = [t['ctl'] for t in T]
    A = [t['R'] for t in T if t['d'] < SPLIT]; Bb = [t['R'] for t in T if t['d'] >= SPLIT]
    m = lambda z: round(st.mean(z), 3) if z else None
    OUT[name] = dict(first=a, last=b, funnel=f, n=len(R), win=round(100 * sum(x > 0 for x in R) / len(R)) if R else None, avgR=m(R), design_R=m(A), check_R=m(Bb),
                     random_avgR=m(C), n_design=len(A), n_check=len(Bb), p=round(math.erfc(abs(tst(R)) / math.sqrt(2)), 3) if R else None,
                     longs=sum(t['side'] == 1 for t in T), avg_T1_R=m([t['rr1'] for t in T]))
    print(name, json.dumps(OUT[name]), flush=True)
json.dump(OUT, open('/home/claude/mooncharts/research/mmm_results.json', 'w'), indent=1)
