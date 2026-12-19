# Data: tests branch candles.json (NSE) and tests-crypto branch crypto_candles.json (Binance), saved locally as /tmp/candles.json and /tmp/crypto.json.
"""Test the concepts of 'Secrets of a Pivot Boss' (F. Ochoa, 2010) on NSE index data.
Data: 5-minute Nifty 50 and Bank Nifty candles, Jan 2022 - Dec 2026, regular session only.
Every rule uses only information available at the time of the decision.
No brokerage, slippage or STT is included; results are in index points and R."""
import json, statistics as st, sys
from collections import defaultdict
from datetime import date

D = json.load(open('/tmp/candles.json'))
OUT = {}

def pct(a, b):
    return round(100 * a / b, 1) if b else None

def mean(x):
    return round(st.mean(x), 3) if x else None

def build(name):
    days = defaultdict(list)
    for t, o, h, l, c in D[name]['m5']:
        if t[11:] >= '15:30':
            continue  # closing tick bar; the 15:25 bar close is the session close
        days[t[:10]].append((t, o, h, l, c))
    out = []
    for d in sorted(days):
        b = days[d]
        if len(b) < 60:
            continue  # skip short / special sessions (Muhurat etc.)
        out.append(dict(d=d, b=b, O=b[0][1], H=max(x[2] for x in b), L=min(x[3] for x in b), C=b[-1][4]))
    return out

def levels(p):
    H, L, C = p['H'], p['L'], p['C']
    P = (H + L + C) / 3; BC = (H + L) / 2; TC = 2 * P - BC
    if TC < BC: TC, BC = BC, TC
    R1 = 2 * P - L; S1 = 2 * P - H; R2 = P + (H - L); S2 = P - (H - L)
    R3 = R1 + (H - L); S3 = S1 - (H - L); R4 = R3 + (R2 - R1); S4 = S3 - (S1 - S2)
    rg = H - L
    cam = {f'H{i}': C + rg * 1.1 / k for i, k in ((1, 12), (2, 6), (3, 4), (4, 2))}
    cam.update({f'L{i}': C - rg * 1.1 / k for i, k in ((1, 12), (2, 6), (3, 4), (4, 2))})
    cam['H5'] = H / L * C; cam['L5'] = C - (cam['H5'] - C)
    return dict(P=P, TC=TC, BC=BC, R1=R1, S1=S1, R2=R2, S2=S2, R3=R3, S3=S3, R4=R4, S4=S4,
                w=(TC - BC) / P * 100, rng=rg / C * 100, **cam)

def trend_day(x, tol=0.15):
    r = x['H'] - x['L']
    if r <= 0: return 0
    po, pc = (x['O'] - x['L']) / r, (x['C'] - x['L']) / r
    if po <= tol and pc >= 1 - tol: return 1
    if po >= 1 - tol and pc <= tol: return -1
    return 0

def run(name):
    days = build(name)
    R = {}
    for i in range(1, len(days)):
        days[i]['lv'] = levels(days[i - 1]); days[i]['prev'] = days[i - 1]
        days[i]['td'] = trend_day(days[i])
        days[i]['rng'] = (days[i]['H'] - days[i]['L']) / days[i - 1]['C'] * 100
    T = days[21:]  # need 20 days of history for relative measures
    for i, x in enumerate(days):
        if i >= 21:
            x['med20'] = st.median(d['rng'] for d in days[i - 20:i])
            x['rr'] = x['rng'] / x['med20']  # range relative to the last 20 days
            x['wrel'] = sum(d['lv']['w'] < x['lv']['w'] for d in days[i - 20:i]) / 20
    n = len(T)
    R['sessions'] = n; R['from'] = T[0]['d']; R['to'] = T[-1]['d']
    base_td = pct(sum(1 for x in T if x['td']), n)
    R['base_trend_day_pct'] = base_td

    # ---------- A. Floor pivots: Appendix A replication ----------
    tch = {'CP': 0, 'L1': 0, 'L2': 0, 'L3': 0, 'L4': 0}
    cls = {'within L1': 0, 'L1-L2': 0, 'L2-L3': 0, 'L3-L4': 0, 'beyond L4': 0}
    ocp = [0, 0, 0, 0]
    nt = []
    for x in T:
        v = x['lv']; H, L, C, O = x['H'], x['L'], x['C'], x['O']
        cp = L <= v['P'] <= H
        tch['CP'] += cp
        for k in (1, 2, 3, 4):
            tch[f'L{k}'] += H >= v[f'R{k}'] or L <= v[f'S{k}']
        if v['S1'] <= C <= v['R1']: cls['within L1'] += 1
        elif v['S2'] <= C <= v['R2']: cls['L1-L2'] += 1
        elif v['S3'] <= C <= v['R3']: cls['L2-L3'] += 1
        elif v['S4'] <= C <= v['R4']: cls['L3-L4'] += 1
        else: cls['beyond L4'] += 1
        if O > v['P']: ocp[0] += 1; ocp[1] += C > v['P']
        elif O < v['P']: ocp[2] += 1; ocp[3] += C < v['P']
        if not cp: nt.append(x)
    R['A1_touch_pct'] = {k: pct(c, n) for k, c in tch.items()}
    R['A1_book'] = {'CP': 63.0, 'L1': 73.3, 'L2': 38.2, 'L3': 17.6, 'L4': 5.5}
    R['A2_close_band_pct'] = {k: pct(c, n) for k, c in cls.items()}
    R['A2_book'] = {'within L1': 53.4, 'L1-L2': 24.8, 'L2-L3': 12.1, 'L3-L4': 6.7, 'beyond L4': 3.0}
    R['A3_open_above_CP_close_above'] = pct(ocp[1], ocp[0]); R['A3_open_below_CP_close_below'] = pct(ocp[3], ocp[2])
    R['A3_book'] = [53.4, 48.8]
    m = len(nt)
    R['A4_CP_not_touched'] = dict(share=pct(m, n),
        touch_L2=pct(sum(x['H'] >= x['lv']['R2'] or x['L'] <= x['lv']['S2'] for x in nt), m),
        touch_L3=pct(sum(x['H'] >= x['lv']['R3'] or x['L'] <= x['lv']['S3'] for x in nt), m),
        close_beyond_L1=pct(sum(x['C'] > x['lv']['R1'] or x['C'] < x['lv']['S1'] for x in nt), m),
        trend_day=pct(sum(1 for x in nt if x['td']), m),
        book=dict(share=37.0, touch_L2=61.9, touch_L3=34.4, close_beyond_L1=73.8))
    R['A4_CP_not_touched']['note'] = 'CP not touched is only known at the close; this describes the day, it is not a signal at the open'

    # A5 + A6: gap beyond prior range and beyond R1/S1 (Breakaway Play)
    g = dict(n=0, retest=0, r2=0, r3=0, r2_base=0, r3_base=0)
    trades = []; byyr = {}
    for x in T:
        v, p, b = x['lv'], x['prev'], x['b']
        for side in (1, -1):
            if side == 1:
                ok = x['O'] > p['H'] and v['R1'] < x['O'] < v['R2']; lvl = v['R1']; t2, t3 = v['R2'], v['R3']
            else:
                ok = x['O'] < p['L'] and v['S2'] < x['O'] < v['S1']; lvl = v['S1']; t2, t3 = v['S2'], v['S3']
            if not ok: continue
            g['n'] += 1
            f = b[:3]  # first 15 minutes
            fh, fl, fc = max(q[2] for q in f), min(q[3] for q in f), f[-1][4]
            reach2 = (x['H'] >= t2) if side == 1 else (x['L'] <= t2)
            reach3 = (x['H'] >= t3) if side == 1 else (x['L'] <= t3)
            g['r2_base'] += reach2; g['r3_base'] += reach3
            tested = (fl <= lvl and fc > lvl) if side == 1 else (fh >= lvl and fc < lvl)
            if not tested: continue
            g['retest'] += 1; g['r2'] += reach2; g['r3'] += reach3
            entry = b[3][1]; stop = fl if side == 1 else fh; risk = abs(entry - stop)
            if risk <= 0: continue
            res = None
            for q in b[3:]:
                if q[0][11:] >= '15:15': res = (q[1] - entry) * side; break
                if (side == 1 and q[3] <= stop) or (side == -1 and q[2] >= stop): res = -risk; break
            if res is None: res = (b[-1][4] - entry) * side
            trades.append(res / risk); byyr.setdefault(x['d'][:4], []).append(res / risk)
    R['A5_gap_beyond_L1'] = dict(gaps=g['n'], with_successful_retest=g['retest'],
        reach_L2_after_retest=pct(g['r2'], g['retest']), reach_L3_after_retest=pct(g['r3'], g['retest']),
        reach_L2_all_such_gaps=pct(g['r2_base'], g['n']), reach_L3_all_such_gaps=pct(g['r3_base'], g['n']),
        book=dict(reach_L2_after_retest=63.9, reach_L3_after_retest=34.4))
    R['A6_breakaway_play'] = summ(trades); R['A6_by_year'] = {y: summ(v) for y, v in sorted(byyr.items())}

    # A7 pivot trend analysis (S1/R1 filter): bull mode after a close above R1, ends on a close below S1
    mode = 0; stay = {1: [0, 0], -1: [0, 0], 0: [0, 0]}
    for x in T:
        v = x['lv']
        if mode == 1: stay[1][0] += 1; stay[1][1] += x['L'] > v['S1']
        elif mode == -1: stay[-1][0] += 1; stay[-1][1] += x['H'] < v['R1']
        else: stay[0][0] += 1; stay[0][1] += x['L'] > v['S1']
        if x['C'] > v['R1']: mode = 1
        elif x['C'] < v['S1']: mode = -1
    base_low_above_S1 = pct(sum(x['L'] > x['lv']['S1'] for x in T), n)
    base_high_below_R1 = pct(sum(x['H'] < x['lv']['R1'] for x in T), n)
    R['A7_pivot_trend_mode'] = dict(bull_days=stay[1][0], bull_low_stays_above_S1=pct(stay[1][1], stay[1][0]),
        all_days_low_above_S1=base_low_above_S1, bear_days=stay[-1][0],
        bear_high_stays_below_R1=pct(stay[-1][1], stay[-1][0]), all_days_high_below_R1=base_high_below_R1)

    # ---------- B. Central pivot range ----------
    def rel(v, u, tol):
        if abs(v['TC'] - u['TC']) <= tol and abs(v['BC'] - u['BC']) <= tol: return 'Unchanged'
        if v['BC'] > u['TC']: return 'Higher'
        if v['TC'] < u['BC']: return 'Lower'
        if v['TC'] > u['TC'] and v['BC'] < u['BC']: return 'Outside'
        if v['TC'] < u['TC'] and v['BC'] > u['BC']: return 'Inside'
        if v['TC'] > u['TC']: return 'Overlap higher'
        return 'Overlap lower'
    two = defaultdict(list)
    for i in range(1, len(T)):
        x, y = T[i], T[i - 1]
        r = rel(x['lv'], y['lv'], x['O'] * 0.0002)
        two[r].append(x)
    def oc(x): return (x['C'] - x['O']) / x['O'] * 100
    tbl = {}
    for r, xs in two.items():
        k = len(xs)
        tbl[r] = dict(n=k, share=pct(k, n), close_up_vs_prev=pct(sum(x['C'] > x['prev']['C'] for x in xs), k),
                      close_above_open=pct(sum(x['C'] > x['O'] for x in xs), k), avg_open_to_close_pct=mean([oc(x) for x in xs]),
                      trend_day=pct(sum(1 for x in xs if x['td']), k), avg_range_vs_20d=mean([x['rr'] for x in xs]))
    R['B1_two_day_relationship'] = tbl
    R['B1_base'] = dict(close_up_vs_prev=pct(sum(x['C'] > x['prev']['C'] for x in T), n), close_above_open=pct(sum(x['C'] > x['O'] for x in T), n),
                        avg_open_to_close_pct=mean([oc(x) for x in T]), trend_day=base_td)
    # B2 the book's full bullish rule: Higher value + prior close above its CPR + open above today's BC
    def plan(xs, side):
        sel = []
        for x in xs:
            v, p = x['lv'], x['prev']; pv = p.get('lv')
            if not pv: continue
            if side == 1 and p['C'] > pv['TC'] and x['O'] > v['BC']: sel.append(x)
            if side == -1 and p['C'] < pv['BC'] and x['O'] < v['TC']: sel.append(x)
        return sel
    cmp = {}
    for r, side in (('Higher', 1), ('Overlap higher', 1), ('Lower', -1), ('Overlap lower', -1)):
        s = plan(two[r], side); k = len(s)
        # buy-the-dip at CPR: of days that touch the CPR after the open, how many then reach R1 (S1 for shorts)
        dip = hit = 0
        for x in s:
            v = x['lv']; touched = False
            for q in x['b'][1:]:
                if not touched and ((side == 1 and q[3] <= v['TC']) or (side == -1 and q[2] >= v['BC'])):
                    touched = True; dip += 1; continue
                if touched and ((side == 1 and q[2] >= v['R1']) or (side == -1 and q[3] <= v['S1'])):
                    hit += 1; break
        cmp[r] = dict(days=k, close_in_bias_direction_vs_open=pct(sum((x['C'] - x['O']) * side > 0 for x in s), k),
                      close_in_bias_direction_vs_prev=pct(sum((x['C'] - x['prev']['C']) * side > 0 for x in s), k),
                      touched_cpr_then_reached_L1=pct(hit, dip), touched_cpr_days=dip)
    # base rate for the dip test, all days with open above BC that touch the CPR
    dip = hit = 0
    for x in T:
        v = x['lv']
        if x['O'] <= v['BC']: continue
        touched = False
        for q in x['b'][1:]:
            if not touched and q[3] <= v['TC']: touched = True; dip += 1; continue
            if touched and q[2] >= v['R1']: hit += 1; break
    cmp['base_all_opens_above_BC'] = dict(touched_cpr_days=dip, touched_cpr_then_reached_L1=pct(hit, dip))
    R['B2_two_day_with_book_confirmation'] = cmp

    # B3 width forecasting, the book's own histogram thresholds (width % of pivot)
    def wstats(xs):
        k = len(xs)
        if not k: return None
        return dict(n=k, share=pct(k, n), trend_day=pct(sum(1 for x in xs if x['td']), k), avg_range_vs_20d=mean([x['rr'] for x in xs]),
                    touch_L2=pct(sum(x['H'] >= x['lv']['R2'] or x['L'] <= x['lv']['S2'] for x in xs), k),
                    touch_L3=pct(sum(x['H'] >= x['lv']['R3'] or x['L'] <= x['lv']['S3'] for x in xs), k))
    R['B3_width_histogram'] = {'<0.25 trending': wstats([x for x in T if x['lv']['w'] < .25]),
                               '0.25-0.5': wstats([x for x in T if .25 <= x['lv']['w'] < .5]),
                               '0.5-0.75 sideways': wstats([x for x in T if .5 <= x['lv']['w'] < .75]),
                               '>0.75 strongly sideways': wstats([x for x in T if x['lv']['w'] >= .75])}
    R['B3_width_relative'] = {'narrowest 20% of last 20 days': wstats([x for x in T if x['wrel'] <= .2]),
                              'widest 20% of last 20 days': wstats([x for x in T if x['wrel'] >= .8]),
                              'all days': wstats(T)}
    # B4 the conditional version: narrow CPR AND open outside the prior day's range
    def outside_open(x): return x['O'] > x['prev']['H'] or x['O'] < x['prev']['L']
    R['B4_width_with_open_outside_range'] = {
        'narrow (bottom 20%) + open outside range': wstats([x for x in T if x['wrel'] <= .2 and outside_open(x)]),
        'wide (top 20%) + open outside range': wstats([x for x in T if x['wrel'] >= .8 and outside_open(x)]),
        'any width + open outside range': wstats([x for x in T if outside_open(x)]),
        'narrow (bottom 20%) + open inside range': wstats([x for x in T if x['wrel'] <= .2 and not outside_open(x)])}
    # B5 "most trending days occur when the CPR is considerably tighter than the prior day's, especially if the prior was wide"
    ratio = lambda x: x['lv']['w'] / x['prev']['lv']['w'] if x['prev'].get('lv') and x['prev']['lv']['w'] > 0 else None
    R['B5_tighter_than_prior'] = {'less than half prior width, prior in widest 20%': wstats([x for x in T if ratio(x) and ratio(x) < .5 and x['prev'].get('wrel', 0) >= .8]),
                                  'less than half prior width': wstats([x for x in T if ratio(x) and ratio(x) < .5]),
                                  'more than double prior width': wstats([x for x in T if ratio(x) and ratio(x) > 2])}
    # B6 inside / outside value
    R['B6_inside_outside_value'] = {r: wstats(two[r]) for r in ('Inside', 'Outside', 'Unchanged')}
    R['B6_inside_with_open_outside_range'] = wstats([x for x in two['Inside'] if outside_open(x)])
    # B7 alternation: wide today -> narrow tomorrow
    W = [x['wrel'] for x in T]
    nw = [W[i + 1] for i in range(len(W) - 1) if W[i] >= .8]; nn = [W[i + 1] for i in range(len(W) - 1) if W[i] <= .2]
    R['B7_alternation'] = dict(after_wide_next_is_narrow=pct(sum(v <= .2 for v in nw), len(nw)),
                               after_narrow_next_is_wide=pct(sum(v >= .8 for v in nn), len(nn)), base_rate_each=20.0)
    # B8 trailing centrals stop as a daily system
    pos = 0; ent = 0; res = []; eq = 0
    for x in T:
        v = x['lv']
        if pos == 1 and x['C'] < v['BC']: res.append((x['C'] - ent) / ent * 100); pos = 0
        elif pos == -1 and x['C'] > v['TC']: res.append((ent - x['C']) / ent * 100); pos = 0
        if pos == 0:
            if x['C'] > v['TC']: pos, ent = 1, x['C']
            elif x['C'] < v['BC']: pos, ent = -1, x['C']
    longs = []; pos = 0
    for x in T:
        v = x['lv']
        if pos and x['C'] < v['BC']: longs.append((x['C'] - ent) / ent * 100); pos = 0
        elif not pos and x['C'] > v['TC']: pos, ent = 1, x['C']
    R['B8_trailing_centrals'] = dict(long_short=dict(trades=len(res), win=pct(sum(r > 0 for r in res), len(res)), total_pct=round(sum(res), 1), avg_pct=mean(res)),
        long_only=dict(trades=len(longs), win=pct(sum(r > 0 for r in longs), len(longs)), total_pct=round(sum(longs), 1)),
        buy_and_hold_pct=round((T[-1]['C'] / T[0]['O'] - 1) * 100, 1))
    # B9 magnet trade: gap away from the prior close with the CPR between the open and the prior close
    mg = defaultdict(lambda: [0, 0, 0])
    for x in T:
        v, pc = x['lv'], x['prev']['C']; gap = (x['O'] - pc) / pc * 100
        if gap > 0 and x['O'] > v['TC']: side, edge = 1, v['TC']
        elif gap < 0 and x['O'] < v['BC']: side, edge = -1, v['BC']
        else: continue
        size = abs(gap); bucket = '<0.3%' if size < .3 else '0.3-0.7%' if size < .7 else '>0.7%'
        hit60 = any((q[3] <= edge if side == 1 else q[2] >= edge) for q in x['b'][:12])
        hitd = (x['L'] <= edge) if side == 1 else (x['H'] >= edge)
        earn = int(x['d'][5:7]) in (1, 4, 7, 10)
        for key in (f"gap {'up' if side == 1 else 'down'} {bucket}", 'all', 'earnings months' if earn else 'other months'):
            mg[key][0] += 1; mg[key][1] += hit60; mg[key][2] += hitd
    R['B9_magnet'] = {k: dict(n=v[0], reach_cpr_first_hour=pct(v[1], v[0]), reach_cpr_by_close=pct(v[2], v[0])) for k, v in sorted(mg.items())}


    # B10 magnet trade as a trade: fade the gap after the first 5-min bar, stop beyond that bar, target the near CPR edge
    mt = defaultdict(list)
    for x in T:
        v, pc, b = x['lv'], x['prev']['C'], x['b']; gap = (x['O'] - pc) / pc * 100
        if 0 < gap < .7 and x['O'] > v['TC']: side, tgt = -1, v['TC']
        elif -.7 < gap < 0 and x['O'] < v['BC']: side, tgt = 1, v['BC']
        else: continue
        f = b[0]; entry = f[4]; stop = f[2] if side == -1 else f[3]; risk = abs(entry - stop)
        if risk <= 0 or (entry - tgt) * side >= 0: continue
        r = None
        for z in b[1:]:
            if z[0][11:] >= '15:15': r = (z[1] - entry) * side; break
            if (side == -1 and z[2] >= stop) or (side == 1 and z[3] <= stop): r = -risk; break
            if (side == -1 and z[3] <= tgt) or (side == 1 and z[2] >= tgt): r = abs(entry - tgt); break
        if r is None: r = (b[-1][4] - entry) * side
        mt['gap up, fade' if side == -1 else 'gap down, fade'].append(r / risk); mt['all'].append(r / risk)
        mt[('up ' if side == -1 else 'down ') + x['d'][:4]].append(r / risk); mt['risk_pts'].append(risk)
    rk = mt.pop('risk_pts'); R['B10_magnet_trade_pnl'] = {k: summ(v) for k, v in sorted(mt.items())}; R['B10_median_risk_pts'] = st.median(rk)

    # ---------- C. Camarilla ----------
    def cam_trade(x, kind):
        v, b = x['lv'], x['b']; out = []
        for side in (1, -1):
            done = False
            for j in range(1, len(b) - 1):
                if done or b[j][0][11:] >= '15:10': break
                q, nq = b[j], b[j + 1]
                if kind == 'rev':
                    lvl, stop, tgt = (v['L3'], v['L4'], v['H3']) if side == 1 else (v['H3'], v['H4'], v['L3'])
                    sig = (q[3] <= lvl and q[4] > lvl) if side == 1 else (q[2] >= lvl and q[4] < lvl)
                    conf = (nq[4] > q[4] and nq[3] > lvl) if side == 1 else (nq[4] < q[4] and nq[2] < lvl)
                    if not (sig and conf): continue
                    k0 = j + 1; entry = nq[4]
                else:
                    lvl, stop, tgt = (v['H4'], v['H3'], v['H5']) if side == 1 else (v['L4'], v['L3'], v['L5'])
                    if not ((q[4] > lvl) if side == 1 else (q[4] < lvl)): continue
                    if (b[j - 1][4] > lvl) if side == 1 else (b[j - 1][4] < lvl): continue
                    k0 = j; entry = q[4]
                risk = abs(entry - stop)
                if risk <= 0 or (side == 1 and entry >= tgt) or (side == -1 and entry <= tgt): done = True; continue
                r = None
                for z in b[k0 + 1:]:
                    if z[0][11:] >= '15:15': r = (z[1] - entry) * side; break
                    if (side == 1 and z[3] <= stop) or (side == -1 and z[2] >= stop): r = -risk; break
                    if (side == 1 and z[2] >= tgt) or (side == -1 and z[3] <= tgt): r = abs(tgt - entry); break
                if r is None: r = (b[-1][4] - entry) * side
                out.append(r / risk); done = True
        return out
    rev = [r for x in T for r in cam_trade(x, 'rev')]; brk = [r for x in T for r in cam_trade(x, 'brk')]
    R['C1_cam_H3L3_reversal'] = summ(rev); R['C2_cam_H4L4_breakout'] = summ(brk)
    # C3 hidden layers: after a very wide prior day, does price stay inside H3-L3?
    def inside3(xs): return pct(sum(x['H'] < x['lv']['H3'] and x['L'] > x['lv']['L3'] for x in xs), len(xs))
    pr = [x for x in T if x['prev'].get('rr')]
    R['C3_hidden_layers'] = dict(after_wide_prior_day=inside3([x for x in pr if x['prev']['rr'] >= 1.5]),
                                 after_normal_prior_day=inside3([x for x in pr if .7 <= x['prev']['rr'] < 1.5]),
                                 after_quiet_prior_day=inside3([x for x in pr if x['prev']['rr'] < .7]),
                                 note='% of days whose whole range stayed between L3 and H3')

    # ---------- D. Candlestick setups on 15-minute bars ----------
    R['D_candles_15m'] = candles(days[21:])

    # ---------- E. Open in relation to range and value (Ch 4), value area from time at price ----------
    ev = defaultdict(list)
    for x in T:
        va = value_area(x['prev']['b'])
        inr = x['prev']['L'] <= x['O'] <= x['prev']['H']; inv = va[0] <= x['O'] <= va[1]
        ev['in range, in value' if inr and inv else 'in range, out of value' if inr else 'out of range, out of value' if not inv else 'out of range, in value'].append(x)
    R['E_open_vs_range_value'] = {k: wstats(v) for k, v in ev.items()}

    # ---------- F. Weekly pivots (Ch 9) ----------
    wk = defaultdict(list)
    for x in days:
        y, w, _ = date.fromisoformat(x['d']).isocalendar(); wk[(y, w)].append(x)
    W = [dict(H=max(d['H'] for d in v), L=min(d['L'] for d in v), C=v[-1]['C'], O=v[0]['O']) for k, v in sorted(wk.items())]
    rows = []
    for i in range(1, len(W)):
        lv = levels(W[i - 1]); rows.append((lv['w'], (W[i]['H'] - W[i]['L']) / W[i - 1]['C'] * 100, (W[i - 1]['H'] - W[i - 1]['L']) / W[i - 1]['C'] * 100))
    ws = sorted(r[0] for r in rows); lo, hi = ws[len(ws) // 3], ws[2 * len(ws) // 3]
    R['F_weekly_width'] = {'narrow third': dict(weeks=sum(r[0] < lo for r in rows), avg_next_week_range=mean([r[1] for r in rows if r[0] < lo])),
                           'middle third': dict(weeks=sum(lo <= r[0] < hi for r in rows), avg_next_week_range=mean([r[1] for r in rows if lo <= r[0] < hi])),
                           'wide third': dict(weeks=sum(r[0] >= hi for r in rows), avg_next_week_range=mean([r[1] for r in rows if r[0] >= hi]))}

    # ---------- G. Golden pivot zone (Ch 10): a Camarilla level inside the CPR ----------
    gp = {True: [0, 0], False: [0, 0]}
    for x in T:
        v = x['lv']; gz = any(v['BC'] <= v[k] <= v['TC'] for k in ('H3', 'L3'))
        if v['BC'] < x['O'] < v['TC']: continue
        side = 1 if x['O'] > v['TC'] else -1; touched = False
        for q in x['b'][1:]:
            if not touched:
                if (side == 1 and q[3] <= v['TC']) or (side == -1 and q[2] >= v['BC']): touched = True; gp[gz][0] += 1
                continue
            if (side == 1 and q[4] < v['BC']) or (side == -1 and q[4] > v['TC']): break  # zone failed
            if (side == 1 and q[2] >= v['R1']) or (side == -1 and q[3] <= v['S1']): gp[gz][1] += 1; break
    R['G_golden_pivot_zone'] = {('with GPZ' if k else 'without GPZ'): dict(tests=v[0], held_and_reached_L1=pct(v[1], v[0])) for k, v in gp.items()}
    return R

def summ(r):
    if not r: return dict(trades=0)
    w = [x for x in r if x > 0]; l = [x for x in r if x <= 0]
    return dict(trades=len(r), win_pct=pct(len(w), len(r)), avg_R=round(st.mean(r), 3), total_R=round(sum(r), 1),
                avg_win_R=round(st.mean(w), 2) if w else None, avg_loss_R=round(st.mean(l), 2) if l else None)

def value_area(b, frac=0.7):
    lo = min(q[3] for q in b); hi = max(q[2] for q in b); step = (hi - lo) / 60 or 1
    cnt = [0] * 61
    for q in b:
        for k in range(int((q[3] - lo) / step), int((q[2] - lo) / step) + 1): cnt[min(k, 60)] += 1
    poc = max(range(61), key=lambda k: cnt[k]); a = z = poc; tot = sum(cnt); s = cnt[poc]
    while s < frac * tot:
        up = cnt[z + 1] if z < 60 else -1; dn = cnt[a - 1] if a > 0 else -1
        if up >= dn: z += 1; s += up
        else: a -= 1; s += dn
    return lo + a * step, lo + (z + 1) * step

def candles(days):
    bars = []
    for x in days:
        b = x['b']
        for j in range(0, len(b) - 2, 3):
            g = b[j:j + 3]; bars.append((x['d'], g[0][1], max(q[2] for q in g), min(q[3] for q in g), g[-1][4], x.get('lv')))
    fwd = 4  # one hour
    def f(i, s): return (bars[i + fwd][4] - bars[i][4]) * s if i + fwd < len(bars) and bars[i + fwd][0] == bars[i][0] else None
    def near(i, s):
        lv = bars[i][5]
        if not lv: return False
        p = bars[i][3] if s == 1 else bars[i][2]; tol = bars[i][4] * 0.0007
        return any(abs(p - lv[k]) <= tol for k in ('TC', 'BC', 'P', 'R1', 'S1', 'R2', 'S2', 'H3', 'L3', 'H4', 'L4'))
    sig = defaultdict(list)
    for i in range(20, len(bars) - 2):
        d, o, h, l, c, lv = bars[i]; rg = h - l
        if rg <= 0: continue
        avg = st.mean(x[2] - x[3] for x in bars[i - 20:i]); body = abs(c - o)
        sma10 = st.mean(x[4] for x in bars[i - 10:i])
        low10 = l <= min(x[3] for x in bars[i - 10:i]); high10 = h >= max(x[2] for x in bars[i - 10:i])
        # wick reversal: wick >= 2.5x body, close in top 35% (bull)
        lw = min(o, c) - l; uw = h - max(o, c)
        if low10 and lw >= 2.5 * max(body, rg * .02) and (c - l) / rg >= .65: sig['wick reversal'].append((i, 1))
        if high10 and uw >= 2.5 * max(body, rg * .02) and (h - c) / rg >= .65: sig['wick reversal'].append((i, -1))
        # extreme reversal: previous bar about 2x average, body 50-85% of it, this bar opposite colour
        pd, po, ph, pl, pcl, _ = bars[i - 1]; prg = ph - pl
        if prg >= 2 * avg and prg > 0 and .5 <= abs(pcl - po) / prg <= .85:
            if pcl < po and c > o: sig['extreme reversal'].append((i, 1))
            if pcl > po and c < o: sig['extreme reversal'].append((i, -1))
        # outside reversal: engulfing bar 5-25% bigger than average, closes beyond prior extreme
        if 1.05 * avg <= rg:
            if l < pl and c > ph and low10: sig['outside reversal'].append((i, 1))
            if h > ph and c < pl and high10: sig['outside reversal'].append((i, -1))
        # doji reversal: |O-C| <= 10% of range, beyond SMA10, confirmed by a close beyond the doji in the next two bars
        if body <= .1 * rg:
            for k in (1, 2):
                if i + k >= len(bars) or bars[i + k][0] != d: break
                if h < sma10 and bars[i + k][4] > h: sig['doji reversal'].append((i + k, 1)); break
                if l > sma10 and bars[i + k][4] < l: sig['doji reversal'].append((i + k, -1)); break
    base = [f(i, 1) for i in range(len(bars)) if f(i, 1) is not None]
    out = {'baseline_all_bars': dict(n=len(base), up_pct=pct(sum(v > 0 for v in base), len(base)), avg_pts=mean(base))}
    for k, v in sig.items():
        r = [f(i, s) for i, s in v if f(i, s) is not None]; rl = [f(i, s) for i, s in v if f(i, s) is not None and near(i, s)]
        out[k] = dict(signals=len(r), right_direction_pct=pct(sum(x > 0 for x in r), len(r)), avg_pts=mean(r),
                      at_pivot_level=dict(signals=len(rl), right_direction_pct=pct(sum(x > 0 for x in rl), len(rl)), avg_pts=mean(rl)))
    return out

if __name__ == '__main__':
    res = {nm: run(nm) for nm in D}
    json.dump(res, open('/home/claude/work/pb_results.json', 'w'), indent=1)
    print(json.dumps(res, indent=1))
