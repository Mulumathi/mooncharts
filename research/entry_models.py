"""Model 1 and Model 2 on intraday candles, rules as fixed in test_plan.md."""
import json, sys
from collections import defaultdict

COST = {"Nifty 50": 2.0, "Bank Nifty": 6.0}
COST_PCT = {"BTCUSDT": 0.10, "ETHUSDT": 0.10, "EURUSD": 0.015, "GBPUSD": 0.02}   # % of price per round trip

def sessions(k):
    s = []
    for i, c in enumerate(k):
        if not s or s[-1][0] != c[0][:10]:
            s.append([c[0][:10], i, i])
        s[-1][2] = i
    return s  # [date, first, last]

def swings(k, w=2):
    hi, lo = [], []
    for i in range(w, len(k) - w):
        if all(k[i][2] > k[j][2] for j in range(i - w, i + w + 1) if j != i): hi.append(i)
        if all(k[i][3] < k[j][3] for j in range(i - w, i + w + 1) if j != i): lo.append(i)
    return hi, lo

def next_exceed(k, pts, up):
    """first index after p where high > high[p] (up) or low < low[p] (down)."""
    n, nxt, st = len(k), {}, []
    ps = set(pts)
    for i in range(n):
        v = k[i][2] if up else k[i][3]
        while st and ((v > k[st[-1]][2]) if up else (v < k[st[-1]][3])):
            nxt[st.pop()] = i
        if i in ps:
            st.append(i)
    for p in st: nxt[p] = n
    return nxt

def walk(k, j0, last, side, entry, stop, tgt, limit, cancel_after=None):
    fi = None if limit else j0 - 1
    for j in range(j0, last + 1):
        h, l = k[j][2], k[j][3]
        if fi is None:
            if cancel_after is not None and j - j0 >= cancel_after: return None, None, j, "expired"
            if (side > 0 and l <= entry) or (side < 0 and h >= entry):
                fi = j
            elif (side > 0 and h >= tgt) or (side < 0 and l <= tgt):
                return None, None, j, "missed"
            else:
                continue
        if (l <= stop) if side > 0 else (h >= stop): return -1.0, fi, j, "stop"
        if (h >= tgt) if side > 0 else (l <= tgt): return abs(tgt - entry) / abs(entry - stop), fi, j, "target"
    if fi is None: return None, None, last, "nofill"
    return side * (k[last][4] - entry) / abs(entry - stop), fi, last, "close"

def model1(k, bars_per_15=1, variant="base", look=None):
    f = bars_per_15
    look, bos_win, cancel = (look or 75 * f), 12 * f, (8 * f if variant != "base" else None)
    hi, lo = swings(k)
    nh, nl = next_exceed(k, hi, True), next_exceed(k, lo, False)
    swept_at = {1: defaultdict(list), -1: defaultdict(list)}
    for p in lo: swept_at[1][nl[p]].append(p)
    for p in hi: swept_at[-1][nh[p]].append(p)
    out = []
    for d, a, zz in sessions(k):
        z = zz - 1
        for side in (1, -1):
            for i in range(a, z - 2):
                ps = [p for p in swept_at[side][i] if p + 2 < i and p >= i - look]
                if not ps: continue
                level = max(k[p][3] for p in ps) if side > 0 else min(k[p][2] for p in ps)
                opp = [p for p in (hi if side > 0 else lo) if p + 2 < i][-1:] if True else []
                if not opp: continue
                ref = k[opp[0]][2] if side > 0 else k[opp[0]][3]
                ext, setup = i, None
                for j in range(i + 1, min(z, i + bos_win)):
                    if (side > 0 and k[j][3] < k[ext][3]) or (side < 0 and k[j][2] > k[ext][2]): ext = j
                    if (side > 0 and k[j][4] > ref) or (side < 0 and k[j][4] < ref):
                        g = None
                        for q in range(ext + 2, j + 1):
                            if side > 0 and k[q][3] > k[q - 2][2]: g = (k[q - 2][2], k[q][3], q)
                            if side < 0 and k[q][2] < k[q - 2][3]: g = (k[q][2], k[q - 2][3], q)
                        if not g: break
                        entry = g[1] if side > 0 else g[0]
                        stop = k[ext][3] if side > 0 else k[ext][2]
                        risk = abs(entry - stop)
                        if risk <= 0: break
                        cands = [k[p][2] for p in hi if p + 2 <= j and nh[p] > j and k[p][2] > k[j][2]] if side > 0 else \
                                [k[p][3] for p in lo if p + 2 <= j and nl[p] > j and k[p][3] < k[j][3]]
                        if not cands: break
                        swing_t = min(cands) if side > 0 else max(cands)
                        if variant == "base":
                            tgt = swing_t
                            if abs(tgt - entry) / risk < 1.5: break
                        else:
                            tgt = entry + side * 2 * risk
                            if (side > 0 and swing_t < tgt) or (side < 0 and swing_t > tgt): break
                        R, fi, ex, res = walk(k, j + 1, z, side, entry, stop, tgt, True, cancel)
                        setup = dict(day=d, side=side, sweep=i, ext=ext, bos=j, level=level, ref=ref, fvg=g, entry=entry, stop=stop, tgt=tgt, R=R, fill=fi, exit=ex, res=res)
                        break
                if setup:
                    out.append(setup); break
    return out

def model2(k, variant="base"):
    out, ss = [], sessions(k)
    for (pd, pa, pz), (d, a, zz) in zip(ss, ss[1:]):
        z = zz - 1
        H = max(c[2] for c in k[pa:pz + 1]); L = min(c[3] for c in k[pa:pz + 1]); w = H - L
        dev = None
        for i in range(a, z):
            c = k[i]
            if dev is None:
                if c[3] < L: dev = [1, i, c[3]]
                elif c[2] > H: dev = [-1, i, c[2]]
                continue
            side = dev[0]
            dev[2] = min(dev[2], c[3]) if side > 0 else max(dev[2], c[2])
            if i - dev[1] > 6: break
            inside = (c[4] > L + (0.2 * w if variant == "deep" else 0)) if side > 0 else (c[4] < H - (0.2 * w if variant == "deep" else 0))
            if inside:
                entry, stop, tgt = c[4], dev[2], (H if side > 0 else L)
                if abs(entry - stop) <= 0: break
                R, fi, ex, res = walk(k, i + 1, z, side, entry, stop, tgt, False)
                out.append(dict(day=d, side=side, H=H, L=L, a=a, dev=dev[1], ext=dev[2], entry=entry, stop=stop, tgt=tgt, R=R, exit=ex, res=res, bar=i))
                break
    return out

def cost_pts(name, x):
    return COST[name] if name in COST else COST_PCT[name] / 100 * x["entry"]

def summarise(tr, name, costs=True):
    t = [x for x in tr if x["R"] is not None]
    if not t: return {"setups": len(tr), "trades": 0}
    Rn = [x["R"] - (cost_pts(name, x) / abs(x["entry"] - x["stop"]) if costs else 0) for x in t]
    pos = [r for r in Rn if r > 0]; neg = [r for r in Rn if r <= 0]
    s = st = 0; mx = 0; peak = 0; dd = 0; eq = 0
    for r in Rn:
        st = st + 1 if r <= 0 else 0; mx = max(mx, st)
        eq += r; peak = max(peak, eq); dd = min(dd, eq - peak)
    return {"setups": len(tr), "trades": len(t), "win%": round(100 * len(pos) / len(t)), "net_R": round(sum(Rn), 1),
            "avg_R": round(sum(Rn) / len(t), 2), "pf": round(sum(pos) / -sum(neg), 2) if neg and sum(neg) else None,
            "max_losing_run": mx, "max_drawdown_R": round(dd, 1),
            "res": {o: sum(x["res"] == o for x in tr) for o in sorted({x["res"] for x in tr})},
            "long_R": round(sum(r for r, x in zip(Rn, t) if x["side"] > 0), 1), "short_R": round(sum(r for r, x in zip(Rn, t) if x["side"] < 0), 1)}
