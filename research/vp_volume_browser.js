// Volume-profile case, real Binance volume. Runs in a browser tab on fapi.binance.com after the 5-minute klines
// (open, high, low, close, volume) are loaded into RAW.days[sym][YYYY-MM-DD]. Same logic as run_vp() in trial_cases.py;
// the TPO version is recomputed here as a check that the port matches the Python results.
(() => {
  const COST = 0.0012, SPLIT = '2025-01-01';
  let seed = 99; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const choice = a => a[Math.floor(rnd() * a.length)];
  const erfc = x => { const t = 1 / (1 + 0.5 * x), y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : 2 - y; };
  const p2 = t => +erfc(Math.abs(t) / Math.SQRT2).toFixed(3);
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const tstat = a => { if (a.length < 3) return 0; const m = mean(a), sd = Math.sqrt(mean(a.map(x => (x - m) ** 2))); return sd ? m / (sd / Math.sqrt(a.length)) : 0; };
  const prop = (k1, n1, k2, n2) => { const p = (k1 + k2) / (n1 + n2), se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2)); return se ? p2((k1 / n1 - k2 / n2) / se) : null; };
  const r3 = x => Math.round(x * 1000) / 1000;
  const summR = (R, D) => { const a = R.filter((_, i) => D[i] < SPLIT), b = R.filter((_, i) => D[i] >= SPLIT);
    return { n: R.length, win: Math.round(100 * R.filter(x => x > 0).length / R.length), avgR: r3(mean(R)), design_R: r3(mean(a)), check_R: r3(mean(b)), p: p2(tstat(R)) }; };
  function poc(bars, tick, useVol) {
    const cnt = new Map();
    for (const [o, h, l, c, v] of bars) { const lo = Math.floor(l / tick), hi = Math.floor(h / tick), w = useVol ? v / (hi - lo + 1) : 1; for (let k = lo; k <= hi; k++) cnt.set(k, (cnt.get(k) || 0) + w); }
    let mx = -Infinity; for (const v of cnt.values()) if (v > mx) mx = v;
    const ks = [...cnt].filter(([k, v]) => v === mx).map(([k]) => k).sort((a, b) => a - b);
    const mid = (bars[0][0] + bars[bars.length - 1][3]) / 2; let best = ks[0];
    for (const k of ks) if (Math.abs(k * tick - mid) < Math.abs(best * tick - mid)) best = k;
    return (best + 0.5) * tick;
  }
  function run(sym, useVol) {
    seed = 99;
    const all = RAW.days[sym], ds0 = Object.keys(all).sort().filter(d => all[d].length >= 280), lock = ds0[ds0.length - 50];
    const days = ds0.filter(d => d < lock).map(d => { const b = all[d]; return { d, b, O: b[0][0], H: Math.max(...b.map(x => x[1])), L: Math.min(...b.map(x => x[2])) }; });
    const prg = [null], pocs = [null];
    for (let i = 1; i < days.length; i++) { const q = days[i - 1]; prg.push(q.H - q.L); pocs.push(poc(q.b, Math.max((q.H - q.L) / 60, 1e-9), useVol)); }
    const dpool = []; for (let i = 1; i < days.length; i++) { const x = Math.abs(days[i].O - pocs[i]) / prg[i]; if (x >= 0.05) dpool.push(x); }
    const hit = [], hitc = [], R = [], D = [], Rc = [];
    const touched = (bars, lv) => bars.some(b => b[2] <= lv && lv <= b[1]);
    for (let i = 1; i < days.length; i++) {
      const o = days[i].O, pc = pocs[i], bars = days[i].b.slice(1);
      if (Math.abs(o - pc) < 0.05 * prg[i]) continue;
      hit.push(touched(bars, pc) ? 1 : 0);
      const rl = o + choice(dpool) * prg[i] * (rnd() < 0.5 ? 1 : -1);
      hitc.push(touched(bars, rl) ? 1 : 0);
      for (const [lev, real] of [[pc, true], [rl, false]]) {
        const side = lev > o ? 1 : -1, ent = bars[0][0], dd = Math.abs(lev - ent);
        if (dd < 0.05 * prg[i] || (lev - ent) * side <= 0) continue;
        const stop = ent - side * 0.5 * dd, risk = 0.5 * dd; let rr = null;
        for (const b of bars) { if (side === 1 ? b[2] <= stop : b[1] >= stop) { rr = -1; break; } if (side === 1 ? b[1] >= lev : b[2] <= lev) { rr = 2; break; } }
        if (rr === null) rr = (bars[bars.length - 1][3] - ent) * side / risk;
        (real ? R : Rc).push(rr - COST * ent / risk); if (real) D.push(days[i].d);
      }
    }
    const sh = a => a.reduce((s, x) => s + x, 0);
    return { sessions: days.length, first: days[0].d, last: days[days.length - 1].d, days: hit.length, poc_touched_pct: Math.round(1000 * sh(hit) / hit.length) / 10,
      random_level_touched_pct: Math.round(1000 * sh(hitc) / hitc.length) / 10, p: prop(sh(hit), hit.length, sh(hitc), hitc.length), trade: { ...summR(R, D), random_avgR: r3(mean(Rc)) } };
  }
  window.VPRES = { BTC_tpo: run('BTCUSDT', false), ETH_tpo: run('ETHUSDT', false), BTC_volume: run('BTCUSDT', true), ETH_volume: run('ETHUSDT', true) };
  return JSON.stringify(window.VPRES);
})();
