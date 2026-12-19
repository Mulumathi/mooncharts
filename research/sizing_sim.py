"""Unlearn takeaway: what position size does to the same rule. 10,000 simulated traders, 500 trades each,
win rate 35%, winners +2R (before costs). Three versions of the rule: a small edge (+0.10R a trade after costs),
no edge (0R) and a typical tested pattern (-0.10R a trade after costs, roughly what most rules on this site showed).
Each trader risks a fixed share of the account per trade (1%, 2%, 5%, 10%). Seeded, so the numbers repeat."""
import json, random, statistics as st
random.seed(11)
N, T, W = 10000, 500, 0.35
out = {}
for edge in (0.10, 0.0, -0.10):
    # winners +2R, losers -1R, then shift every trade by a fixed amount so the average equals the stated edge
    shift = edge - (W * 2 - (1 - W))
    res = {}
    for risk in (0.01, 0.02, 0.05, 0.10):
        ends, ruin, halved = [], 0, 0
        for _ in range(N):
            eq = 1.0; peak = 1.0; hit = False
            for _ in range(T):
                r = (2 if random.random() < W else -1) + shift
                eq *= max(0.0, 1 + risk * r)
                if eq < 0.5 * peak: hit = True
                peak = max(peak, eq)
                if eq <= 0.1: break
            ends.append(eq); ruin += eq <= 0.1; halved += hit
        res[f"{int(risk * 100)}%"] = dict(median_end_pct=round(100 * (st.median(ends) - 1)), lost_90pct=round(100 * ruin / N, 1), fell_50pct_from_peak=round(100 * halved / N, 1))
    out[f"{edge:+.2f}R"] = res
    print(edge, json.dumps(res))
json.dump(out, open("research/sizing_results.json", "w"), indent=1)
