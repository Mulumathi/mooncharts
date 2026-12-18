"""BTC/ETH entry-model tests. Needs crypto_candles.json from the 'tests-crypto' branch."""
import json, sys
sys.path.insert(0, "research")
import entry_models as e
C = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "crypto_candles.json"))
for n in C:
    k15, k5 = C[n]["15m"], C[n]["5m"]
    runs = {"M2-base": e.model2(k15), "M2-deep": e.model2(k15, "deep"), "M1-base": e.model1(k15, 1, "base", 288),
            "M1-2R": e.model1(k15, 1, "2R", 288), "M1-5m": e.model1(k5, 3, "2R", 864)}
    for v, tr in runs.items():
        for lab, f in (("2022-24", lambda d: d < "2025"), ("2025-26", lambda d: d >= "2025"), ("all", lambda d: True)):
            s = e.summarise([x for x in tr if f(x["day"])], n)
            g = e.summarise([x for x in tr if f(x["day"])], n, costs=False)
            print(f"{n} {v:8} {lab:8} trades {s.get('trades')} win {s.get('win%')}% gross {g.get('net_R')}R net {s.get('net_R')}R avg {s.get('avg_R')} pf {s.get('pf')} dd {s.get('max_drawdown_R')} long {s.get('long_R')} short {s.get('short_R')} {s.get('res')}")
    json.dump({v: tr for v, tr in runs.items()}, open(f"/tmp/{n}_trades.json", "w"))
