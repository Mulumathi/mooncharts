/* Fundamental screen: 9 rules, every NSE main-board company. Data: fundamentals_data.js (FUND, FUND_META). */
(function () {
  if (typeof FUND === 'undefined') return;
  const ROWS = FUND.filter(r => r.fy >= 2023);
  const RULES = [
    ['Market cap ₹200–10,000 cr', r => r.mc, v => '₹' + fmt(v, 0) + ' cr'],
    ['Daily turnover ≥ ₹1 cr', r => r.lq, v => '₹' + fmt(v, 2) + ' cr'],
    ['Promoter holding > 40%', r => r.pr, v => fmt(v, 1) + '%'],
    ['Interest cover ≥ 4×', r => r.ic, v => fmt(v, 1) + '×'],
    ['PEG below 1', r => r.pg, v => fmt(v, 2)],
    ['EPS up in 2 of last 3 years', r => r.eu, v => v + ' of 3'],
    ['Share dilution < 3% a year', r => r.dl, v => fmt(v, 1) + '% a year'],
    ['Other income < 20% of profit', r => r.oi, v => fmt(v, 1) + '%'],
    ['Sales growth > 12% a year (3 yrs)', r => r.sg, v => fmt(v, 1) + '%'],
  ];
  const COLS = [
    ['k', 'Rules passed', r => r.k, v => v + ' / 9'],
    ['mc', 'Market cap ₹cr', r => r.mc, v => fmt(v, 0)],
    ['pe', 'P/E', r => r.pe, v => fmt(v, 1)],
    ['pg', 'PEG', r => r.pg, v => fmt(v, 2)],
    ['sg', 'Sales growth 3y', r => r.sg, v => fmt(v, 1) + '%'],
    ['eg', 'EPS growth 3y', r => r.eg, v => fmt(v, 1) + '%'],
    ['em', 'EBITDA margin', r => r.em, v => fmt(v, 1) + '%'],
    ['ic', 'Interest cover', r => r.ic, v => fmt(v, 1) + '×'],
    ['pr', 'Promoter', r => r.pr, v => fmt(v, 1) + '%'],
    ['r1', '1-year return', r => r.r1, v => (v > 0 ? '+' : '') + fmt(v, 1) + '%'],
  ];
  const CHIPS = [['All 9 rules', 9], ['8 or more', 8], ['7 or more', 7], ['All companies', 0]];
  let minK = 9, sortK = 'mc', sortD = -1, open = null;

  function fmt(v, d) { return v == null ? '–' : Number(v).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  const mark = x => x === true ? '<span style="color:var(--up)">✓</span>' : x === false ? '<span style="color:var(--dn)">✗</span>' : '<span class="mut">–</span>';

  const sec = document.getElementById('v-screeners');
  const box = document.createElement('div');
  box.id = 'fscr';
  box.style.marginTop = '40px';
  box.innerHTML = `
  <style>#fscr .fsd td{text-align:left;white-space:normal;padding:6px 8px}#fscr .fsd td:last-child{text-align:right}#fscr .fsw{position:sticky;left:0;max-width:min(860px,calc(100vw - 56px))}</style>
  <div class="hd"><div><h2>Fundamental screen: 9 rules</h2>
  <p>Every NSE main-board company tested against nine fundamental rules. A company's row shows its numbers and which rules it passes. This is a rule-based screen for learning, not a recommendation.</p></div></div>
  <div class="chips" id="fsChips"></div>
  <div class="card" style="margin-bottom:16px"><div class="fbar"><label>Search<input id="fsQ" placeholder="Symbol or name" autocomplete="off"></label></div></div>
  <div class="card scroll" style="padding:0;max-height:760px"><table id="fsT"></table></div>
  <p class="mut sm" id="fsN"></p>
  <div class="card" style="margin-top:16px"><h3>The nine rules</h3><ol class="sm" style="margin:8px 0 0 18px;line-height:1.7">
  <li>Market cap between ₹200 crore and ₹10,000 crore</li>
  <li>Median daily traded value over the last 6 months of at least ₹1 crore</li>
  <li>Promoter and promoter group hold more than 40% (latest quarter filed)</li>
  <li>Interest cover of 4 times or more: (profit before tax + interest) ÷ interest</li>
  <li>PEG below 1: P/E ÷ 3-year growth in core EPS (EPS without exceptional items)</li>
  <li>Core EPS grew in at least 2 of the last 3 years</li>
  <li>Share count grew less than 3% a year over 3 years (bonus issues and splits excluded)</li>
  <li>Other income is less than 20% of profit before tax</li>
  <li>Sales grew more than 12% a year over 3 years</li></ol>
  <p class="mut sm" style="margin-top:10px">“–” means the number could not be worked out from the filings; the rule then counts as not passed. Banks and finance companies are shown, but rules 4, 8 and 9 do not apply to them.</p></div>
  <p class="mut sm" id="fsSrc"></p>`;
  sec.appendChild(box);

  const $ = id => document.getElementById(id);
  $('fsSrc').textContent = `Prices as of ${new Date(FUND_META.price_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}. Company figures from annual results filed with NSE (latest year in this data: FY${String(FY_LATEST()).slice(2)}); promoter holding from NSE shareholding filings. P/E uses that year's EPS. Educational purpose only.`;
  function FY_LATEST() { return Math.max(...ROWS.map(r => r.fy)); }

  function draw() {
    $('fsChips').innerHTML = CHIPS.map(([t, k]) => `<button data-k="${k}" aria-pressed="${k === minK}">${t} (${ROWS.filter(r => r.k >= k).length})</button>`).join('');
    const q = $('fsQ').value.trim().toLowerCase();
    const col = COLS.find(c => c[0] === sortK);
    let rows = ROWS.filter(r => r.k >= minK && (!q || (r.s + ' ' + r.n).toLowerCase().includes(q)));
    rows.sort((a, b) => { const x = col[2](a), y = col[2](b); if (x == null) return 1; if (y == null) return -1; return (x - y) * sortD; });
    const shown = rows.slice(0, 300);
    $('fsT').innerHTML = '<thead><tr><th>Company</th>' + COLS.map(c => `<th><button class="sb" data-s="${c[0]}">${c[1]}${sortK === c[0] ? (sortD < 0 ? ' ↓' : ' ↑') : ''}</button></th>`).join('') + '</tr></thead><tbody>' +
      shown.map(r => `<tr class="go" data-sym="${esc(r.s)}"><td style="text-align:left"><b>${esc(r.s)}</b><br><span class="mut sm">${esc(String(r.n).slice(0, 34))}</span></td>` +
        COLS.map(c => `<td>${c[3] && c[2](r) != null ? c[3](c[2](r)) : '–'}</td>`).join('') + '</tr>' +
        (open === r.s ? detail(r) : '')).join('') + '</tbody>';
    $('fsN').textContent = `${rows.length.toLocaleString('en-IN')} of ${ROWS.length.toLocaleString('en-IN')} companies` + (rows.length > 300 ? ', showing the first 300. Search or sort to find others.' : '.') + ' Select a row to see each rule.';
  }

  function caseLink(sym) {
    const L = typeof CASES !== 'undefined' ? CASES : [];
    const c = L.find(x => (x.sym || '').toUpperCase() === sym);
    return c ? `<p style="margin-top:8px"><a href="#cases-${c.id}">Read Case File #${String(c.no).padStart(3, '0')} →</a></p>` : '';
  }
  function detail(r) {
    const facts = [['Price', '₹' + fmt(r.p, 2)], ['Sales FY' + String(r.fy).slice(2), r.sl == null ? '–' : '₹' + fmt(r.sl, 0) + ' cr'], ['Net profit FY' + String(r.fy).slice(2), r.np == null ? '–' : '₹' + fmt(r.np, 0) + ' cr'],
      ['Core EPS', r.eps == null ? '–' : '₹' + fmt(r.eps, 2)], ['Share dilution', r.dl == null ? '–' : fmt(r.dl, 1) + '% a year'], ['Other income / profit', r.oi == null ? '–' : fmt(r.oi, 1) + '%'],
      ['Promoter holding', r.pr == null ? '–' : fmt(r.pr, 1) + '% (' + (r.pq || '') + ')'], ['Daily turnover', r.lq == null ? '–' : '₹' + fmt(r.lq, 2) + ' cr']];
    return `<tr><td colspan="${COLS.length + 1}" style="background:var(--bg2,#f6f8fb);text-align:left"><div class="fsw" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;padding:6px 2px">
      <div><b>Rule by rule</b><table class="sm fsd" style="margin-top:6px">${RULES.map((x, i) => `<tr><td>${mark(r.R[i])}</td><td>${x[0]}</td><td class="mut">${x[1](r) == null ? '–' : x[2](x[1](r))}</td></tr>`).join('')}</table></div>
      <div><b>Key numbers</b><table class="sm fsd" style="margin-top:6px">${facts.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
      ${caseLink(r.s)}</div></div></td></tr>`;
  }

  box.addEventListener('click', e => {
    const c = e.target.closest('#fsChips button'); if (c) { minK = +c.dataset.k; open = null; draw(); return; }
    const s = e.target.closest('button.sb[data-s]'); if (s && box.contains(s)) { const k = s.dataset.s; if (sortK === k) sortD = -sortD; else { sortK = k; sortD = -1; } draw(); return; }
    const t = e.target.closest('tr.go[data-sym]'); if (t) { open = open === t.dataset.sym ? null : t.dataset.sym; draw(); }
  });
  $('fsQ').addEventListener('input', draw);
  draw();
})();
