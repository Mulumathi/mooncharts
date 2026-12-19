"""Tested and Busted: extra tests behind the Learn course.
1. Daily concept tests (backtest.run) on BTC and ETH, using daily candles built from crypto_candles.json (UTC days).
2. Fair value gap against random zones of the same size, on Nifty, Bank Nifty (candles.json, 'tests' branch) and BTC, ETH.
Usage: python research/busted_extra.py candles.json crypto_candles.json"""
import json, os, sys, types, statistics as st
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
sys.modules.setdefault("feed_auto", types.ModuleType("feed_auto"))
import backtest as bt

def daily_from(k):
    d = {}
    for r in k:
        day = r[0][:10]
        if day not in d: d[day] = [day, r[1], r[2], r[3], r[4]]
        else: x = d[day]; x[2] = max(x[2], r[2]); x[3] = min(x[3], r[3]); x[4] = r[4]
    return [tuple(d[k]) for k in sorted(d)]

def fvg_vs_random(c):
    n = len(c); gaps = [(i, c[i][3] - c[i-2][2]) for i in range(2, n - 20) if c[i][3] > c[i-2][2]]
    def rate(idx):
        t = f = 0
        for i, h in idx:
            top = c[i][3]; lows = min(c[j][3] for j in range(i + 1, i + 21))
            t += lows <= top; f += lows <= top - h
        return round(100 * t / len(idx), 1), round(100 * f / len(idx), 1)
    gp = {i for i, _ in gaps}; rel = st.median([h / c[i][4] for i, h in gaps])
    plac = [(i, rel * c[i][4]) for i in range(2, n - 20) if i not in gp and c[i][4] > c[i][1]]
    return {"n": len(gaps), "fvg": rate(gaps), "placebo": rate(plac)}   # (touched %, filled %) within 20 days

if __name__ == "__main__":
    N = json.load(open(sys.argv[1])); C = json.load(open(sys.argv[2]))
    M = {"Nifty": N["Nifty 50"]["d1"], "Bank Nifty": N["Bank Nifty"]["d1"],
         "BTC": daily_from(C["BTCUSDT"]["15m"]), "ETH": daily_from(C["ETHUSDT"]["15m"])}
    for m in ("BTC", "ETH"):
        print(m, json.dumps(bt.run(M[m]))[:400])
    for m, c in M.items():
        print(m, fvg_vs_random(c))
