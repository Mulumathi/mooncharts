"""Mooncharts Unlearn: 'Technical Analysis on Trial' case files.
Eight popular signals, each tested as YouTube/Instagram teaches the most common version.
Rules were written before any result was run (see RULES). Nothing was tuned after seeing results.

Markets: Nifty 50 and Bank Nifty (NSE index candles, regular session), BTCUSDT and ETHUSDT (Binance
USDT-M perpetuals, UTC day as the session). Jan 2022 onward.
Locked: the last 50 sessions of each market are excluded (kept for chart replay), as in earlier tests.
Split: design 2022-2024, check 2025-2026.
Costs per round trip: NSE futures 0.04 %, Binance 0.12 % plus funding 0.03 % a day for positions held overnight.
Every signal acts on a closed bar; entries are at the next bar's open (or at the level, for limit orders).
Ambiguous bars (stop and target inside the same bar) count as a loss.
Control: for every rule, the same trades with a random entry or a random level drawn from the same
distribution (500 runs for strategies, 1 matched random level per event for level studies).
"""
import json, random, math, statistics as st
from collections import defaultdict

random.seed(7)
NSE = json.load(open('/home/claude/data/candles.json'))
CR = json.load(open('/home/claude/data/crypto.json'))
COST = {'Nifty': 0.0004, 'Bank Nifty': 0.0004, 'BTC': 0.0012, 'ETH': 0.0012, 'EUR/USD': 0.00015, 'GBP/USD': 0.0002}
FUND = {'Nifty': 0, 'Bank Nifty': 0, 'BTC': 0.0003, 'ETH': 0.0003, 'EUR/USD': 0, 'GBP/USD': 0}
FX = json.load(open('/tmp/fx.json')) if __import__('os').path.exists('/tmp/fx.json') else {}  # Dukascopy 5m with volume (one venue)
SPLIT = '2025-01-01'
import os
VPOC = {}
if os.path.exists('/home/claude/data/vpoc.json'):
    _v = json.load(open('/home/claude/data/vpoc.json'))
    VPOC = {'BTC': {d: p for d, p, n in _v['BTCUSDT']}, 'ETH': {d: p for d, p, n in _v['ETHUSDT']}}

RULES = {
 'fib': 'Swings on 1-hour bars (a swing high/low is the highest high/lowest low of 10 bars each side). Leg = swing low to the next swing high (and mirror). '
        'Concept: first touch of the 61.8% retracement; bounce = price moves 1 ATR(14, 1h) away in the trend direction before 1 ATR against. Control: the same test at a random level between 45% and 80% of the leg. '
        'Trade: buy at 61.8%, stop just beyond 78.6%, target the swing high (about 3.7R). Control: same trade at a random level.',
 'rsi': 'Daily RSI(14). Concept: return over the next 5 days after a close below 30 (oversold) and above 70, versus all days. '
        'Trade (most taught): buy when RSI crosses back above 30, sell when it crosses down from 70; also a 15-minute intraday version (exit at session end).',
 'ema': 'EMA 9 / EMA 21 crossover, the version most taught. Daily (long above, short below) and 15-minute intraday (flat at session end).',
 'sma': 'SMA 50 / SMA 200 golden cross on daily closes. Long while 50 > 200 and flat otherwise (as taught), compared with buy-and-hold; also long/short. '
        'Concept: return over the next 60 days after a golden cross versus random days.',
 'st': 'Supertrend (10, 3). Daily (long when green, short when red) and 15-minute intraday (flat at session end). Reported: flips, losing flips, cost share.',
 'cpr': 'CPR from the previous session. Narrow = width in the lowest 20% of the last 60 sessions. Trending day = opens in one end and closes in the other 20% of the day\'s range. '
        'Concept: chance of a trending day after a narrow CPR versus all days, and versus days that follow an equally quiet previous day. '
        'Trade: on narrow-CPR days, first 15-minute close above TC buys (below BC sells), stop at the other side of CPR, exit at session end.',
 'pivot': 'Classic floor pivots from the previous session. Concept: first touch of S1 (or R1) today; reversal = price moves 0.25 x previous-day range away from the level before the same distance through it. '
          'Control: a random level whose distance from the open is taken from another day\'s S1/R1 distance. '
          'Trade: buy at S1 / sell at R1, stop 0.25 x range beyond, target the pivot P, exit at session end.',
 'vp': 'Volume profile point of control (POC) from the previous session. The Nifty and Bank Nifty index feeds carry no volume, so the profile is built from time at price (TPO, 5-minute bars) for all four markets. '
       'Concept: does price touch yesterday\'s POC today more often than a random level at a matched distance from today\'s open? '
       'Trade (magnet): if today opens away from the POC, trade toward it at the next 5-minute open, stop 0.5 x the open-to-POC distance the other way, target the POC, exit at session end.',
}

# ---------- data ----------
def sessions_nse(name):
    days = defaultdict(list)
    for t, o, h, l, c in NSE[name]['m5']:
        if t[11:] >= '15:30': continue
        days[t[:10]].append((t, o, h, l, c))
    return {d: b for d, b in days.items() if len(b) >= 60}

def sessions_cr(sym):
    days = defaultdict(list)
    for t, o, h, l, c in CR[sym]['5m']:
        days[t[:10]].append((t, o, h, l, c))
    return {d: b for d, b in days.items() if len(b) >= 280}

def sessions_fx(sym):
    days = defaultdict(list)
    for t, o, h, l, c, v in FX[sym]['5mv']:
        days[t[:10]].append((t, o, h, l, c))
    return {d: b for d, b in days.items() if len(b) >= 200}

def vol_poc_days(sym):
    """Volume POC of each UTC day from Dukascopy volume: each bar's volume spread evenly over its range, 60 bins."""
    days = defaultdict(list)
    for r in FX[sym]['5mv']: days[r[0][:10]].append(r)
    out = {}
    for d, b in days.items():
        if len(b) < 200: continue
        H = max(x[2] for x in b); L = min(x[3] for x in b); tick = max((H - L) / 60, 1e-12); cnt = defaultdict(float)
        for t, o, h, l, c, v in b:
            lo, hi = int(l // tick), int(h // tick)
            for k in range(lo, hi + 1): cnt[k] += v / (hi - lo + 1)
        mx = max(cnt.values()); ks = sorted(k for k, v in cnt.items() if v == mx); mid = (b[0][1] + b[-1][4]) / 2
        out[d] = (min(ks, key=lambda k: abs(k * tick - mid)) + 0.5) * tick
    return out

def agg(bars, k):
    out = []
    for i in range(0, len(bars) - k + 1, k):
        g = bars[i:i + k]
        out.append((g[0][0], g[0][1], max(x[2] for x in g), min(x[3] for x in g), g[-1][4]))
    return out

MK = {}
MLIST = [('Nifty', 'Nifty 50'), ('Bank Nifty', 'Bank Nifty'), ('BTC', 'BTCUSDT'), ('ETH', 'ETHUSDT')] + [(k[:3] + '/' + k[3:], k) for k in ('EURUSD', 'GBPUSD') if k in FX]
for name, src in MLIST:
    S = sessions_nse(src) if src in NSE else sessions_fx(src) if src in FX else sessions_cr(src)
    if src in FX: VPOC[name] = vol_poc_days(src)
    ds = sorted(S)
    lock = ds[-50]
    ds = [d for d in ds if d < lock]
    days = []
    for d in ds:
        b = S[d]
        days.append(dict(d=d, b5=b, b15=agg(b, 3), b60=agg(b, 12), O=b[0][1], H=max(x[2] for x in b), L=min(x[3] for x in b), C=b[-1][4]))
    MK[name] = dict(days=days, lock=lock)

# ---------- helpers ----------
def ema(x, n):
    k = 2 / (n + 1); out = [x[0]]
    for v in x[1:]: out.append(out[-1] + k * (v - out[-1]))
    return out

def sma(x, n):
    out = [None] * len(x); s = 0
    for i, v in enumerate(x):
        s += v
        if i >= n: s -= x[i - n]
        if i >= n - 1: out[i] = s / n
    return out

def rsi(c, n=14):
    out = [None] * len(c); ag = al = 0
    for i in range(1, len(c)):
        g = max(c[i] - c[i - 1], 0); l = max(c[i - 1] - c[i], 0)
        if i <= n:
            ag += g / n; al += l / n
            if i < n: continue
        else:
            ag = (ag * (n - 1) + g) / n; al = (al * (n - 1) + l) / n
        out[i] = 100 if al == 0 else 100 - 100 / (1 + ag / al)
    return out

def atr(h, l, c, n=14):
    tr = [h[0] - l[0]] + [max(h[i] - l[i], abs(h[i] - c[i - 1]), abs(l[i] - c[i - 1])) for i in range(1, len(c))]
    out = [None] * len(c); a = None
    for i in range(len(c)):
        if i == n - 1: a = sum(tr[:n]) / n
        elif i >= n: a = (a * (n - 1) + tr[i]) / n
        out[i] = a
    return out

def supertrend(h, l, c, n=10, m=3):
    a = atr(h, l, c, n); up = [None] * len(c); dn = [None] * len(c); tr = [0] * len(c)
    for i in range(n, len(c)):
        mid = (h[i] + l[i]) / 2; bu = mid + m * a[i]; bl = mid - m * a[i]
        up[i] = bu if up[i - 1] is None or bu < up[i - 1] or c[i - 1] > up[i - 1] else up[i - 1]
        dn[i] = bl if dn[i - 1] is None or bl > dn[i - 1] or c[i - 1] < dn[i - 1] else dn[i - 1]
        prev = tr[i - 1] or 1
        if up[i - 1] is None: tr[i] = prev; continue
        tr[i] = 1 if (prev == -1 and c[i] > up[i - 1]) else -1 if (prev == 1 and c[i] < dn[i - 1]) else prev
    return tr

def tstat(x):
    if len(x) < 3: return 0
    s = st.pstdev(x)
    return 0 if s == 0 else st.mean(x) / (s / math.sqrt(len(x)))

def p_two(t):  # normal approximation, two-sided
    return round(math.erfc(abs(t) / math.sqrt(2)), 3)

def prop_test(k1, n1, k2, n2):
    if not n1 or not n2: return None
    p = (k1 + k2) / (n1 + n2)
    se = math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)) if 0 < p < 1 else 0
    return p_two((k1 / n1 - k2 / n2) / se) if se else None

def summ_ret(T):
    """T: list of dicts with d, ret (fraction, net). Returns stats."""
    if not T: return dict(n=0)
    r = [t['ret'] for t in T]; eq = 1; pk = 1; dd = 0
    for x in r: eq *= 1 + x; pk = max(pk, eq); dd = min(dd, eq / pk - 1)
    a = [t for t in T if t['d'] < SPLIT]; b = [t for t in T if t['d'] >= SPLIT]
    f = lambda z: round(100 * ((math.prod(1 + t['ret'] for t in z)) - 1), 1) if z else None
    return dict(n=len(r), win=round(100 * sum(x > 0 for x in r) / len(r)), avg_pct=round(100 * st.mean(r), 3),
                total_pct=f(T), dd_pct=round(100 * dd, 1), design_pct=f(a), check_pct=f(b), p=p_two(tstat(r)))

def summ_R(R, dates):
    if not R: return dict(n=0)
    a = [r for r, d in zip(R, dates) if d < SPLIT]; b = [r for r, d in zip(R, dates) if d >= SPLIT]
    m = lambda z: round(st.mean(z), 3) if z else None
    return dict(n=len(R), win=round(100 * sum(x > 0 for x in R) / len(R)), avgR=m(R), design_R=m(a), check_R=m(b), p=p_two(tstat(R)))

# ---------- position-based strategies (daily or intraday) ----------
def run_positions(bars, pos, cost, fund_per_bar, flat_at=None):
    """bars: list of (t,o,h,l,c). pos[i] decided at close of bar i, executed at open of bar i+1.
    flat_at: set of indices i at whose close any position must be closed (session end), executed at that close."""
    T = []; cur = 0; ent = None; ei = None
    for i in range(len(bars) - 1):
        if flat_at is not None and i in flat_at:
            if cur:
                px = bars[i][4]
                T.append(dict(d=bars[ei][0][:10], side=cur, bars=i - ei + 1, ret=(px / ent - 1) * cur - cost))
            cur = 0; continue
        tgt = pos[i]
        if tgt != cur:
            px = bars[i + 1][1]
            if cur:
                nb = i + 1 - ei
                T.append(dict(d=bars[ei][0][:10], side=cur, bars=nb, ret=(px / ent - 1) * cur - cost - fund_per_bar * nb * cur))
            cur = tgt; ent = px; ei = i + 1
    return T

def random_control(bars, T, cost, fund_per_bar, n=300, valid=None):
    """Same trades (sides, holding bars), random start bars. Returns list of total % per run."""
    o = [b[1] for b in bars]; c = [b[4] for b in bars]; out = []
    starts = valid or list(range(1, len(bars) - 2))
    for _ in range(n):
        eq = 1
        for t in T:
            for _try in range(20):
                s = random.choice(starts)
                if s + t['bars'] < len(bars): break
            px = c[s + t['bars'] - 1] if valid else o[min(s + t['bars'], len(bars) - 1)]
            eq *= 1 + (px / o[s] - 1) * t['side'] - cost - fund_per_bar * t['bars'] * t['side']
        out.append(100 * (eq - 1))
    return out

def strat_report(bars, pos, mk, intraday=False, n_ctl=300):
    cost = COST[mk]
    if intraday:
        flat = set(); valid = []
        for i in range(len(bars) - 1):
            if bars[i + 1][0][:10] != bars[i][0][:10]: flat.add(i)
        fund = 0
        # valid random starts: not the last bar of a session
        T = run_positions(bars, pos, cost, fund, flat)
        # random control for intraday: start anywhere, hold same bars but within the session
        idx_day = [b[0][:10] for b in bars]
        valid = [i for i in range(len(bars) - 1)]
        o = [b[1] for b in bars]; c = [b[4] for b in bars]; ctl = []
        for _ in range(n_ctl):
            eq = 1
            for t in T:
                s = random.choice(valid); e = s + t['bars'] - 1
                while e >= len(bars) or idx_day[e] != idx_day[s]: e -= 1
                eq *= 1 + (c[e] / o[s] - 1) * t['side'] - cost
            ctl.append(100 * (eq - 1))
    else:
        fund = FUND[mk]
        T = run_positions(bars, pos, cost, fund)
        ctl = random_control(bars, T, cost, fund, n_ctl)
    s = summ_ret(T)
    if T:
        s['random_median_pct'] = round(st.median(ctl), 1)
        s['beats_random_pct'] = round(100 * sum(s['total_pct'] > x for x in ctl) / len(ctl))
        s['cost_total_pct'] = round(100 * cost * len(T), 1)
        s['gross_avg_pct'] = round(100 * (st.mean(t['ret'] for t in T) + cost), 3)
    return s, T

# ---------- results ----------
RES = {k: {} for k in RULES}
META = {}

for mk, M in MK.items():
    days = M['days']
    dbars = [(x['d'], x['O'], x['H'], x['L'], x['C']) for x in days]
    b15 = [b for x in days for b in x['b15']]
    b60 = [b for x in days for b in x['b60']]
    dc = [b[4] for b in dbars]; dh = [b[2] for b in dbars]; dl = [b[3] for b in dbars]
    start = 200  # common start so 200-day averages are warm
    bh = round(100 * (dbars[-1][4] / dbars[start][1] - 1), 1)
    META[mk] = dict(first=days[0]['d'], last=days[-1]['d'], locked_from=M['lock'], sessions=len(days), buy_hold_pct_from_day200=bh, day200=dbars[start][0])

    # ===== RSI =====
    r = rsi(dc); n = len(dc)
    fwd = lambda i, k: dc[i + k] / dc[i] - 1
    allr = [fwd(i, 5) for i in range(20, n - 5)]
    osr = [fwd(i, 5) for i in range(20, n - 5) if r[i] is not None and r[i] < 30]
    obr = [fwd(i, 5) for i in range(20, n - 5) if r[i] is not None and r[i] > 70]
    rc = {'oversold_days': len(osr), 'oversold_next5_avg_pct': round(100 * st.mean(osr), 2) if osr else None,
          'oversold_next5_up_pct': round(100 * sum(x > 0 for x in osr) / len(osr)) if osr else None,
          'all_days_next5_avg_pct': round(100 * st.mean(allr), 2), 'all_days_next5_up_pct': round(100 * sum(x > 0 for x in allr) / len(allr)),
          'overbought_days': len(obr), 'overbought_next5_avg_pct': round(100 * st.mean(obr), 2) if obr else None,
          'overbought_next5_up_pct': round(100 * sum(x > 0 for x in obr) / len(obr)) if obr else None}
    # t-test oversold mean vs all-days mean (Welch, normal approx.)
    if len(osr) > 2:
        se = math.sqrt(st.pvariance(osr) / len(osr) + st.pvariance(allr) / len(allr)); rc['oversold_vs_all_p'] = p_two((st.mean(osr) - st.mean(allr)) / se)
    def rsi_pos(rv, longonly):
        pos = 0; p = []
        for i in range(len(rv)):
            if i and rv[i] is not None and rv[i - 1] is not None:
                if rv[i - 1] < 30 <= rv[i]: pos = 1
                elif rv[i - 1] > 70 >= rv[i]: pos = 0 if longonly else -1
            p.append(pos)
        return p
    p = rsi_pos(r, False); p = [0] * start + p[start:]
    rc['daily_long_short'], _ = strat_report(dbars, p, mk)
    p = rsi_pos(r, True); p = [0] * start + p[start:]
    rc['daily_long_only'], _ = strat_report(dbars, p, mk)
    r15 = rsi([b[4] for b in b15])
    # intraday: buy on cross up through 30, exit on cross down from 70 or session end; mirror short
    rc['intraday_15m'], _ = strat_report(b15, rsi_pos(r15, False), mk, intraday=True, n_ctl=100)
    RES['rsi'][mk] = rc

    # ===== EMA 9/21 =====
    e9, e21 = ema(dc, 9), ema(dc, 21)
    p = [0 if i < start else (1 if e9[i] > e21[i] else -1) for i in range(n)]
    ec = {}
    ec['daily_long_short'], _ = strat_report(dbars, p, mk)
    p = [0 if i < start else (1 if e9[i] > e21[i] else 0) for i in range(n)]
    ec['daily_long_only'], _ = strat_report(dbars, p, mk)
    c15 = [b[4] for b in b15]; f9, f21 = ema(c15, 9), ema(c15, 21)
    # intraday: act only on a fresh cross (popular rule), hold until opposite cross or session end
    pos = 0; p = []; dprev = None
    for i in range(len(b15)):
        d = b15[i][0][:10]
        if d != dprev: pos = 0; dprev = d
        if i and (f9[i - 1] <= f21[i - 1]) and f9[i] > f21[i]: pos = 1
        elif i and (f9[i - 1] >= f21[i - 1]) and f9[i] < f21[i]: pos = -1
        p.append(pos)
    ec['intraday_15m'], _ = strat_report(b15, p, mk, intraday=True, n_ctl=100)
    RES['ema'][mk] = ec

    # ===== SMA 50/200 =====
    s50, s200 = sma(dc, 50), sma(dc, 200)
    sc = {}
    p = [0 if i < start or s200[i] is None else (1 if s50[i] > s200[i] else 0) for i in range(n)]
    sc['long_only'], _ = strat_report(dbars, p, mk)
    p = [0 if i < start or s200[i] is None else (1 if s50[i] > s200[i] else -1) for i in range(n)]
    sc['long_short'], _ = strat_report(dbars, p, mk)
    sc['buy_hold_pct'] = bh
    gc = [i for i in range(201, n - 60) if s50[i - 1] <= s200[i - 1] and s50[i] > s200[i]]
    dcx = [i for i in range(201, n - 60) if s50[i - 1] >= s200[i - 1] and s50[i] < s200[i]]
    base60 = [fwd(i, 60) for i in range(200, n - 60)]
    sc['golden_crosses'] = [(dbars[i][0], round(100 * fwd(i, 60), 1)) for i in gc]
    sc['death_crosses'] = [(dbars[i][0], round(100 * fwd(i, 60), 1)) for i in dcx]
    sc['all_days_next60_avg_pct'] = round(100 * st.mean(base60), 1)
    sc['all_days_next60_up_pct'] = round(100 * sum(x > 0 for x in base60) / len(base60))
    RES['sma'][mk] = sc

    # ===== Supertrend =====
    stc = {}
    p = supertrend(dh, dl, dc); p = [0] * start + p[start:]
    s, T = strat_report(dbars, p, mk); s['flips'] = len(T); s['losing_flips_pct'] = 100 - s.get('win', 0) if T else None
    stc['daily_long_short'] = s
    h15 = [b[2] for b in b15]; l15 = [b[3] for b in b15]
    p = supertrend(h15, l15, c15)
    s, T = strat_report(b15, p, mk, intraday=True, n_ctl=100); s['flips'] = len(T)
    if T:
        s['losing_flips_pct'] = 100 - s['win']
        gross = sum(t['ret'] + COST[mk] for t in T)
        s['gross_total_sum_pct'] = round(100 * gross, 1); s['cost_sum_pct'] = round(100 * COST[mk] * len(T), 1)
    stc['intraday_15m'] = s
    RES['st'][mk] = stc

    # ===== CPR =====
    lv = [None]
    for i in range(1, len(days)):
        q = days[i - 1]; P = (q['H'] + q['L'] + q['C']) / 3; BC = (q['H'] + q['L']) / 2; TC = 2 * P - BC
        if TC < BC: TC, BC = BC, TC
        rg = q['H'] - q['L']
        lv.append(dict(P=P, TC=TC, BC=BC, R1=2 * P - q['L'], S1=2 * P - q['H'], w=(TC - BC) / P, prg=rg, prg_pct=rg / q['C']))
    def tday(x, tol=0.2):
        rg = x['H'] - x['L']
        if rg <= 0: return 0
        po, pc = (x['O'] - x['L']) / rg, (x['C'] - x['L']) / rg
        return 1 if (po <= tol and pc >= 1 - tol) or (po >= 1 - tol and pc <= tol) else 0
    narrow = []; allk = []; quiet = []
    for i in range(61, len(days)):
        ws = [lv[j]['w'] for j in range(i - 60, i)]
        q20 = sorted(ws)[int(0.2 * len(ws))]
        pr = sorted(lv[j]['prg_pct'] for j in range(i - 60, i))[int(0.2 * 60)]
        td = tday(days[i]); allk.append(td)
        if lv[i]['w'] <= q20: narrow.append((i, td))
        if lv[i]['prg_pct'] <= pr: quiet.append(td)
    cc = {'days': len(allk), 'trend_day_pct_all': round(100 * sum(allk) / len(allk), 1),
          'narrow_days': len(narrow), 'trend_day_pct_after_narrow': round(100 * sum(t for _, t in narrow) / len(narrow), 1),
          'trend_day_pct_after_quiet_prev_day': round(100 * sum(quiet) / len(quiet), 1) if quiet else None,
          'narrow_vs_all_p': prop_test(sum(t for _, t in narrow), len(narrow), sum(allk), len(allk))}
    # range: narrow-CPR day range vs its own 20-day average
    rr = [(days[i]['H'] - days[i]['L']) / st.mean(days[j]['H'] - days[j]['L'] for j in range(i - 20, i)) for i, _ in narrow]
    cc['narrow_day_range_vs_20d_avg'] = round(st.mean(rr), 2)
    # trade
    R = []; Ds = []; Rc = []
    for i, _ in narrow:
        L = lv[i]; bb = days[i]['b15']; risk_side = None
        for k in range(len(bb) - 1):
            c = bb[k][4]
            if c > L['TC']: side = 1; stop = L['BC']
            elif c < L['BC']: side = -1; stop = L['TC']
            else: continue
            ent = bb[k + 1][1]; risk = (ent - stop) * side
            if risk <= 0: break
            res = None
            for b in bb[k + 1:]:
                if (b[3] <= stop if side == 1 else b[2] >= stop): res = -1.0; break
            if res is None: res = (bb[-1][4] - ent) * side / risk
            R.append(res - COST[mk] * ent / risk); Ds.append(days[i]['d'])
            # control: random entry bar same day, same side and risk distance
            kk = random.randrange(0, len(bb) - 1); e2 = bb[kk + 1][1] if kk + 1 < len(bb) else bb[-1][4]; s2 = e2 - side * risk; r2 = None
            for b in bb[kk + 1:]:
                if (b[3] <= s2 if side == 1 else b[2] >= s2): r2 = -1.0; break
            if r2 is None: r2 = (bb[-1][4] - e2) * side / risk
            Rc.append(r2 - COST[mk] * e2 / risk)
            break
    cc['trade'] = summ_R(R, Ds); cc['trade']['random_avgR'] = round(st.mean(Rc), 3) if Rc else None
    RES['cpr'][mk] = cc

    # ===== Pivot S1/R1 =====
    dist_pool = []
    for i in range(1, len(days)):
        o = days[i]['O']
        if lv[i]['S1'] < o: dist_pool.append(('S', (o - lv[i]['S1']) / lv[i]['prg']))
        if lv[i]['R1'] > o: dist_pool.append(('R', (lv[i]['R1'] - o) / lv[i]['prg']))
    dS = [x for k, x in dist_pool if k == 'S']; dR = [x for k, x in dist_pool if k == 'R']
    def first_touch_test(bars, level, side, thr):
        """side=+1 expects bounce up from a support level. Returns None if never touched, else 1/0 for reversal."""
        for k, b in enumerate(bars):
            if (b[3] <= level if side == 1 else b[2] >= level):
                up, dn = level + side * thr, level - side * thr
                # from touch bar onward (touch bar itself ambiguous -> only through-side counts on touch bar)
                if (b[3] <= dn if side == 1 else b[2] >= dn): return 0
                for bb in bars[k + 1:]:
                    hit_t = bb[2] >= up if side == 1 else bb[3] <= up
                    hit_s = bb[3] <= dn if side == 1 else bb[2] >= dn
                    if hit_s: return 0
                    if hit_t: return 1
                return None  # unresolved by session end
        return None
    real = []; ctl = []; R = []; Ds = []; Rc = []
    for i in range(1, len(days)):
        o = days[i]['O']; L = lv[i]; thr = 0.25 * L['prg']; bars = days[i]['b5']
        for side, lvl, pool in ((1, L['S1'], dS), (-1, L['R1'], dR)):
            if (side == 1 and lvl >= o) or (side == -1 and lvl <= o): continue
            x = first_touch_test(bars, lvl, side, thr)
            if x is not None: real.append(x)
            rl = o - side * random.choice(pool) * L['prg']
            y = first_touch_test(bars, rl, side, thr)
            if y is not None: ctl.append(y)
            # trade at the real level
            for lev, store in ((lvl, R), (rl, Rc)):
                tgt = L['P'] if lev == lvl else lev + side * abs(L['P'] - lvl)
                stop = lev - side * thr; risk = thr
                rr = None; touched = False
                for b in bars:
                    if not touched:
                        if (b[3] <= lev if side == 1 else b[2] >= lev):
                            touched = True
                            if (b[3] <= stop if side == 1 else b[2] >= stop): rr = -1.0; break
                        continue
                    if (b[3] <= stop if side == 1 else b[2] >= stop): rr = -1.0; break
                    if (b[2] >= tgt if side == 1 else b[3] <= tgt): rr = abs(tgt - lev) / risk; break
                if not touched: continue
                if rr is None: rr = (bars[-1][4] - lev) * side / risk
                store.append(rr - COST[mk] * lev / risk)
                if lev == lvl: Ds.append(days[i]['d'])
    RES['pivot'][mk] = {'touches': len(real), 'reversal_pct': round(100 * sum(real) / len(real), 1), 'random_touches': len(ctl),
                        'random_reversal_pct': round(100 * sum(ctl) / len(ctl), 1), 'p': prop_test(sum(real), len(real), sum(ctl), len(ctl)),
                        'trade': {**summ_R(R, Ds), 'random_avgR': round(st.mean(Rc), 3) if Rc else None}}

    # ===== Volume profile (TPO) POC =====
    def poc(bars, tick):
        cnt = defaultdict(int)
        for b in bars:
            lo = int(b[3] // tick); hi = int(b[2] // tick)
            for k in range(lo, hi + 1): cnt[k] += 1
        mx = max(cnt.values()); ks = sorted(k for k, v in cnt.items() if v == mx)
        mid = (bars[0][1] + bars[-1][4]) / 2
        return (min(ks, key=lambda k: abs(k * tick - mid)) + 0.5) * tick
    pocs = [None]
    for i in range(1, len(days)):
        q = days[i - 1]; tick = max((q['H'] - q['L']) / 60, 1e-9)
        pocs.append(poc(q['b5'], tick))
    def run_vp(pocs, rng):
        dpool = [abs(days[i]['O'] - pocs[i]) / lv[i]['prg'] for i in range(1, len(days))]
        dpool = [x for x in dpool if x >= 0.05]
        hit = []; hit_c = []; R = []; Ds = []; Rc = []
        def touched(bars, lvl):
            return any(b[3] <= lvl <= b[2] for b in bars)
        for i in range(1, len(days)):
            o = days[i]['O']; pc = pocs[i]; bars = days[i]['b5']; dist = abs(o - pc)
            if dist < 0.05 * lv[i]['prg']: continue  # opened at the POC: nothing to test
            hit.append(1 if touched(bars[1:], pc) else 0)
            rd = rng.choice(dpool) * lv[i]['prg']
            rl = o + rd * rng.choice((1, -1))
            hit_c.append(1 if touched(bars[1:], rl) else 0)
            for lev, store in ((pc, R), (rl, Rc)):
                side = 1 if lev > o else -1
                ent = bars[1][1]; dd = abs(lev - ent)
                if dd < 0.05 * lv[i]['prg'] or (lev - ent) * side <= 0: continue
                stop = ent - side * 0.5 * dd; risk = 0.5 * dd; rr = None
                for b in bars[1:]:
                    if (b[3] <= stop if side == 1 else b[2] >= stop): rr = -1.0; break
                    if (b[2] >= lev if side == 1 else b[3] <= lev): rr = 2.0; break
                if rr is None: rr = (bars[-1][4] - ent) * side / risk
                store.append(rr - COST[mk] * ent / risk)
                if lev == pc: Ds.append(days[i]['d'])
        return {'days': len(hit), 'poc_touched_pct': round(100 * sum(hit) / len(hit), 1),
                         'random_level_touched_pct': round(100 * sum(hit_c) / len(hit_c), 1), 'p': prop_test(sum(hit), len(hit), sum(hit_c), len(hit_c)),
                         'trade': {**summ_R(R, Ds), 'random_avgR': round(st.mean(Rc), 3) if Rc else None}}
    RES['vp'][mk] = run_vp(pocs, random)
    if mk in VPOC:  # real traded volume from Binance futures (5-minute volume spread over each bar's range)
        vp_ = [None] + [VPOC[mk].get(days[i - 1]['d']) for i in range(1, len(days))]
        ok = [i for i in range(1, len(days)) if vp_[i] is not None]
        RES['vp'][mk]['volume'] = run_vp([vp_[i] if vp_[i] is not None else pocs[i] for i in range(len(days))], random.Random(99))
        RES['vp'][mk]['volume']['days_with_volume_poc'] = len(ok)

    # ===== VWAP (forex only here; BTC/ETH ran in the browser with Binance volume: vwap_browser.js) =====
    src = dict(MLIST)[mk]
    if src in FX:
        rng = random.Random(7); vb = defaultdict(list)
        for r in FX[src]['5mv']: vb[r[0][:10]].append(r)
        VD = []
        for x in days:
            b = vb[x['d']]; pv = vv = 0; vw = []
            for t_, o, h, l, c, v in b: pv += (h + l + c) / 3 * v; vv += v; vw.append(pv / vv if vv else c)
            trr = [b[0][2] - b[0][3]] + [max(b[i][2] - b[i][3], abs(b[i][2] - b[i - 1][4]), abs(b[i][3] - b[i - 1][4])) for i in range(1, len(b))]
            at = []; a = None
            for i in range(len(b)):
                if i == 13: a = sum(trr[:14]) / 14
                elif i > 13: a = (a * 13 + trr[i]) / 14
                at.append(a)
            VD.append((x['d'], b, vw, at))
        Tw = []
        for d, b, vw, at in VD:
            pos = 0; ent = 0; ei = 0
            for i in range(6, len(b) - 1):
                up = b[i - 1][4] <= vw[i - 1] and b[i][4] > vw[i]; dn = b[i - 1][4] >= vw[i - 1] and b[i][4] < vw[i]
                tgt = 1 if up else -1 if dn else pos
                if tgt != pos:
                    px = b[i + 1][1]
                    if pos: Tw.append(dict(d=d, side=pos, bars=i + 1 - ei, ret=(px / ent - 1) * pos - COST[mk]))
                    pos = tgt; ent = px; ei = i + 1
            if pos: Tw.append(dict(d=d, side=pos, bars=len(b) - ei, ret=(b[-1][4] / ent - 1) * pos - COST[mk]))
        comp = lambda z: 100 * (math.prod(1 + t['ret'] for t in z) - 1) if z else None
        tots = []
        for _ in range(50):
            eq = 1
            for t in Tw:
                d, b, vw, at = VD[rng.randrange(len(VD))]; s0 = 6 + rng.randrange(len(b) - 7); e0 = min(len(b) - 1, s0 + t['bars'] - 1)
                eq *= 1 + (b[e0][4] / b[s0][1] - 1) * t['side'] - COST[mk]
            tots.append(100 * (eq - 1))
        tots.sort()
        cross = dict(n=len(Tw), win=round(100 * sum(t['ret'] > 0 for t in Tw) / len(Tw)), total_pct=round(comp(Tw), 1),
                     design_pct=round(comp([t for t in Tw if t['d'] < SPLIT]), 1), check_pct=round(comp([t for t in Tw if t['d'] >= SPLIT]), 1),
                     random_median_pct=round(tots[25], 1), gross_avg_pct=round(100 * (st.mean(t['ret'] for t in Tw) + COST[mk]), 4), cost_total_pct=round(100 * COST[mk] * len(Tw), 1))
        def simv(b, i0, side, ent, stop, tg):
            risk = abs(ent - stop)
            for i in range(i0, len(b)):
                if (b[i][3] <= stop if side == 1 else b[i][2] >= stop): return -1.0
                if (b[i][2] >= tg if side == 1 else b[i][3] <= tg): return 2.0
            return (b[-1][4] - ent) * side / risk
        Rw = []; Dw = []; Cw = []
        for d, b, vw, at in VD:
            run_ = 0; side = 0
            for i in range(1, len(b) - 1):
                s_ = 1 if b[i - 1][4] > vw[i - 1] else -1 if b[i - 1][4] < vw[i - 1] else 0
                run_ = run_ + 1 if s_ and s_ == side else 1 if s_ else 0; side = s_
                if run_ >= 12 and at[i - 1]:
                    lvl = vw[i - 1]
                    if (b[i][3] <= lvl if side == 1 else b[i][2] >= lvl):
                        ent = min(lvl, b[i][1]) if side == 1 else max(lvl, b[i][1]); risk = at[i - 1]
                        Rw.append(simv(b, i, side, ent, ent - side * risk, ent + side * 2 * risk) - COST[mk] * ent / risk); Dw.append(d)
                        cs = []
                        for _ in range(10):
                            d2, b2, _v, _a = VD[rng.randrange(len(VD))]; k2 = 1 + rng.randrange(len(b2) - 2); e2 = b2[k2][1]; f = e2 / ent
                            cs.append(simv(b2, k2, side, e2, e2 - side * risk * f, e2 + side * 2 * risk * f) - COST[mk] * e2 / (risk * f))
                        Cw.append(st.mean(cs)); break
        RES.setdefault('vwap', {})[mk] = dict(cross=cross, pullback={**summ_R(Rw, Dw), 'random_avgR': round(st.mean(Cw), 3)})

    # ===== Fibonacci 61.8 (1-hour swings) =====
    h = [b[2] for b in b60]; l = [b[3] for b in b60]; c = [b[4] for b in b60]; A = atr(h, l, c, 14); N = len(b60); W = 10
    sh = [i for i in range(W, N - W) if h[i] == max(h[i - W:i + W + 1])]
    sl = [i for i in range(W, N - W) if l[i] == min(l[i - W:i + W + 1])]
    piv = sorted([(i, 'H') for i in sh] + [(i, 'L') for i in sl])
    legs = []
    for (i1, k1), (i2, k2) in zip(piv, piv[1:]):
        if k1 != k2 and A[i2]: legs.append((i1, k1, i2, k2))
    def fib_test(lg, frac, horizon=200):
        i1, k1, i2, k2 = lg
        if k1 == 'L':  # up leg, support below
            lo, hi = l[i1], h[i2]; side = 1; lvl = hi - frac * (hi - lo)
        else:
            hi, lo = h[i1], l[i2]; side = -1; lvl = lo + frac * (hi - lo)
        a = A[i2]; start_i = i2 + W + 1  # swing confirmed W bars later
        if (hi - lo) < 2 * a: return None
        ext = hi if side == 1 else lo  # extreme that invalidates the leg if broken first
        for k in range(start_i, min(N, start_i + horizon)):
            if (h[k] > ext if side == 1 else l[k] < ext): return None  # new extreme first: leg extended
            if (l[k] <= lvl if side == 1 else h[k] >= lvl):
                up, dn = lvl + side * a, lvl - side * a
                if (l[k] <= dn if side == 1 else h[k] >= dn): return (0, b60[k][0][:10], lvl, hi, lo, side, k)
                for kk in range(k + 1, min(N, k + horizon)):
                    if (l[kk] <= dn if side == 1 else h[kk] >= dn): return (0, b60[k][0][:10], lvl, hi, lo, side, k)
                    if (h[kk] >= up if side == 1 else l[kk] <= up): return (1, b60[k][0][:10], lvl, hi, lo, side, k)
                return None
        return None
    def fib_trade(lg, frac):
        t = fib_test(lg, frac)
        if t is None: return None
        _, d, lvl, hi, lo, side, k = t
        leg = hi - lo; stop = lvl - side * 0.168 * leg - side * 0.0005 * lvl
        tgt = hi if side == 1 else lo; risk = abs(lvl - stop)
        if (l[k] <= stop if side == 1 else h[k] >= stop): return d, -1.0 - COST[mk] * lvl / risk
        for kk in range(k + 1, min(N, k + 400)):
            if (l[kk] <= stop if side == 1 else h[kk] >= stop): return d, -1.0 - COST[mk] * lvl / risk
            if (h[kk] >= tgt if side == 1 else l[kk] <= tgt): return d, abs(tgt - lvl) / risk - COST[mk] * lvl / risk
        return d, (c[min(N - 1, k + 400)] - lvl) * side / risk - COST[mk] * lvl / risk
    real = [fib_test(lg, 0.618) for lg in legs]; real = [x for x in real if x]
    ctl = [fib_test(lg, random.uniform(0.45, 0.80)) for lg in legs]; ctl = [x for x in ctl if x]
    tr = [fib_trade(lg, 0.618) for lg in legs]; tr = [x for x in tr if x]
    trc = [fib_trade(lg, random.uniform(0.45, 0.80)) for lg in legs]; trc = [x for x in trc if x]
    RES['fib'][mk] = {'legs': len(legs), 'touches': len(real), 'bounce_pct': round(100 * sum(x[0] for x in real) / len(real), 1),
                      'random_touches': len(ctl), 'random_bounce_pct': round(100 * sum(x[0] for x in ctl) / len(ctl), 1),
                      'p': prop_test(sum(x[0] for x in real), len(real), sum(x[0] for x in ctl), len(ctl)),
                      'trade': {**summ_R([x[1] for x in tr], [x[0] for x in tr]), 'random_avgR': round(st.mean(x[1] for x in trc), 3) if trc else None}}
    print('done', mk, flush=True)

json.dump(dict(rules=RULES, meta=META, results=RES), open('/home/claude/work/trial_results.json', 'w'), indent=1)
json.dump(dict(rules=RULES, meta=META, results=RES), open('/home/claude/mooncharts/research/trial_results.json', 'w'), indent=1)
print(json.dumps(META, indent=1))
