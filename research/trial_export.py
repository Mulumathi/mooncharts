"""Turn trial_results.json (from trial_cases.py) into unlearn_data.js for the site. Every number on the page comes from here."""
import json
J = json.load(open('/home/claude/work/trial_results.json'))
R, META = J['results'], J['meta']
VV = json.load(open('/home/claude/mooncharts/research/vp_volume_results.json'))
MK = ['Nifty', 'Bank Nifty', 'BTC', 'ETH']
pc = lambda v, d=1: '–' if v is None else f"{v:+.{d}f}%"
p0 = lambda v: '–' if v is None else f"{v:.1f}%"
rr = lambda v: '–' if v is None else f"{v:+.2f}R"
pv = lambda v: '–' if v is None else ('< 0.001' if v < 0.001 else f"{v:.2f}")

def strat_row(m, s):
    return [m, str(s['n']), pc(s.get('total_pct')), pc(s.get('random_median_pct')), pc(s.get('design_pct')), pc(s.get('check_pct'))]
SH = ['Market', 'Trades', 'Net result', 'Random entries', '2022–24', '2025–26']

cases = []
# 1 Fibonacci
f = R['fib']
cases.append(dict(id='fibonacci', cat='Price levels', name='Fibonacci retracement', q='Does the 61.8% level beat a random line?',
  verdict='Unlearn', line='61.8% bounced no more often than random levels in all four markets.',
  rule='Draw the retracement from a swing low to a swing high. Buy when price pulls back to 61.8%, stop below 78.6%, target the swing high.',
  test='1-hour bars. Swing = highest high or lowest low of 10 bars each side. First touch of 61.8% counts as a bounce if price moves 1 ATR back with the trend before 1 ATR against. The same test runs at a random level between 45% and 80% of each leg. The trade uses the stop and target above, with costs.',
  tables=[dict(cap='Concept: bounce from the level', head=['Market', 'Touches', '61.8% bounced', 'Random level bounced', 'p-value'],
               rows=[[m, str(f[m]['touches']), p0(f[m]['bounce_pct']), p0(f[m]['random_bounce_pct']), pv(f[m]['p'])] for m in MK]),
          dict(cap='Trade: buy 61.8%, stop 78.6%, target swing high (after costs)', head=['Market', 'Trades', 'Win rate', 'Avg per trade', 'Random level'],
               rows=[[m, str(f[m]['trade']['n']), f"{f[m]['trade']['win']}%", rr(f[m]['trade']['avgR']), rr(f[m]['trade']['random_avgR'])] for m in MK])],
  read=['A p-value above 0.05 means the gap could be luck. Every market is above 0.2.', 'The trade lost half to two-thirds of its risk per trade on average. Buying a random level gave similar results.'],
  sketch='fib'))
# 2 RSI
r = R['rsi']
cases.append(dict(id='rsi', cat='Momentum', name='RSI', q='Does an oversold reading mean a rebound is due?',
  verdict='Inconclusive', line='A small tilt after oversold days, too rare and too weak to prove. The intraday version lost in all four markets.',
  rule='RSI(14) below 30 is oversold: buy when it crosses back above 30. Above 70 is overbought: sell when it crosses back below 70.',
  test='Daily closes: average return over the next 5 days after a close below 30, against all days. Trades on daily and 15-minute bars (15-minute trades close at the session end). Costs included.',
  tables=[dict(cap='Concept: next 5 days after an oversold close', head=['Market', 'Oversold days', 'Avg next 5 days', 'All days', 'p-value'],
               rows=[[m, str(r[m]['oversold_days']), pc(r[m]['oversold_next5_avg_pct'], 2), pc(r[m]['all_days_next5_avg_pct'], 2), pv(r[m].get('oversold_vs_all_p'))] for m in MK]),
          dict(cap='Trade: daily, buy above 30 / sell below 70', head=SH, rows=[strat_row(m, r[m]['daily_long_short']) for m in MK]),
          dict(cap='Trade: 15-minute intraday', head=SH, rows=[strat_row(m, r[m]['intraday_15m']) for m in MK])],
  read=['After oversold days the next 5 days were a little better in all four markets, but no gap passes the 0.05 test.',
        'Daily signals were rare: 5 to 13 trades in four years. Bank Nifty made 33% on 11 trades; Nifty lost 22% with the same rule. Too few trades to call it an edge either way.',
        'Intraday, costs swallowed everything.'],
  sketch='rsi'))
# 3 EMA
e = R['ema']
cases.append(dict(id='ema-crossover', cat='Trend', name='EMA crossover', q='Do faster averages catch a trend early enough?',
  verdict='Unlearn', line='9/21 EMA lost or lagged in every market. Intraday it wiped out the crypto account.',
  rule='Buy when the 9 EMA crosses above the 21 EMA, sell when it crosses below.',
  test='Daily closes (long above, short below) and 15-minute bars (act on a fresh cross, flat at session end). Costs included. Compared with the same trades at random times.',
  tables=[dict(cap='Daily 9/21, long and short', head=SH, rows=[strat_row(m, e[m]['daily_long_short']) for m in MK]),
          dict(cap='15-minute 9/21 intraday', head=SH, rows=[strat_row(m, e[m]['intraday_15m']) for m in MK])],
  read=['Daily: Nifty and Bank Nifty lost money and did worse than random entries. BTC made 35% but fell 55% from its peak on the way, far behind simply holding BTC. ETH lost 28%.',
        'Intraday: thousands of crosses. Costs ate more than the signal ever made.'],
  sketch='ema'))
# 4 SMA
s = R['sma']
cases.append(dict(id='golden-cross', cat='Trend', name='SMA crossover', q='Does the golden cross earn its reputation?',
  verdict='Unlearn', line='Holding only after a golden cross earned less than simply holding, in all four markets.',
  rule='Buy when the 50-day average crosses above the 200-day (golden cross). Exit when it crosses below (death cross).',
  test='Daily closes. Long while the 50-day is above the 200-day, otherwise in cash. Compared with buy-and-hold from the same start date. Costs included.',
  tables=[dict(cap='Golden cross versus buy-and-hold', head=['Market', 'Trades', 'Golden cross', 'Buy and hold', 'Crosses (60-day result)'],
               rows=[[m, str(s[m]['long_only']['n']), pc(s[m]['long_only']['total_pct']), pc(s[m]['buy_hold_pct']),
                      ', '.join(f"{d[:7]} {v:+.0f}%" for d, v in s[m]['golden_crosses']) or 'none'] for m in MK])],
  read=['Only 1 to 4 golden crosses per market in four years. The signal arrives late, after most of the move.',
        'Buy-and-hold beat it everywhere: Nifty, Bank Nifty, BTC and ETH.'],
  sketch='sma'))
# 5 Supertrend
t = R['st']
cases.append(dict(id='supertrend', cat='Trend', name='Supertrend', q='How much do repeated reversals cost?',
  verdict='Unlearn', line='Intraday, costs were 2 to 8 times bigger than everything the signal earned. Daily, it lost in all four markets.',
  rule='Supertrend (10, 3): buy when it turns green, sell when it turns red. Always in the market.',
  test='Daily and 15-minute bars (15-minute flat at session end). Costs: 0.04% per round trip on Nifty futures, 0.12% on Binance futures.',
  tables=[dict(cap='Daily Supertrend (10, 3)', head=SH, rows=[strat_row(m, t[m]['daily_long_short']) for m in MK]),
          dict(cap='15-minute Supertrend: what the flips cost', head=['Market', 'Flips', 'Losing flips', 'Earned before costs', 'Paid in costs', 'Net result'],
               rows=[[m, str(t[m]['intraday_15m']['flips']), f"{t[m]['intraday_15m']['losing_flips_pct']}%", pc(t[m]['intraday_15m']['gross_total_sum_pct']), pc(-t[m]['intraday_15m']['cost_sum_pct']), pc(t[m]['intraday_15m']['total_pct'])] for m in MK])],
  read=['Daily: 7 in 10 flips lost on Nifty and Bank Nifty, and all four markets ended in loss.',
        'Intraday the signal had a tiny real edge before costs. The flips cost several times more.'],
  sketch='st'))
# 6 CPR
c = R['cpr']
cases.append(dict(id='cpr', cat='Price levels', name='Central Pivot Range (CPR)', q='Does a narrow CPR predict a trending day?',
  verdict='Unlearn', line='Trending days were no more common after a narrow CPR, and the day\'s range was smaller, not bigger.',
  rule='A narrow CPR means a big trending day is coming. Buy a break above the top of the CPR, sell a break below the bottom.',
  test='Narrow = CPR width in the lowest 20% of the last 60 sessions. Trending day = opens in one end and closes in the other 20% of its range. Trade: first 15-minute close outside the CPR, stop at the other side, exit at the close. Costs included.',
  tables=[dict(cap='Concept: trending days', head=['Market', 'Narrow days', 'Trend days after narrow', 'Trend days, all', 'Range vs 20-day avg'],
               rows=[[m, str(c[m]['narrow_days']), p0(c[m]['trend_day_pct_after_narrow']), p0(c[m]['trend_day_pct_all']), f"{c[m]['narrow_day_range_vs_20d_avg']:.2f}x"] for m in MK]),
          dict(cap='Trade: CPR breakout on narrow days', head=['Market', 'Trades', 'Win rate', 'Avg per trade', 'Random entry'],
               rows=[[m, str(c[m]['trade']['n']), f"{c[m]['trade']['win']}%", rr(c[m]['trade']['avgR']), rr(c[m]['trade']['random_avgR'])] for m in MK])],
  read=['No market showed a significant rise in trending days (p-values 0.13 to 0.72).',
        'Narrow-CPR days were 4% to 8% quieter than the 20-day average. The breakout trade lost in all four.'],
  sketch='cpr'))
# 7 Pivots
v = R['pivot']
cases.append(dict(id='pivot-points', cat='Price levels', name='Pivot points', q='Do S1 and R1 predict more reversals than ordinary levels?',
  verdict='Unlearn', line='S1 and R1 reversed 45% to 48% of the time. Random levels: 47% to 49%.',
  rule='Buy at S1, sell at R1, target the pivot. They are support and resistance for the day.',
  test='Classic floor pivots from yesterday. Reversal = price moves a quarter of yesterday\'s range back from the level before the same distance through it. Control: a random level at a distance borrowed from another day. Trade: stop a quarter-range beyond, target the pivot. Costs included.',
  tables=[dict(cap='Concept: reversals at the level', head=['Market', 'Touches', 'S1/R1 reversed', 'Random level reversed', 'p-value'],
               rows=[[m, str(v[m]['touches']), p0(v[m]['reversal_pct']), p0(v[m]['random_reversal_pct']), pv(v[m]['p'])] for m in MK]),
          dict(cap='Trade: fade S1/R1, target the pivot', head=['Market', 'Trades', 'Win rate', 'Avg per trade', 'Random level'],
               rows=[[m, str(v[m]['trade']['n']), f"{v[m]['trade']['win']}%", rr(v[m]['trade']['avgR']), rr(v[m]['trade']['random_avgR'])] for m in MK])],
  read=['A pivot level behaves like any other line on the chart.', 'Fading S1 and R1 lost 0.14R to 0.29R a trade, about the same as random levels.'],
  sketch='pivot'))
# 8 Volume profile
p = R['vp']
cases.append(dict(id='volume-profile', cat='Volume', name='Volume profile', q='Is yesterday\'s busiest price a magnet today?',
  verdict='Unlearn', line='Price reached yesterday\'s POC no more often than a random level the same distance away.',
  rule='Yesterday\'s point of control (POC) pulls price back. If the market opens away from it, trade back toward it.',
  test='Main test: profile built from time spent at each price (TPO, 5-minute bars) for all four markets, because the Nifty index feed has no volume. BTC and ETH were then rerun with real traded volume from Binance futures. Control: a random level at a matched distance from the open. Trade: enter at the second 5-minute bar, stop half the distance the other way, target the POC. Costs included.',
  tables=[dict(cap='Concept: did price touch the level today?', head=['Market', 'Days', 'POC touched', 'Random level touched', 'p-value'],
               rows=[[m, str(p[m]['days']), p0(p[m]['poc_touched_pct']), p0(p[m]['random_level_touched_pct']), pv(p[m]['p'])] for m in MK]),
          dict(cap='Trade: toward the POC', head=['Market', 'Trades', 'Win rate', 'Avg per trade', 'Random level'],
               rows=[[m, str(p[m]['trade']['n']), f"{p[m]['trade']['win']}%", rr(p[m]['trade']['avgR']), rr(p[m]['trade']['random_avgR'])] for m in MK]),
          dict(cap='Real traded volume (Binance futures): BTC and ETH', head=['Market', 'Days', 'POC touched', 'Random level touched', 'p-value', 'Trade avg', 'Random level'],
               rows=[[m, str(VV[m + '_volume']['days']), p0(VV[m + '_volume']['poc_touched_pct']), p0(VV[m + '_volume']['random_level_touched_pct']), pv(VV[m + '_volume']['p']),
                      rr(VV[m + '_volume']['trade']['avgR']), rr(VV[m + '_volume']['trade']['random_avgR'])] for m in ('BTC', 'ETH')])],
  read=['The POC is not a magnet. Any level at that distance gets touched about as often.',
        'With real traded volume on BTC and ETH the answer is the same: the POC was touched on 63% of days, a random level on 62%, and trading toward it lost money.',
        'Nifty and Bank Nifty use the time-based profile because the index feed has no volume. A futures-volume rerun will be added when that data is in.'],
  sketch='vp'))

meta = {m: dict(first=META[m]['first'], last=META[m]['last']) for m in MK}
out = dict(cases=cases, meta=meta)
open('/home/claude/mooncharts/unlearn_data.js', 'w').write('window.UNLEARN=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(json.dumps(meta), len(cases))
