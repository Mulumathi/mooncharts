"""Build unlearn.js (data for the Mooncharts 'Unlearn' tab) from the saved test results.
One verdict rule for every topic, per market: PASS = made money after costs over five years, in BOTH 2022-24 and
2025-26, and did better than random entries. Topic verdict (six markets): 4-6 pass = Keep; 1-3 = Use with care; 0 = Unlearn.
"""
import json

W = '/home/claude/work/'
daily = json.load(open(W + 'unlearn_batch1_results.json'))
intra = json.load(open(W + 'unlearn_batch1_intraday.json'))
book = json.load(open(W + 'book_setups_results.json'))['results']
ict = json.load(open('/home/claude/data/ict_results.json'))
MK = ['Nifty', 'Bank Nifty', 'BTC', 'ETH', 'EUR/USD', 'GBP/USD']
import os
FXSMC = json.load(open('/home/claude/mooncharts/research/fx_smc_results.json')) if os.path.exists('/home/claude/mooncharts/research/fx_smc_results.json') else {}


def row(m, n, win, res, is_, oos, beats, unit):
    p = bool(n) and res > 0 and is_ > 0 and oos > 0 and beats
    return dict(m=m, n=n, win=win, res=round(res, 1), is_=round(is_, 1), oos=round(oos, 1), beat=bool(beats), unit=unit, ok=p)


def from_daily(name):
    out = []
    for m in MK:
        if m not in daily: out.append(dict(m=m, n=0)); continue
        s = daily[m][name]['long and short']
        out.append(row(m, s['trades'], s['win_pct'], s['total_pct'], s['2022_24'].get('total_pct', 0),
                       s['2025_26'].get('total_pct', 0), s['total_pct'] > s['random_median_pct'], '%'))
    return out


def from_intra(name):
    out = []
    for m in MK:
        if m not in intra: out.append(dict(m=m, n=0)); continue
        s = intra[m][name]
        out.append(row(m, s['trades'], s['win_pct'], s['total_pct'], s['2022_24'].get('total_pct', 0),
                       s['2025_26'].get('total_pct', 0), s['avg_pct'] > s['random_avg_pct'], '%'))
    return out


def from_book(name):
    out = []
    for m, k in zip(MK, ['Nifty', 'BankNifty', 'BTC', 'ETH', 'EURUSD', 'GBPUSD']):
        s = book.get(k, {}).get(name)
        if not s:
            out.append(dict(m=m, n=0)); continue
        a = s['all|net']
        out.append(row(m, a['trades'], round(a['win_pct']), a['total_R'], s['design 2022-24|net']['total_R'],
                       s['check 2025-26|net']['total_R'], a['avg_R'] > s['control|net']['avg_R'], 'R'))
    return out


def from_ict(model):
    out = []
    for m, k in zip(MK, ['Nifty 50', 'Bank Nifty', 'BTCUSDT', 'ETHUSDT', 'EURUSD', 'GBPUSD']):
        if f'{k}|{model}|weekly=0|news=0|mss=close' not in ict: out.append(dict(m=m, n=0)); continue
        r = ict[f'{k}|{model}|weekly=0|news=0|mss=close']
        a, i, o = r['all'], r['ins'], r['oos']
        if not a.get('n'): out.append(dict(m=m, n=0)); continue
        tot = lambda s: (s.get('avgR') or 0) * s.get('n', 0)
        out.append(row(m, a['n'], round(a['win']), tot(a), tot(i), tot(o), a['avgR'] > a['randR'], 'R'))
    return out


def from_tb(key):
    src = open('/home/claude/mooncharts/tested.js').read()
    tb, _ = json.JSONDecoder().raw_decode(src[src.index('window.TB=') + 10:])
    return [row(o['m'], o['trades'], o['win'], o['net'], o['in'], o['out'], True, 'R') for o in tb['models'][key] + FXSMC.get(key, [])]


def topic(id, name, what, rules, note='', tf=''):
    for r in rules:
        ok = sum(x.get('ok', False) for x in r['rows'])
        r['pass'] = ok
        r['verdict'] = 'Keep' if ok >= 4 else 'Use with care' if ok >= 1 else 'Unlearn'
        n = sum(x.get('n', 0) for x in r['rows'])
        r['n'] = n
        r['win'] = round(sum(x.get('n', 0) * x.get('win', 0) for x in r['rows']) / n) if n else None
    return dict(id=id, name=name, what=what, rules=rules, note=note, tf=tf)


def rule(text, rows, tf):
    return dict(text=text, rows=rows, tf=tf)


IND = [
    topic('rsi', 'RSI', 'Relative Strength Index: a 0-100 gauge of how far recent closes have risen against fallen.',
          [rule('Buy when RSI(14) crosses back above 30, sell short when it crosses back below 70.', from_daily('RSI 30/70'), 'Daily')]),
    topic('stochastic', 'Stochastic', 'Where the close sits inside the recent high-low range, 0-100.',
          [rule('Buy when %K (14,3,3) crosses up through 20, sell short when it crosses down through 80.', from_daily('Stochastic 20/80'), 'Daily')]),
    topic('macd', 'MACD', 'The gap between a fast and a slow moving average, with a signal line.',
          [rule('Long while the MACD line (12,26) is above its 9-day signal line, short while below.', from_daily('MACD (12,26,9)'), 'Daily')]),
    topic('supertrend', 'Supertrend', 'A trailing line set a multiple of the average range away from price.',
          [rule('Long when Supertrend (10,3) turns green, short when it turns red.', from_daily('Supertrend (10,3)'), 'Daily')]),
    topic('bollinger', 'Bollinger Bands', 'A 20-day average with bands two standard deviations above and below.',
          [rule('Buy a close below the lower band, sell short a close above the upper band, exit at the middle line.', from_daily('Bollinger (20,2) reversal'), 'Daily')]),
    topic('ema921', 'EMA 9/21', 'Two short exponential moving averages, the most shared crossover on social media.',
          [rule('Long while the 9 EMA is above the 21 EMA, short while below.', from_daily('9/21 EMA cross'), 'Daily')]),
    topic('ema2050', 'EMA 20/50', 'A slower moving-average crossover used for swing trades.',
          [rule('Long while the 20 EMA is above the 50 EMA, short while below.', from_daily('20/50 EMA cross'), 'Daily')]),
    topic('golden', 'Golden cross 50/200', 'The 50-day average crossing the 200-day average, the classic long-term signal.',
          [rule('Long after the 50-day crosses above the 200-day (golden cross), short after it crosses below (death cross).', from_daily('50/200 golden cross'), 'Daily')]),
    topic('breakout', '20-day breakout', 'Buying new highs and selling new lows, the old turtle-trader idea.',
          [rule('Buy a close above the 20-day high, sell short a close below the 20-day low.', from_daily('20-day breakout'), 'Daily')]),
    topic('orb', 'Opening range breakout', 'Trading the break of the first 15 minutes of the session.',
          [rule('First 5-minute close outside the first 15 minutes (NSE 09:15-09:30; crypto at the US open 09:30-09:45 New York) before 11:00 / 12:00. Stop at the other side, target 2x the risk, else exit at the close.', from_intra('Opening range breakout (15 min)'), '5-minute')]),
    topic('fib', 'Fibonacci', 'Retracement levels of the last swing; 61.8% is the one most traders watch.',
          [rule('In an up-trend (close above the 50-day EMA), buy at the 61.8% retracement of the last 20-day swing. Stop below the swing low, target the swing high, exit after 20 days. Mirror for down-trends.', from_intra('Fibonacci 61.8% pullback'), 'Daily')]),
    topic('vwap', 'VWAP', 'Volume-weighted average price of the session.', [],
          note='Not tested yet: needs volume data. The Nifty index has no volume; we are adding futures volume next.'),
]

CON = [
    topic('ict', 'ICT 2022 model', 'Inner Circle Trader\'s free 2022 mentorship model: liquidity sweep, shift in structure with displacement, entry in the fair value gap.',
          [rule('Sweep of a high/low above the opening price in the morning window, 5-minute close through the last swing with a big candle, enter in the fair value gap in premium/discount, stop at the sweep, targets at the next liquidity, 2R minimum. Half off at target 1, stop to breakeven at 75%.', from_ict('A'), '5-minute'),
           rule('"Son\'s model": same entry and stop, fixed small target (0.12% of price).', from_ict('son'), '5-minute')],
          note='Fires only about 3 times a year per market under his exact rules, so every number rests on 10-20 trades.'),
    topic('smc', 'Smart Money Concepts (SMC)', 'Liquidity sweep, break of structure (BOS), then entry at the fair value gap: the setup taught on most SMC channels.',
          [rule('Sweep of a previous swing, break of structure, limit order in the fair value gap, stop beyond the sweep, target the opposite liquidity.', from_tb('M1-base'), '15-minute'),
           rule('Previous-day high/low trap: price runs the previous day\'s high or low, closes back inside, trade back across the range.', from_tb('M2-base'), '15-minute')]),
    topic('cpr', 'CPR and pivots', 'Central pivot range and floor pivots from Frank Ochoa\'s "Secrets of a Pivot Boss".',
          [rule('Golden pivot zone: trade the bounce from where the pivot and the CPR overlap.', from_book('3 Golden pivot zone'), '5-minute'),
           rule('Breakaway: trade the break of the CPR at the open in the direction of the break.', from_book('1 Breakaway'), '5-minute'),
           rule('Camarilla reversal: fade the first touch of L3/H3.', from_book('4 Camarilla reversal'), '5-minute'),
           rule('Camarilla breakout: trade the break of L4/H4.', from_book('5 Camarilla breakout'), '5-minute'),
           rule('Magnet: price drawn back to the pivot.', from_book('2 Magnet'), '5-minute')]),
    topic('mmm', 'Market maker model', 'The buy and sell models taught in our Learn section.', [],
          note='Not tested yet: rules being written down exactly.'),
    topic('vp', 'Volume profile', 'Where most volume traded: point of control and value area.', [],
          note='Not tested yet: needs volume data (Nifty futures, Binance volume).'),
]

data = dict(updated='19 Dec 2026', period='January 2022 to December 2026', markets=MK, indicators=IND, concepts=CON)
js = ('/* Mooncharts Unlearn tab: test results. Built by research/build_unlearn.py from the Mooncharts tests.\n'
      '   Win rate = share of trades that made money after costs. Result = whole five years after costs. */\n'
      'window.UL=' + json.dumps(data, separators=(',', ':')) + ';\n')
open('/home/claude/mooncharts/unlearn_tested.js', 'w').write(js)
for t in IND + CON:
    for r in t['rules']:
        print(f"{t['name'][:26]:26s} {r['tf']:9s} win={r['win']}% pass={r['pass']}/4 {r['verdict']:13s} {r['text'][:50]}")
