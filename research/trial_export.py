"""Build unlearn_data.js: one list of Unlearn topics that merges
 (a) the live tab's tests (unlearn_tested.js, built by build_unlearn.py) and
 (b) the 'Technical Analysis on Trial' tests (trial_cases.py -> trial_results.json, vp_volume_results.json).
One verdict rule for every version, per market: PASS = made money after costs over the whole period, in BOTH
2022-24 and 2025-26, and did better than random entries. Version verdict: 3-4 markets pass = Keep; 1-2 = Use with care;
0 = Unlearn. A topic shows the verdict of its best version and lists every version tested.
Where both test sets ran the same rule on the same candles, only the live-tab version is kept (it covers the full period)."""
import json
B = '/home/claude/mooncharts/'
J = json.load(open(B + 'research/trial_results.json')); R, META = J['results'], J['meta']
VV = json.load(open(B + 'research/vp_volume_results.json'))
s = open(B + 'unlearn_tested.js').read(); UL = json.loads(s[s.index('window.UL=') + 10:].rstrip().rstrip(';'))
UT = {t['id']: t for t in UL['indicators'] + UL['concepts']}
MK = ['Nifty', 'Bank Nifty', 'BTC', 'ETH', 'EUR/USD', 'GBP/USD']
FXM = ['EUR/USD', 'GBP/USD']
pc = lambda v, d=1: '–' if v is None else f"{v:+.{d}f}%"
p0 = lambda v: '–' if v is None else f"{v:.1f}%"
pv = lambda v: '–' if v is None else ('< 0.001' if v < 0.001 else f"{v:.2f}")

def verdict(rows):
    k = sum(1 for x in rows if x.get('ok'))
    return k, ('Keep' if k >= 4 else 'Use with care' if k >= 1 else 'Unlearn')

def v_live(t, i, label=None):
    r = UT[t]['rules'][i]
    rows = [dict(m=x['m'], n=x['n'], win=x.get('win'), res=x.get('res'), is_=x.get('is_'), oos=x.get('oos'), beat=x.get('beat'), ok=x.get('ok'), unit=x.get('unit')) for x in r['rows']]
    k, v = verdict(rows)
    return dict(label=label or r['tf'], text=r['text'], rows=rows, pass_=k, verdict=v)

def v_pct(text, label, res):
    rows = []
    for m in MK:
        x = res.get(m)
        if not x or not x.get('n'): rows.append(dict(m=m, n=0)); continue
        beat = x['total_pct'] > x['random_median_pct']
        ok = bool(x['n']) and x['total_pct'] > 0 and (x['design_pct'] or 0) > 0 and (x['check_pct'] or 0) > 0 and beat
        rows.append(dict(m=m, n=x['n'], win=x['win'], res=x['total_pct'], is_=x['design_pct'], oos=x['check_pct'], beat=beat, ok=ok, unit='%'))
    k, v = verdict(rows); return dict(label=label, text=text, rows=rows, pass_=k, verdict=v)

def v_r(text, label, res):
    rows = []
    for m in MK:
        x = res.get(m)
        if not x or not x.get('n'): rows.append(dict(m=m, n=0)); continue
        beat = x['avgR'] > x['random_avgR']
        ok = bool(x['n']) and x['avgR'] > 0 and (x['design_R'] or 0) > 0 and (x['check_R'] or 0) > 0 and beat
        rows.append(dict(m=m, n=x['n'], win=x['win'], res=x['avgR'], is_=x['design_R'], oos=x['check_R'], beat=beat, ok=ok, unit='R/t'))
    k, v = verdict(rows); return dict(label=label, text=text, rows=rows, pass_=k, verdict=v)

T = []
ORDER = {'Keep': 0, 'Use with care': 1, 'Unlearn': 2}
def topic(id, cat, name, q, what, versions, line, evidence=(), read=(), sketch=None):
    best = min((v['verdict'] for v in versions), key=lambda x: ORDER[x]) if versions else 'Not tested yet'
    T.append(dict(id=id, cat=cat, name=name, q=q, what=what, versions=versions, verdict=best, line=line, evidence=list(evidence), read=list(read), sketch=sketch))

e = R['ema']
topic('ema-crossover', 'Trend', 'EMA 9/21', 'Do faster averages catch a trend early enough?', 'Two short exponential moving averages, the most shared crossover on social media.',
      [v_live('ema921', 0, 'Daily'), v_pct('15-minute bars: buy a fresh cross up, sell a fresh cross down, flat at the session end.', '15-minute intraday', {m: e[m]['intraday_15m'] for m in MK})],
      'Daily it passed on BTC and EUR/USD; intraday only on Bank Nifty. Intraday crosses lost heavily on crypto and forex.',
      read=['Daily: Nifty, Bank Nifty, ETH and GBP/USD each lost in at least one of the two periods.', 'Intraday: thousands of crosses. On BTC and ETH, costs ate everything.'], sketch='ema')
topic('ema-2050', 'Trend', 'EMA 20/50', 'Does a slower crossover filter out the noise?', 'A slower moving-average crossover used for swing trades.',
      [v_live('ema2050', 0, 'Daily')], 'Passed only on BTC. Nifty, ETH and GBP/USD made money overall but lost in one of the two periods.')
s_ = R['sma']
topic('golden-cross', 'Trend', 'Golden cross 50/200', 'Does the golden cross earn its reputation?', 'The 50-day average crossing the 200-day average, the classic long-term signal.',
      [v_live('golden', 0, 'Daily, long and short'), v_pct('Long while the 50-day is above the 200-day, otherwise in cash (as usually taught).', 'Daily, long only', {m: s_[m]['long_only'] for m in MK})],
      'No market passed. Holding only after a golden cross earned less than simply holding, in all six markets.',
      evidence=[dict(cap='Golden cross versus buy-and-hold (long only)', head=['Market', 'Golden cross', 'Buy and hold', 'Crosses (60-day result)'],
                     rows=[[m, pc(s_[m]['long_only']['total_pct']), pc(s_[m]['buy_hold_pct']), ', '.join(f"{d[:7]} {v:+.0f}%" for d, v in s_[m]['golden_crosses']) or 'none'] for m in MK])],
      read=['Only a handful of crosses per market in five years. The signal arrives late, after most of the move.'], sketch='sma')
t_ = R['st']
topic('supertrend', 'Trend', 'Supertrend', 'How much do repeated reversals cost?', 'A trailing line set a multiple of the average range away from price.',
      [v_live('supertrend', 0, 'Daily'), v_pct('15-minute bars: long when green, short when red, flat at the session end.', '15-minute intraday', {m: t_[m]['intraday_15m'] for m in MK})],
      'No market passed. Intraday on indices and crypto, costs were 2 to 8 times what the signal earned; on forex it lost even before costs.',
      evidence=[dict(cap='15-minute Supertrend: what the flips cost', head=['Market', 'Flips', 'Losing flips', 'Earned before costs', 'Paid in costs', 'Net result'],
                     rows=[[m, str(t_[m]['intraday_15m']['flips']), f"{t_[m]['intraday_15m']['losing_flips_pct']}%", pc(t_[m]['intraday_15m']['gross_total_sum_pct']), pc(-t_[m]['intraday_15m']['cost_sum_pct']), pc(t_[m]['intraday_15m']['total_pct'])] for m in MK])],
      sketch='st')
topic('macd', 'Trend', 'MACD', 'Is the MACD signal line a timing tool?', 'The gap between a fast and a slow moving average, with a signal line.',
      [v_live('macd', 0, 'Daily')], 'Passed only on GBP/USD. Every other market lost in at least one of the two periods.')
topic('breakout', 'Trend', '20-day breakout', 'Do new highs keep going?', 'Buying new highs and selling new lows, the old turtle-trader idea.',
      [v_live('breakout', 0, 'Daily')], 'No market passed. All six lost over the whole period.')
r_ = R['rsi']
topic('rsi', 'Momentum', 'RSI', 'Does an oversold reading mean a rebound is due?', 'Relative Strength Index: a 0-100 gauge of how far recent closes have risen against fallen.',
      [v_live('rsi', 0, 'Daily'), v_pct('15-minute bars: buy a cross back above 30, sell a cross back below 70, flat at the session end.', '15-minute intraday', {m: r_[m]['intraday_15m'] for m in MK})],
      'Daily passed only on GBP/USD, on 12 trades. After oversold days the next week was slightly better, but not by enough to prove.',
      evidence=[dict(cap='Next 5 days after an oversold daily close (RSI below 30)', head=['Market', 'Oversold days', 'Avg next 5 days', 'All days', 'p-value'],
                     rows=[[m, str(r_[m]['oversold_days']), pc(r_[m]['oversold_next5_avg_pct'], 2), pc(r_[m]['all_days_next5_avg_pct'], 2), pv(r_[m].get('oversold_vs_all_p'))] for m in MK])],
      read=['The oversold tilt shows up in all six markets, but no gap passes the 0.05 test.', 'Daily signals came only 8 to 16 times in five years. Intraday, costs swallowed everything.'], sketch='rsi')
topic('stochastic', 'Momentum', 'Stochastic', 'Do 20 and 80 mark turning points?', 'Where the close sits inside the recent high-low range, 0-100.',
      [v_live('stochastic', 0, 'Daily')], 'No market passed. Bank Nifty made money overall but lost in 2022-24.')
topic('bollinger', 'Momentum', 'Bollinger Bands', 'Do the bands mark stretched prices?', 'A 20-day average with bands two standard deviations above and below.',
      [v_live('bollinger', 0, 'Daily')], 'Passed only on Nifty, on 39 trades. Lost heavily on BTC and ETH.')
f_ = R['fib']
topic('fibonacci', 'Price levels', 'Fibonacci retracement', 'Does the 61.8% level beat a random line?', 'Retracement levels of the last swing; 61.8% is the one most traders watch.',
      [v_live('fib', 0, 'Daily, with trend filter'), v_r('1-hour swings: buy at 61.8%, stop beyond 78.6%, target the swing high (and mirror).', '1-hour', {m: f_[m]['trade'] for m in MK})],
      'The daily version with a trend filter passed on Nifty, BTC and EUR/USD. On 1-hour charts, 61.8% bounced no more often than a random line.',
      evidence=[dict(cap='1-hour: bounce from 61.8% versus a random level', head=['Market', 'Touches', '61.8% bounced', 'Random level bounced', 'p-value'],
                     rows=[[m, str(f_[m]['touches']), p0(f_[m]['bounce_pct']), p0(f_[m]['random_bounce_pct']), pv(f_[m]['p'])] for m in MK])],
      read=['The daily pass comes with the 50-day trend filter. The level on its own behaves like any other line.', 'Daily samples are small: 40 to 63 trades per market.'], sketch='fib')
c_ = R['cpr']
topic('cpr', 'Price levels', 'Central Pivot Range (CPR)', 'Does a narrow CPR predict a trending day?', 'Central pivot range from the previous session, from Frank Ochoa\'s "Secrets of a Pivot Boss".',
      [v_r('Narrow CPR (lowest 20% of 60 sessions): first 15-minute close outside the CPR, stop at the other side, exit at the close.', 'Narrow-CPR breakout, 15-minute', {m: c_[m]['trade'] for m in MK}),
       v_live('cpr', 0, 'Golden pivot zone, 5-minute'), v_live('cpr', 1, 'Breakaway, 5-minute'), v_live('cpr', 4, 'Magnet, 5-minute')],
      'No version passed. Trending days were no more common after a narrow CPR, and the day was quieter, not bigger.',
      evidence=[dict(cap='Trending days after a narrow CPR', head=['Market', 'Narrow days', 'Trend days after narrow', 'Trend days, all', 'Range vs 20-day avg'],
                     rows=[[m, str(c_[m]['narrow_days']), p0(c_[m]['trend_day_pct_after_narrow']), p0(c_[m]['trend_day_pct_all']), f"{c_[m]['narrow_day_range_vs_20d_avg']:.2f}x"] for m in MK])],
      read=['No market showed a significant rise in trending days (p-values 0.13 to 0.88).', 'Narrow-CPR days were 2% to 8% quieter than the 20-day average.'], sketch='cpr')
v_ = R['pivot']
topic('pivot-points', 'Price levels', 'Pivot points', 'Do S1 and R1 predict more reversals than ordinary levels?', 'Classic floor pivots and Camarilla levels from the previous session.',
      [v_r('Buy at S1 / sell at R1, stop a quarter of yesterday\'s range beyond, target the pivot, exit at the close.', 'S1/R1 fade, 5-minute', {m: v_[m]['trade'] for m in MK}),
       v_live('cpr', 2, 'Camarilla reversal, 5-minute'), v_live('cpr', 3, 'Camarilla breakout, 5-minute')],
      'No version passed. S1 and R1 reversed 45% to 50% of the time; random levels 47% to 49%.',
      evidence=[dict(cap='Reversals at S1/R1 versus a random level', head=['Market', 'Touches', 'S1/R1 reversed', 'Random level reversed', 'p-value'],
                     rows=[[m, str(v_[m]['touches']), p0(v_[m]['reversal_pct']), p0(v_[m]['random_reversal_pct']), pv(v_[m]['p'])] for m in MK])],
      sketch='pivot')
topic('orb', 'Price levels', 'Opening range breakout', 'Does the first 15 minutes set the day\'s direction?', 'Trading the break of the first 15 minutes of the session.',
      [v_live('orb', 0, '5-minute')], 'No market passed. All six lost over the whole period and in both halves.')
p_ = R['vp']
vrows = []
VVOL = {m: VV[m + '_volume'] for m in ('BTC', 'ETH')}
VVOL.update({m: p_[m]['volume'] for m in FXM if 'volume' in p_.get(m, {})})
for m in VVOL:
    x = VVOL[m]['trade']; beat = x['avgR'] > x['random_avgR']
    ok = x['avgR'] > 0 and x['design_R'] > 0 and x['check_R'] > 0 and beat
    vrows.append(dict(m=m, n=x['n'], win=x['win'], res=x['avgR'], is_=x['design_R'], oos=x['check_R'], beat=beat, ok=ok, unit='R/t'))
k, vv = verdict(vrows)
topic('volume-profile', 'Volume', 'Volume profile', 'Is yesterday\'s busiest price a magnet today?', 'Where most trading happened yesterday: the point of control (POC).',
      [v_r('Profile from time at price (5-minute bars). If today opens away from yesterday\'s POC, trade toward it, stop half the distance the other way.', 'Time profile, 5-minute', {m: p_[m]['trade'] for m in MK}),
       dict(label='Volume profile: BTC, ETH (Binance), EUR/USD, GBP/USD (Dukascopy)', text='Same trade with the profile built from traded volume: Binance futures for crypto, Dukascopy\'s own volume for forex (one venue, a proxy).', rows=vrows, pass_=k, verdict=vv)],
      'No version passed. Price reached yesterday\'s POC no more often than a random level, with or without real volume.',
      evidence=[dict(cap='Did price touch the level today?', head=['Market', 'Profile', 'POC touched', 'Random level touched', 'p-value'],
                     rows=[[m, 'Time', p0(p_[m]['poc_touched_pct']), p0(p_[m]['random_level_touched_pct']), pv(p_[m]['p'])] for m in MK] +
                          [[m, 'Volume', p0(VVOL[m]['poc_touched_pct']), p0(VVOL[m]['random_level_touched_pct']), pv(VVOL[m]['p'])] for m in VVOL])],
      read=['Nifty and Bank Nifty use the time profile because the index feed has no volume. A futures-volume rerun will follow.'], sketch='vp')
import os
if os.path.exists(B + 'research/vwap_results.json'):
    W_ = json.load(open(B + 'research/vwap_results.json'))
    def two(key, kind):
        rows = []
        WX = {m: W_[m] for m in ('BTC', 'ETH')}
        WX.update({m: R['vwap'][m] for m in FXM if m in R.get('vwap', {})})
        for m in WX:
            x = WX[m][key]
            if kind == '%':
                beat = x['total_pct'] > x['random_median_pct']; ok = x['total_pct'] > 0 and x['design_pct'] > 0 and x['check_pct'] > 0 and beat
                rows.append(dict(m=m, n=x['n'], win=x['win'], res=x['total_pct'], is_=x['design_pct'], oos=x['check_pct'], beat=beat, ok=ok, unit='%'))
            else:
                beat = x['avgR'] > x['random_avgR']; ok = x['avgR'] > 0 and x['design_R'] > 0 and x['check_R'] > 0 and beat
                rows.append(dict(m=m, n=x['n'], win=x['win'], res=x['avgR'], is_=x['design_R'], oos=x['check_R'], beat=beat, ok=ok, unit='R/t'))
        rows += [dict(m=m, n=0, note='Not tested: the index feed has no volume, so VWAP cannot be built') for m in ('Nifty', 'Bank Nifty')]
        return rows
    WX_ = {m: W_[m] for m in ('BTC', 'ETH')}; WX_.update({m: R['vwap'][m] for m in FXM if m in R.get('vwap', {})})
    va = two('cross', '%'); vb = two('pullback', 'R')
    ka, da = verdict(va); kb, db = verdict(vb)
    topic('vwap', 'Volume', 'VWAP', 'Does price respect the session VWAP?', 'Volume-weighted average price of the session, built from real traded volume.',
          [dict(label='VWAP cross, 5-minute', text='After the first 30 minutes, buy a 5-minute close above VWAP, sell short a close below; flat at the session end.', rows=va, pass_=ka, verdict=da),
           dict(label='VWAP pullback, 5-minute', text='After one hour of closes on one side of VWAP, trade the first touch of VWAP back in that direction. Stop 1 ATR, target 2x the risk, exit at the session end.', rows=vb, pass_=kb, verdict=db)],
          W_['line'], evidence=[dict(cap='VWAP cross: what the trades cost', head=['Market', 'Trades', 'Earned per trade before costs', 'Paid in costs, total', 'Net result'],
                rows=[[m, f"{WX_[m]['cross']['n']:,}", pc(WX_[m]['cross']['gross_avg_pct'], 3), pc(-WX_[m]['cross']['cost_total_pct']), pc(WX_[m]['cross']['total_pct'])] for m in WX_])],
          read=['Volume: Binance futures for BTC and ETH; Dukascopy\'s own volume for EUR/USD and GBP/USD (one venue, a proxy, since forex has no exchange). Nifty and Bank Nifty are not tested: the index feed has no volume.',
                'Pullback stops of 1 ATR on 5-minute bars are tight, so costs take a large part of a risk unit on every trade.'])
else:
    topic('vwap', 'Volume', 'VWAP', 'Does price respect the session VWAP?', 'Volume-weighted average price of the session.', [], 'Not tested yet: needs Nifty futures volume.')

FXR = json.load(open(B + 'research/ict_results_fx.json'))
FXN = [('XAUUSD', 'Gold'), ('XAGUSD', 'Silver (179 days missing)'), ('USA500IDXUSD', 'S&P 500 (data ends Mar 2025)'), ('USATECHIDXUSD', 'Nasdaq 100')]
def v_ict_fx(model, label, text):
    rows = []
    for k, m in FXN:
        r = FXR[f'{k}|{model}|weekly=0|news=0|mss=close']; a, i, o = r['all'], r['ins'], r['oos']
        tot = lambda x: None if not x.get('n') else round((x.get('avgR') or 0) * x['n'], 1)
        beat = bool(a.get('n')) and a['avgR'] > a['randR']
        ok = bool(a.get('n')) and tot(a) > 0 and (tot(i) or 0) > 0 and (tot(o) or 0) > 0 and beat
        rows.append(dict(m=m, n=a.get('n', 0), win=round(a['win']) if a.get('n') else None, res=tot(a), is_=tot(i), oos=tot(o), beat=beat, ok=ok, unit='R'))
    k, v = verdict(rows); return dict(label=label, text=text, rows=rows, pass_=k, verdict=v)
topic('ict', 'Concepts', 'ICT 2022 model', 'Does the 2022 mentorship model hold up?', 'Inner Circle Trader\'s free 2022 mentorship model: liquidity sweep, shift in structure, entry in the fair value gap.',
      [v_live('ict', 0, 'Main model, 5-minute'), v_live('ict', 1, '"Son\'s model", 5-minute'),
       v_ict_fx('A', 'Main model on gold, silver and US indices, 5-minute', 'Same rules on the New York clock, his own setting. Data: Dukascopy, Jan 2022 to Dec 2026, gaps shown in the market name.'),
       v_ict_fx('son', '"Son\'s model" on gold, silver and US indices, 5-minute', 'Same entry and stop, fixed target 0.12% of price.')],
      'Each version passed on 3 of 6 markets (Nifty/ETH/GBP/USD and Nifty/Bank Nifty/GBP/USD). On gold, silver and US indices it passed only on the Nasdaq 100; gold and silver failed. About 3 to 6 trades a year per market: too rare to prove.', read=[UT['ict']['note'].replace('10-20 trades', '10-25 trades'), 'Gold, silver, S&P 500 and Nasdaq 100 together, main model: 91 trades, +0.51R a trade after costs, 35% win rate, +0.55R better than random entries. Promising, but gold and silver on their own lost or failed one period.'])
topic('smc', 'Concepts', 'Smart Money Concepts', 'Do sweeps and fair value gaps beat chance?', 'Liquidity sweep, break of structure, then entry at the fair value gap.',
      [v_live('smc', 0, 'Sweep + BOS + FVG, 15-minute'), v_live('smc', 1, 'Previous-day high/low trap, 15-minute')], 'No market passed in either version.')
M_ = json.load(open(B + 'research/mmm_results.json'))
topic('mmm', 'Concepts', 'Market maker model', 'Does the market maker buy/sell model work?', 'The buy and sell models taught in our Learn course: a staircase fall, a sweep at a higher-timeframe level, a break of structure, then the first pullback.',
      [v_r('15-minute bars. Two or more lower highs; a sweep of the last low that closes back, inside a daily swing-low zone; a close above the last lower high within 8 hours; buy the first pullback to that level. Stop under the reversal low; half off at the next lower high, rest at the top of the staircase; skip if the first target is under 1.5R. Mirror for the sell model.',
           'Buy and sell model, 15-minute', M_)],
      'Passed only on ETH, on 28 trades. The full setup appeared just 9 to 22 times in five years on Nifty, Bank Nifty and forex, and lost there.',
      evidence=[dict(cap='How often the setup appears (five years)', head=['Market', 'Sweeps', 'After a staircase', 'At a daily level', 'Structure break', 'First target 1.5R+', 'Trades'],
                     rows=[[m, f"{M_[m]['funnel']['sweeps']:,}", f"{M_[m]['funnel']['with_staircase']:,}", f"{M_[m]['funnel']['at_daily_level']:,}", f"{M_[m]['funnel']['structure_break']:,}",
                            f"{M_[m]['funnel']['structure_break'] - M_[m]['funnel'].get('skipped_target_under_1.5R', 0)}", str(M_[m]['n'])] for m in MK])],
      read=['Most structure breaks fail the course\'s own 1.5R rule: the next lower high is usually too close to the entry.', 'Every market has fewer than 50 trades. Treat any result here as a hint, not proof.'])

out = dict(topics=T, meta={m: dict(first=META[m]['first'], last=META[m]['last']) for m in MK}, period=UL['period'])
out['takeaway'] = dict(sizing=json.load(open(B + 'research/sizing_results.json')), vrp=json.load(open(B + 'research/vrp_results.json')))
open(B + 'unlearn_data.js', 'w').write('window.UNLEARN=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
for t in T:
    print(f"{t['name'][:24]:24s} {t['verdict']:15s} " + ' | '.join(f"{v['label']}: {v['verdict']} ({v['pass_']})" for v in t['versions']))
