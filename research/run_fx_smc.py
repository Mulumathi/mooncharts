"""SMC entry models (Learn 'Tested and Busted') on EURUSD and GBPUSD, same calls as run_crypto.py (UTC days, 288 bars).
Writes research/fx_smc_results.json in the row format of tested.js (m, trades, win, net, in, out)."""
import json, sys
sys.path.insert(0, "research")
import entry_models as e
FX = json.load(open("/tmp/fx.json"))
out = {"M1-base": [], "M2-base": []}
for n in ("EURUSD", "GBPUSD"):
    k15 = FX[n]["15m"]
    runs = {"M2-base": e.model2(k15), "M1-base": e.model1(k15, 1, "base", 288)}
    for v, tr in runs.items():
        a = e.summarise(tr, n); i = e.summarise([x for x in tr if x["day"] < "2025"], n); o = e.summarise([x for x in tr if x["day"] >= "2025"], n)
        out[v].append(dict(m=n[:3] + "/" + n[3:], trades=a.get("trades", 0), win=a.get("win%"), net=a.get("net_R"), **{"in": i.get("net_R", 0), "out": o.get("net_R", 0)}))
        print(n, v, a)
json.dump(out, open("research/fx_smc_results.json", "w"), indent=1)
