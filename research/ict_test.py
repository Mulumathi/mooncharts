"""ICT 2022 Mentorship model test, rules fixed in claude/ict-rulebook-v0.md section 11c (19 Dec 2026).
Usage: python ict_test.py <data_dir>   (reads candles.json, crypto_candles.json, and fx/*.json if present)
Shorts are coded once; longs run the same code on mirrored prices (o,h,l,c -> -o,-l,-h,-c)."""
import json, os, sys, random
from datetime import date, time
import numpy as np
import pandas as pd

DATA = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/data"

# ---------------- market setup ----------------
NY = dict(clock="NY", ref_open=time(0, 0), pre_start=time(0, 0), pre_end=time(8, 30), win_start=time(8, 30),
          win_end=time(11, 0), cancel=time(11, 30), exit=time(16, 0), news_bar=time(8, 30))
IN = dict(clock="IST", ref_open=time(9, 15), pre_start=time(9, 15), pre_end=time(9, 30), win_start=time(9, 30),
          win_end=time(11, 30), cancel=time(12, 0), exit=time(15, 20), news_bar=time(9, 15))
COST = {"Nifty 50": ("pts", 2), "Bank Nifty": ("pts", 6), "BTCUSDT": ("pct", 0.001), "ETHUSDT": ("pct", 0.001),
        "EURUSD": ("pct", 0.00015), "GBPUSD": ("pct", 0.0002), "XAUUSD": ("pts", 0.30), "XAGUSD": ("pts", 0.03),
        "USA500IDXUSD": ("pts", 0.6), "USATECHIDXUSD": ("pts", 2.0)}


def load():
    mk = {}
    c = json.load(open(f"{DATA}/candles.json"))
    for n in ("Nifty 50", "Bank Nifty"):
        df = pd.DataFrame(c[n]["m5"], columns="t o h l c".split())
        df["t"] = pd.to_datetime(df["t"])
        mk[n] = (df, IN)
    cr = json.load(open(f"{DATA}/crypto_candles.json"))
    for n in ("BTCUSDT", "ETHUSDT"):
        mk[n] = (to_ny(cr[n]["5m"]), NY)
    fx = f"{DATA}/fx"
    if os.path.isdir(fx):
        for f in sorted(os.listdir(fx)):
            df = to_ny(json.load(open(f"{fx}/{f}")))
            df = df[df.t.dt.weekday != 6].reset_index(drop=True)  # Sunday-evening bars: weekend stub, not a session
            mk[f[:-5]] = (df, NY)
    return mk


def to_ny(rows):
    df = pd.DataFrame(rows, columns="t o h l c".split())
    df["t"] = pd.to_datetime(df["t"]).dt.tz_localize("UTC").dt.tz_convert("America/New_York").dt.tz_localize(None)
    return df


# ---------------- helpers ----------------
def swing_lows(l):
    """indices j that are 3-bar swing lows (confirmed at j+1)."""
    j = np.where((l[1:-1] < l[:-2]) & (l[1:-1] < l[2:]))[0] + 1
    return j


def weekly_bias(daily):
    """daily: DataFrame index=date with o,h,l,c. Returns {week_start_date: +1/-1/0} using only completed weeks."""
    d = daily.copy()
    d["wk"] = [x - pd.Timedelta(days=x.weekday()) for x in pd.to_datetime(d.index)]
    w = d.groupby("wk").agg(h=("h", "max"), l=("l", "min"), c=("c", "last"))
    H, L, C, wk = w.h.values, w.l.values, w.c.values, list(w.index)
    out = {}
    for i in range(3, len(w)):  # bias for week i uses weeks < i
        px, cand = C[i - 1], []
        for j in range(1, i - 1):
            if H[j] > H[j - 1] and H[j] > H[j + 1] and H[j] > px and H[j + 1:i].max() <= H[j]:
                cand.append((H[j] - px, 1))
            if L[j] < L[j - 1] and L[j] < L[j + 1] and L[j] < px and L[j + 1:i].min() >= L[j]:
                cand.append((px - L[j], -1))
        for j in range(2, i):
            if L[j] > H[j - 2] and H[j - 2] < px and (j + 1 >= i or L[j + 1:i].min() > H[j - 2]):
                cand.append((px - L[j], -1))          # unfilled bullish gap below: draw down into it
            if H[j] < L[j - 2] and L[j - 2] > px and (j + 1 >= i or H[j + 1:i].max() < L[j - 2]):
                cand.append((H[j] - px, 1))           # unfilled bearish gap above: draw up into it
        out[wk[i].date()] = min(cand)[1] if cand else 0
    return out


# ---------------- one side, one day ----------------
def setup_short(b, i0, day_idx, cfg, levels_above, prior_lows, model, mss_close):
    """b: dict of arrays (o,h,l,c,tm) for history up to end of day; day_idx: indices of this day's bars.
    Returns trade dict or None. All prices already mirrored for longs."""
    o, h, l, c, tm = b["o"], b["h"], b["l"], b["c"], b["tm"]
    win = [k for k in day_idx if cfg["win_start"] <= tm[k] < cfg["win_end"]]
    if not win:
        return None
    pre = [k for k in day_idx if tm[k] < cfg["win_start"]]
    ref = o[day_idx[0]] if cfg["clock"] == "NY" else next(o[k] for k in day_idx if tm[k] >= cfg["ref_open"])
    hi_before = h[pre].max() if pre else -np.inf
    valid = [x for x in levels_above if x > ref and x >= hi_before]
    if not valid:
        return None
    lvl = min(valid)
    s = next((k for k in win if h[k] > lvl), None)
    if s is None:
        return None
    sl = swing_lows(l[i0:s + 1]) + i0
    sl = sl[sl + 1 <= s]
    if not len(sl):
        return None
    ref_low = l[sl[-1]]
    body = np.abs(c - o)
    last_win = win[-1]
    for k in range(s + 1, min(s + 13, last_win + 1)):
        brk = (c[k] < ref_low) if mss_close else (l[k] < ref_low)
        if brk:
            avg = body[k - 10:k].mean()
            if not (c[k] < o[k] and body[k] >= 1.5 * avg):
                return None  # break without displacement: no setup today on this side
            break
    else:
        return None
    hi_idx = s + int(np.argmax(h[s:k + 1]))
    sweep_hi = h[hi_idx]
    best = None
    for i in range(hi_idx + 2, min(k + 2, len(h))):
        if i not in set(day_idx):
            continue
        if h[i] < l[i - 2]:
            top, bot = l[i - 2], h[i]
            leg_low = l[hi_idx:i + 1].min()
            eq = (sweep_hi + leg_low) / 2
            if (top + bot) / 2 >= eq:
                best = (i, top, bot, leg_low)
    if best is None:
        return None
    c3, top, bot, leg_low = best
    entry, stop = bot, max(sweep_hi, h[hi_idx:c3 + 1].max())
    risk = stop - entry
    if risk <= 0:
        return None
    if model == "son":
        t1 = t2 = entry - 0.0012 * abs(entry)
    else:
        cands = [x for x in prior_lows if x < leg_low and x < entry]
        ext = [x for x in levels_below_default(b, day_idx, cfg) if x < entry]
        t1 = max(cands) if cands else (max(ext) if ext else None)
        if t1 is None:
            return None
        beyond = [x for x in ext if x < t1]
        t2 = max(beyond) if beyond else t1 - risk
        if entry - t1 < 2 * risk:
            return None
    return dict(c3=c3, entry=entry, stop=stop, risk=risk, t1=t1, t2=t2)


def levels_below_default(b, day_idx, cfg):
    return b["ext_below"]


def manage(b, day_idx, cfg, st, rng_entry=None):
    """simulate a short from setup st. Returns (fill_idx, R gross) or None if never filled."""
    o, h, l, c, tm = b["o"], b["h"], b["l"], b["c"], b["tm"]
    entry, stop0, risk, t1, t2 = st["entry"], st["stop"], st["risk"], st["t1"], st["t2"]
    after = [k for k in day_idx if k > st["c3"]]
    f = None
    if rng_entry is not None:
        f = rng_entry
    else:
        for k in after:
            if tm[k] >= cfg["cancel"]:
                return None
            if l[k] <= t1 and h[k] < entry:
                return None  # target reached before fill
            if h[k] >= entry:
                f = k
                break
        if f is None:
            return None
    stop, d1 = stop0, entry - t1
    halves, res = [True, True], [0.0, 0.0]
    best = entry
    if h[f] >= stop:  # stopped in the fill bar
        return f, -1.0
    for k in [x for x in day_idx if x > f]:
        if tm[k] >= cfg["exit"]:
            px = c[prev(day_idx, k)]
            for q in (0, 1):
                if halves[q]:
                    res[q] = (entry - px) / risk; halves[q] = False
            break
        if h[k] >= stop:
            for q in (0, 1):
                if halves[q]:
                    res[q] = (entry - stop) / risk; halves[q] = False
            break
        for q, tg in ((0, t1), (1, t2)):
            if halves[q] and l[k] <= tg:
                res[q] = (entry - tg) / risk; halves[q] = False
        if not any(halves):
            break
        best = min(best, l[k])
        if best <= entry - 0.75 * d1:
            stop = min(stop, entry)
        elif best <= entry - 0.5 * d1:
            stop = min(stop, stop0 - 0.25 * risk)
    else:
        px = c[day_idx[-1]]
        for q in (0, 1):
            if halves[q]:
                res[q] = (entry - px) / risk
    return f, 0.5 * res[0] + 0.5 * res[1]


def prev(day_idx, k):
    i = day_idx.index(k)
    return day_idx[max(i - 1, 0)]


# ---------------- market run ----------------
def run_market(name, df, cfg, model, wfilter, nfilter, mss_close, seeds=20):
    df = df.copy()
    df["d"] = df.t.dt.date
    df["tm"] = df.t.dt.time
    days = sorted(df.d.unique())
    days = days[:-50]  # last 50 sessions locked
    daily = df.groupby("d").agg(o=("o", "first"), h=("h", "max"), l=("l", "min"), c=("c", "last"))
    wb = weekly_bias(daily) if wfilter else None
    nb = df[df.tm == cfg["news_bar"]].set_index("d")
    nr = (nb.h - nb.l)
    news = (nr >= 2 * nr.rolling(20).median().shift(1))
    idx_by_day = {d: list(g) for d, g in df.groupby("d").groups.items()}
    kind, cv = COST[name]
    trades = []
    for side in (1, -1):  # 1 = short, -1 = long (mirrored)
        o = df.o.values * side if side == 1 else -df.o.values
        h = df.h.values if side == 1 else -df.l.values
        l = df.l.values if side == 1 else -df.h.values
        c = df.c.values if side == 1 else -df.c.values
        tm = df.tm.values
        for di in range(3, len(days)):
            d = days[di]
            if nfilter and not news.get(d, False):
                continue
            if wfilter:
                wk = d - pd.Timedelta(days=d.weekday()).to_pytimedelta()
                if wb.get(wk, 0) != side:
                    continue
            day_idx = idx_by_day[d]
            pidx = idx_by_day[days[di - 1]]
            hist0 = idx_by_day[days[di - 3]][0]
            pre = [k for k in day_idx if cfg["pre_start"] <= tm[k] < cfg["pre_end"]]
            above = [h[pidx].max()] + ([h[pre].max()] if pre else [])
            below = [l[pidx].min()] + ([l[pre].min()] if pre else [])
            # untaken prior swing lows (3 sessions back) as internal targets
            seg = slice(hist0, day_idx[0])
            jj = swing_lows(l[seg]) + hist0
            prior_lows = [l[j] for j in jj if l[j + 1:day_idx[0]].min() > l[j]] if len(jj) else []
            b = dict(o=o, h=h, l=l, c=c, tm=tm, ext_below=below)
            st = setup_short(b, hist0, day_idx, cfg, above, prior_lows, model, mss_close)
            if not st:
                continue
            r = manage(b, day_idx, cfg, st)
            if not r:
                continue
            f, R = r
            entry_px = abs(st["entry"])
            cost = cv if kind == "pts" else cv * entry_px
            # random control: same day, same side, same stop/targets in % terms, random entry bar in window
            win = [k for k in day_idx if cfg["win_start"] <= tm[k] < cfg["cancel"]]
            rr = []
            for sd in range(seeds):
                rk = random.Random(hash((name, str(d), side, sd))).choice(win[:-1])
                e2 = o[rk]
                sc = abs(e2) / entry_px
                st2 = dict(c3=rk - 1, entry=e2, risk=st["risk"] * sc, stop=e2 + st["risk"] * sc,
                           t1=e2 - (st["entry"] - st["t1"]) * sc, t2=e2 - (st["entry"] - st["t2"]) * sc)
                r2 = manage(b, day_idx, cfg, st2, rng_entry=rk)
                rr.append(r2[1] - cost / st2["risk"] if r2 else 0)
            trades.append(dict(day=str(d), side="short" if side == 1 else "long", fill=f, R=R - cost / st["risk"],
                               Rgross=R, rand=float(np.mean(rr)), risk_pct=st["risk"] / entry_px * 100))
    # one trade per day: earliest fill
    byday = {}
    for t in sorted(trades, key=lambda x: (x["day"], x["fill"])):
        byday.setdefault(t["day"], t)
    return sorted(byday.values(), key=lambda x: x["day"])


def stats(tr):
    if not tr:
        return dict(n=0)
    R = np.array([t["R"] for t in tr])
    g = np.array([t["Rgross"] for t in tr])
    rnd = np.array([t["rand"] for t in tr])
    wins, losses = R[R > 0].sum(), -R[R < 0].sum()
    # equity: 1% risk with Ep 41 halving ladder
    eq, peak, mdd, risk, need = 1.0, 1.0, 0.0, 0.01, 0.0
    eqf, pkf, mddf = 1.0, 1.0, 0.0
    for r in R:
        pnl = eq * risk * r
        eq += pnl
        if r < 0:
            need += -pnl * 0.5
            risk = max(risk / 2, 0.0025)
        elif need > 0:
            need -= pnl
            if need <= 0:
                risk, need = 0.01, 0.0
        peak = max(peak, eq); mdd = max(mdd, 1 - eq / peak)
        eqf *= 1 + 0.01 * r; pkf = max(pkf, eqf); mddf = max(mddf, 1 - eqf / pkf)
    return dict(n=len(R), avgR=round(R.mean(), 3), grossR=round(g.mean(), 3), randR=round(rnd.mean(), 3),
                win=round((R > 0).mean() * 100, 1), pf=round(wins / losses, 2) if losses else None,
                ret_ladder=round((eq - 1) * 100, 1), mdd_ladder=round(mdd * 100, 1),
                ret_fixed=round((eqf - 1) * 100, 1), mdd_fixed=round(mddf * 100, 1))


RUNS = [("A", w, n, True) for w in (0, 1) for n in (0, 1)] + [("son", w, n, True) for w in (0, 1) for n in (0, 1)] \
       + [("A", 0, 0, False), ("son", 0, 0, False)]

if __name__ == "__main__":
    mk = load()
    only = os.environ.get("ONLY")
    out = {}
    for name, (df, cfg) in mk.items():
        if only and name not in only.split(","):
            continue
        for model, w, n, mc in RUNS:
            key = f"{name}|{model}|weekly={w}|news={n}|mss={'close' if mc else 'touch'}"
            tr = run_market(name, df, cfg, model, w, n, mc)
            ins = [t for t in tr if t["day"] < "2025-01-01"]
            oos = [t for t in tr if t["day"] >= "2025-01-01"]
            out[key] = dict(all=stats(tr), ins=stats(ins), oos=stats(oos))
            print(key, out[key]["all"], "| IS", out[key]["ins"].get("avgR"), "OOS", out[key]["oos"].get("avgR"),
                  flush=True)
            json.dump(tr, open(f"/tmp/ict_{name}_{model}_{w}{n}{int(mc)}.json", "w"))
    json.dump(out, open(os.environ.get("OUT", "/tmp/ict_results.json"), "w"), indent=1)
