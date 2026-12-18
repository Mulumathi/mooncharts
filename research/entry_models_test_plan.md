# Retest plan, fixed before the 4-year data is seen (18 Dec 2026, 23:58 SGT)

Data: Nifty 50 and Bank Nifty, Jan 2022 to Dec 2026, 15-min and 5-min candles.
Split: IN-SAMPLE 2022-01-01 .. 2024-12-31 ; OUT-OF-SAMPLE 2025-01-01 .. 2026-12-17.
A variant is "accepted" only if it is positive in-sample AND out-of-sample on both indices.
Costs: 2 Nifty points, 6 Bank Nifty points per round trip, deducted from every trade.
Stop and target in the same candle = loss. One trade per side per day max. Exit at last candle before close.

Model 2 (previous-day range deviation)
- M2-base: as published (reclaim within 90 min, entry on close back inside, stop beyond extreme, target far side).
- M2-deep: same, but the reclaim close must be at least 20% of the range width inside the range.

Model 1 (sweep, structure break, gap entry)
- M1-base: as published, 15-min.
- M1-2R: same, target = entry +/- 2R (still requires an untouched swing beyond 2R), unfilled order cancelled after 2 hours.
- M1-5m: M1-2R rules on 5-min candles (liquidity lookback 3 sessions, BOS within 3 hours, cancel after 2 hours).

Nothing else will be tried. Whatever these show is what gets published.

## Addendum: BTC and ETH (fixed before the crypto data is seen, 19 Dec 2026, 00:27 SGT)

Data: Binance USDT-M perpetual futures, BTCUSDT and ETHUSDT, Jan 2022 to Dec 2026, 15-min and 5-min.
Crypto trades 24/7, so a "session" is one UTC day (00:00-23:59 UTC). Previous-day range = previous UTC day.
Time exit = last candle of the UTC day. All bar-count rules are unchanged (reclaim within 90 min,
structure break within 3 hours, cancel after 2 hours). Liquidity lookback = 3 UTC days.
Costs: 0.10% of price per round trip (taker fees on both sides plus slippage). Results also shown before costs.
Same variants, same in-sample (2022-24) / out-of-sample (2025-26) split, same acceptance rule. Nothing else tried.
