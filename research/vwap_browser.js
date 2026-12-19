// VWAP case, BTC and ETH with real Binance futures volume. Runs in a tab on fapi.binance.com once RAW.days[sym][YYYY-MM-DD]
// holds the 5-minute klines [open, high, low, close, volume]. Session = UTC day. Last 50 sessions locked. Costs 0.12% per round trip.
// Rules fixed before running:
//  A. VWAP cross (most taught): after the first 30 minutes, buy when a 5-minute close crosses above the session VWAP,
//     sell short when it crosses below; enter at the next bar's open; flat at the session end.
//  B. VWAP pullback: after the price has closed above VWAP for 12 bars in a row (1 hour), buy the first touch of VWAP
//     (limit at VWAP); stop 1 x ATR(14, 5-minute) below, target 2 x the risk, exit at the session end. Mirror for shorts.
//     First setup of each session only.
// Control: same trades with random entry bars (same side, holding time or stop/target distances), 50 runs (A) / 10 per trade (B).
(() => {
  const COST = 0.0012, SPLIT = '2025-01-01';
  let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const erfc = x => { const t = 1 / (1 + 0.5 * x), y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : 2 - y; };
  const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
  const tstat = a => { if (a.length < 3) return 0; const m = mean(a), sd = Math.sqrt(mean(a.map(x => (x - m) ** 2))); return sd ? m / (sd / Math.sqrt(a.length)) : 0; };
  const r1 = x => x == null ? null : Math.round(x * 10) / 10, r3 = x => x == null ? null : Math.round(x * 1000) / 1000;
  const comp = a => 100 * (a.reduce((e, x) => e * (1 + x), 1) - 1);
  function prep(sym) {
    const all = RAW.days[sym], ds0 = Object.keys(all).sort().filter(d => all[d].length >= 280), lock = ds0[ds0.length - 50];
    return ds0.filter(d => d < lock).map(d => {
      const b = all[d]; let pv = 0, vv = 0; const vw = [];
      for (const [o, h, l, c, v] of b) { pv += (h + l + c) / 3 * v; vv += v; vw.push(vv ? pv / vv : c); }
      const tr = b.map((x, i) => i ? Math.max(x[1] - x[2], Math.abs(x[1] - b[i - 1][3]), Math.abs(x[2] - b[i - 1][3])) : x[1] - x[2]);
      const at = []; let a = null; for (let i = 0; i < b.length; i++) { if (i === 13) a = mean(tr.slice(0, 14)); else if (i > 13) a = (a * 13 + tr[i]) / 14; at.push(a); }
      return { d, b, vw, at };
    });
  }
  function cross(days) {
    const T = [];
    for (const { d, b, vw } of days) {
      let pos = 0, ent = 0, ei = 0;
      for (let i = 6; i < b.length - 1; i++) {
        const up = b[i - 1][3] <= vw[i - 1] && b[i][3] > vw[i], dn = b[i - 1][3] >= vw[i - 1] && b[i][3] < vw[i];
        const tgt = up ? 1 : dn ? -1 : pos;
        if (tgt !== pos) { const px = b[i + 1][0]; if (pos) T.push({ d, side: pos, bars: i + 1 - ei, ret: (px / ent - 1) * pos - COST }); pos = tgt; ent = px; ei = i + 1; }
      }
      if (pos) { const px = b[b.length - 1][3]; T.push({ d, side: pos, bars: b.length - ei, ret: (px / ent - 1) * pos - COST }); }
    }
    // control: random session and start bar, same side and holding bars
    const tots = [];
    for (let r = 0; r < 50; r++) { const rs = [];
      for (const t of T) { const x = days[Math.floor(rnd() * days.length)], s = 6 + Math.floor(rnd() * (x.b.length - 7)), e = Math.min(x.b.length - 1, s + t.bars - 1);
        rs.push((x.b[e][3] / x.b[s][0] - 1) * t.side - COST); }
      tots.push(comp(rs)); }
    tots.sort((a, b) => a - b); const med = tots[25];
    const tot = comp(T.map(t => t.ret)), A = T.filter(t => t.d < SPLIT), B = T.filter(t => t.d >= SPLIT);
    return { n: T.length, win: Math.round(100 * T.filter(t => t.ret > 0).length / T.length), total_pct: r1(tot), design_pct: r1(comp(A.map(t => t.ret))), check_pct: r1(comp(B.map(t => t.ret))),
      random_median_pct: r1(med), gross_avg_pct: r3(100 * (mean(T.map(t => t.ret)) + COST)), cost_total_pct: r1(100 * COST * T.length) };
  }
  function sim(b, i0, side, ent, stop, tgt) {
    const risk = Math.abs(ent - stop);
    for (let i = i0; i < b.length; i++) { const [o, h, l, c] = b[i];
      if (side === 1 ? l <= stop : h >= stop) return -1; if (side === 1 ? h >= tgt : l <= tgt) return 2; }
    return (b[b.length - 1][3] - ent) * side / risk;
  }
  function pullback(days) {
    const R = [], D = [], C = [];
    for (const { d, b, vw, at } of days) {
      let run = 0, side = 0, done = false;
      for (let i = 1; i < b.length - 1 && !done; i++) {
        const s = b[i - 1][3] > vw[i - 1] ? 1 : b[i - 1][3] < vw[i - 1] ? -1 : 0;
        run = s && s === side ? run + 1 : s ? 1 : 0; side = s;
        if (run >= 12 && at[i - 1]) {
          const lvl = vw[i - 1];
          if (side === 1 ? b[i][2] <= lvl : b[i][1] >= lvl) {
            const ent = side === 1 ? Math.min(lvl, b[i][0]) : Math.max(lvl, b[i][0]), risk = at[i - 1], stop = ent - side * risk, tgt = ent + side * 2 * risk;
            R.push(sim(b, i, side, ent, stop, tgt) - COST * ent / risk); D.push(d);
            const cs = []; for (let r = 0; r < 10; r++) { const x = days[Math.floor(rnd() * days.length)], k = 1 + Math.floor(rnd() * (x.b.length - 2)), e2 = x.b[k][0], f = e2 / ent;
              cs.push(sim(x.b, k, side, e2, e2 - side * risk * f, e2 + side * 2 * risk * f) - COST * e2 / (risk * f)); }
            C.push(mean(cs)); done = true;
          }
        }
      }
    }
    const A = R.filter((_, i) => D[i] < SPLIT), B = R.filter((_, i) => D[i] >= SPLIT);
    return { n: R.length, win: Math.round(100 * R.filter(x => x > 0).length / R.length), avgR: r3(mean(R)), design_R: r3(mean(A)), check_R: r3(mean(B)), random_avgR: r3(mean(C)),
      p: +erfc(Math.abs(tstat(R)) / Math.SQRT2).toFixed(3) };
  }
  const out = {};
  for (const [k, sym] of [['BTC', 'BTCUSDT'], ['ETH', 'ETHUSDT']]) { const days = prep(sym); out[k] = { first: days[0].d, last: days[days.length - 1].d, cross: cross(days), pullback: pullback(days) }; }
  window.VWRES = out; return JSON.stringify(out);
})();
