"""Re-run the Learn 'Entry models' tests. Needs candles.json from the 'tests' branch:
   git fetch origin tests && git show FETCH_HEAD:candles.json > candles.json
   python research/run_entry_models.py"""
import json, sys
sys.path.insert(0, "research")
import entry_models as e
C = json.load(open("candles.json"))
for n in C:
    k15, k5 = C[n]["m15"], C[n]["m5"]
    runs = {"M2-base": e.model2(k15), "M2-deep": e.model2(k15, "deep"), "M1-base": e.model1(k15),
            "M1-2R": e.model1(k15, 1, "2R"), "M1-5m": e.model1(k5, 3, "2R")}
    for v, tr in runs.items():
        for lab, f in (("2022-24", lambda d: d < "2025"), ("2025-26", lambda d: d >= "2025"), ("all", lambda d: True)):
            print(n, v, lab, e.summarise([x for x in tr if f(x["day"])], n))
