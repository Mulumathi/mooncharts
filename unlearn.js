/* Mooncharts · Unlearn: "Technical Analysis on Trial". Data from unlearn_data.js (research/trial_cases.py -> trial_export.py). */
(function () {
const U = window.UNLEARN; if (!U) return;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.getElementById('v-unlearn'); if (!root) return;

// fonts and styles, scoped to the Unlearn section
const lk = document.createElement('link'); lk.rel = 'stylesheet';
lk.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=DM+Mono:wght@400;500&family=Lora:ital,wght@1,500;1,600&family=Caveat:wght@600&display=swap';
document.head.appendChild(lk);
const css = document.createElement('style');
css.textContent = `
#v-unlearn{margin-inline:calc(50% - 50vw);--red:#d84127;--red2:#a5311f;--ink:#1c1c1b;--paper:#faf9f5;--panel:#f3f2ed;--rule:#cdcac0;--grey:#54534e;--soft:#aaa9a1;
 color-scheme:light;background:var(--paper);color:var(--ink);font:17px/1.6 "DM Sans",system-ui,sans-serif;font-variant-numeric:tabular-nums;padding-bottom:40px}
#v-unlearn svg text{font-family:'DM Mono',monospace}
#v-unlearn .uw{max-width:1180px;margin:0 auto;padding:0 32px}
#v-unlearn h1,#v-unlearn h2,#v-unlearn h3{font-family:"DM Sans",system-ui,sans-serif;color:var(--ink);letter-spacing:-.035em;margin:0}
#v-unlearn .it{font-family:Lora,Georgia,serif;font-style:italic;font-weight:500;color:var(--red);letter-spacing:-.02em}
#v-unlearn .kick{font:500 13px "DM Mono",monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--grey);display:flex;align-items:center;gap:14px;margin:0 0 18px}
#v-unlearn .kick:before{content:"";width:32px;height:2px;background:var(--red)}
#v-unlearn .mono{font-family:"DM Mono",monospace}
#v-unlearn a{color:var(--ink)}
#v-unlearn .hero{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:40px;align-items:center;padding:48px 0 40px}
#v-unlearn .hero h1{font-size:clamp(52px,8vw,104px);line-height:.92;font-weight:800}
#v-unlearn .hero h1 .it{font-size:1.08em;display:block;margin-top:6px}
#v-unlearn .lede{font-size:19px;color:var(--grey);max-width:30em;margin:26px 0 28px}
#v-unlearn .btns{display:flex;gap:26px;align-items:center;flex-wrap:wrap}
#v-unlearn .bk{background:var(--ink);color:var(--paper);text-decoration:none;font-weight:700;padding:14px 24px;border-radius:3px}
#v-unlearn .ln{font-weight:700;text-decoration:none;border-bottom:2px solid var(--ink);padding-bottom:2px}
#v-unlearn .cap{font:12px "DM Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--grey);text-align:right;margin:6px 0 0}
#v-unlearn .score{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid var(--ink);border-bottom:1px solid var(--rule);margin:8px 0 0}
#v-unlearn .score div{padding:18px 20px;border-right:1px solid var(--rule)}#v-unlearn .score div:last-child{border-right:0}
#v-unlearn .score b{display:block;font-size:44px;font-weight:800;letter-spacing:-.04em;line-height:1}
#v-unlearn .score span{font:12px "DM Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--grey)}
#v-unlearn section.blk{padding:64px 0 8px;border-top:1px solid var(--rule);margin-top:56px}
#v-unlearn .h2{font-size:clamp(36px,5vw,56px);font-weight:800;line-height:1}
#v-unlearn .chips{display:flex;gap:8px;flex-wrap:wrap;margin:26px 0 22px}
#v-unlearn .chips button{font:500 14px "DM Sans",sans-serif;background:transparent;border:1px solid var(--rule);color:var(--ink);padding:7px 14px;border-radius:999px;cursor:pointer}
#v-unlearn .chips button[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
#v-unlearn .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid var(--ink)}
#v-unlearn .ulc{display:flex;flex-direction:column;gap:10px;padding:22px 20px 22px;border-right:1px solid var(--rule);border-bottom:1px solid var(--rule);text-decoration:none;color:var(--ink);min-height:230px;background:var(--paper);transition:background .15s}
#v-unlearn .ulc:hover{background:#fff}
#v-unlearn .ulc:nth-child(4n){border-right:0}
#v-unlearn .ulc .no{font:12px "DM Mono",monospace;color:var(--grey);letter-spacing:.1em}
#v-unlearn .ulc h3{font-size:22px;font-weight:700;letter-spacing:-.02em}
#v-unlearn .ulc p{margin:0;color:var(--grey);font-size:15px;line-height:1.45;flex:1}
#v-unlearn .stamp{align-self:flex-start;font:500 12px "DM Mono",monospace;letter-spacing:.14em;text-transform:uppercase;border:1.5px solid currentColor;padding:4px 9px;border-radius:2px;transform:rotate(-2deg)}
#v-unlearn .stamp.U{color:var(--red)}#v-unlearn .stamp.I{color:#9a6a00}#v-unlearn .stamp.K{color:#2f6b3a}#v-unlearn .stamp.N{color:var(--soft);border-style:dashed}
#v-unlearn .ver{margin-top:40px;border-top:2px solid var(--ink);padding-top:18px}
#v-unlearn .ver .vh{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;flex-wrap:wrap}
#v-unlearn .ver .vh h3{font-size:22px;font-weight:700;letter-spacing:-.02em}
#v-unlearn .ver .vh .stamp{transform:none;font-size:11px}
#v-unlearn .ver p.rt{color:var(--grey);margin:8px 0 0;max-width:62em}
#v-unlearn td.ok{color:#2f6b3a;font-weight:500}
#v-unlearn a.tk{display:block;text-decoration:none;color:var(--ink);background:var(--panel);border-left:3px solid var(--red);padding:28px 30px 30px}#v-unlearn a.tk p:not(.kick){color:var(--grey);max-width:42em;margin:14px 0 22px}#v-unlearn a.tk .bk{display:inline-block}
#v-unlearn .big3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:2px solid var(--ink);border-bottom:1px solid var(--rule);margin-top:30px}#v-unlearn .big3 div{padding:20px 22px;border-right:1px solid var(--rule)}#v-unlearn .big3 div:last-child{border-right:0}#v-unlearn .big3 b{display:block;font-size:46px;font-weight:800;letter-spacing:-.04em;line-height:1}#v-unlearn .big3 span{font-size:15px;color:var(--grey)}
#v-unlearn .tsec{margin-top:56px}#v-unlearn .tsec h2{font-size:clamp(28px,3.6vw,40px);font-weight:800;line-height:1.05;margin:0 0 14px}#v-unlearn .tsec>p{color:var(--grey);max-width:46em;margin:0 0 12px}
#v-unlearn .warn{border:1.5px solid var(--red);padding:18px 22px;margin-top:22px;background:#fff}#v-unlearn .warn b{color:var(--red2)}
@media(max-width:600px){#v-unlearn .tsec td:first-child{white-space:normal;min-width:120px;font-size:14px}#v-unlearn .tsec th,#v-unlearn .tsec td{padding:8px 6px}#v-unlearn .big3{grid-template-columns:minmax(0,1fr)}#v-unlearn .big3 div{border-right:0;border-bottom:1px solid var(--rule)}}
#v-unlearn .what{font-size:18px;color:var(--ink);margin:0}
#v-unlearn .courses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:2px solid var(--ink);margin-top:28px}
#v-unlearn .courses a{padding:22px 24px 22px 0;border-bottom:1px solid var(--rule);text-decoration:none;color:var(--ink)}
#v-unlearn .courses a:nth-child(odd){border-right:1px solid var(--rule)}#v-unlearn .courses a:nth-child(even){padding-left:24px}
#v-unlearn .courses h3{font-size:22px;font-weight:700;margin:6px 0}#v-unlearn .courses p{margin:0;color:var(--grey);font-size:15px}
@media(max-width:600px){#v-unlearn .courses{grid-template-columns:minmax(0,1fr)}#v-unlearn .courses a{border-right:0!important;padding-left:0!important}}
#v-unlearn .meth{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:56px}
#v-unlearn .ex{background:var(--panel);border-left:3px solid var(--red);padding:22px 24px;margin:26px 0 18px;font-size:17px}
#v-unlearn .ex b{font-weight:700}
#v-unlearn ol.rules{list-style:none;margin:0;padding:0;counter-reset:r;border-top:2px solid var(--ink)}
#v-unlearn ol.rules li{counter-increment:r;display:grid;grid-template-columns:48px minmax(0,1fr);gap:8px;padding:18px 0;border-bottom:1px solid var(--rule)}
#v-unlearn ol.rules li:before{content:counter(r,decimal-leading-zero);font:500 14px "DM Mono",monospace;color:var(--red);padding-top:4px}
#v-unlearn ol.rules h3{font-size:20px;font-weight:700;letter-spacing:-.02em;margin-bottom:4px}
#v-unlearn ol.rules p{margin:0;color:var(--grey);font-size:16px}
#v-unlearn .studies{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;border-top:2px solid var(--ink);margin-top:28px}
#v-unlearn .studies article{padding:24px 24px 26px 0;border-bottom:1px solid var(--rule)}
#v-unlearn .studies article:nth-child(odd){border-right:1px solid var(--rule)}#v-unlearn .studies article:nth-child(even){padding-left:24px}
#v-unlearn .studies .by{font:12px "DM Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--red)}
#v-unlearn .studies h3{font-size:22px;margin:6px 0 8px;font-weight:700;letter-spacing:-.02em}
#v-unlearn .studies p{margin:0;color:var(--grey);font-size:16px}
#v-unlearn .calc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;margin-top:28px;border-top:2px solid var(--ink);padding-top:24px}
#v-unlearn .calc label{display:grid;grid-template-columns:minmax(0,1fr) 120px;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--rule);font-size:16px}
#v-unlearn .calc input{font:500 16px "DM Mono",monospace;padding:8px 10px;border:1px solid var(--rule);background:#fff;color:var(--ink);border-radius:2px;width:100%;text-align:right}
#v-unlearn .out{background:var(--ink);color:var(--paper);padding:26px 28px;border-radius:2px}
#v-unlearn .out .big{font-size:52px;font-weight:800;letter-spacing:-.04em;line-height:1;margin:6px 0 14px}
#v-unlearn .out .row{display:flex;justify-content:space-between;border-top:1px solid #3a3a38;padding:9px 0;font-size:15px}
#v-unlearn .out .lab{font:12px "DM Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:#b9b7ae}
#v-unlearn .pos{color:#8fd19e}#v-unlearn .neg{color:#ff8a73}
#v-unlearn .ulnote{font-size:14px;color:var(--grey);margin-top:40px;border-top:1px solid var(--rule);padding-top:16px}
/* case page */
#v-unlearn .crumb{font:13px "DM Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--grey);padding-top:34px}
#v-unlearn .crumb a{color:var(--grey)}
#v-unlearn .chead{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;padding:18px 0 26px;border-bottom:2px solid var(--ink)}
#v-unlearn .chead h1{font-size:clamp(40px,6vw,72px);line-height:.98;font-weight:800}
#v-unlearn .chead .q{font-family:Lora,serif;font-style:italic;font-size:clamp(22px,2.6vw,30px);color:var(--red);margin-top:10px;line-height:1.2}
#v-unlearn .chead .stamp{justify-self:start;font-size:15px;padding:8px 14px;transform:rotate(-4deg)}
#v-unlearn .vline{font-size:22px;font-weight:700;letter-spacing:-.02em;margin:26px 0 0;max-width:40em}
#v-unlearn .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;margin-top:34px}
#v-unlearn .lab2{font:500 12px "DM Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--red);margin:0 0 8px}
#v-unlearn .two p{margin:0 0 6px;color:var(--grey)}
#v-unlearn figure.sk{margin:0;background:#fff;border:1px solid var(--rule);padding:14px}
#v-unlearn figure.sk ol{margin:10px 0 0;padding-left:22px;font-size:15px;color:var(--grey)}
#v-unlearn figure.sk li::marker{font-family:"DM Mono",monospace;color:var(--red)}
#v-unlearn .tw{margin-top:34px}
#v-unlearn .tw h3{font-size:18px;font-weight:700;margin:0 0 8px;letter-spacing:-.01em}
#v-unlearn table{width:100%;border-collapse:collapse;font-size:15px;background:transparent}
#v-unlearn th{background:transparent;font:500 11px "DM Mono",monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--grey);text-align:right;padding:8px 10px;border-bottom:2px solid var(--ink);white-space:nowrap}
#v-unlearn td{padding:10px;border-bottom:1px solid var(--rule);text-align:right;font-family:"DM Mono",monospace;font-size:14px;white-space:nowrap}
#v-unlearn th:first-child,#v-unlearn td:first-child{text-align:left;font-family:"DM Sans",sans-serif;font-weight:700;font-size:15px}
#v-unlearn td.neg{color:var(--red2)}#v-unlearn td.pos{color:#2f6b3a}
#v-unlearn .ulread{margin:30px 0 0;padding:0;list-style:none;border-top:1px solid var(--rule)}
#v-unlearn .ulread li{padding:12px 0 12px 26px;border-bottom:1px solid var(--rule);position:relative}
#v-unlearn .ulread li:before{content:"→";position:absolute;left:0;color:var(--red);font-family:"DM Mono",monospace}
#v-unlearn .pn{display:flex;justify-content:space-between;gap:16px;margin-top:40px;flex-wrap:wrap}
#v-unlearn .scroll{overflow-x:auto}
@media(max-width:980px){#v-unlearn .hero,#v-unlearn .meth,#v-unlearn .two,#v-unlearn .calc{grid-template-columns:minmax(0,1fr)}#v-unlearn .grid{grid-template-columns:repeat(2,minmax(0,1fr))}#v-unlearn .ulc:nth-child(4n){border-right:1px solid var(--rule)}#v-unlearn .ulc:nth-child(2n){border-right:0}}
@media(max-width:600px){#v-unlearn .score{grid-template-columns:repeat(2,minmax(0,1fr))}#v-unlearn .score div:nth-child(2){border-right:0}#v-unlearn .score div:nth-child(-n+2){border-bottom:1px solid var(--rule)}#v-unlearn .uw{padding:0 18px}#v-unlearn .grid{grid-template-columns:minmax(0,1fr)}#v-unlearn .ulc{border-right:0!important;min-height:0}#v-unlearn .studies{grid-template-columns:minmax(0,1fr)}#v-unlearn .studies article{border-right:0!important;padding-left:0!important}#v-unlearn .score b{font-size:34px}#v-unlearn .score div{padding:14px 10px}#v-unlearn .chead{grid-template-columns:minmax(0,1fr)}}
`;
document.head.appendChild(css);

const C = U.topics, CAT = ['Trend', 'Momentum', 'Price levels', 'Volume', 'Concepts'];
const stampCls = v => v === 'Unlearn' ? 'U' : v === 'Use with care' ? 'I' : v === 'Keep' ? 'K' : 'N';
const cnt = v => C.filter(c => c.verdict === v).length, nT = C.filter(c => c.versions.length).length;

// ---------- hero chart: illustrative candles with Fibonacci levels ----------
function heroChart() {
  const W = 640, H = 470, x0 = 20, x1 = 560, top = 40, bot = 360;
  // scripted path: rally, pullback to ~61.8, recovery (illustrative only)
  const path = [];
  const seg = (a, b, n) => { for (let i = 0; i < n; i++) path.push(a + (b - a) * (i / n)); };
  seg(96, 70, 6); seg(70, 4, 22); seg(4, 72, 18); seg(72, 60, 4); seg(60, 18, 14);
  let s = 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const N = path.length, cw = (x1 - x0) / N, py = v => top + (bot - top) * v / 100;
  let g = '', vol = '';
  const lv = [[0, '0.0%'], [23.6, '23.6%'], [38.2, '38.2%'], [50, '50.0%'], [61.8, '61.8%'], [78.6, '78.6%'], [100, '100.0%']];
  for (let i = 0; i <= 18; i++) g += `<line x1="${x0 + i * 30}" y1="${top - 10}" x2="${x0 + i * 30}" y2="${bot + 92}" stroke="#e6e3da"/>`;
  for (let j = 0; j <= 14; j++) g += `<line x1="${x0}" y1="${top - 10 + j * 30}" x2="${x1 + 10}" y2="${top - 10 + j * 30}" stroke="#eeebe3"/>`;
  const fy = p => py(4 + (96 - 4) * p / 100);
  for (const [p, t] of lv) { const y = fy(p), red = p === 61.8; g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${red ? '#d84127' : '#8f8d86'}" stroke-dasharray="5 4" stroke-width="${red ? 1.6 : 1}"/><text x="${W - 6}" y="${y + 5}" text-anchor="end" style="font:15px 'DM Mono',monospace;fill:${red ? '#d84127' : '#54534e'}">${t}</text>`; }
  let prev = path[0];
  for (let i = 0; i < N; i++) {
    const c = path[i] + (rnd() - .5) * 6, o = prev, hi = Math.min(o, c) - rnd() * 5, lo = Math.max(o, c) + rnd() * 5, up = c < o;
    const x = x0 + i * cw + cw / 2, col = up ? '#1c1c1b' : '#d84127';
    g += `<line x1="${x}" y1="${py(hi)}" x2="${x}" y2="${py(lo)}" stroke="${col}" stroke-width="1.3"/><rect x="${x - cw * .3}" y="${py(Math.min(o, c))}" width="${cw * .6}" height="${Math.max(2, py(Math.max(o, c)) - py(Math.min(o, c)))}" fill="${col}"/>`;
    const vh = 18 + rnd() * 52; vol += `<rect x="${x - cw * .32}" y="${bot + 92 - vh}" width="${cw * .64}" height="${vh}" fill="${up ? '#aaa9a1' : '#efb3a6'}"/>`;
    prev = c;
  }
  const cx = x0 + 52 * cw, cy = fy(61.8);
  g += `<ellipse cx="${cx}" cy="${cy - 6}" rx="40" ry="34" fill="none" stroke="#d84127" stroke-width="2.2" transform="rotate(-8 ${cx} ${cy})"/>`;
  g += `<path d="M${cx - 10} ${cy + 78} C ${cx + 5} ${cy + 60}, ${cx + 8} ${cy + 46}, ${cx + 4} ${cy + 32}" fill="none" stroke="#d84127" stroke-width="2.2"/><path d="M${cx - 4} ${cy + 40} L ${cx + 4} ${cy + 30} L ${cx + 12} ${cy + 40}" fill="none" stroke="#d84127" stroke-width="2.2"/>`;
  g += `<text x="${cx - 190}" y="${cy + 104}" style="font:600 40px Caveat,'Bradley Hand','Segoe Print',cursive;fill:#d84127" transform="rotate(-6 ${cx - 150} ${cy + 98})">Signal or noise?</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Illustrative candlestick chart with Fibonacci retracement levels; the 61.8% level is circled with the note: signal or noise?">${g}${vol}</svg>`;
}

// ---------- line sketches with numbered steps ----------
const SK = {
  fib: { pts: [[20, 170], [80, 150], [150, 40], [210, 100], [228, 112], [262, 70], [300, 120]], lines: [[40, '0%'], [108, '61.8%', 1], [130, '78.6%'], [170, '100%']], marks: [[20, 170, 1], [150, 40, 2], [228, 112, 3], [300, 120, 4]],
    steps: ['Swing low.', 'Swing high. Draw the retracement between them.', 'Price pulls back to 61.8%. The rule says buy here, stop below 78.6%.', 'The test: does it bounce more often than at any other line? It did not.'] },
  rsi: { pts: [[20, 40], [90, 80], [150, 118], [180, 112], [230, 80], [300, 92]], lines: [[150, 'RSI 30', 1]], marks: [[150, 118, 1], [180, 112, 2], [300, 92, 3]], panel: 1,
    steps: ['Price falls and RSI drops below 30: "oversold".', 'RSI crosses back above 30: the rule says buy.', 'The test: were the next 5 days better than an ordinary day? Slightly, but not enough to prove.'] },
  ema: { pts: [[20, 120], [70, 110], [110, 70], [160, 60], [200, 95], [240, 120], [300, 90]], pts2: [[20, 110], [80, 112], [130, 92], [180, 78], [230, 98], [300, 104]], leg: ['9 EMA', '21 EMA'], marks: [[118, 86, 1], [215, 104, 2], [300, 90, 3]],
    steps: ['Fast 9 EMA crosses above the slow 21 EMA: buy.', 'It crosses back below: sell. By now much of the move is gone.', 'Repeat. In sideways markets each cross costs a little; the costs add up.'] },
  sma: { pts: [[20, 175], [60, 165], [100, 120], [140, 70], [190, 45], [240, 70], [300, 112]], pts2: [[20, 135], [110, 132], [190, 110], [250, 92], [300, 95]], marks: [[88, 133, 1], [190, 45, 2], [274, 93, 3]], leg: ['50-day', '200-day'],
    steps: ['Golden cross: the 50-day moves above the 200-day. Price has already risen a lot.', 'The top often comes soon after.', 'Death cross: you exit late. Holding throughout earned more.'] },
  st: { pts: [[20, 100], [50, 80], [80, 110], [110, 75], [140, 115], [170, 80], [200, 120], [240, 60], [300, 40]], marks: [[50, 80, 1], [80, 110, 2], [110, 75, 3], [240, 60, 4]],
    steps: ['Supertrend turns green: buy.', 'Price dips, it turns red: sell (small loss).', 'Turns green again: buy (another small loss). Every flip pays costs.', 'Occasionally a real trend pays for some of the flips, but not all of them.'] },
  cpr: { pts: [[20, 95], [70, 102], [100, 92], [130, 70], [160, 90], [190, 118], [240, 110], [300, 100]], lines: [[88, 'TC'], [100, 'BC']], band: [88, 100], marks: [[130, 70, 1], [190, 118, 2], [300, 100, 3]],
    steps: ['Narrow CPR. The rule says a trending day is coming; price breaks above the CPR: buy.', 'Price falls back through the CPR and hits the stop.', 'The day ends inside a normal range. This was the common outcome.'] },
  pivot: { pts: [[20, 60], [70, 90], [120, 128], [150, 110], [180, 134], [230, 150], [300, 140]], lines: [[60, 'P'], [128, 'S1', 1]], marks: [[120, 128, 1], [150, 110, 2], [230, 150, 3]],
    steps: ['Price reaches S1: the rule says buy, target the pivot P.', 'A small bounce.', 'Then it breaks through. S1 held about as often as any random line.'] },
  vp: { pts: [[60, 60], [100, 50], [140, 70], [180, 58], [220, 80], [260, 64], [300, 72]], lines: [[120, 'POC', 1]], profile: 1, marks: [[60, 60, 1], [300, 72, 2]],
    steps: ['Today opens away from yesterday\'s busiest price (POC). The rule says trade back toward it.', 'Price never comes back. It reached the POC no more often than a random level.'] },
};
function sketch(id) {
  const s = SK[id], W = 330, H = s.panel ? 230 : 190;
  let g = '';
  if (s.band) g += `<rect x="16" y="${s.band[0]}" width="250" height="${s.band[1] - s.band[0]}" fill="#f3d4cc"/>`;
  if (s.profile) [[96, 30], [104, 52], [112, 80], [120, 104], [128, 78], [136, 50], [144, 28], [152, 16]].forEach(([y, w]) => g += `<rect x="16" y="${y - 3}" width="${w * .45}" height="7" fill="#d9d6cd"/>`);
  (s.lines || []).forEach(([y, t, red]) => g += `<line x1="16" y1="${y}" x2="266" y2="${y}" stroke="${red ? '#d84127' : '#8f8d86'}" stroke-dasharray="5 4"/><text x="322" y="${y + 4}" style="font:11px 'DM Mono',monospace;fill:${red ? '#d84127' : '#54534e'}" text-anchor="end">${t}</text>`);
  const X = x => 16 + (x - 16) * 0.82, pl = p => p.map(q => X(q[0]) + ',' + q[1]).join(' ');
  if (s.pts2) g += `<polyline points="${pl(s.pts2)}" fill="none" stroke="#d84127" stroke-width="2"/>`;
  g += `<polyline points="${pl(s.pts)}" fill="none" stroke="#1c1c1b" stroke-width="2.4" stroke-linejoin="round"/>`;
  if (s.leg) g += `<text x="18" y="16" style="font:11px 'DM Mono',monospace;fill:#1c1c1b">— ${s.leg[0]}</text><text x="100" y="16" style="font:11px 'DM Mono',monospace;fill:#d84127">— ${s.leg[1]}</text>`;
  if (s.panel) { g += `<line x1="16" y1="196" x2="266" y2="196" stroke="#cdcac0"/><polyline points="${pl([[20,170],[90,188],[150,206],[180,196],[230,178],[300,182]])}" fill="none" stroke="#54534e" stroke-width="1.6"/><line x1="16" y1="200" x2="266" y2="200" stroke="#d84127" stroke-dasharray="4 4"/><text x="18" y="224" style="font:10px 'DM Mono',monospace;fill:#54534e">RSI (14) · 30 line</text>`; }
  s.marks.forEach(([x0, y, n]) => { const x = X(x0); g += `<circle cx="${x}" cy="${y}" r="10" fill="#d84127"/><text x="${x}" y="${y + 4}" text-anchor="middle" style="font:11px 'DM Mono',monospace;fill:#fff">${n}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line sketch of the rule with numbered steps">${g}</svg><ol>${s.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
}

const STUDIES = [
  ['Tsinaslanidis, Guijarro & Voukelatos · 2022', 'Fibonacci versus random levels', 'Across three equity markets, price behaved the same around Fibonacci zones and around other zones. Expert Systems with Applications.'],
  ['S. K. Mitra · 2011', 'Moving averages in India', 'On Nifty and Junior Nifty from December 2000 to November 2010, many moving-average rules showed profits before costs that disappeared after trading costs. "Usefulness of Moving Average Based Trading Rules in India", International Journal of Business and Management.'],
  ['Brock, Lakonishok & LeBaron · 1992', 'Evidence in favour of technical signals', 'On the Dow Jones from 1897 to 1986, returns after buy signals beat returns after sell signals for the rules studied. That alone does not show what a trader could keep after costs. Journal of Finance.'],
  ['Bajgrowicz & Scaillet · 2012', 'Could traders pick the winners in advance?', 'Revisiting Dow data through 2011, past performance did not reliably pick future winning rules, and modest trading costs erased the apparent gains. Journal of Financial Economics.'],
];
const RULES0 = [
  ['Write the rule before opening the chart.', 'Instrument, dates, settings, stop and exit are fixed first. Every qualifying signal counts, including the failures.'],
  ['Give chance a fair comparison.', 'A bounce at a famous level is compared with bounces at random levels. A trade is compared with random entries of the same length, direction and risk.'],
  ['Separate prediction from profit.', 'Every result here is after costs: 0.04% per round trip on Nifty and Bank Nifty futures, 0.12% plus funding on Binance futures, 0.015–0.02% on EUR/USD and GBP/USD.'],
  ['Keep the final period untouched.', 'Rules are judged on 2022–24 and checked on 2025–26. The latest 50 sessions of each market are locked away for later replay.'],
  ['One verdict rule for everything.', 'A market passes only if the rule made money after costs over the whole period, in 2022–24 and again in 2025–26, and beat random entries. Out of six markets: 4–6 pass is Keep, 1–3 is Use with care, none is Unlearn. A failed rule tells us only about the version and markets tested.'],
];
const RULES = RULES0;

function courses() {
  const L = (window.COURSES || []).filter(c => ['busted', 'unlearn'].includes(c.id));
  if (!L.length) return '';
  return `<section class="blk"><p class="kick">Courses</p><h2 class="h2">Read the <span class="it">full story</span></h2><div class="courses">${L.map(c => `<a href="#learn-${c.id}-1"><span class="mono" style="font-size:12px;color:var(--grey);letter-spacing:.1em;text-transform:uppercase">${c.ch.length} chapters</span><h3>${esc(c.title)}</h3><p>${esc(c.blurb)}</p></a>`).join('')}</div></section>`;
}
function home() {
  const m = U.meta;
  return `<div class="uw">
  <div class="hero">
    <div><p class="kick">Market investigations</p>
      <h1>Technical<br>Analysis<span class="it">on Trial.</span></h1>
      <p class="lede">Can a chart tell you what happens next? We tested ${nT} popular indicators and concepts, the way YouTube and Instagram teach them, on Nifty, Bank Nifty, BTC, ETH, EUR/USD and GBP/USD. After costs, against chance.</p>
      <div class="btns"><a class="bk" href="#unlearn-cases">Read the case files</a><a class="ln" href="#unlearn-method">How we test</a></div>
    </div>
    <div><figure style="margin:0">${heroChart()}</figure><p class="cap">Illustrative chart / Fibonacci retracement</p></div>
  </div>
  <div class="score s4"><div><b>${cnt('Keep')}</b><span>Keep</span></div><div><b>${cnt('Use with care')}</b><span>Use with care</span></div><div><b class="it" style="font-size:48px">${cnt('Unlearn')}</b><span>Unlearn</span></div><div><b>${C.length - nT}</b><span>Not tested yet</span></div></div>
  <section class="blk" id="unlearn-cases-s"><p class="kick">Case files</p><h2 class="h2">The verdicts</h2>
    <div class="chips" id="ulChips"><button aria-pressed="true" data-c="">All (${C.length})</button>${CAT.map(c => `<button aria-pressed="false" data-c="${c}">${c}</button>`).join('')}</div>
    <div class="grid" id="ulGrid"></div>
    <p class="ulnote">Data: Nifty 50 and Bank Nifty (NSE), BTC and ETH (Binance futures), EUR/USD and GBP/USD (Dukascopy), ${esc(U.period)}. Test code: <a href="https://github.com/Mulumathi/mooncharts/tree/main/research">research/</a>.</p>
  </section>
  <section class="blk"><a class="tk" href="#unlearn-takeaway"><p class="kick">The takeaway</p><h2 class="h2">What <span class="it">survives</span> the market</h2><p>${C.filter(c => c.versions.length).length} concepts, six markets, five years, and no Keep. Here is what that means for your trading: one rule, small size, and where a real edge comes from.</p><span class="bk">Read the takeaway →</span></a></section>
  ${courses()}
  <section class="blk" id="unlearn-method-s"><div class="meth">
    <div><p class="kick">Methodology</p><h2 class="h2">What counts<br>as an <span class="it">edge?</span></h2>
      <div class="ex">Imagine a signal wins <b>60 trades out of 100</b>. Each win earns <b>₹500</b> and each loss costs <b>₹650</b>: that leaves <b>+₹4,000</b>. Spend <b>₹60</b> to enter and exit each trade and the result flips to <b>−₹2,000</b>.</div>
      <a class="ln" href="#unlearn-calc">Try the numbers</a></div>
    <ol class="rules">${RULES.map(([h, p]) => `<li><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
  </div></section>
  <section class="blk"><p class="kick">Research</p><h2 class="h2">What the <span class="it">studies</span> found</h2>
    <p style="color:var(--grey);max-width:40em;margin:16px 0 0">Our tests agree with most published research. Each finding belongs to the rules, markets and years the researchers examined.</p>
    <div class="studies">${STUDIES.map(([b, h, p]) => `<article><div class="by">${esc(b)}</div><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
  </section>
  <section class="blk" id="unlearn-calc-s"><p class="kick">Cost calculator</p><h2 class="h2">Does your edge <span class="it">survive</span> costs?</h2>
    <div class="calc"><div id="ulCalcIn">
      <label>Trades<input type="number" min="1" step="1" value="100" data-k="n"></label>
      <label>Win rate (%)<input type="number" min="0" max="100" step="1" value="60" data-k="w"></label>
      <label>Average win (₹)<input type="number" min="0" step="10" value="500" data-k="a"></label>
      <label>Average loss (₹)<input type="number" min="0" step="10" value="650" data-k="l"></label>
      <label>Cost per trade, in and out (₹)<input type="number" min="0" step="5" value="60" data-k="c"></label></div>
      <div class="out" id="ulCalcOut" aria-live="polite"></div></div>
    <p class="ulnote">Brokerage, exchange charges, STT, GST, stamp duty, spread and slippage all belong in the cost per trade. For educational purposes only. Not investment advice.</p>
  </section></div>`;
}

function casePage(i) {
  const c = C[i], prev = C[i - 1], next = C[i + 1];
  const cellCls = v => /^[−-]/.test(v) && /[%R]/.test(v) ? 'neg' : /^\+/.test(v) && /[%R]/.test(v) ? 'pos' : '';
  const tbl = t => `<div class="tw"><h3>${esc(t.cap)}</h3><div class="scroll"><table><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(v => `<td class="${cellCls(v)}">${esc(String(v).replace(/^-/, '−'))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  const fm = (v, u) => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + (u === 'R/t' ? Math.abs(v).toFixed(2) + 'R' : Math.abs(v).toLocaleString('en-IN', { maximumFractionDigits: 1 }) + (u === 'R' ? 'R' : '%'));
  const cl = v => v > 0 ? 'pos' : v < 0 ? 'neg' : '';
  const ver = v => { const u = (v.rows.find(x => x.n) || {}).unit, rl = u === 'R/t' ? 'Avg per trade' : u === 'R' ? 'Total (risk units)' : 'Total return';
    return `<div class="ver"><div class="vh"><h3>${esc(v.label)}</h3><span class="stamp ${stampCls(v.verdict)}">${esc(v.verdict)} · ${v.pass_} of ${v.rows.length} markets</span></div><p class="rt">${esc(v.text)}</p>
    <div class="scroll" style="margin-top:14px"><table><thead><tr><th>Market</th><th>Trades</th><th>Win rate</th><th>${rl}</th><th>2022–24</th><th>2025–26</th><th>Beat random</th><th>Pass</th></tr></thead><tbody>${v.rows.map(x => x.n ? `<tr><td>${esc(x.m)}</td><td>${x.n.toLocaleString('en-IN')}${x.n < 30 ? ' *' : ''}</td><td>${x.win}%</td><td class="${cl(x.res)}">${fm(x.res, x.unit)}</td><td class="${cl(x.is_)}">${fm(x.is_, x.unit)}</td><td class="${cl(x.oos)}">${fm(x.oos, x.unit)}</td><td>${x.beat ? 'Yes' : 'No'}</td><td class="${x.ok ? 'ok' : 'neg'}">${x.ok ? 'Pass' : 'Fail'}</td></tr>` : `<tr><td>${esc(x.m)}</td><td colspan="7" style="text-align:left;font-family:'DM Sans',sans-serif;color:var(--grey)">${esc(x.note || 'No trades: the rule does not apply to this market')}</td></tr>`).join('')}</tbody></table></div></div>`; };
  const small = c.versions.some(v => v.rows.some(x => x.n && x.n < 30));
  return `<div class="uw">
  <p class="crumb"><a href="#unlearn">Technical Analysis on Trial</a> / Case file ${String(i + 1).padStart(2, '0')} / ${esc(c.cat)}</p>
  <div class="chead"><div><h1>${esc(c.name)}</h1><p class="q">${esc(c.q)}</p></div><span class="stamp ${stampCls(c.verdict)}">${esc(c.verdict)}</span></div>
  <p class="vline">${esc(c.line)}</p>
  <div class="two">
    <div><p class="lab2">What it is</p><p class="what">${esc(c.what)}</p>
      <p class="lab2" style="margin-top:22px">Versions tested</p>${c.versions.length ? `<p>${c.versions.map(v => `${esc(v.label)}: <b style="color:var(--ink)">${esc(v.verdict)}</b>`).join('<br>')}</p>` : '<p>Not tested yet.</p>'}</div>
    ${c.sketch ? `<figure class="sk">${sketch(c.sketch)}</figure>` : '<div></div>'}
  </div>
  ${c.versions.map(ver).join('')}
  ${c.evidence.map(tbl).join('')}
  ${c.read.length ? `<ul class="ulread">${c.read.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
  <p class="ulnote">Results are after costs: 0.04% per round trip on Nifty and Bank Nifty futures (2 and 6 points intraday), 0.10–0.12% plus funding on Binance futures, 0.015% on EUR/USD and 0.02% on GBP/USD. Pass = made money over the whole period, in 2022–24 and in 2025–26, and beat random entries. R is the amount risked on a trade.${small ? ' * Fewer than 30 trades: treat with extra caution.' : ''} p-value: the chance a gap is luck; above 0.05 means it could be. For educational purposes only.</p>
  <div class="pn">${prev ? `<a class="ln" href="#unlearn-${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a class="bk" href="#unlearn-${next.id}">${esc(next.name)} →</a>` : `<a class="bk" href="#unlearn">All case files</a>`}</div>
  </div>`;
}

function takeawayPage() {
  const K = U.takeaway, S = K.sizing, V = K.vrp, tested = C.filter(c => c.versions.length);
  const care = tested.filter(c => c.verdict === 'Use with care').length, unl = tested.filter(c => c.verdict === 'Unlearn').length;
  const pc = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%', cl = v => v > 0 ? 'pos' : v < 0 ? 'neg' : '';
  const lab = { '+0.10R': 'Small edge: +0.10R a trade', '+0.00R': 'No edge: 0R a trade', '-0.10R': 'Typical tested pattern: −0.10R a trade' };
  const risks = ['1%', '2%', '5%', '10%'];
  const sizeTbl = (key, cap) => `<div class="tw"><h3>${cap}</h3><div class="scroll"><table><thead><tr><th>Rule</th>${risks.map(r => `<th>${r} risk</th>`).join('')}</tr></thead><tbody>${Object.keys(S).map(e => `<tr><td>${lab[e] || e}</td>${risks.map(r => { const v = S[e][r][key]; return key === 'median_end_pct' ? `<td class="${cl(v)}">${pc(v)}</td>` : `<td>${v}%</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  const P = V.premium, A = V.short_straddle_at_vix, Cc = V.control_priced_at_past_realised;
  const CHECK = ['Write the exact rule before you look at a chart: entry, stop, exit, size.', 'Test it on at least five years and more than one market, after brokerage, taxes and slippage.', 'Compare it with random entries. If random does as well, the rule is noise.', 'Check both halves of the period. A rule that only worked in one half is luck until proven.', 'Trade one setup at a time and risk 1% or less a trade until the live results match the test.'];
  return `<div class="uw">
  <p class="crumb"><a href="#unlearn">Technical Analysis on Trial</a> / The takeaway</p>
  <div class="chead"><div><h1>The takeaway</h1><p class="q">What survives the market.</p></div></div>
  <p class="vline">We tested ${tested.length} popular indicators and concepts, the way they are taught online, on six markets over five years. Not one passed in most markets.</p>
  <div class="big3"><div><b>0</b><span>passed in 4 or more of the 6 markets (Keep)</span></div><div><b>${care}</b><span>passed in only 1 to 3 markets, mostly on small samples (Use with care)</span></div><div><b class="it">${unl}</b><span>passed nowhere (Unlearn)</span></div></div>

  <div class="tsec"><p class="kick">01 · Why patterns fail</p><h2>Learning more patterns does not add an edge</h2>
    <ul class="ulread"><li>Costs eat small edges. Many rules made a little before costs and lost after them, especially intraday.</li>
    <li>Famous levels behave like random lines. Fibonacci, pivots, CPR and the POC bounced about as often as lines drawn at random.</li>
    <li>Results flip between periods. A rule that made money in 2022–24 often lost in 2025–26, and the other way round.</li>
    <li>More patterns means more reasons to enter, not better entries. On a live chart, ten patterns will always show you a signal.</li></ul></div>

  <div class="tsec"><p class="kick">02 · One rule, small size</p><h2>Size decides whether you <span class="it">survive</span></h2>
    <p>The same rule, traded by 10,000 simulated traders for 500 trades each (35% win rate, winners twice the size of losers), with different risk per trade. Median result after 500 trades:</p>
    ${sizeTbl('median_end_pct', 'Median account result after 500 trades')}
    ${sizeTbl('fell_50pct_from_peak', 'Traders who saw the account fall 50% from its peak')}
    <ul class="ulread"><li>With a small real edge, 1% risk grew the median account ${pc(S['+0.10R']['1%'].median_end_pct)} and almost nobody had a 50% fall. At 10% risk the same edge ended ${pc(S['+0.10R']['10%'].median_end_pct)}, and ${S['+0.10R']['10%'].lost_90pct}% lost 90% of the account.</li>
    <li>Small size cannot rescue a bad rule. With −0.10R a trade, even 1% risk ended ${pc(S['-0.10R']['1%'].median_end_pct)}. It only loses more slowly.</li>
    <li>So: risk management keeps you in the game. An edge is what makes the game worth playing. You need both.</li></ul></div>

  <div class="tsec"><p class="kick">03 · Where a real edge comes from</p><h2>Someone has to <span class="it">pay</span> you</h2>
    <p>Lasting edges come from a reason, not a shape on a chart: a buyer who pays extra for something they need. The best-known one in India is the volatility premium. Option buyers pay for protection, so options are usually priced for bigger moves than actually happen.</p>
    <div class="big3"><div><b>${P.vix_above_realised_pct}%</b><span>of days India VIX was above the move Nifty actually made over the next month</span></div><div><b>${P.avg_vix}</b><span>average India VIX (expected yearly volatility, %)</span></div><div><b>${P.avg_realised_next21}</b><span>average volatility Nifty actually showed (%)</span></div></div>
    <div class="tw"><h3>Estimate: selling a one-month at-the-money Nifty straddle priced at India VIX</h3><div class="scroll"><table><thead><tr><th>Version</th><th>Trades</th><th>Win rate</th><th>Avg per trade (% of Nifty)</th><th>2022–24</th><th>2025–26</th><th>Worst trade</th></tr></thead><tbody>
      <tr><td>Priced at India VIX</td><td>${A.trades_per_run}</td><td>${A.win_pct}%</td><td class="${cl(A.avg_pnl_pct_spot)}">${pc(A.avg_pnl_pct_spot)}</td><td class="${cl(A.design_avg)}">${pc(A.design_avg)}</td><td class="${cl(A.check_avg)}">${pc(A.check_avg)}</td><td class="neg">${pc(A.worst_pct_spot)}</td></tr>
      <tr><td>Control: priced with no premium</td><td>${Cc.trades_per_run}</td><td>${Cc.win_pct}%</td><td class="${cl(Cc.avg_pnl_pct_spot)}">${pc(Cc.avg_pnl_pct_spot)}</td><td class="${cl(Cc.design_avg)}">${pc(Cc.design_avg)}</td><td class="${cl(Cc.check_avg)}">${pc(Cc.check_avg)}</td><td class="neg">${pc(Cc.worst_pct_spot)}</td></tr></tbody></table></div></div>
    <div class="warn"><b>This is not a trade recommendation.</b> These prices are estimated from India VIX, not real option quotes, and costs are an estimate (0.1% of Nifty a trade). The worst month lost ${pc(A.worst_pct_spot).replace('−', '')} of Nifty's value: an unhedged seller can lose more in one month than a year of premium. Any real version needs a hedge (buying further options) and very small size. We will test it with real option prices next.</div>
    <p style="margin-top:18px">Other edges with a reason behind them, not yet tested here: trend following across many unrelated markets, and funding rates in crypto futures.</p></div>

  <div class="tsec"><p class="kick">04 · Before you trade any concept</p><h2>A five-point check</h2>
    <ol class="rules">${CHECK.map(x => `<li><div><p style="color:var(--ink);font-size:17px">${esc(x)}</p></div></li>`).join('')}</ol></div>

  <p class="ulnote">Sizing figures: simulation, 10,000 runs of 500 trades, seeded (research/sizing_sim.py). Volatility figures: India VIX and Nifty 50 daily closes, ${V.period.slice(0, 4)}–${V.period.slice(9, 13)} (research/vrp_results.json). For educational purposes only. Not investment advice.</p>
  <div class="pn"><a class="ln" href="#unlearn-cases">← All case files</a><a class="bk" href="#unlearn">Back to the start</a></div>
  </div>`;
}

function grid(cat) {
  const g = document.getElementById('ulGrid'); if (!g) return;
  g.innerHTML = C.map((c, i) => [c, i]).filter(([c]) => !cat || c.cat === cat).map(([c, i]) =>
    `<a class="ulc" href="#unlearn-${c.id}"><span class="no">${String(i + 1).padStart(2, '0')} · ${esc(c.cat)}</span><h3>${esc(c.name)}</h3><p>${esc(c.q)}</p><span class="stamp ${stampCls(c.verdict)}">${esc(c.verdict)}</span></a>`).join('');
}
function calc() {
  const v = {}; document.querySelectorAll('#ulCalcIn input').forEach(x => v[x.dataset.k] = Math.max(0, parseFloat(x.value) || 0));
  const w = Math.round(v.n * Math.min(v.w, 100) / 100), l = v.n - w, gross = w * v.a - l * v.l, cost = v.n * v.c, net = gross - cost;
  const r = x => (x < 0 ? '−₹' : '₹') + Math.abs(Math.round(x)).toLocaleString('en-IN');
  document.getElementById('ulCalcOut').innerHTML = `<div class="lab">Net result</div><div class="big ${net >= 0 ? 'pos' : 'neg'}">${net >= 0 ? '+' : ''}${r(net)}</div>
   <div class="row"><span>${w} wins × ${r(v.a)}</span><span>${r(w * v.a)}</span></div><div class="row"><span>${l} losses × ${r(v.l)}</span><span>−${r(l * v.l).replace('−', '')}</span></div>
   <div class="row"><span>Before costs</span><span class="${gross >= 0 ? 'pos' : 'neg'}">${gross >= 0 ? '+' : ''}${r(gross)}</span></div><div class="row"><span>Costs (${v.n} × ${r(v.c)})</span><span class="neg">−${r(cost).replace('−', '')}</span></div>
   <div class="row"><span>Costs as a share of the gross edge</span><span>${gross > 0 ? Math.round(100 * cost / gross) + '%' : 'no edge to begin with'}</span></div>`;
}

window.unlearnRoute = function (h) {
  let id = h.replace(/^unlearn-?/, '');
  const old = /^(i|c)-([a-z0-9]+)$/.exec(id);  // links from the earlier Unlearn tab
  if (old) id = ({ ema921: 'ema-crossover', ema2050: 'ema-2050', golden: 'golden-cross', fib: 'fibonacci', vp: 'volume-profile' })[old[2]] || old[2];
  if (id === 'takeaway' && U.takeaway) { root.innerHTML = takeawayPage(); scrollTo(0, 0); document.title = 'The takeaway · Technical Analysis on Trial · Mooncharts'; return; }
  const i = C.findIndex(c => c.id === id);
  if (i >= 0) { root.innerHTML = casePage(i); scrollTo(0, 0); document.title = C[i].name + ' · Technical Analysis on Trial · Mooncharts'; return; }
  root.innerHTML = home(); grid('');
  document.getElementById('ulChips').onclick = e => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#ulChips button').forEach(x => x.setAttribute('aria-pressed', x === b)); grid(b.dataset.c); };
  document.getElementById('ulCalcIn').oninput = calc; calc();
  document.title = 'Technical Analysis on Trial · Unlearn · Mooncharts';
  const sec = { cases: 'unlearn-cases-s', method: 'unlearn-method-s', calc: 'unlearn-calc-s' }[id];
  if (sec) document.getElementById(sec).scrollIntoView(); else scrollTo(0, 0);
};
})();
