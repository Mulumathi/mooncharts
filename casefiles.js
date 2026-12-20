/* Mooncharts · Case Files: one company at a time, investigated by The Business Inspector.
   Educational only. No buy/sell calls, no targets. Every number shows its formula and source. */
(function () {
const root = document.getElementById('v-cases'); if (!root) return;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- case data ---------- */
const CASES = [{
  id: 'ashoka', health: 'weak', no: 1, name: 'Ashoka Buildcon', sym: 'ASHOKA', sector: 'Construction & Infra',
  price: '₹106', mcap: '₹2,976 Cr', date: '19 Dec 2026',
  puzzle: ['Sales fell <span class="cg">25%</span>.', 'Profit rose <span class="cg">49%</span>. How?'],
  teaser: 'Sales fell 25%. Profit rose 49%. How?',
  stats: [['−25%', 'FY26 sales', 'neg'], ['+49%', 'FY26 profit', ''], ['−119', 'Q2 FY27 ₹ Cr', 'neg']],
  clues: [
    { src: 'P&L', q: 'Look below the profit line', wide: true, big: '₹432 Cr', bigNote: 'core profit (approx.)',
      viz: { type: 'split', a: 83, la: 'One-time gains 83%', lb: 'Core business 17%' },
      f: 'Core profit = Net profit − Exceptional gains = ₹2,576 − ₹2,144',
      so: 'Most of the profit came from selling subsidiaries, not from building roads.',
      find: 'P&L · Exceptional items' },
    { src: 'Margins', q: 'Is the core earning less?',
      viz: { type: 'bars', b: [['30.8%', 'FY25', 62], ['27.5%', 'FY26', 55], ['19.6%', 'Q2 FY27', 39, 1]] },
      f: 'EBITDA margin = EBITDA ÷ Revenue = ₹2,066 ÷ ₹7,520',
      so: 'Yes. High-margin toll roads are being sold.',
      find: 'P&L · Operating profit before depreciation' },
    { src: 'Balance sheet', q: 'Where did the money go?',
      viz: { type: 'bars', b: [['₹4,910', 'Debt Sep 25', 70], ['₹2,781', 'Debt Sep 26', 40], ['₹1,822', 'Net debt', 26, 1]] },
      f: 'Net debt = Debt − Cash = ₹2,781 − ₹959',
      so: 'It paid down debt. Cleaner, but the earning assets are gone.',
      find: 'Balance sheet · Borrowings, Cash & bank' },
    { src: 'Cash flow', q: 'Is the core profit real cash?', big: '₹655 Cr', bigNote: 'cash from operations', ring: '1.5×',
      f: 'Cash from operations ÷ Core profit = ₹655 ÷ ₹432',
      so: 'The small core profit is real cash. The headline profit is not.',
      find: 'Cash flow statement · line 1' },
    { src: 'Price', q: 'Is it as cheap as it looks?',
      viz: { type: 'bars', b: [['~1.3×', 'Headline P/E', 14], ['~7×', 'Core P/E', 70, 1]] },
      f: 'Core P/E = Market cap ÷ Core profit = ₹2,976 ÷ ₹432',
      so: 'Always rebuild the P/E from core profit.',
      find: 'Market cap · Clue 01' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '−25%', 'FY26 sales ÷ FY25 sales − 1', 'Revenue shrank as assets were sold.', 'weak'],
      ['Order book cover', '2.1 yrs', 'Order book ÷ Annual sales = ₹15,964 ÷ ₹7,520', 'Work in hand for about 2 years.', 'good'] ] },
    { g: 'Quality', t: [
      ['Core ROE', '6.6%', 'Core profit ÷ Equity = ₹432 ÷ ₹6,579', 'Reported ROE is 15%, but one-time gains inflate it.', 'weak'],
      ['Debtor days', '78', 'Receivables ÷ Sales × 365 (was 44)', 'Customers are paying slower.', 'watch'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹547 Cr', 'Cash from operations − Capex', 'Cash left after investing in the business.', 'good'],
      ['FCF yield', '18.4%', 'FCF ÷ Market cap = ₹547 ÷ ₹2,976', 'Very high, so the market doubts this cash will last.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['Price to book', '0.45×', 'Price ÷ Book value per share = ₹106 ÷ ₹235', 'Trades at under half its book value.', 'watch'],
      ['EV / EBITDA', '2.3×', '(Market cap + Net debt) ÷ EBITDA = ₹4,798 ÷ ₹2,066', 'FY26 EBITDA still includes assets now sold.', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '54.5%', 'Promoter shares ÷ Total shares', 'Majority stays with the founders.', 'good'] ] }
  ],
  rdcf: { fcf: '₹547 Cr', r: '12%', g: '−5.4%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹2,976 = ₹547 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow shrinks about 5% every year, forever.',
    note: 'Simple model: FY26 FCF, 12% required return, no debt adjustment. Change the inputs and the answer changes.' },
  solved: 'Profit rose because Ashoka sold assets. The core business is shrinking, margins are falling and FY27 guidance is cut to flat to +5%. Debt is lower, but the engine is smaller.',
  watch: ['Q3 FY27: does core profit recover without one-time items?', 'Order book ₹15,964 Cr: does it turn into sales growth?', 'More asset sales: more gains, smaller business'],
  sources: 'FY26 audited and Q2 FY27 results (company filings); price, book value, equity, cash flow, debtor days and promoter holding as of 18 Dec 2026. Core profit is approximate: exceptional gains are taken before tax.'
}, {
  id: 'sharda', health: 'mixed', no: 2, name: 'Sharda Cropchem', sym: 'SHARDACROP', sector: 'Agrochemicals',
  price: '₹644', mcap: '₹5,811 Cr', date: '18 Dec 2026 close',
  puzzle: ['Debt-free. ROE <span class="cg">23%</span>. P/E only <span class="cg">9</span>.', 'What is the catch?'],
  teaser: 'Debt-free, ROE 23%, P/E only 9. What is the catch?',
  stats: [['+124%', 'FY26 profit', ''], ['−50%', 'from 52-week high', 'neg'], ['₹0', 'debt', '']],
  clues: [
    { src: 'Margins', q: 'Where did the profit jump come from?', wide: true,
      viz: { type: 'bars', b: [['10%', 'FY24', 30], ['14%', 'FY25', 42], ['20%', 'FY26', 60, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹1,059 ÷ ₹5,268 (FY26)',
      so: 'Margins doubled from the FY24 low. Profit rose from ₹304 Cr to ₹681 Cr.',
      find: 'P&L · Operating profit, Revenue from operations' },
    { src: 'Growth quality', q: 'Is it selling more, or charging more?',
      viz: { type: 'bars', b: [['−5.1%', 'Volume', 16, 1], ['+18.3%', 'Price, FX, mix', 66], ['+13%', 'Revenue', 48]] },
      f: 'Revenue growth = Volume change + Price/FX/mix change (Q2 FY27)',
      so: 'Charging more. Volume fell; price, currency and product mix did the work.',
      find: 'Investor presentation / concall · Q2 FY27' },
    { src: 'Cash flow', q: 'How much profit becomes free cash?', big: '23%', bigNote: 'of profit',
      viz: { type: 'split', a: 23, la: 'Free cash flow ₹158 Cr', lb: 'Not free cash ₹523 Cr' },
      f: 'Free cash flow ÷ Net profit = ₹158 ÷ ₹681 (FY26)',
      so: 'Operating cash is fine (₹656 Cr), but most of it goes back into capex.',
      find: 'Cash flow statement · Operating and investing lines' },
    { src: 'Balance sheet', q: 'Is it safe?', big: '₹846 Cr', bigNote: 'cash & liquid investments, no debt', ring: '166d',
      f: 'Debtor days = Receivables ÷ Sales × 365',
      so: 'No debt and plenty of cash. But customers take about 166 days to pay.',
      find: 'Balance sheet · Trade receivables, Cash · Q2 FY27 release' },
    { src: 'Price', q: 'Cheap on profit. Cheap on cash?',
      viz: { type: 'bars', b: [['9.0×', 'P/E', 18], ['36.8×', 'Price ÷ FCF', 72, 1]] },
      f: 'Price ÷ FCF = Market cap ÷ Free cash flow = ₹5,811 ÷ ₹158',
      so: 'On profit it looks cheap. On free cash it is not.',
      find: 'Market cap · Cash flow statement' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+21.9%', 'FY26 sales ÷ FY25 sales − 1 = ₹5,268 ÷ ₹4,320 − 1', 'Guidance for FY27: 10–15%.', 'good'],
      ['Registrations', '3,044', 'Approved product registrations (946 pending)', 'Each one lets it sell a product in a country.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '23.2%', 'Net profit ÷ Equity', '3-year average is 13.2%, pulled down by weak FY24.', 'good'],
      ['ROCE', '30.2%', 'EBIT ÷ Capital employed', 'High return on the money used.', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹158 Cr', 'Cash from operations − Capex (FY26)', 'Low against ₹681 Cr profit.', 'watch'],
      ['FCF yield', '2.7%', 'FCF ÷ Market cap = ₹158 ÷ ₹5,811', 'Low: cash return to the owner is small today.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['Price to book', '1.8×', 'Price ÷ Book value per share = ₹644 ÷ ₹360', '', 'good'],
      ['EV / EBITDA', '4.6×', '(Market cap − Cash) ÷ TTM EBITDA = ₹4,965 ÷ ₹1,078', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '74.8%', 'Promoter shares ÷ Total shares', 'Unchanged since Dec 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹158 Cr', r: '12%', g: '+9.0%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹5,811 = ₹158 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow grows about 9% a year, forever. Profit looks cheap; cash is priced for growth.',
    note: 'Simple model: FY26 FCF, 12% required return. Change the inputs and the answer changes.' },
  solved: 'The business is healthy: margins are back to 20%, there is no debt and ₹846 Cr in cash. The catch is cash and volume. Only ₹23 of every ₹100 profit becomes free cash, and the latest growth came from higher prices, not more volume.',
  watch: ['Volume: does it turn positive again?', 'Free cash flow: does capex come down?', 'Debtor days near 166: do they fall?'],
  sources: 'FY26 annual figures and price as of 18 Dec 2026; Q2 FY27 results, volume split, cash and registrations from company release and concall (30 Oct 2026).'
}, {
  id: 'newgen', health: 'good', no: 3, name: 'Newgen Software', sym: 'NEWGEN', sector: 'IT – Software products',
  price: '₹392', mcap: '₹5,592 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sales grew <span class="cg">17%</span> a year for 3 years.', 'The stock fell <span class="cg">53%</span> in one. Why?'],
  teaser: 'Sales grew 17% a year for 3 years. The stock fell 53% in one. Why?',
  stats: [['+17%', 'sales, 3-yr CAGR', ''], ['+5.4%', 'Q2 FY27 sales', 'neg'], ['−53%', 'stock, 1 year', 'neg']],
  clues: [
    { src: 'Growth', q: 'Is growth slowing?', wide: true,
      viz: { type: 'bars', b: [['17%', '3-yr CAGR', 68], ['5.9%', 'FY26', 24, 1], ['5.4%', 'Q2 FY27', 22, 1]] },
      f: 'Sales growth = (This year ÷ Last year) − 1 = ₹1,574 ÷ ₹1,487 − 1 (FY26)',
      so: 'Yes. Growth dropped from 17% a year to about 5–6%. India licence deals were delayed in Q2.',
      find: 'P&L · Revenue from operations · Q2 FY27 concall' },
    { src: 'Revenue quality', q: 'How much revenue repeats every year?', big: '62%', bigNote: 'annuity share, FY26',
      viz: { type: 'split', a: 62, la: 'Annuity (SaaS, support) 62%', lb: 'One-time licences & services 38%' },
      f: 'Annuity share = Recurring revenue ÷ Total revenue',
      so: 'Most revenue repeats, so the base is stable even when new deals slip.',
      find: 'Investor presentation · Revenue mix' },
    { src: 'Margins', q: 'Did profitability crack?',
      viz: { type: 'bars', b: [['22%', 'FY23', 55], ['23%', 'FY24', 58], ['25%', 'FY25', 63], ['26%', 'FY26', 66, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹406 ÷ ₹1,574',
      so: 'No. Margins kept rising. FY26 profit dipped 4% due to a one-time Labour Code charge.',
      find: 'P&L · Operating profit · Exceptional items' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '74%', bigNote: 'FCF ÷ profit', ring: '164d',
      f: 'Free cash flow ÷ Net profit = ₹223 ÷ ₹301 (FY26)',
      so: 'Mostly yes. Watch receivables: debtor days rose from 145 to 164.',
      find: 'Cash flow statement · Balance sheet · Trade receivables' },
    { src: 'Price', q: 'What is the market paying now?', big: '17.5×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹392 ÷ ₹22.39',
      so: 'The price was reset for slower growth, not for a broken business.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+5.9%', 'FY26 sales ÷ FY25 sales − 1', 'Was 17% a year over 3 years.', 'watch'],
      ['Annuity growth', '+14%', 'Q1 FY27 annuity revenue ÷ Q1 FY26 − 1 (₹254 Cr)', 'Recurring revenue still growing double digits.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '19.6%', 'Net profit ÷ Equity', 'Healthy.', 'good'],
      ['ROCE', '25.0%', 'EBIT ÷ Capital employed', 'High return on the money used.', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹223 Cr', 'Cash from operations − Capex (FY26)', '74% of profit.', 'good'],
      ['FCF yield', '4.0%', 'FCF ÷ Market cap = ₹223 ÷ ₹5,592', '', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '17.5×', 'Price ÷ TTM EPS = ₹392 ÷ ₹22.39', '', 'good'],
      ['Price to book', '3.0×', 'Price ÷ Book value per share = ₹392 ÷ ₹130', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '53.5%', 'Promoter shares ÷ Total shares', 'Down from 55.1% in Dec 2023.', 'watch'],
      ['FII holding', '13.8%', 'Foreign institutions ÷ Total shares', 'Down from a 20.3% peak (Dec 2024).', 'watch'] ] }
  ],
  rdcf: { fcf: '₹223 Cr', r: '12%', g: '+7.7%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹5,592 = ₹223 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow grows about 8% a year, forever. Recent sales growth is 5–6%.',
    note: 'Simple model: FY26 FCF, 12% required return. Change the inputs and the answer changes.' },
  solved: 'The business did not break: margins rose to 26%, 62% of revenue repeats every year and profit turns into cash. What changed is speed. Growth fell from 17% a year to about 5–6%, and the price was reset for that.',
  watch: ['India licence deals: do delayed orders close?', 'Annuity growth: does it stay in double digits?', 'Debtor days near 164: do they fall?'],
  sources: 'Annual figures, price, holdings and working capital as of 18 Dec 2026; Q1 and Q2 FY27 results and concall (23 Oct 2026); FY26 annuity share and Labour Code charge from company results.'
}, {
  id: 'gvtd', health: 'good', no: 4, name: 'GE Vernova T&D India', sym: 'GVT&D', sector: 'Power T&D equipment',
  price: '₹4,237', mcap: '₹1,08,488 Cr', date: '18 Dec 2026 close',
  puzzle: ['Loss in FY23. <span class="cg">₹1,233 Cr</span> profit in FY26.', 'Now priced at <span class="cg">75×</span> earnings. What is priced in?'],
  teaser: 'Loss in FY23, ₹1,233 Cr profit in FY26. Now 75× earnings. What is priced in?',
  stats: [['+45%', 'FY26 sales', ''], ['₹21.4k Cr', 'order backlog', ''], ['75×', 'P/E', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '1,200 kV', bigNote: 'top voltage it supplies',
      f: 'Business = Grid equipment: power transformers, circuit breakers, gas insulated switchgear, instrument transformers, substation automation, FACTS and HVDC',
      so: 'It is the listed Indian arm of GE Vernova\'s Grid Solutions business, with 5 factories. Its products carry power from plants onto the grid. FY26 sales were 67% domestic and 33% exports.',
      find: 'Company website (gevernova.com, India page) · Annual report FY26' },
    { src: 'Margins', q: 'Where did the profit come from?',
      viz: { type: 'bars', b: [['4%', 'FY23', 10], ['10%', 'FY24', 24], ['19%', 'FY25', 46], ['28%', 'FY26', 68, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹1,706 ÷ ₹6,206 (FY26)',
      so: 'Margins rose 6× in three years. Old low-priced contracts rolled off, state utilities were cut to under 2% of the backlog, and exports grew.',
      find: 'P&L · Q4 FY26 concall' },
    { src: 'Order book', q: 'How long is the work already in hand?', big: '3.5 yrs', bigNote: 'of FY26 sales',
      f: 'Backlog cover = Order backlog ÷ Annual sales = ₹21,440 ÷ ₹6,206',
      so: 'Very long visibility. But new orders are lumpy: Q1 FY27 orders fell 30%, Q2 rose 52%.',
      find: 'Q2 FY27 results presentation · concall' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '123%', bigNote: 'FCF ÷ profit',
      viz: { type: 'bars', b: [['₹1,233', 'Net profit', 50], ['₹1,710', 'Operating cash', 70], ['₹1,521', 'Free cash', 62, 1]] },
      f: 'Free cash flow ÷ Net profit = ₹1,521 ÷ ₹1,233 (FY26)',
      so: 'Yes, and more. Free cash was higher than profit. Debtor days fell from 204 to 128 in three years.',
      find: 'Cash flow statement · Balance sheet · Trade receivables' },
    { src: 'Price', q: 'What is the market paying?',
      viz: { type: 'bars', b: [['75×', 'P/E', 52], ['71×', 'Price ÷ FCF', 49], ['33×', 'Price ÷ Book', 23, 1]] },
      f: 'P/E = Price ÷ TTM EPS = ₹4,237 ÷ ₹56.13',
      so: 'A very high price. The business is excellent; the question is how much future growth is already paid for.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+44.6%', 'FY26 sales ÷ FY25 sales − 1 = ₹6,206 ÷ ₹4,292 − 1', 'Q2 FY27: +32%.', 'good'],
      ['Order inflow', '+37%', 'FY26 orders ₹14,780 Cr vs FY25', '92% of FY26 orders were domestic.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '57.4%', 'Net profit ÷ Equity', 'Exceptionally high.', 'good'],
      ['ROCE', '77.4%', 'EBIT ÷ Capital employed', 'Working capital days fell from 20 to 6.', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹1,521 Cr', 'Cash from operations − Capex (FY26)', 'Above net profit.', 'good'],
      ['FCF yield', '1.4%', 'FCF ÷ Market cap = ₹1,521 ÷ ₹1,08,488', 'Low because the price is high.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '75.5×', 'Price ÷ TTM EPS = ₹4,237 ÷ ₹56.13', '', 'weak'],
      ['Price to book', '32.8×', 'Price ÷ Book value per share = ₹4,237 ÷ ₹129', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '51.0%', 'Promoter shares ÷ Total shares', 'Was 75%. GE sold shares through two OFS in Sep and Nov 2024.', 'watch'],
      ['Royalty to group', '~3%', 'Royalty & group charges ÷ Revenue (FY26, ₹190 Cr)', 'Paid to the GE parent group.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹1,521 Cr', r: '12%', g: '+10.5%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹1,08,488 = ₹1,521 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow grows about 10.5% a year, forever. That is close to the 12% required return, so a small change in growth moves the answer a lot.',
    note: 'Simple model: FY26 FCF, 12% required return. When implied growth is this close to the required return, the result is very sensitive.' },
  solved: 'The business turnaround is real: margins went from 4% to 28%, free cash beats profit, debt is almost nil (₹24 Cr) and 3.5 years of orders are in hand. The open question is the price, not the business: at 75× earnings, years of growth are already paid for, and management guides margins back to the mid-20s for FY27.',
  watch: ['Margins: do they hold near guidance (mid-20s) or above?', 'Orders: lumpy quarters (Q1 −30%, Q2 +52%)', 'Promoter: any further stake sale by GE'],
  sources: 'Standalone annual figures, price and holdings as of 18 Dec 2026; business description from the company website (gevernova.com India page); Q2 FY27 results and concall (Oct–Nov 2026); FY26 concall (May 2026); OFS filings on NSE (Sep and Nov 2024).'
}, {
  id: 'mcx', health: 'good', no: 5, name: 'Multi Commodity Exchange (MCX)', sym: 'MCX', sector: 'Exchange',
  price: '₹4,140', mcap: '₹1,05,579 Cr', date: '18 Dec 2026 close',
  puzzle: ['Revenue <span class="cg">doubled</span> in one year.', 'Profit grew <span class="cg">2.4×</span>. How does an exchange grow this fast?'],
  teaser: 'Revenue doubled in one year, profit grew 2.4×. How does an exchange grow this fast?',
  stats: [['+107%', 'FY26 revenue', ''], ['76%', 'Q2 FY27 EBITDA margin', ''], ['59×', 'P/E', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does MCX actually sell?', wide: true, big: '₹12.0 lakh Cr', bigNote: 'options traded per day, Q2 FY27',
      f: 'Revenue = Transaction fees on futures and options traded (gold, silver, crude oil, natural gas, base metals)',
      so: 'MCX runs India\'s main commodity derivatives exchange and its own clearing house. It earns a small fee on every trade, so revenue rises with trading volume. Options notional turnover per day rose 225% year on year in Q2 FY27.',
      find: 'MCX press release · Q2 FY27 investor presentation' },
    { src: 'Operating leverage', q: 'Why did profit grow faster than revenue?',
      viz: { type: 'bars', b: [['+107%', 'Revenue', 70, 1], ['+47%', 'Costs', 32]] },
      f: 'Costs = Revenue − Operating profit → FY25 ₹448 Cr, FY26 ₹660 Cr',
      so: 'Revenue doubled but costs rose only 47%. Running an exchange costs about the same whether volume is high or low, so extra volume falls almost straight to profit.',
      find: 'P&L · Revenue, Operating profit' },
    { src: 'Margins', q: 'How much of each ₹100 is kept?',
      viz: { type: 'bars', b: [['28%', 'FY23', 20], ['60%', 'FY25', 43], ['71%', 'FY26', 51], ['76%', 'Q2 FY27', 55, 1]] },
      f: 'EBITDA margin = Operating profit ÷ Revenue = ₹611 ÷ ₹800 (Q2 FY27)',
      so: 'Very high, and still rising. FY24 was an exception at 9%.',
      find: 'P&L · Q2 FY27 results' },
    { src: 'Cash flow', q: 'Can we trust the cash flow number?', big: '₹2,962 Cr', bigNote: 'FY26 FCF on paper',
      f: 'Free cash flow = Cash from operations − Capex = ₹3,035 − ₹73',
      so: 'Read with care. As a clearing house, MCX holds members\' money; other liabilities rose to ₹4,648 Cr. So FCF (more than 2× profit) overstates owner cash. Use profit for valuation here.',
      find: 'Cash flow statement · Balance sheet · Other liabilities' },
    { src: 'Price', q: 'What is the market paying?', big: '58.7×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹4,140 ÷ ₹70.55',
      so: 'A high price for an earnings stream that depends on trading volume, which rises and falls with commodity volatility.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Revenue growth', '+107%', 'FY26 ÷ FY25 − 1 = ₹2,302 ÷ ₹1,113 − 1', 'Q2 FY27: +114%.', 'good'],
      ['Profit growth', '2.4×', 'FY26 profit ÷ FY25 profit = ₹1,332 ÷ ₹560', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '56.3%', 'Net profit ÷ Equity', 'Exceptionally high.', 'good'],
      ['ROCE', '71.4%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Balance sheet', t: [
      ['Borrowings', '₹5 Cr', 'Debt on balance sheet (Mar 2026)', 'Practically debt-free.', 'good'],
      ['Debtor days', '10', 'Receivables ÷ Revenue × 365', 'Fees are collected fast.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '58.7×', 'Price ÷ TTM EPS = ₹4,140 ÷ ₹70.55', '', 'weak'],
      ['Price to book', '30×', 'Price ÷ Book value per share = ₹4,140 ÷ ₹138', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter', 'None', 'No promoter group', 'Professionally run; institutions hold most shares.', 'good'],
      ['DII holding', '55.2%', 'Domestic institutions ÷ Total shares', 'FIIs hold another 27.1%.', 'good'] ] }
  ],
  rdcf: { fcf: '₹1,799 Cr', r: '12%', g: '+10.1%', f: 'Market cap = Profit × (1 + g) ÷ (r − g)  →  ₹1,05,579 = ₹1,799 × (1 + g) ÷ (12% − g)',
    so: 'Using TTM profit (not FCF, see Clue 04), the market assumes earnings grow about 10% a year, forever.',
    note: 'Simple model: TTM net profit used as owner earnings, 12% required return. Very sensitive when growth is near the required return.' },
  solved: 'A near-monopoly toll booth on India\'s commodity trading: fees rise with volume while costs barely move, so margins reached 76%. The business is excellent. The risk is that volumes depend on volatility, and the price already assumes strong growth.',
  watch: ['Options volumes: do they hold if gold and crude calm down?', 'SEBI rules on commodity F&O', 'Costs: do they stay flat as volumes grow?'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; Q2 FY27 results, press release and investor presentation (Nov 2026).'
}, {
  id: 'jeenasikho', health: 'mixed', no: 6, name: 'Jeena Sikho Lifecare', sym: 'JSLL', sector: 'Healthcare services (Ayurveda)',
  price: '₹322', mcap: '₹4,007 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sales up <span class="cg">24%</span>. Profit down <span class="cg">38%</span>.', 'The stock fell 60% from its high. What broke?'],
  teaser: 'Sales up 24%, profit down 38%. The stock fell 60% from its high. What broke?',
  stats: [['+24%', 'Q2 FY27 sales', ''], ['−38%', 'Q2 FY27 profit', 'neg'], ['−60%', 'from 52-week high', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '62', bigNote: 'hospitals, plus 60 clinics and day-care centres',
      f: 'Revenue = Treatment at Ayurveda and naturopathy hospitals and clinics (Shuddhi, HiiMS) + Ayurvedic products',
      so: 'It runs about 2,424 beds across 23 states, founded by Acharya Manish. Revenue comes from in-patient and day-care treatment plus product sales.',
      find: 'Company annual report · Q2 FY27 concall' },
    { src: 'Margins', q: 'Where did the profit go?',
      viz: { type: 'bars', b: [['48%', 'Q2 FY26', 66], ['41%', 'Q1 FY27', 56], ['31%', 'Q2 FY27', 42, 1]] },
      f: 'EBITDA margin = EBITDA ÷ Revenue (Q2 FY27)',
      so: 'Into costs. Operating expenses rose 83% for product launches, brand promotion, hiring, new centres and technology.',
      find: 'Q2 FY27 investor presentation · concall' },
    { src: 'Growth quality', q: 'Did the new spending bring sales?', big: '+5%', bigNote: 'sales, Q2 vs Q1',
      f: 'Quarter-on-quarter growth = Q2 sales ÷ Q1 sales − 1 = ₹235 ÷ ₹224 − 1',
      so: 'Not yet. Management said its product-led acquisition experiment widened reach but lowered ticket size and did not bring matching sales immediately.',
      find: 'Q2 FY27 concall' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '104%', bigNote: 'FCF ÷ profit, FY26',
      f: 'Free cash flow ÷ Net profit = ₹231 ÷ ₹222',
      so: 'Yes, in FY26 profit came in fully as cash. Debtor days are low (32).',
      find: 'Cash flow statement · Balance sheet' },
    { src: 'Price', q: 'What is the market paying now?', big: '18.7×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹322 ÷ ₹17.22',
      so: 'Much lower than a year ago. The price now waits to see whether margins recover.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+70.8%', 'FY26 ÷ FY25 − 1 = ₹801 ÷ ₹469 − 1', 'H1 FY27: +26%.', 'good'],
      ['Profit growth', '−38%', 'Q2 FY27 PAT ÷ Q2 FY26 PAT − 1 = ₹37 ÷ ₹59 − 1', '', 'weak'] ] },
    { g: 'Quality', t: [
      ['ROE', '61.4%', 'Net profit ÷ Equity', 'Very high, but falling with margins.', 'good'],
      ['ROCE', '64.4%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹231 Cr', 'Cash from operations − Capex (FY26)', '', 'good'],
      ['Borrowings', '₹127 Cr', 'Debt (Mar 2026)', 'Low against ₹468 Cr equity.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '18.7×', 'Price ÷ TTM EPS = ₹322 ÷ ₹17.22', '', 'good'],
      ['Price to book', '7.7×', 'Price ÷ Book value per share = ₹322 ÷ ₹41.6', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '63.7%', 'Promoter shares ÷ Total shares', 'Was 66.2% in Mar 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹231 Cr', r: '12%', g: '+5.9%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹4,007 = ₹231 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow grows about 6% a year, forever — far below recent growth.',
    note: 'Simple model: FY26 FCF, 12% required return. Change the inputs and the answer changes.' },
  solved: 'The business still grows and still turns profit into cash. What broke is the margin: costs jumped 83% for an expansion push that has not paid back yet. Health is mixed until margins show they can recover.',
  watch: ['EBITDA margin: back toward 35–40%, or lower?', 'Sales per patient after the product-led push', 'New hospitals: do they fill up?'],
  sources: 'Standalone figures, price and holdings as of 18 Dec 2026; Q2 FY27 results, investor presentation and concall (Nov 2026); company annual report.'
}, {
  id: 'hbl', health: 'mixed', no: 7, name: 'HBL Engineering', sym: 'HBLENGINE', sector: 'Batteries, rail & defence electronics',
  price: '₹724', mcap: '₹20,077 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit nearly <span class="cg">tripled</span> in FY26.', 'Then fell <span class="cg">50%</span> in Q2 FY27. Which is the real HBL?'],
  teaser: 'Profit nearly tripled in FY26, then fell 50% in Q2 FY27. Which is the real HBL?',
  stats: [['₹814 Cr', 'FY26 profit', ''], ['−50%', 'Q2 FY27 profit', 'neg'], ['34×', 'P/E', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '~50%', bigNote: 'of FY26 sales from Kavach',
      f: 'Business = Industrial batteries + Defence (aircraft/missile batteries, electronic fuzes) + Industrial electronics (Kavach train-collision system, rail signalling, EV drive trains)',
      so: 'A Hyderabad engineering company. Kavach, Indian Railways\' automatic train protection system, made about half of FY26 sales. The company itself said Kavach should stay steady through FY28 and may dip later.',
      find: 'Annual report FY26 · Chairman\'s message' },
    { src: 'Concentration', q: 'Why did Q2 fall so hard?',
      viz: { type: 'bars', b: [['₹1,223', 'Q2 FY26 sales', 70], ['₹872', 'Q2 FY27 sales', 50, 1]] },
      f: 'Sales growth = ₹872 ÷ ₹1,223 − 1 = −29%',
      so: 'Electronics (mainly Kavach) revenue fell about 54%. One big product swings the whole company.',
      find: 'Q2 FY27 segment results' },
    { src: 'Other businesses', q: 'Is anything else growing?',
      viz: { type: 'bars', b: [['₹388', 'Batteries Q2 FY26', 48], ['₹418', 'Batteries Q2 FY27', 52, 1]] },
      f: 'Segment revenue, Industrial Batteries (₹ Cr)',
      so: 'Yes. Batteries grew steadily, and Defence & Aviation revenue rose sharply in Q2 from a small base.',
      find: 'Q2 FY27 segment results' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '73%', bigNote: 'FCF ÷ profit, FY26', ring: '148d',
      f: 'Free cash flow ÷ Net profit = ₹594 ÷ ₹814 (FY26)',
      so: 'Mostly. Watch inventory: about 148 days of stock.',
      find: 'Cash flow statement · Balance sheet · Inventories' },
    { src: 'Price', q: 'What is the market paying?', big: '34.2×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹724 ÷ ₹21.14',
      so: 'Priced for growth beyond Kavach — fuzes, defence and drive trains have to take over.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+67.9%', 'FY26 ÷ FY25 − 1 = ₹3,303 ÷ ₹1,967 − 1', 'TTM growth is only 9%.', 'watch'],
      ['Profit (TTM)', '₹586 Cr', 'Last 4 quarters', 'Down from ₹814 Cr in FY26.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '45.3%', 'Net profit ÷ Equity', '', 'good'],
      ['ROCE', '59.3%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹594 Cr', 'Cash from operations − Capex (FY26)', '', 'good'],
      ['Borrowings', '₹67 Cr', 'Debt (Mar 2026)', 'Almost nil.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '34.2×', 'Price ÷ TTM EPS = ₹724 ÷ ₹21.14', '', 'watch'],
      ['Price to book', '8.1×', 'Price ÷ Book value per share = ₹724 ÷ ₹89.8', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '59.1%', 'Promoter shares ÷ Total shares', 'Unchanged since Dec 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹594 Cr', r: '12%', g: '+8.8%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹20,077 = ₹594 × (1 + g) ÷ (12% − g)',
    so: 'At today\'s price, the market assumes free cash flow grows about 9% a year, forever.',
    note: 'Simple model: FY26 FCF (a peak Kavach year), 12% required return.' },
  solved: 'Both are real. FY26 was a peak Kavach year; Q2 FY27 shows what happens when Kavach slows. The base business (batteries, defence) is healthy and debt-free, but profit depends heavily on one railway product.',
  watch: ['Kavach order flow and execution each quarter', 'Electronic fuzes: do bulk orders arrive?', 'Inventory days near 148'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; business and Kavach outlook from the company\'s FY25 and FY26 annual reports; Q2 FY27 results (7 Nov 2026).'
}, {
  id: 'kanohar', health: 'mixed', no: 8, name: 'Kanohar Electricals', sym: 'KANOHAR', sector: 'Transformers',
  price: '₹913', mcap: '₹7,227 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit up <span class="cg">7×</span> in two years.', 'But only <span class="cg">₹20</span> of every ₹100 came in as cash. Why?'],
  teaser: 'Profit up 7× in two years, but only ₹20 of every ₹100 came in as cash. Why?',
  stats: [['+45%', 'FY26 sales', ''], ['28%', 'FY26 margin', ''], ['Sep 2026', 'IPO at ₹632', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '19,200 MVA', bigNote: 'transformer capacity',
      f: 'Business = Power, traction, Scott and distribution transformers + shunt reactors (83% of FY26 revenue) + substation EPC',
      so: 'A Meerut company, founded in 1972, with two plants. It is one of the few RDSO-approved makers of railway traction transformers, an approval that takes years to win.',
      find: 'IPO prospectus (RHP) · RDSO vendor lists' },
    { src: 'Margins', q: 'Where did the profit come from?',
      viz: { type: 'bars', b: [['11%', 'FY24', 22], ['21%', 'FY25', 42], ['28%', 'FY26', 56], ['35%', 'Q2 FY27', 70, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹181 ÷ ₹654 (FY26)',
      so: 'Margins rose 3× as transformer demand boomed. Net profit went from ₹18 Cr (FY24) to ₹130 Cr (FY26).',
      find: 'P&L' },
    { src: 'Cash flow', q: 'Why is cash so low?', big: '20%', bigNote: 'cash from operations ÷ profit',
      f: 'Cash conversion = Cash from operations ÷ Net profit = ₹26 ÷ ₹130 (FY26)',
      so: 'Money is stuck in working capital: customers take 118 days to pay and stock sits 104 days. Much of the business comes from government tenders.',
      find: 'Cash flow statement · Balance sheet · Receivables, Inventories' },
    { src: 'After the IPO', q: 'Is ROE still that high?',
      viz: { type: 'bars', b: [['35%', 'ROE before IPO', 56], ['24%', 'ROE after IPO', 39, 1]] },
      f: 'ROE after IPO = TTM profit ÷ New equity = ₹181 ÷ ₹739',
      so: 'IPO money doubled the equity. ROE falls until that cash earns a return — a common post-IPO effect.',
      find: 'Balance sheet (Sep 2026) · P&L' },
    { src: 'Price', q: 'What is the market paying?', big: '40×', bigNote: 'P/E on TTM profit',
      f: 'P/E = Market cap ÷ TTM profit = ₹7,227 ÷ ₹181',
      so: 'The stock is 44% above its IPO price. The market pays for growth; the cash still has to follow.',
      find: 'P&L · last 4 quarters' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+45%', 'FY26 ÷ FY25 − 1 = ₹654 ÷ ₹451 − 1', 'Q2 FY27 sales more than doubled.', 'good'],
      ['Order book cover', '2.8 yrs', 'Order book ÷ FY26 sales = ₹1,818 ÷ ₹654 (Mar 2026)', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (post-IPO)', '24%', 'TTM profit ÷ Equity = ₹181 ÷ ₹739', 'Reported ROE is 42%, on old equity.', 'good'],
      ['Working capital days', '127', 'Receivables + Inventory − Payables (days)', 'High.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹23 Cr', 'Cash from operations − Capex (FY26)', 'Was −₹18 Cr in FY24.', 'weak'],
      ['Borrowings', '₹28 Cr', 'Debt (Sep 2026)', 'Low after the IPO.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '40×', 'Market cap ÷ TTM profit = ₹7,227 ÷ ₹181', '', 'watch'],
      ['Price to book', '9.8×', 'Price ÷ Book value per share = ₹913 ÷ ₹93.3', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '74.7%', 'Promoter shares ÷ Total shares', 'DIIs hold 15.8%.', 'good'] ] }
  ],
  rdcf: { fcf: '₹23 Cr', r: '12%', g: '+11.6%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹7,227 = ₹23 × (1 + g) ÷ (12% − g)',
    so: 'Free cash flow is so small that the price only makes sense if cash grows almost as fast as the required return. In short: the price depends on cash flow improving a lot.',
    note: 'Simple model: FY26 FCF, 12% required return. With very small FCF the result is extremely sensitive.' },
  solved: 'A real transformer boom: sales up, margins up 3×, a long order book and a hard-to-get railway approval. The weak spot is cash — working capital eats most of the profit. Health is mixed until profit turns into cash.',
  watch: ['Cash from operations vs profit in FY27', 'Debtor days near 118', 'Use of IPO money for working capital'],
  sources: 'Figures, price and holdings as of 18 Dec 2026; business, capacity, segment mix and order book from the IPO prospectus (Sep 2026); RDSO vendor documents.'
}, {
  id: 'shankesh', health: 'weak', no: 9, name: 'Shankesh Jewellers', sym: 'SHANKESH', sector: 'Gold jewellery (B2B)',
  price: '₹70.7', mcap: '₹1,040 Cr', date: '18 Dec 2026',
  puzzle: ['P/E under <span class="cg">10</span>. Profit up 10× in 3 years.', 'Cash from operations: <span class="cg">zero</span>. How?'],
  teaser: 'P/E under 10, profit up 10× in 3 years. Cash from operations: zero. How?',
  stats: [['₹107 Cr', 'FY26 profit', ''], ['₹0', 'FY26 operating cash', 'neg'], ['−24%', 'vs IPO price ₹93', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '86%', bigNote: 'of FY26 sales from 22-karat jewellery',
      f: 'Business = Designs and supplies handcrafted 22K and 18K gold jewellery wholesale to retailers (made by third-party job workers)',
      so: 'A Mumbai B2B wholesaler. It sells to chains such as Kalyan Jewellers, Joyalukkas and P N Gadgil, not to the public. Listed in August 2026.',
      find: 'IPO prospectus (RHP)' },
    { src: 'Margins', q: 'Where did the profit come from?',
      viz: { type: 'bars', b: [['2.5%', 'FY23', 12], ['2.7%', 'FY24', 13], ['4.7%', 'FY25', 23], ['10%', 'FY26', 48, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹158 ÷ ₹1,631 (FY26)',
      so: 'Margins quadrupled in three years — unusually high for a wholesaler. Q2 FY27 margin fell back to 7%.',
      find: 'P&L · Q2 FY27 results' },
    { src: 'Cash flow', q: 'Where did the cash go?', big: '−₹38 Cr', bigNote: 'free cash flow, FY24–FY26 total',
      viz: { type: 'bars', b: [['₹0', 'FY24', 4], ['−₹26', 'FY25', 30, 1], ['−₹12', 'FY26', 16, 1]] },
      f: 'Free cash flow = Cash from operations − Capex (FY24 to FY26)',
      so: 'Into gold stock and unpaid bills. By Sep 2026, inventory was ₹319 Cr and receivables ₹260 Cr.',
      find: 'Cash flow statement · Q2 FY27 balance sheet' },
    { src: 'After the IPO', q: 'Is ROE really 69%?',
      viz: { type: 'bars', b: [['51%', 'ROE before IPO', 56], ['20%', 'ROE after IPO', 22, 1]] },
      f: 'ROE after IPO = FY26 profit ÷ New equity = ₹107 ÷ ₹532',
      so: 'No. IPO money multiplied the equity, so ROE on today\'s equity is about 20%.',
      find: 'Balance sheet (Sep 2026)' },
    { src: 'Price', q: 'Cheap on profit, but…', big: '9.7×', bigNote: 'P/E on FY26 profit',
      f: 'P/E = Market cap ÷ FY26 profit = ₹1,040 ÷ ₹107',
      so: 'Cheap on profit, but the profit has not turned into cash in any of the last three years.',
      find: 'P&L · Cash flow statement' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+16%', 'FY26 ÷ FY25 − 1 = ₹1,631 ÷ ₹1,404 − 1', 'Q2 FY27: +50%.', 'good'],
      ['Q2 profit growth', '+13.8%', 'Q2 FY27 PAT ÷ Q2 FY26 PAT − 1', 'Much slower than sales.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE (post-IPO)', '20%', 'FY26 profit ÷ Equity = ₹107 ÷ ₹532', 'Reported ROE is 69%, on old equity.', 'good'],
      ['Working capital days', '43', 'Was 20 in FY24', 'Rising each year.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '−₹12 Cr', 'Cash from operations − Capex (FY26)', 'Negative or zero for 3 years.', 'weak'],
      ['Borrowings', '₹66 Cr', 'Debt (Sep 2026)', 'Down from ₹168 Cr (Mar 2026).', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '9.7×', 'Market cap ÷ FY26 profit', '', 'good'],
      ['Price to book', '2.0×', 'Price ÷ Book value per share = ₹70.7 ÷ ₹36.1', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '69.5%', 'Promoter shares ÷ Total shares', 'Jain family.', 'good'] ] }
  ],
  solved: 'Profits on paper are rising fast, but the business has not produced free cash in three years: money keeps going into gold inventory and customer credit. A low P/E does not fix that. Business health is weak until cash flow turns positive.',
  watch: ['Cash from operations: positive in FY27?', 'Inventory and receivables vs sales', 'Margin: 7% (Q2) or back to 10%?'],
  sources: 'Figures, price and holdings as of 18 Dec 2026; business, customers and product mix from the IPO prospectus (Aug 2026); Q2 FY27 results and investor presentation (Nov 2026). Reverse DCF not shown: free cash flow is negative.'
}, {
  id: 'ardee', health: 'mixed', no: 10, name: 'Ardee Industries', sym: 'ARDEE', sector: 'Lead recycling',
  price: '₹37.8', mcap: '₹1,193 Cr', date: '18 Dec 2026 close',
  puzzle: ['Reported ROE: <span class="cg">81%</span>.', 'Margins falling, stock <span class="cg">29%</span> below IPO price. What is real?'],
  teaser: 'Reported ROE is 81%, margins falling, stock 29% below IPO price. What is real?',
  stats: [['+57%', 'FY26 sales', ''], ['8.6%', 'Q2 FY27 margin', 'neg'], ['−29%', 'vs IPO price ₹53', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '1,56,950 t', bigNote: 'yearly recycling capacity',
      f: 'Business = Recycles used lead-acid batteries and scrap into pure lead (99.97%) and lead alloys',
      so: 'One plant in Tirupati, near battery makers such as Amara Raja. Its "Ardee Lead 9997" brand is listed on the London Metal Exchange. Battery and metal industries buy about 85% of its output.',
      find: 'Q1 FY27 investor presentation · company website' },
    { src: 'Margins', q: 'Are margins holding?',
      viz: { type: 'bars', b: [['6%', 'FY24', 18], ['13%', 'FY26', 39], ['19%', 'Q2 FY26', 57], ['8.6%', 'Q2 FY27', 26, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales',
      so: 'No. After a peak of 19% a year ago, the margin is back below 9%. In recycling, margins depend on the gap between scrap cost and lead selling prices.',
      find: 'P&L · Q2 FY27 results' },
    { src: 'After the IPO', q: 'Is ROE really 81%?',
      viz: { type: 'bars', b: [['58%', 'ROE before IPO', 60], ['16%', 'ROE after IPO', 17, 1]] },
      f: 'ROE after IPO = TTM profit ÷ New equity = ₹75 ÷ ₹472',
      so: 'No. Before the IPO equity was tiny. On today\'s equity, ROE is about 16%.',
      find: 'Balance sheet (Sep 2026) · P&L' },
    { src: 'Cash flow', q: 'Does profit turn into cash?', big: '₹18 Cr', bigNote: 'FY26 free cash flow',
      viz: { type: 'bars', b: [['−₹46', 'FY24', 40, 1], ['−₹17', 'FY25', 16, 1], ['+₹18', 'FY26', 17]] },
      f: 'Free cash flow = Cash from operations − Capex',
      so: 'Only just turned positive in FY26, after two negative years.',
      find: 'Cash flow statement' },
    { src: 'Concentration', q: 'Who buys the lead?', big: '41%', bigNote: 'of revenue from the top customer',
      f: 'Top customer share = Revenue from largest customer ÷ Total revenue',
      so: 'One buyer takes about 41% of sales — a big dependency.',
      find: 'IPO prospectus (RHP) · risk factors' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+57%', 'FY26 ÷ FY25 − 1 = ₹1,168 ÷ ₹743 − 1', 'H1 FY27: +34%.', 'good'],
      ['Capacity use', '~65%', 'Output ÷ Installed capacity (Jun 2026)', 'Room to grow without new plants.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (post-IPO)', '16%', 'TTM profit ÷ Equity = ₹75 ÷ ₹472', 'Reported ROE is 81%, on old equity.', 'watch'],
      ['ROCE', '49.1%', 'EBIT ÷ Capital employed (pre-IPO)', 'Will fall on the larger capital base.', 'watch'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹18 Cr', 'Cash from operations − Capex (FY26)', 'First positive year of three.', 'watch'],
      ['Borrowings', '₹36 Cr', 'Debt (Sep 2026)', 'Down from ₹184 Cr (Mar 2026).', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '15.9×', 'Market cap ÷ TTM profit = ₹1,193 ÷ ₹75', '', 'good'],
      ['Price to book', '2.5×', 'Price ÷ Book value per share = ₹37.8 ÷ ₹15.0', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '67.6%', 'Promoter shares ÷ Total shares', '', 'good'] ] }
  ],
  rdcf: { fcf: '₹18 Cr', r: '12%', g: '+10.3%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹1,193 = ₹18 × (1 + g) ÷ (12% − g)',
    so: 'Free cash flow is small, so the price assumes cash grows about 10% a year, forever.',
    note: 'Simple model: FY26 FCF (first positive year), 12% required return. Very sensitive with small FCF.' },
  solved: 'A real recycling business with spare capacity and a clean balance sheet after the IPO. But the headline ROE is an IPO illusion (about 16% now), margins swing with metal prices and are falling, and one customer takes 41% of sales. Health is mixed.',
  watch: ['Margin: does it recover above 10%?', 'Top-customer share', 'Free cash flow staying positive'],
  sources: 'Figures, price and holdings as of 18 Dec 2026; business, capacity and LME listing from the company\'s Q1 FY27 investor presentation; customer concentration from the IPO prospectus (Aug 2026); Q2 FY27 results (12 Nov 2026).'
}, {
  id: 'hindcopper', health: 'good', no: 11, name: 'Hindustan Copper', sym: 'HINDCOPPER', sector: 'Copper mining (PSU)',
  price: '₹384', mcap: '₹37,129 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit up <span class="cg">169%</span> in a year.', 'Yet the stock is <span class="cg">49%</span> below its high. What does the market fear?'],
  teaser: 'Profit up 169% in a year, yet the stock is 49% below its high. What does the market fear?',
  stats: [['₹1,473 Cr', 'TTM profit', ''], ['55%', 'TTM margin', ''], ['−49%', 'from 52-week high', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '3.67 MT', bigNote: 'ore mined in FY26',
      f: 'Business = Mines copper ore, concentrates it and sells copper. Only company in India mining copper ore, holding all operating copper mining leases',
      so: 'A government company (60% owned by the Government of India). It plans to raise ore capacity to 12.2 million tonnes a year by 2030 — more than three times FY26 output.',
      find: 'Company results statements · annual report' },
    { src: 'Margins', q: 'Where did the profit jump come from?',
      viz: { type: 'bars', b: [['29%', 'FY23', 26], ['36%', 'FY25', 33], ['48%', 'FY26', 44], ['60%', 'Q2 FY27', 55, 1]] },
      f: 'EBITDA margin = Operating profit ÷ Revenue',
      so: 'Mostly from copper prices. Mining costs barely change when the copper price rises, so a higher price falls almost straight to profit.',
      find: 'P&L · Q2 FY27 results' },
    { src: 'The catch', q: 'What happens if copper falls?', big: 'Price-taker', bigNote: 'it cannot set its own price',
      f: 'Revenue = Copper sold × Global copper price (LME)',
      so: 'The same lever works in reverse. A lower copper price would cut margins just as fast. That is why the market pays less for commodity profits.',
      find: 'Results commentary · LME copper price' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '111%', bigNote: 'FCF ÷ profit, FY26',
      f: 'Free cash flow ÷ Net profit = ₹1,019 ÷ ₹921 (FY26)',
      so: 'Yes, in FY26. But FY24 free cash was −₹193 Cr, and about ₹7,000 Cr of expansion capex is planned over the coming years.',
      find: 'Cash flow statement · capex plan' },
    { src: 'Price', q: 'What is the market paying?', big: '25.2×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹384 ÷ ₹15.23',
      so: 'A cyclical P/E: it looks cheaper at the top of a copper cycle, when profits are highest.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Revenue growth', '+48.6%', 'FY26 ÷ FY25 − 1 = ₹3,078 ÷ ₹2,071 − 1', 'Q2 FY27: +64%.', 'good'],
      ['Capacity target', '12.2 MTPA', 'Ore capacity by 2030 vs 3.67 MT mined in FY26', 'Long, capex-heavy path.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '32.9%', 'Net profit ÷ Equity', '', 'good'],
      ['ROCE', '42.4%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹1,019 Cr', 'Cash from operations − Capex (FY26)', '', 'good'],
      ['Borrowings', '₹1 Cr', 'Debt (Sep 2026)', 'Debt-free.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '25.2×', 'Price ÷ TTM EPS = ₹384 ÷ ₹15.23', '', 'watch'],
      ['Price to book', '8.8×', 'Price ÷ Book value per share = ₹384 ÷ ₹43.7', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Government holding', '60.1%', 'Promoter (GoI) shares ÷ Total shares', 'Was 66.1% in Dec 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹1,019 Cr', r: '12%', g: '+9.0%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹37,129 = ₹1,019 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 9% a year, forever — hard for a business whose cash depends on the copper price.',
    note: 'Simple model: FY26 FCF (a high-price year), 12% required return.' },
  solved: 'The business is in great shape right now: 60% margins, no debt, real cash and a monopoly on Indian copper mining. The fear is the copper price, which drove most of the jump. Health is healthy today, but these profits are cyclical.',
  watch: ['LME copper price', 'Ore output growth toward 12.2 MTPA', 'Capex spend vs free cash flow'],
  sources: 'Standalone figures, price and holdings as of 18 Dec 2026; Q1 and Q2 FY27 results (Nov 2026); mining-lease position and expansion target from company statements.'
}, {
  id: 'gokulagro', health: 'mixed', no: 12, name: 'Gokul Agro Resources', sym: 'GOKULAGRO', sector: 'Edible oils',
  price: '₹190', mcap: '₹5,607 Cr', date: '18 Dec 2026',
  puzzle: ['Keeps only <span class="cg">₹1.50</span> of every ₹100 of sales.', 'Yet ROE is <span class="cg">30%</span>. How?'],
  teaser: 'Keeps only ₹1.50 of every ₹100 of sales, yet ROE is 30%. How?',
  stats: [['1.5%', 'net margin, FY26', 'neg'], ['30%', 'ROE', ''], ['12×', 'P/E', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '~8%', bigNote: 'share of India\'s edible oil market',
      f: 'Business = Refines and sells edible oils (brands Vitalife, Mahek, Zaika), castor oil, meals and biodiesel from Gandhidham, Gujarat',
      so: 'Most sales go to other businesses (B2B), not shop shelves. Biodiesel is about 5% of sales.',
      find: 'Company results · Q2 FY27 concall' },
    { src: 'Margins', q: 'How thin is the margin?',
      viz: { type: 'bars', b: [['2.5%', 'FY23', 30], ['2.8%', 'FY26', 34], ['3.5%', 'Q2 FY27', 42, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹676 ÷ ₹24,077 (FY26)',
      so: 'Very thin — commodity refining. A small change in oil prices or refining spread moves profit a lot.',
      find: 'P&L' },
    { src: 'DuPont', q: 'So how is ROE 30%?', big: '4.9×', bigNote: 'sales ÷ total assets',
      f: 'ROE = Net margin × Asset turnover × Leverage → 1.5% × 4.9 × ~3.5',
      so: 'Speed. Every ₹1 of assets produces ₹4.9 of sales a year, and the balance sheet carries about 3.5× its equity in assets (debt and other liabilities). Thin margin × high turnover × leverage = 30% ROE.',
      find: 'P&L · Balance sheet · Total assets' },
    { src: 'Interest', q: 'Who takes a share before shareholders?', big: '26%', bigNote: 'of operating profit goes to interest',
      f: 'Interest ÷ Operating profit = ₹174 ÷ ₹676 (FY26)',
      so: 'Lenders. With thin margins, interest takes a big bite. Borrowings were ₹613 Cr in Sep 2026.',
      find: 'P&L · Finance costs' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '60%', bigNote: 'FCF ÷ profit, FY26',
      f: 'Free cash flow ÷ Net profit = ₹220 ÷ ₹369',
      so: 'Partly. Working capital is tight (debtor days 9, inventory 37 days), but capex takes a share.',
      find: 'Cash flow statement' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+23%', 'FY26 ÷ FY25 − 1 = ₹24,077 ÷ ₹19,551 − 1', 'Q2 FY27: +13%.', 'good'],
      ['Volume outlook', '+10%', 'Management guidance for edible oil volume next year', 'New capacity due by Oct 2027.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '30.0%', 'Net profit ÷ Equity', 'Driven by turnover, not margin.', 'good'],
      ['Net margin', '1.5%', 'Net profit ÷ Sales = ₹369 ÷ ₹24,077', 'Very thin.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹220 Cr', 'Cash from operations − Capex (FY26)', '', 'good'],
      ['Borrowings', '₹613 Cr', 'Debt (Sep 2026)', '', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '12.0×', 'Price ÷ TTM EPS = ₹190 ÷ ₹15.77', '', 'good'],
      ['Price to book', '3.3×', 'Price ÷ Book value per share = ₹190 ÷ ₹57.5', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '74.2%', 'Promoter shares ÷ Total shares', 'Stable for years.', 'good'] ] }
  ],
  rdcf: { fcf: '₹220 Cr', r: '12%', g: '+7.8%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹5,607 = ₹220 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 8% a year, forever.',
    note: 'Simple model: FY26 FCF, 12% required return.' },
  solved: 'A high-volume, low-margin refiner. ROE is 30% because assets turn over almost 5 times a year, not because each sale is profitable. That makes it efficient but fragile: a small margin squeeze or higher interest hits profit hard. Health is mixed.',
  watch: ['Refining spread and EBITDA margin', 'Interest cost vs operating profit', 'New capacity by Oct 2027'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; business, brands, market share and guidance from company releases and the Q2 FY27 concall (Oct–Nov 2026). Leverage in the DuPont line is approximate (total assets ÷ equity).'
}, {
  id: 'forcemotors', health: 'good', no: 13, name: 'Force Motors', sym: 'FORCEMOT', sector: 'Vans, utility vehicles & engines',
  price: '₹25,305', mcap: '₹33,343 Cr', date: '18 Dec 2026 close',
  puzzle: ['Revenue up <span class="cg">41%</span> in Q2.', 'Profit down <span class="cg">16%</span>. Was it a bad quarter?'],
  teaser: 'Revenue up 41% in Q2, profit down 16%. Was it a bad quarter?',
  stats: [['+41%', 'Q2 FY27 revenue', ''], ['−16%', 'Q2 FY27 PAT', 'neg'], ['+24%', 'Q2 FY27 PBT', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: 'Every', bigNote: 'Mercedes-Benz and BMW car made in India uses its engines',
      f: 'Business = Vans and utility vehicles (Traveller, Urbania, Trax, Gurkha) + engines for Mercedes-Benz and BMW in India + a JV with Rolls-Royce Power Systems',
      so: 'India\'s largest van maker, based in Pune, exporting to 25+ countries. Electric Traveller vans are planned for Jan–Mar 2027.',
      find: 'Company Q2 FY27 press release' },
    { src: 'Tax', q: 'Why did profit fall?',
      viz: { type: 'bars', b: [['+41%', 'Revenue', 66], ['+24%', 'Profit before tax', 40], ['−16%', 'Profit after tax', 16, 1]] },
      f: 'Compare PBT, not PAT, when tax changes: Q2 PBT ₹393 Cr vs ₹317 Cr',
      so: 'Not a bad quarter. Last year\'s Q2 had a one-off tax benefit. Before tax, profit grew 24%.',
      find: 'P&L · Tax expense · Q2 FY27 results' },
    { src: 'Profit quality', q: 'How much profit is from other income?', big: '26%', bigNote: 'of FY26 net profit',
      f: 'Other income ÷ Net profit = ₹321 ÷ ₹1,212 (FY26)',
      so: 'A quarter of profit came from non-operating income. Core vehicle profit is smaller than the headline.',
      find: 'P&L · Other income' },
    { src: 'Balance sheet', q: 'Is it safe?', big: '₹0', bigNote: 'debt',
      f: 'Debt-to-equity = Borrowings ÷ Equity = 0',
      so: 'Debt-free. Interest fell from ₹68 Cr (FY23) to ₹3 Cr (FY26) as loans were repaid. A ₹3,000 Cr investment plan was announced.',
      find: 'Balance sheet · Finance costs' },
    { src: 'Price', q: 'What is the market paying?', big: '27.9×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹25,305 ÷ ₹906.99',
      so: 'The commonly quoted P/E is 32×; on the last four quarters\' EPS it is 27.9×.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Revenue growth', '+12.2%', 'FY26 ÷ FY25 − 1 = ₹9,057 ÷ ₹8,072 − 1', 'H1 FY27: +22%.', 'good'],
      ['Profit growth', '+51%', 'FY26 PAT ÷ FY25 PAT − 1 = ₹1,212 ÷ ₹801 − 1', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '29.2%', 'Net profit ÷ Equity', '', 'good'],
      ['ROCE', '36.0%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹761 Cr', 'Cash from operations − Capex (FY26)', '63% of profit; capex is rising.', 'good'],
      ['Debtor days', '8', 'Receivables ÷ Sales × 365', 'Customers pay fast.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '27.9×', 'Price ÷ TTM EPS = ₹25,305 ÷ ₹906.99', '', 'watch'],
      ['Price to book', '7.2×', 'Price ÷ Book value per share = ₹25,305 ÷ ₹3,520', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '61.6%', 'Promoter shares ÷ Total shares', 'Unchanged since Dec 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹761 Cr', r: '12%', g: '+9.5%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹33,343 = ₹761 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 9.5% a year, forever.',
    note: 'Simple model: FY26 FCF, 12% required return.' },
  solved: 'Not a bad quarter: before tax, profit grew 24% on 41% higher revenue; the PAT fall came from last year\'s one-off tax benefit. The business is debt-free with strong returns. Note that a quarter of profit is other income.',
  watch: ['PBT growth (not PAT) next quarter', 'Electric Traveller launch Jan–Mar 2027', 'Capex under the ₹3,000 Cr plan'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; business, engine supply, exports and investment plan from the company\'s Q2 FY27 press release (28 Oct 2026); tax comparison from Q2 FY27 results.'
}, {
  id: 'manorama', health: 'mixed', no: 14, name: 'Manorama Industries', sym: 'MANORAMA', sector: 'Specialty fats (cocoa butter equivalents)',
  price: '₹1,724', mcap: '₹10,880 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sales up <span class="cg">4×</span> in three years.', 'But stock sits <span class="cg">356 days</span> in the warehouse. Why?'],
  teaser: 'Sales up 4× in three years, but stock sits 356 days in the warehouse. Why?',
  stats: [['+76%', 'FY26 sales', ''], ['27%', 'operating margin', ''], ['356', 'inventory days', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: 'CBE', bigNote: 'cocoa butter equivalents',
      f: 'Business = Buys exotic tree seeds (sal, mango, shea, kokum) → extracts and refines fats → sells cocoa butter equivalents and specialty butters',
      so: 'Its customers are chocolate, confectionery and cosmetics makers. It calls itself a pioneer in cocoa butter equivalents from Indian forest seeds.',
      find: 'Company Q2 FY27 release · earnings call' },
    { src: 'Margins', q: 'Is growth profitable?',
      viz: { type: 'bars', b: [['16%', 'FY23', 32], ['16%', 'FY24', 32], ['25%', 'FY25', 50], ['27%', 'FY26', 54, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹368 ÷ ₹1,358 (FY26)',
      so: 'Yes. Margins rose as more value-added products were sold. Q2 FY27 sales grew 42%.',
      find: 'P&L · Q2 FY27 results' },
    { src: 'Inventory', q: 'Why so much stock?', big: '356', bigNote: 'inventory days, FY26',
      f: 'Inventory days = Inventory ÷ Sales × 365',
      so: 'Close to a year of sales sits in stock, so a lot of cash is locked in inventory.',
      find: 'Balance sheet · Inventories' },
    { src: 'Cash flow', q: 'Did that hurt cash?',
      viz: { type: 'bars', b: [['−₹193', 'FY24', 60, 1], ['−₹90', 'FY25', 28, 1], ['+₹206', 'FY26', 64]] },
      f: 'Free cash flow = Cash from operations − Capex (₹ Cr)',
      so: 'Yes, for two years. FY26 was the first strongly positive year (88% of profit).',
      find: 'Cash flow statement' },
    { src: 'Funding', q: 'How is the expansion paid for?', big: '₹460 Cr', bigNote: 'capex over 2–3 years',
      f: 'New plants: 75,000 TPA cocoa butter alternative + 75,000 TPA fractionation',
      so: 'With new equity and more debt: equity nearly doubled in H1 FY27 after new shares were issued, and borrowings rose to ₹518 Cr. New capacity is expected to contribute from FY29.',
      find: 'Earnings call · Balance sheet (Sep 2026)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+76%', 'FY26 ÷ FY25 − 1 = ₹1,358 ÷ ₹771 − 1', 'Q2 FY27: +42%.', 'good'],
      ['Profit growth', '2.1×', 'FY26 PAT ÷ FY25 PAT = ₹233 ÷ ₹112', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (new equity)', '22%', 'TTM profit ÷ Equity = ₹297 ÷ ₹1,349 (Sep 2026)', 'Reported ROE is 40%, on old equity.', 'good'],
      ['Working capital days', '100', 'Was 0 in Mar 2015', 'Inventory-heavy.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹206 Cr', 'Cash from operations − Capex (FY26)', 'First positive year of three.', 'watch'],
      ['Borrowings', '₹518 Cr', 'Debt (Sep 2026)', 'Up from ₹355 Cr.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '35.2×', 'Price ÷ TTM EPS = ₹1,724 ÷ ₹48.97', '', 'watch'],
      ['Price to book', '8.1×', 'Price ÷ Book value per share = ₹1,724 ÷ ₹214', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '51.4%', 'Promoter shares ÷ Total shares', 'Was 57.3% in Dec 2023.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹206 Cr', r: '12%', g: '+9.9%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹10,880 = ₹206 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 10% a year, forever.',
    note: 'Simple model: FY26 FCF (first strong year), 12% required return.' },
  solved: 'A fast-growing, high-margin niche business. The weak spot is working capital: about a year of stock, so cash came in only in FY26, and the expansion needs fresh equity and debt. Health is mixed until cash flow stays positive.',
  watch: ['Inventory days vs sales growth', 'Free cash flow in FY27', 'New plants on time for FY29'],
  sources: 'Standalone figures, price and holdings as of 18 Dec 2026; business and capex plan from company releases and earnings calls (Jan and Nov 2026).'
}, {
  id: 'sedemac', health: 'mixed', no: 15, name: 'Sedemac Mechatronics', sym: 'SEDEMAC', sector: 'Auto electronics (ECUs)',
  price: '₹3,638', mcap: '₹16,091 Cr', date: '18 Dec 2026 close',
  puzzle: ['Listed in March at ₹1,352.', 'Now <span class="cg">2.7×</span> that, at <span class="cg">125×</span> earnings. What is priced in?'],
  teaser: 'Listed in March at ₹1,352. Now 2.7× that, at 125× earnings. What is priced in?',
  stats: [['+169%', 'vs IPO price', ''], ['125×', 'P/E', 'neg'], ['4.6 mn', 'ECUs sold, TTM', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '1.45 mn', bigNote: 'control units sold in Q2 FY27 (+37.5%)',
      f: 'Business = Electronic control units (ECUs): starter-generator and fuel-injection controls, EV motor controllers, genset controllers',
      so: 'A Pune company making the "brains" for two- and three-wheeler engines, EVs and gensets, sold to vehicle and equipment makers in India, the US and Europe.',
      find: 'IPO prospectus · company Q2 FY27 release' },
    { src: 'Growth', q: 'How fast is it growing?',
      viz: { type: 'bars', b: [['₹658', 'FY25 sales', 34], ['₹1,058', 'FY26', 55], ['₹1,265', 'TTM', 66, 1]] },
      f: 'Sales growth = ₹1,058 ÷ ₹658 − 1 = +61% (FY26)',
      so: 'Fast. Mobility revenue rose 53% in Q2 FY27 as new products ramped up.',
      find: 'P&L · Q2 FY27 segment results' },
    { src: 'The IPO', q: 'Did the IPO bring new money?', big: '₹0', bigNote: 'fresh money raised',
      f: 'IPO = 100% offer for sale (₹1,087 Cr): existing shareholders sold, the company got nothing',
      so: 'So equity did not jump, and ROE (27%) was not diluted — unlike a fresh-issue IPO.',
      find: 'IPO prospectus (RHP)' },
    { src: 'Cash flow', q: 'Is the profit real cash?',
      viz: { type: 'bars', b: [['−₹6', 'FY24', 14, 1], ['+₹5', 'FY25', 12], ['−₹47', 'FY26', 50, 1]] },
      f: 'Free cash flow = Cash from operations − Capex (₹ Cr)',
      so: 'Not yet. Capex keeps eating operating cash, and borrowings jumped from ₹72 Cr to ₹352 Cr in six months.',
      find: 'Cash flow statement · Balance sheet (Sep 2026)' },
    { src: 'Price', q: 'What is the market paying?', big: '125×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹3,638 ÷ ₹29.18',
      so: 'Among the highest in this series. The price needs many years of fast growth.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+61%', 'FY26 ÷ FY25 − 1', 'Q2 FY27: +40%.', 'good'],
      ['ECU volume', '+44%', 'TTM units to Sep 2026 vs a year earlier', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '27.2%', 'Net profit ÷ Equity', '', 'good'],
      ['Operating margin', '20%', 'Operating profit ÷ Sales (FY26)', 'Was 11% in FY23.', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '−₹47 Cr', 'Cash from operations − Capex (FY26)', '', 'weak'],
      ['Borrowings', '₹352 Cr', 'Debt (Sep 2026)', 'Up from ₹72 Cr.', 'weak'] ] },
    { g: 'Valuation', t: [
      ['P/E', '125×', 'Price ÷ TTM EPS = ₹3,638 ÷ ₹29.18', '', 'weak'],
      ['Price to book', '30.8×', 'Price ÷ Book value per share = ₹3,638 ÷ ₹118', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '26.2%', 'Promoter shares ÷ Total shares', 'Low; institutions hold most.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹129 Cr', r: '12%', g: '+11.1%', f: 'Market cap = Profit × (1 + g) ÷ (r − g)  →  ₹16,091 = ₹129 × (1 + g) ÷ (12% − g)',
    so: 'Free cash flow is negative, so this uses TTM profit. Even then, the price assumes profit grows about 11% a year, forever — almost the full required return.',
    note: 'Simple model: TTM net profit (FCF is negative), 12% required return. Extremely sensitive.' },
  solved: 'A genuinely fast-growing, high-quality product business. But it does not yet produce free cash, debt jumped in six months, and at 125× earnings the price already assumes years of fast growth. Health is mixed.',
  watch: ['Free cash flow turning positive', 'Borrowings after the ₹352 Cr jump', 'ECU volume growth vs 44%'],
  sources: 'Figures, price and holdings as of 18 Dec 2026; business, IPO structure and ECU volumes from the IPO prospectus (Mar 2026) and company Q2 FY27 releases (Nov 2026).'
}, {
  id: 'sika', health: 'mixed', no: 16, name: 'Sika Interplant Systems', sym: 'SIKA', sector: 'Aerospace & defence engineering',
  price: '₹863', mcap: '₹1,830 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sales fell <span class="cg">14%</span> over the last year.', 'Still priced at <span class="cg">53×</span> earnings. Why?'],
  teaser: 'Sales fell 14% over the last year. Still priced at 53× earnings. Why?',
  stats: [['₹181 Cr', 'TTM sales', 'neg'], ['53×', 'P/E', 'neg'], ['₹0', 'debt', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: 'A&D', bigNote: 'aerospace, defence & space + automotive',
      f: 'Business = Projects & systems integration + manufacturing + maintenance, repair and overhaul (MRO)',
      so: 'A small engineering company supplying products, systems and services to aerospace, defence and space programmes, plus automotive.',
      find: 'Company results · annual report' },
    { src: 'Growth', q: 'Why are sales falling?',
      viz: { type: 'bars', b: [['₹68', 'Q1 FY26', 64], ['₹43', 'Q1 FY27', 40, 1], ['₹52', 'Q2 FY26', 49], ['₹46', 'Q2 FY27', 44, 1]] },
      f: 'Quarterly revenue (₹ Cr): Q1 −37%, Q2 −10% year on year',
      so: 'Management linked it to delayed customer-order execution and delivery — common with lumpy defence contracts.',
      find: 'Q1 and Q2 FY27 results' },
    { src: 'Margins', q: 'Did margins fall too?',
      viz: { type: 'bars', b: [['17%', 'FY23', 40], ['21%', 'FY26', 50], ['23%', 'TTM', 55, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales',
      so: 'No. Margins held up, so profit stayed flat while sales fell.',
      find: 'P&L' },
    { src: 'Balance sheet', q: 'Is it safe?', big: '₹81 Cr', bigNote: 'investments, no debt',
      f: 'Investments ÷ Equity = ₹81 ÷ ₹155 → about half',
      so: 'Very safe: debt-free, with about half of equity sitting in investments. The board has approved talks on strategic acquisitions.',
      find: 'Balance sheet · Q2 FY27 board outcome' },
    { src: 'Price', q: 'What is the market paying?', big: '53.3×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹863 ÷ ₹16.19',
      so: 'A defence-sector price for a business whose sales are currently shrinking.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales (TTM vs FY26)', '−14%', 'TTM sales ÷ FY26 sales − 1 = ₹181 ÷ ₹211 − 1', 'FY26 itself grew 43%.', 'weak'],
      ['3-yr sales CAGR', '52%', '3-year compounded growth', 'Strong before this dip.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '25.5%', 'Net profit ÷ Equity', '', 'good'],
      ['ROCE', '34.6%', 'EBIT ÷ Capital employed', '', 'good'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹46 Cr', 'Cash from operations − Capex (FY26)', 'Above profit.', 'good'],
      ['Borrowings', '₹2 Cr', 'Debt (Sep 2026)', '', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '53.3×', 'Price ÷ TTM EPS = ₹863 ÷ ₹16.19', '', 'weak'],
      ['Price to book', '11.1×', 'Price ÷ Book value per share = ₹863 ÷ ₹77.9', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '71.7%', 'Promoter shares ÷ Total shares', 'Unchanged since Dec 2023.', 'good'] ] }
  ],
  rdcf: { fcf: '₹46 Cr', r: '12%', g: '+9.3%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹1,830 = ₹46 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 9% a year, forever — while sales are currently falling.',
    note: 'Simple model: FY26 FCF, 12% required return.' },
  solved: 'A clean, profitable, debt-free niche business — but sales are shrinking for now because customer orders were delayed, and the price still assumes growth. Health is mixed until sales turn back up.',
  watch: ['Quarterly sales back to growth', 'Any acquisition and its price', 'Order inflow from defence customers'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; business segments from company filings; Q1 and Q2 FY27 results and board outcome (Aug and Nov 2026).'
}, {
  id: 'cemindia', health: 'mixed', no: 17, name: 'Cemindia Projects', sym: 'CEMPRO', sector: 'Construction (EPC)',
  price: '₹1,393', mcap: '₹25,686 Cr', date: '18 Dec 2026 close',
  puzzle: ['Record <span class="cg">₹32,715 Cr</span> order book.', 'But less than half of profit came in as cash. What is the trade-off?'],
  teaser: 'Record ₹32,715 Cr order book, but less than half of profit came in as cash. What is the trade-off?',
  stats: [['3.3 yrs', 'order book cover', ''], ['+74%', 'stock, 1 year', ''], ['46%', 'FCF ÷ profit', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually build?', wide: true, big: '1931', bigNote: 'working in India since',
      f: 'Business = Marine structures, metro and urban infra, airports, industrial structures, buildings, tunnels and now data centres',
      so: 'Formerly ITD Cementation India. An Adani Group company took control in May 2025 and renamed it Cemindia Projects.',
      find: 'Company filings · Q2 FY27 earnings call' },
    { src: 'Order book', q: 'How much work is in hand?', big: '3.3 yrs', bigNote: 'of FY26 revenue',
      f: 'Order book cover = Order book ÷ Annual revenue = ₹32,715 ÷ ₹10,061',
      so: 'Long visibility. Maritime is the biggest part (23%). A new data-centre division has about ₹3,000 Cr of Adani Group orders.',
      find: 'Q2 FY27 investor presentation · concall' },
    { src: 'Related party', q: 'How much depends on the promoter group?', big: '35–40%', bigNote: 'of the identified pipeline',
      f: 'Promoter-group share of bid pipeline (~₹70,000 Cr), per management',
      so: 'A large source of growth — and a concentration to watch.',
      find: 'Q2 FY27 concall' },
    { src: 'Cash flow', q: 'Is the profit real cash?',
      viz: { type: 'bars', b: [['₹598', 'FY26 profit', 64], ['₹274', 'FY26 FCF', 29, 1], ['₹12', 'FY25 FCF', 4, 1]] },
      f: 'Free cash flow ÷ Net profit = ₹274 ÷ ₹598 (FY26)',
      so: 'Only partly. In construction, cash is often tied up in work-in-progress. Interest is high too (₹215 Cr in FY26).',
      find: 'Cash flow statement · Finance costs' },
    { src: 'Margins', q: 'Are margins holding?',
      viz: { type: 'bars', b: [['11.1%', 'Q2 FY26', 60], ['10.2%', 'Q2 FY27', 55, 1]] },
      f: 'EBITDA margin = EBITDA ÷ Revenue',
      so: 'Slightly lower. Revenue grew 25% but EBITDA only 15% in Q2.',
      find: 'Q2 FY27 results' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Revenue growth', '+8.8%', 'FY26 ÷ FY25 − 1 = ₹10,061 ÷ ₹9,246 − 1', 'Q2 FY27: +25%; guidance 20–25%.', 'good'],
      ['Order inflow, H1 FY27', '₹12,005 Cr', 'New orders Apr–Sep 2026', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '27.8%', 'Net profit ÷ Equity', 'Before the ₹1,400 Cr QIP (Oct 2026).', 'good'],
      ['Operating margin', '10%', 'Operating profit ÷ Revenue (FY26)', '', 'watch'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹274 Cr', 'Cash from operations − Capex (FY26)', '46% of profit.', 'watch'],
      ['Borrowings', '₹921 Cr', 'Debt (Sep 2026)', 'Before QIP money.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '38.3×', 'Price ÷ TTM EPS = ₹1,393 ÷ ₹36.36', 'Commonly quoted: 41.1×.', 'watch'],
      ['Price to book', '9.2×', 'Price ÷ Book value per share = ₹1,393 ÷ ₹152', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '62.8%', 'Adani Group entity', 'Fell after the QIP.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹274 Cr', r: '12%', g: '+10.8%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹25,686 = ₹274 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 11% a year, forever.',
    note: 'Simple model: FY26 FCF, 12% required return. Very sensitive.' },
  solved: 'Strong growth visibility: a record order book worth 3.3 years of revenue and fresh QIP money. The trade-off is cash and concentration: under half of profit becomes cash, margins slipped, and a big part of the pipeline depends on the Adani Group. Health is mixed.',
  watch: ['Cash conversion (FCF ÷ profit)', 'EBITDA margin vs 10%', 'Share of orders from the promoter group'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; history and ownership from company filings; order book, pipeline and QIP from the Q2 FY27 presentation and concall (Nov 2026).'
}, {
  id: 'smlmahindra', health: 'mixed', no: 18, name: 'SML Mahindra', sym: 'SMLMAH', sector: 'Trucks & buses',
  price: '₹4,206', mcap: '₹7,825 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sales up <span class="cg">21%</span>. Profit down <span class="cg">44%</span>.', 'And a big merger is coming. What changed?'],
  teaser: 'Sales up 21%, profit down 44%, and a big merger coming. What changed?',
  stats: [['+21%', 'Q2 FY27 sales', ''], ['−44%', 'Q2 FY27 profit', 'neg'], ['−33%', 'from 52-week high', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '67.5%', bigNote: 'of FY26 volume was buses',
      f: 'Business = Light and intermediate trucks and buses, including school buses and ambulances',
      so: 'Formerly SML Isuzu. Mahindra & Mahindra bought 58.96% from Sumitomo and Isuzu for ₹555 Cr in August 2025.',
      find: 'Company and Mahindra press releases' },
    { src: 'Margins', q: 'Where did the profit go?',
      viz: { type: 'bars', b: [['10%', 'FY26', 50], ['10%', 'Q1 FY27', 52], ['4%', 'Q2 FY27', 22, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales = ₹29 ÷ ₹670 (Q2 FY27)',
      so: 'Margin pressure. Management said it expects margins to recover by Q4 FY27.',
      find: 'Q2 FY27 results · management comments' },
    { src: 'The deal', q: 'What is the merger?', big: '₹525 Cr', bigNote: 'cash for Mahindra Truck & Bus',
      f: 'SML buys Mahindra Truck & Bus Division from M&M (slump sale, expected in FY27)',
      so: 'It brings all Mahindra trucks and buses into one company, from light to heavy. M&M keeps making the Mahindra-brand vehicles under contract.',
      find: 'Mahindra press release (29 Jul 2026)' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '54%', bigNote: 'FCF ÷ profit, FY26',
      f: 'Free cash flow ÷ Net profit = ₹86 ÷ ₹160',
      so: 'Partly. Stock sits about 111 days, and FY24 free cash was −₹87 Cr.',
      find: 'Cash flow statement · Inventories' },
    { src: 'Price', q: 'What is the market paying?', big: '45–53×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹4,206 ÷ ₹93.08 → 45×; Market cap ÷ TTM profit = ₹7,825 ÷ ₹147 → 53×',
      so: 'The two methods disagree because the share count used differs; check the latest share count. Either way, the price is for the merged future, not today\'s profit.',
      find: 'P&L · Shareholding pattern' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+18.3%', 'FY26 ÷ FY25 − 1 = ₹2,838 ÷ ₹2,399 − 1', 'Q2 FY27: +21%.', 'good'],
      ['FY26 volume', '16,632', 'Vehicles sold', 'Small versus peers.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '35.4%', 'Net profit ÷ Equity', 'Will change after the deal.', 'good'],
      ['Inventory days', '111', 'Inventory ÷ Sales × 365', '', 'watch'] ] },
    { g: 'Cash', t: [
      ['Free cash flow', '₹86 Cr', 'Cash from operations − Capex (FY26)', '', 'watch'],
      ['Borrowings', '₹289 Cr', 'Debt (Mar 2026)', 'Plus ₹525 Cr deal cash to fund.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '45–53×', 'See Clue 05', '', 'weak'],
      ['Price to book', '11.9×', 'Price ÷ Book value per share = ₹4,206 ÷ ₹354', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '60.4%', 'Mahindra & Mahindra', 'Was Sumitomo/Isuzu before Aug 2025.', 'good'] ] }
  ],
  rdcf: { fcf: '₹86 Cr', r: '12%', g: '+10.8%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹7,825 = ₹86 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes free cash flow grows about 11% a year, forever — a bet on the merged truck and bus business.',
    note: 'Simple model: FY26 FCF of SML alone (before the deal), 12% required return.' },
  solved: 'A company in transition: new owner, a big merger coming, and margins squeezed in Q2. Sales are growing, but profit and cash are thin today, and the price is a bet on what the merged business becomes. Health is mixed.',
  watch: ['Margin recovery by Q4 FY27', 'Deal completion and funding of ₹525 Cr', 'Combined results after the merger'],
  sources: 'Figures, price and holdings as of 18 Dec 2026; ownership, deal terms and margin outlook from Mahindra and company press releases (Jul–Oct 2026); Q2 FY27 results.'
}, {
  id: 'saksoft', health: 'mixed', no: 19, name: 'Saksoft', sym: 'SAKSOFT', sector: 'IT services (digital transformation)',
  price: '₹147', mcap: '₹1,949 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit grew <span class="cg">25%</span> a year for five years.', 'Now sales have not grown for <span class="cg">five</span> quarters. Is the growth story over?'],
  teaser: 'Profit grew 25% a year for five years. Now sales have not grown for five quarters. Is the growth story over?',
  stats: [['15.4×', 'P/E', ''], ['−3.8%', 'Q2 FY27 sales vs last year', 'neg'], ['−32%', 'from 52-week high', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '51%', bigNote: 'of revenue from the USA',
      f: 'Business = Digital transformation, cloud and data work for mid-sized companies, mostly in the USA (51%) and Europe (28%)',
      so: 'H1 FY27 revenue mix: emerging verticals 45%, banking and financial services 30%, logistics 16%, digital commerce 9%. A Chennai company, founded in 1999.',
      find: 'Q2 FY27 investor presentation · earnings call' },
    { src: 'Growth', q: 'Where did the growth go?',
      viz: { type: 'bars', b: [['₹258', 'Q2 FY26', 55], ['₹251', 'Q3 FY26', 53], ['₹249', 'Q4 FY26', 53], ['₹249', 'Q1 FY27', 53], ['₹249', 'Q2 FY27', 53, 1]] },
      f: 'Quarterly sales (₹ Cr): flat at about ₹249 Cr for four quarters in a row',
      so: 'Clients cut team sizes, and the company is offering free AI proof-of-concept work, which it says will reduce revenue in the near term. Management expects H2 FY27 to be better than H1.',
      find: 'Quarterly results · Q2 FY27 earnings call' },
    { src: 'Margins', q: 'Is profit holding up?', big: '17.6%', bigNote: 'EBITDA margin, Q2 FY27',
      f: 'EBITDA margin = EBITDA ÷ Revenue = ₹43.8 ÷ ₹248.6',
      so: 'Slipping. EBITDA fell 13.6% from a year earlier while sales fell 3.8%. In FY26 the margin was about 19%.',
      find: 'Q2 FY27 results · P&L' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '129%', bigNote: 'cash from operations ÷ profit, FY26',
      f: 'Cash from operations ÷ Net profit = ₹171 ÷ ₹133 (FY26)',
      so: 'Yes. More cash came in than reported profit. Most of it went into investing (₹172 Cr), and borrowings fell to ₹44 Cr from ₹75 Cr.',
      find: 'Cash flow statement · Borrowings' },
    { src: 'Price', q: 'What is the market paying?', big: '15.4×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹147 ÷ ₹9.53 (₹2.19 + ₹2.71 + ₹2.21 + ₹2.42)',
      so: 'A low price for a business with about 20% ROE. The market is pricing the slowdown, not the five-year record.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+14.0%', 'FY26 ÷ FY25 − 1 = ₹1,007 ÷ ₹883 − 1', 'TTM: +2%.', 'watch'],
      ['Profit growth', '+22.0%', 'FY26 ÷ FY25 − 1 = ₹133 ÷ ₹109 − 1', 'TTM: +4%.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '19.6%', 'Net profit ÷ Equity', '', 'good'],
      ['Debtor days', '70', 'Receivables ÷ Sales × 365', 'Down from 80 in FY25.', 'good'] ] },
    { g: 'Cash', t: [
      ['Cash from operations', '₹171 Cr', 'FY26', 'Up from ₹111 Cr in FY25.', 'good'],
      ['Borrowings', '₹44 Cr', 'Debt (Mar 2026)', 'Almost debt-free.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '15.4×', 'Price ÷ TTM EPS = ₹147 ÷ ₹9.53', '', 'good'],
      ['Price to book', '2.3×', 'Price ÷ Book value per share = ₹147 ÷ ₹64.0', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '66.7%', 'Promoter shares ÷ Total shares', 'Steady over the last 4 quarters.', 'good'],
      ['FII holding', '1.46%', 'Sep 2026', 'Down from 2.23% in Dec 2025.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹126 Cr', r: '12%', g: '+5.2%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹1,949 = ₹126 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow only about 5% a year, forever. That is below the company\'s own history, but close to what the last four quarters show.',
    note: 'Simple model: TTM net profit used as owner earnings (investing cash flow mixes capex and other items), 12% required return.' },
  solved: 'A clean business: almost no debt, strong cash, 20% returns and a low price. The problem is growth. Sales stopped rising five quarters ago and margins are slipping while it moves to an AI-first model. Health is mixed until revenue grows again.',
  watch: ['Quarterly sales back above ₹258 Cr', 'EBITDA margin back toward 19%', 'Deal wins from the AI-first offer'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; revenue mix, margins and outlook from the Q2 FY27 results and earnings call (Nov 2026).'
}, {
  id: 'godfrey', health: 'mixed', no: 20, name: 'Godfrey Phillips India', sym: 'GODFRYPHLP', sector: 'Cigarettes & tobacco',
  price: '₹1,656', mcap: '₹25,831 Cr', date: '18 Dec 2026 close',
  puzzle: ['Reported revenue <span class="cg">more than doubled</span>.', 'Yet profit fell about <span class="cg">40%</span>. Where did the money go?'],
  teaser: 'Reported revenue more than doubled, yet profit fell about 40%. Where did the money go?',
  stats: [['−41%', 'H1 FY27 profit vs last year', 'neg'], ['3.0%', 'dividend yield', ''], ['−43%', 'from 52-week high', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '1,902 mn', bigNote: 'cigarettes a month, Q2 FY27',
      f: 'Business = Makes and sells cigarettes (Four Square, Red & White, Cavanders, Marlboro), plus chewing products, tea and retail',
      so: 'The flagship company of Modi Enterprises. Cigarettes are the business; the rest is small.',
      find: 'Annual report FY26 · Q2 FY27 investor presentation' },
    { src: 'The tax', q: 'Where did the money go?', viz: { type: 'split', a: 68, la: 'Excise duty ₹2,856 Cr', lb: 'Left for the company ₹1,346 Cr' },
      f: 'Excise duty, Q2 FY27 = ₹2,856 Cr vs ₹343 Cr a year earlier (standalone)',
      so: 'A new excise law took effect on 1 February 2026. Most of the "revenue growth" is tax collected for the government. Net of excise, Q1 FY27 revenue fell about 19%.',
      find: 'Q2 FY27 results · Central Excise (Amendment) Act' },
    { src: 'Margins', q: 'What did the tax do to margins?',
      viz: { type: 'bars', b: [['24%', 'Q2 FY26', 42], ['21%', 'Q3 FY26', 37], ['31%', 'Q4 FY26', 55], ['15%', 'Q1 FY27', 27], ['16%', 'Q2 FY27', 28, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales (after excise)',
      so: 'Margins roughly halved. The company raised prices, but not enough to pass on the whole tax. Volumes dipped and are now recovering slowly.',
      find: 'Quarterly results · P&L' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '34%', bigNote: 'cash from operations ÷ profit, FY26',
      f: 'Cash from operations ÷ Net profit = ₹518 ÷ ₹1,526 (FY26)',
      so: 'Only partly. FY25 was weaker still (₹107 Cr on ₹1,072 Cr profit). Debtor days rose to 52 from 34. Cash is tied up in working capital.',
      find: 'Cash flow statement · Debtors' },
    { src: 'Price', q: 'What is the market paying?', big: '21× or 33×', bigNote: 'P/E, two ways',
      f: 'TTM: ₹1,656 ÷ ₹80.34 EPS = 21×  ·  After the tax: ₹25,831 ÷ (₹388 H1 FY27 profit × 2) = 33×',
      so: 'The trailing P/E still includes two quarters from before the new tax. On today\'s run-rate profit, the stock is not cheap.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth (FY26)', '+13.9%', 'FY26 ÷ FY25 − 1 = ₹6,391 ÷ ₹5,611 − 1', 'Before the new tax.', 'good'],
      ['Profit growth (TTM)', '−2%', 'Last 4 quarters vs the 4 before', 'H1 FY27: −41%.', 'weak'] ] },
    { g: 'Quality', t: [
      ['ROE', '24.5%', 'Net profit ÷ Equity', 'Will fall as lower profit flows through.', 'good'],
      ['Debtor days', '52', 'Receivables ÷ Sales × 365', 'Up from 34 in FY25.', 'watch'] ] },
    { g: 'Cash', t: [
      ['Investments', '₹3,746 Cr', 'Treasury and other investments (Sep 2026)', 'A large cushion.', 'good'],
      ['Borrowings', '₹222 Cr', 'Debt (Sep 2026)', 'Small against investments.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E (run-rate)', '33×', 'Market cap ÷ (H1 FY27 profit × 2) = ₹25,831 ÷ ₹776', '', 'watch'],
      ['Price to book', '4.2×', 'Price ÷ Book value per share = ₹1,656 ÷ ₹391', '', 'watch'],
      ['Dividend yield', '3.0%', 'Dividend per share ÷ Price', 'Payout 51% in FY26.', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '72.6%', 'Promoter shares ÷ Total shares', 'Unchanged for 4 quarters.', 'good'] ] }
  ],
  rdcf: { fcf: '₹776 Cr', r: '12%', g: '+8.7%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹25,831 = ₹776 × (1 + g) ÷ (12% − g)',
    so: 'On profit after the new tax, the price assumes about 9% growth a year, forever. That needs both volume recovery and more price hikes.',
    note: 'Simple model: H1 FY27 profit × 2 used as owner earnings (cash conversion is weak), 12% required return.' },
  solved: 'A strong brand owner with a big investment cushion and a 3% yield, hit by a one-time tax reset. Profit has stepped down to a new, lower level, and only part of the profit turns into cash. Health is mixed: the balance sheet is strong, the earnings base is smaller.',
  watch: ['Monthly cigarette volumes vs the 2,190 mn peak', 'Further price hikes to pass on the tax', 'Cash from operations vs profit'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; excise duty, volumes and margins from the Q1 and Q2 FY27 results and investor presentation (Jul and Nov 2026).'
}, {
  id: 'sambhv', health: 'mixed', no: 21, name: 'Sambhv Steel Tubes', sym: 'SAMBHV', sector: 'Steel pipes & tubes',
  price: '₹184', mcap: '₹5,419 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit up <span class="cg">99%</span> in a year.', 'Yet free cash flow is <span class="cg">negative</span>. Where is the cash going?'],
  teaser: 'Profit up 99% in a year, yet free cash flow is negative. Where is the cash going?',
  stats: [['+99%', 'Q2 FY27 profit vs last year', ''], ['12.5%', 'EBITDA margin', ''], ['+128%', 'from 52-week low', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '1,22,662 t', bigNote: 'sold in Q2 FY27',
      f: 'Business = ERW steel pipes and hollow-section tubes, GI and GP pipes, and stainless-steel coils, made from its own sponge iron, slabs and HR coil',
      so: 'Based in Raipur, Chhattisgarh. Making its own raw steel and narrow-width HR coil in one place keeps costs low.',
      find: 'Annual report · investor presentation' },
    { src: 'Growth', q: 'Where is the growth coming from?',
      viz: { type: 'bars', b: [['₹580', 'Q2 FY26', 38], ['₹589', 'Q3 FY26', 39], ['₹685', 'Q4 FY26', 45], ['₹732', 'Q1 FY27', 48], ['₹836', 'Q2 FY27', 55, 1]] },
      f: 'Sales growth, Q2 FY27 = ₹836 ÷ ₹580 − 1 = +44%',
      so: 'Volume, not price. Tonnes sold rose 24% (98,768 → 1,22,662), and value-added products rose 27%.',
      find: 'Quarterly results · sales volume update' },
    { src: 'Margins', q: 'How much does it make per tonne?', big: '₹8,200', bigNote: 'EBITDA per tonne, Q2 FY27',
      f: 'EBITDA per tonne = company\'s blended figure across its product lines (Q2 FY27 EBITDA ₹104.6 Cr on 1,22,662 t sold)',
      so: 'Down from about ₹8,800 in Q1 FY27 (monsoon yield effects and Chinese stainless imports). EBITDA margin is still 12.5%.',
      find: 'Q2 FY27 earnings call' },
    { src: 'Cash flow', q: 'Where is the cash going?', big: '−₹184 Cr', bigNote: 'FY26 cash after investing',
      f: 'Cash from operations − Investing outflow = ₹212 − ₹396 (FY26)',
      so: 'Into new plants. Operating cash was strong (149% of profit), but capex took more. Borrowings rose to ₹558 Cr in Sep 2026 from ₹373 Cr in March, with ₹447 Cr of plant still under construction.',
      find: 'Cash flow statement · Borrowings · CWIP' },
    { src: 'Price', q: 'What is the market paying?', big: '27.8×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹184 ÷ ₹6.63 (₹0.83 + ₹1.81 + ₹1.92 + ₹2.07)',
      so: 'A growth multiple for a steel business. The price assumes the new capacity fills up at today\'s margins.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+59.7%', 'FY26 ÷ FY25 − 1 = ₹2,413 ÷ ₹1,511 − 1', 'Q2 FY27: +44%.', 'good'],
      ['Stainless coil capacity', '476,000 t', '116,000 t today + 360,000 t new plant', 'Targeted for Q4 FY27.', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '18.7%', 'Net profit ÷ Equity', '', 'good'],
      ['Debtor days', '34', 'Receivables ÷ Sales × 365', 'Down from 36.', 'good'] ] },
    { g: 'Cash', t: [
      ['Cash from operations', '₹212 Cr', 'FY26', '149% of net profit.', 'good'],
      ['Debt to equity', '0.48×', 'Borrowings ÷ Equity = ₹558 ÷ ₹1,170', 'Rising with capex.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '27.8×', 'Price ÷ TTM EPS = ₹184 ÷ ₹6.63', '', 'watch'],
      ['Price to book', '4.6×', 'Price ÷ Book value per share = ₹184 ÷ ₹39.7', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '56.1%', 'Promoter shares ÷ Total shares', 'Steady over 4 quarters.', 'good'],
      ['Warrants', '86.95 lakh', 'Convertible warrants at ₹115 (≈ ₹100 Cr)', 'Adds shares when converted.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹195 Cr', r: '12%', g: '+8.1%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹5,419 = ₹195 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow about 8% a year, forever. That is modest next to current growth, but steel margins swing with the cycle.',
    note: 'Simple model: TTM net profit used as owner earnings (FCF is negative during capex), 12% required return.' },
  solved: 'A fast-growing, low-cost pipe maker: volumes up a quarter, profit doubling, healthy operating cash. But every rupee of cash and more is going into new plants, so debt is rising and free cash is negative. Health is mixed until the new capacity starts paying back.',
  watch: ['Kesda plant commissioning in Q4 FY27', 'EBITDA per tonne vs the ₹7,500–8,500 guidance', 'Borrowings vs ₹558 Cr'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; volumes, EBITDA per tonne and capacity plans from company volume updates, Q2 FY27 results and earnings call (Oct–Nov 2026); warrant issue from exchange filing.'
}, {
  id: 'rentomojo', health: 'mixed', no: 22, name: 'Rentomojo', sym: 'RENTOMOJO', sector: 'Furniture & appliance rental',
  price: '₹615', mcap: '₹6,404 Cr', date: '18 Dec 2026 close',
  puzzle: ['FY26 profit: <span class="cg">₹104 Cr</span>.', 'But about <span class="cg">₹37 Cr</span> of it was a tax credit. What does the business really earn?'],
  teaser: 'FY26 profit was ₹104 Cr, but about ₹37 Cr of it was a tax credit. What does the business really earn?',
  stats: [['+46%', 'FY26 sales growth', ''], ['~122×', 'P/E on H1 FY27 run-rate', 'neg'], ['+52%', 'above IPO price', '']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '2,53,825', bigNote: 'live subscribers, Mar 2026',
      f: 'Business = Rents furniture and appliances (beds, sofas, fridges, washing machines) on monthly plans, then collects, refurbishes and rents them again',
      so: '29 cities, 20 warehouses, 82 stores and 8.51 lakh items on rent. Top 10 cities bring 89.5% of revenue. Listed on 17 Sep 2026 at an IPO price of ₹404.',
      find: 'Red herring prospectus · annual report FY26' },
    { src: 'The tax', q: 'How much of the profit is real?', viz: { type: 'split', a: 65, la: 'Pre-tax profit ₹67.5 Cr', lb: 'Tax credit ₹36.5 Cr' },
      f: 'Pre-tax profit = Net profit ÷ (1 + 54%) = ₹104 ÷ 1.54  (tax rate −54% in FY26)',
      so: 'Past losses created a deferred-tax credit. It boosts reported profit for now but will not repeat. Once normal tax applies, profit will look smaller.',
      find: 'P&L · Tax line · RHP restated accounts' },
    { src: 'Margins', q: 'Why is the EBITDA margin so high?', big: '42%', bigNote: 'EBITDA margin, FY26',
      f: 'EBITDA − Depreciation = ₹163 − ₹70 = ₹93 Cr (FY26)',
      so: 'Rental is like a small leasing company. Every sofa and fridge is an asset that wears out, so depreciation eats 43% of EBITDA. The EBIT margin is about 24%, not 42%.',
      find: 'P&L · Depreciation' },
    { src: 'Cash flow', q: 'Is there cash left over?', big: '₹15 Cr', bigNote: 'FY26 cash after investing',
      f: 'Cash from operations − Investing outflow = ₹173 − ₹158 (FY26)',
      so: 'Barely. Almost all operating cash goes back into buying new rental products. Borrowings rose to ₹302 Cr in Sep 2026 from ₹234 Cr in March.',
      find: 'Cash flow statement · Borrowings' },
    { src: 'Price', q: 'What is the market paying?', big: '~122×', bigNote: 'P/E on run-rate',
      f: 'Price ÷ (H1 FY27 EPS × 2) = ₹615 ÷ ((₹0.78 + ₹1.75) × 2)',
      so: 'The commonly quoted P/E is 82× because its trailing figure includes tax-boosted quarters. On the latest two quarters, the price is far higher. The market is paying for growth well into the future.',
      find: 'P&L · EPS (Q1 and Q2 FY27)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+45.5%', 'FY26 ÷ FY25 − 1 = ₹387 ÷ ₹266 − 1', 'Q2 FY27: about +53%.', 'good'],
      ['Occupancy', '83.3%', 'Items on rent ÷ Items owned (FY26)', '82.8% in FY25.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (new equity)', '~11%', 'H1 FY27 profit × 2 ÷ Equity = ₹52 ÷ ₹466', 'Reported ROE is 45%, from pre-IPO small equity and the tax credit.', 'watch'],
      ['Repeat orders', '50.4%', 'Orders from repeat subscribers (FY26)', 'Up from 46.6%.', 'good'] ] },
    { g: 'Cash', t: [
      ['Cash after investing', '₹15 Cr', 'Cash from operations − Investing outflow (FY26)', '', 'watch'],
      ['Debt to equity', '0.65×', 'Borrowings ÷ Equity = ₹302 ÷ ₹466', 'Rising.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E (run-rate)', '~122×', 'Price ÷ (H1 FY27 EPS × 2)', '', 'weak'],
      ['Price to book', '13.7×', 'Price ÷ Book value per share = ₹615 ÷ ₹44.8', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '19.8%', 'Promoter shares ÷ Total shares', 'Low. DIIs hold 37.9%.', 'watch'],
      ['Pre-IPO lock-in', '6 months', 'SEBI rule for pre-IPO shareholders, from allotment (15 Sep 2026)', 'Ends around mid-March 2027 (verify).', 'watch'] ] }
  ],
  rdcf: { fcf: '₹15 Cr', r: '12%', g: '+11.7%', f: 'Market cap = FCF × (1 + g) ÷ (r − g)  →  ₹6,404 = ₹15 × (1 + g) ÷ (12% − g)',
    so: 'With so little free cash today, the price only works if growth stays close to the 12% required return, forever. The market is betting on decades of growth.',
    note: 'Simple model: FY26 cash after investing, 12% required return. With very small FCF the result is extremely sensitive.' },
  solved: 'The market leader in home rental, growing sales over 40% a year with good occupancy. But reported profit was lifted by a one-time tax credit, depreciation takes a big bite, and almost no cash is left after buying new stock. Health is mixed: a real growth business at a very high price.',
  watch: ['Profit once normal tax applies', 'Occupancy and repeat rate', 'Pre-IPO lock-in expiry (around Mar 2027)'],
  sources: 'Standalone figures, price and holdings as of 18 Dec 2026; business data, occupancy and repeat rate from the RHP (Sep 2026) and annual report FY26; IPO terms and listing from exchange filings and press reports (Sep 2026).'
}, {
  id: 'skygold', health: 'mixed', no: 23, name: 'Sky Gold & Diamonds', sym: 'SKYGOLD', sector: 'Gold jewellery (B2B maker)',
  price: '₹889', mcap: '₹15,555 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit up <span class="cg">93%</span> in a year.', 'Yet cash from operations has been <span class="cg">negative</span> three years running. How?'],
  teaser: 'Profit up 93% in a year, yet cash from operations has been negative three years running. How?',
  stats: [['+61%', 'Q2 FY27 sales vs last year', ''], ['8%', 'operating margin', ''], ['−₹45 Cr', 'FY26 cash from operations', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '18%', bigNote: 'of business from exports, H1 FY27',
      f: 'Business = Designs and makes gold jewellery and sells it wholesale (B2B) to jewellers, in India and abroad',
      so: 'Exports go to stores in Dubai, Singapore and Malaysia. Exports were ₹435 Cr in Q2 FY27 alone, against about ₹35 Cr in all of FY23.',
      find: 'Q2 FY27 earnings call · investor presentation' },
    { src: 'Growth', q: 'How fast is it growing?',
      viz: { type: 'bars', b: [['₹1,484', 'Q2 FY26', 34], ['₹1,768', 'Q3 FY26', 41], ['₹1,912', 'Q4 FY26', 44], ['₹2,013', 'Q1 FY27', 46], ['₹2,391', 'Q2 FY27', 55, 1]] },
      f: 'Sales growth, FY26 = ₹6,292 ÷ ₹3,548 − 1 = +77%',
      so: 'Very fast. Sales rose every quarter, and Q2 FY27 was 61% above a year earlier.',
      find: 'Quarterly results' },
    { src: 'Margins', q: 'How much does it keep?', big: '₹8', bigNote: 'operating profit per ₹100 of sales',
      f: 'Operating margin = Operating profit ÷ Sales ≈ 8% (Q2 FY27)',
      so: 'Thin, like all gold businesses: most of the price is the gold itself. Margins improve when clients supply their own gold (16% of Q2 business).',
      find: 'P&L · Q2 FY27 earnings call' },
    { src: 'Cash flow', q: 'Where is the cash?', big: '−₹169 Cr', bigNote: 'FY26 cash after investing',
      f: 'Cash from operations + Investing = −₹45 − ₹124 (FY26)',
      so: 'Tied up in gold stock and dues from jewellers. Growth is funded by borrowings (₹964 Cr in Sep 2026) and new shares. The board approved raising up to ₹1,800 Cr.',
      find: 'Cash flow statement · Borrowings · board outcome (27 Oct 2026)' },
    { src: 'Price', q: 'What is the market paying?', big: '34.8×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹889 ÷ ₹25.57 (₹5.20 + ₹5.44 + ₹6.67 + ₹8.26)',
      so: 'A growth multiple for an 8%-margin business. The price assumes fast growth continues and cash finally follows profit.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+77%', 'FY26 ÷ FY25 − 1 = ₹6,292 ÷ ₹3,548 − 1', 'Q2 FY27: +61%.', 'good'],
      ['Profit growth', '+112%', 'FY26 ÷ FY25 − 1 = ₹282 ÷ ₹133 − 1', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE', '28.9%', 'Net profit ÷ Equity', '', 'good'],
      ['Working capital', '34 days', 'Inventory 50 days + Debtors 33 days − Payables', 'Mar 2026.', 'watch'] ] },
    { g: 'Cash', t: [
      ['Cash from operations', '−₹45 Cr', 'FY26', 'FY25: −₹272 Cr. FY24: −₹158 Cr.', 'weak'],
      ['Debt to equity', '0.69×', 'Borrowings ÷ Equity = ₹964 ÷ ₹1,406', 'Sep 2026.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '34.8×', 'Price ÷ TTM EPS = ₹889 ÷ ₹25.57', '', 'watch'],
      ['Price to book', '9.8×', 'Price ÷ Book value per share = ₹889 ÷ ₹90.8', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '45.8%', 'Promoter shares ÷ Total shares (Dec 2026)', 'Was 51.7% in Sep 2026.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹406 Cr', r: '12%', g: '+9.2%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹15,555 = ₹406 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow about 9% a year, forever. Easy on current growth, but only if profit starts turning into cash.',
    note: 'Simple model: TTM net profit used as owner earnings (FCF is negative), 12% required return.' },
  solved: 'One of the fastest-growing jewellery makers, with high ROE and rising exports. But the growth eats cash: three years of negative operating cash, paid for with debt and new shares. Health is mixed until cash follows profit.',
  watch: ['Cash from operations turning positive', 'Use of the up-to-₹1,800 Cr fundraise', 'Advance-gold and export share of sales'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; exports, margins and fundraise from Q2 FY27 results, earnings call and board outcome (Oct 2026).'
}, {
  id: 'akums', health: 'mixed', no: 24, name: 'Akums Drugs & Pharmaceuticals', sym: 'AKUMS', sector: 'Pharma contract manufacturing (CDMO)',
  price: '₹938', mcap: '₹14,756 Cr', date: '18 Dec 2026 close',
  puzzle: ['Quarterly profit up <span class="cg">168%</span>.', 'Yet return on equity is only about <span class="cg">10%</span>. Why so low?'],
  teaser: 'Quarterly profit up 168%, yet return on equity is only about 10%. Why so low?',
  stats: [['+168%', 'Q2 FY27 profit vs last year', ''], ['14.5%', 'EBITDA margin', ''], ['~10%', 'ROE (TTM)', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '83%', bigNote: 'of revenue from contract manufacturing',
      f: 'Business = Makes medicines for other pharma brands under contract (CDMO), plus small API, trade generics and branded export businesses',
      so: 'Customers own the brands; Akums develops and manufactures the tablets, syrups and other formulations. CDMO revenue was ₹1,115 Cr in Q2 FY27, up 38.6%.',
      find: 'Q2 FY27 investor presentation' },
    { src: 'Margins', q: 'Where did the profit jump come from?',
      viz: { type: 'bars', b: [['9%', 'Q2 FY26', 33], ['13%', 'Q3 FY26', 48], ['13%', 'Q4 FY26', 48], ['15%', 'Q1 FY27', 55], ['15%', 'Q2 FY27', 55, 1]] },
      f: 'EBITDA margin = EBITDA ÷ Revenue = ₹195 ÷ ₹1,342 = 14.5% (Q2 FY27)',
      so: 'Higher CDMO volumes and smaller losses elsewhere. CDMO margin rose to 15.1% from 10.5%. The API unit still lost ₹5.7 Cr at EBITDA level.',
      find: 'Quarterly results · segment data' },
    { src: 'The equity', q: 'Why is ROE so low?', big: '₹3,503 Cr', bigNote: 'shareholders\' equity, Sep 2026',
      f: 'ROE = TTM profit ÷ Equity = ₹365 ÷ ₹3,503 = 10.4%',
      so: 'The equity base is large for the profit it earns, after the 2024 IPO and years of reinvestment. Borrowings are only ₹117 Cr, so ROE has to rise through more profit, not leverage.',
      find: 'Balance sheet · Equity and reserves' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '₹1,181 Cr', bigNote: 'cash from operations, FY26',
      f: 'Cash from operations − Investing outflow = ₹1,181 − ₹930 = ₹251 Cr (FY26)',
      so: 'Operating cash was more than twice EBITDA in FY26, likely from working-capital release. Most of it was invested again. Debtor days are 67.',
      find: 'Cash flow statement · notes to accounts' },
    { src: 'Price', q: 'What is the market paying?', big: '40.6×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹938 ÷ ₹23.11 (₹4.21 + ₹5.38 + ₹6.35 + ₹7.17)',
      so: 'The market is paying for the new margin level to hold and grow. On FY26 profit (₹256 Cr), the P/E would be 58×.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Revenue growth', '+31.9%', 'Q2 FY27 ÷ Q2 FY26 − 1 = ₹1,342 ÷ ₹1,018 − 1', 'FY26 full year: +5.9%.', 'good'],
      ['CDMO growth', '+38.6%', 'Q2 FY27 CDMO revenue ₹1,115 Cr vs ₹804 Cr', '', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (TTM)', '10.4%', 'TTM profit ÷ Equity = ₹365 ÷ ₹3,503', 'Low but rising.', 'watch'],
      ['Debtor days', '67', 'Receivables ÷ Sales × 365', 'Mar 2026.', 'good'] ] },
    { g: 'Cash', t: [
      ['Cash after investing', '₹251 Cr', 'Cash from operations − Investing outflow (FY26)', '', 'good'],
      ['Borrowings', '₹117 Cr', 'Debt (Sep 2026)', 'Almost debt-free.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '40.6×', 'Price ÷ TTM EPS = ₹938 ÷ ₹23.11', '', 'watch'],
      ['Price to book', '4.2×', 'Price ÷ Book value per share = ₹938 ÷ ₹223', '', 'watch'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '75.3%', 'Promoter shares ÷ Total shares', 'Unchanged for 4 quarters.', 'good'],
      ['FII holding', '4.5%', 'Sep 2026', 'Up from 1.1% in Dec 2025.', 'good'] ] }
  ],
  rdcf: { fcf: '₹365 Cr', r: '12%', g: '+9.3%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹14,756 = ₹365 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow about 9% a year, forever. Reasonable if the new margin holds and CDMO keeps growing.',
    note: 'Simple model: TTM net profit used as owner earnings, 12% required return.' },
  solved: 'India\'s largest contract medicine maker is in a sharp recovery: margins up from 9% to 15%, profit nearly tripled in a year, almost no debt. But the profit is still small for its big equity base, so ROE is only about 10%. Health is mixed, improving.',
  watch: ['EBITDA margin holding near 15%', 'API unit reaching break-even (target: 3–4 quarters)', 'ROE rising above 12%'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; segment revenue and margins from Q2 FY27 results, investor presentation and earnings call (Nov 2026).'
}, {
  id: 'pngadgil', health: 'mixed', no: 25, name: 'P N Gadgil Jewellers', sym: 'PNGJL', sector: 'Jewellery retail',
  price: '₹570', mcap: '₹8,394 Cr', date: '18 Dec 2026 close',
  puzzle: ['Profit up <span class="cg">53%</span> and a P/E of only <span class="cg">16</span>.', 'But it burned ₹717 Cr of operating cash last year. Cheap or a trap?'],
  teaser: 'Profit up 53% and a P/E of only 16, but it burned ₹717 Cr of operating cash last year. Cheap or a trap?',
  stats: [['16.2×', 'P/E', ''], ['25.5%', 'same-store sales growth, Q2', ''], ['−₹717 Cr', 'FY26 cash from operations', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually do?', wide: true, big: '80', bigNote: 'stores, Sep 2026',
      f: 'Business = Sells gold, silver and diamond jewellery through its own and franchise stores, mainly in Maharashtra',
      so: 'One of India\'s oldest jewellery brands, started in 1832 in Pune. 79 stores in India and 1 in the USA; it plans about 103 by March 2027, mostly franchise-led.',
      find: 'Annual report FY26 · Q2 FY27 update' },
    { src: 'Growth', q: 'Is the growth real?', big: '25.5%', bigNote: 'same-store sales growth, Q2 FY27',
      f: 'Revenue growth, Q2 FY27 = ₹2,666 ÷ ₹2,178 − 1 = +22.4%',
      so: 'Yes. Old stores sold 25.5% more than a year ago, and retail revenue rose 31%. Part of it is the higher gold price, not only more jewellery sold.',
      find: 'Q2 FY27 business update' },
    { src: 'Inventory', q: 'Where is the cash going?',
      viz: { type: 'bars', b: [['62', 'FY24', 24], ['106', 'FY25', 41], ['141', 'FY26', 55, 1]] },
      f: 'Inventory days = Inventory ÷ Sales × 365',
      so: 'Into gold stock for new stores. Inventory days more than doubled in two years, so operating cash was −₹675 Cr in FY25 and −₹717 Cr in FY26.',
      find: 'Balance sheet · Cash flow statement' },
    { src: 'Funding', q: 'How is the gap paid for?', big: '₹2,140 Cr', bigNote: 'borrowings, Sep 2026',
      f: 'Debt to equity = Borrowings ÷ Equity = ₹2,140 ÷ ₹2,865 = 0.75×',
      so: 'Debt plus new shares. Borrowings rose from ₹1,737 Cr in March. A ₹700 Cr QIP cut promoter holding to 76.6% from 83.1%.',
      find: 'Balance sheet · Shareholding pattern · QIP filing' },
    { src: 'Price', q: 'What is the market paying?', big: '16.2×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹570 ÷ ₹35.23 (₹12.59 + ₹6.65 + ₹7.76 + ₹8.23)',
      so: 'Low for 50%+ profit growth. The discount is the cash: the market wants to see profit that does not need more debt and shares.',
      find: 'P&L · EPS (last 4 quarters)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth', '+38.0%', 'FY26 ÷ FY25 − 1 = ₹10,472 ÷ ₹7,586 − 1', 'FY27 target: ₹13,500 Cr.', 'good'],
      ['Profit growth', '+88%', 'FY26 ÷ FY25 − 1 = ₹410 ÷ ₹218 − 1', 'Q2 FY27: +53%.', 'good'] ] },
    { g: 'Quality', t: [
      ['ROE (new equity)', '17%', 'TTM profit ÷ Equity = ₹487 ÷ ₹2,865 (Sep 2026)', 'Reported ROE 23.5% is on the old, smaller equity.', 'good'],
      ['Inventory days', '141', 'Inventory ÷ Sales × 365 (FY26)', 'Up from 62 in FY24.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Cash from operations', '−₹717 Cr', 'FY26', 'FY25: −₹675 Cr.', 'weak'],
      ['Debt to equity', '0.75×', 'Borrowings ÷ Equity = ₹2,140 ÷ ₹2,865', 'Sep 2026.', 'watch'] ] },
    { g: 'Valuation', t: [
      ['P/E', '16.2×', 'Price ÷ TTM EPS = ₹570 ÷ ₹35.23', '', 'good'],
      ['Price to book', '2.9×', 'Price ÷ Book value per share = ₹570 ÷ ₹195', '', 'good'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '76.6%', 'Promoter shares ÷ Total shares (Sep 2026)', 'Was 83.1% before the QIP.', 'good'] ] }
  ],
  rdcf: { fcf: '₹487 Cr', r: '12%', g: '+5.9%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹8,394 = ₹487 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow only about 6% a year, forever — far below today\'s growth. The doubt is about cash, not profit.',
    note: 'Simple model: TTM net profit used as owner earnings (FCF is negative), 12% required return.' },
  solved: 'A 194-year-old brand growing fast, with strong same-store sales and a low P/E. But each new store needs a lot of gold stock, so the business has burned cash two years in a row and leans on debt and new shares. Health is mixed until franchise growth eases the cash drain.',
  watch: ['Inventory days falling from 141', 'Cash from operations turning positive', 'Store count vs the ~103 target'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; store count, SSSG, QIP and targets from the Q2 FY27 business update, results and earnings call (Oct 2026); history from annual report FY26.'
}, {
  id: 'shivalik', health: 'mixed', no: 26, name: 'Shivalik Bimetal Controls', sym: 'SBCL', sector: 'Precision electrical components',
  price: '₹1,260', mcap: '₹7,258 Cr', date: '18 Dec 2026 close',
  puzzle: ['Sold <span class="cg">16%</span> less shunt metal, earned <span class="cg">22%</span> more from it.', 'And the stock costs 62× profit. What is the market paying for?'],
  teaser: 'Sold 16% less shunt metal, earned 22% more from it, and the stock costs 62× profit. What is the market paying for?',
  stats: [['+44%', 'Q2 FY27 sales vs last year', ''], ['25%', 'operating margin', ''], ['62.5×', 'P/E', 'neg']],
  clues: [
    { src: 'What it does', q: 'What does it actually make?', wide: true, big: '~50%', bigNote: 'of product revenue from shunt resistors',
      f: 'Business = Precision thermostatic bimetals, low-ohmic shunt resistors, silver contacts and bus-bar connectors',
      so: 'A shunt resistor measures current — in EV battery packs, smart meters and industrial systems. The company calls itself India\'s only fully integrated maker of these parts. Customers stay 20+ years.',
      find: 'Investor presentation (May 2026)' },
    { src: 'Pricing', q: 'How did less metal make more money?', big: '+46%', bigNote: 'average shunt price, Q2 FY27',
      f: 'Shunt revenue = Volume × Price → ₹72.2 Cr = 241,453 kg (−16%) × realisation (+46%)',
      so: 'A shift to higher-value parts. It sells more finished components and fewer raw strips, so each kilogram earns more.',
      find: 'Q2 FY27 investor presentation' },
    { src: 'Margins', q: 'Is profit keeping up?',
      viz: { type: 'bars', b: [['23%', 'Q2 FY26', 51], ['24%', 'Q3 FY26', 53], ['22%', 'Q4 FY26', 48], ['24%', 'Q1 FY27', 53], ['25%', 'Q2 FY27', 55, 1]] },
      f: 'Operating margin = Operating profit ÷ Sales (consolidated)',
      so: 'Yes. Standalone EBITDA margin reached 29.9% in Q2 FY27, up 6 points in a year.',
      find: 'Quarterly results' },
    { src: 'Cash flow', q: 'Is the profit real cash?', big: '57%', bigNote: 'cash from operations ÷ profit, FY26',
      f: 'Cash from operations ÷ Net profit = ₹55 ÷ ₹96 (FY26)',
      so: 'Only partly. Specialty metals sit in stock for a long time (179 inventory days) and customers take 99 days to pay. After capex, FY26 free cash was about −₹13 Cr.',
      find: 'Cash flow statement · Inventory and debtor days' },
    { src: 'Price', q: 'What is the market paying?', big: '62.5×', bigNote: 'P/E',
      f: 'P/E = Price ÷ TTM EPS = ₹1,260 ÷ ₹20.15 (₹3.85 + ₹4.52 + ₹5.75 + ₹6.03)',
      so: 'A premium for the EV and smart-meter story. A 2:1 bonus (record date 24 Dec 2026) will cut the share price and EPS by two-thirds; the P/E stays the same.',
      find: 'P&L · EPS · EGM outcome (16 Dec 2026)' }
  ],
  kit: [
    { g: 'Growth', t: [
      ['Sales growth (Q2)', '+44%', 'Q2 FY27 ÷ Q2 FY26 − 1 = ₹197.8 ÷ ₹137 − 1', 'Guidance: 20–30% a year.', 'good'],
      ['Sales growth (FY26)', '+12.4%', 'FY26 ÷ FY25 − 1 = ₹571 ÷ ₹508 − 1', '', 'watch'] ] },
    { g: 'Quality', t: [
      ['ROE', '21.8%', 'Net profit ÷ Equity', '', 'good'],
      ['Inventory days', '179', 'Inventory ÷ Sales × 365 (FY26)', 'Debtor days: 99.', 'weak'] ] },
    { g: 'Cash', t: [
      ['Cash from operations', '₹55 Cr', 'FY26', 'FY25: ₹94 Cr.', 'watch'],
      ['Debt to equity', '0.15×', 'Borrowings ÷ Equity = ₹78 ÷ ₹537', 'Low.', 'good'] ] },
    { g: 'Valuation', t: [
      ['P/E', '62.5×', 'Price ÷ TTM EPS = ₹1,260 ÷ ₹20.15', '', 'weak'],
      ['Price to book', '13.5×', 'Price ÷ Book value per share = ₹1,260 ÷ ₹93.1', '', 'weak'] ] },
    { g: 'Ownership', t: [
      ['Promoter holding', '33.6%', 'Promoter shares ÷ Total shares', 'Low for a small company.', 'watch'],
      ['DII holding', '10.9%', 'Sep 2026', 'Down from 19.7% in Dec 2025.', 'watch'] ] }
  ],
  rdcf: { fcf: '₹116 Cr', r: '12%', g: '+10.2%', f: 'Market cap = Earnings × (1 + g) ÷ (r − g)  →  ₹7,258 = ₹116 × (1 + g) ÷ (12% − g)',
    so: 'The price assumes earnings grow about 10% a year, forever — close to the 12% required return. Little room for a slowdown.',
    note: 'Simple model: TTM net profit used as owner earnings (FCF is negative), 12% required return. Very sensitive.' },
  solved: 'A high-quality niche maker: rising margins, 22% ROE, little debt and a clear EV and smart-meter tailwind. But cash lags profit because stock and receivables are heavy, and the price already assumes years of strong growth. Health is mixed: a good business at a stretched price.',
  watch: ['Cash from operations vs profit', 'Inventory days falling from 179', 'EV and smart-meter revenue vs 20–30% growth guidance'],
  sources: 'Consolidated figures, price and holdings as of 18 Dec 2026; product mix, realisation and margins from Q2 FY27 results and investor presentation (Nov 2026); bonus terms from EGM outcome (16 Dec 2026).'
}];
window.CASEFILES = CASES;

/* ---------- styles (scoped to #v-cases) ---------- */
const css = document.createElement('style');
css.textContent = `
#v-cases{margin-inline:calc(50% - 50vw);--r:#ff2d46;--r2:#ff6a3d;--cd:#111115;--ln:rgba(255,255,255,.07);--mu:#8b8b94;--tx:#f4f4f6;
 color-scheme:dark;background:#08080a;color:var(--tx);font:15px/1.5 Inter,"Helvetica Neue",system-ui,sans-serif;min-height:80vh;
 background-image:radial-gradient(700px 420px at 85% -80px,rgba(255,45,70,.22),transparent 70%),radial-gradient(500px 300px at -10% 300px,rgba(255,45,70,.08),transparent 70%)}
#v-cases *{box-sizing:border-box}
#v-cases .cw{max-width:1100px;margin:0 auto;padding:40px 20px 70px}
#v-cases .mono{font-family:"IBM Plex Mono","DejaVu Sans Mono",ui-monospace,monospace;letter-spacing:-.02em}
#v-cases a{color:inherit;text-decoration:none}
#v-cases h1,#v-cases h2{color:var(--tx);margin:0;font-family:inherit}
#v-cases .pill{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--mu);border:1px solid var(--ln);border-radius:999px;padding:5px 12px;background:rgba(255,255,255,.02)}
#v-cases .dot{width:7px;height:7px;border-radius:50%;background:var(--r);box-shadow:0 0 10px var(--r)}
#v-cases .cback{font-size:13px;color:var(--mu);display:inline-block;margin-bottom:16px}
#v-cases .cback:hover{color:var(--tx)}
#v-cases .hero{display:grid;grid-template-columns:1.25fr 1fr;gap:20px;margin-top:18px;align-items:end}
#v-cases h1{font-size:56px;font-weight:800;letter-spacing:-.045em;line-height:1;margin:14px 0 10px}
#v-cases .meta{color:var(--mu);font-size:13px}#v-cases .meta b{color:var(--tx)}
#v-cases .puzzle{font-size:30px;font-weight:700;letter-spacing:-.03em;line-height:1.15;margin-top:26px}
#v-cases .cg{background:linear-gradient(90deg,var(--r),var(--r2));-webkit-background-clip:text;background-clip:text;color:transparent}
#v-cases .cstats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#v-cases .cstat{background:var(--cd);border:1px solid var(--ln);border-radius:18px;padding:16px}
#v-cases .cstat .v{font-size:26px;font-weight:700}#v-cases .cstat .v.neg{color:var(--r)}
#v-cases .cstat .k{font-size:11px;color:var(--mu);margin-top:2px}
#v-cases .bento{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:36px}
#v-cases .c{background:linear-gradient(180deg,#141418,#0f0f12);border:1px solid var(--ln);border-radius:24px;padding:22px;position:relative;overflow:hidden}
#v-cases .c.wide{grid-column:span 2}
#v-cases .top{display:flex;align-items:center;gap:10px}
#v-cases .n{font-size:12px;font-weight:700;color:var(--r);background:rgba(255,45,70,.12);border:1px solid rgba(255,45,70,.3);border-radius:8px;padding:3px 8px}
#v-cases .src{font-size:11px;color:var(--mu);text-transform:uppercase;letter-spacing:.12em}
#v-cases .c h2{font-size:20px;font-weight:700;letter-spacing:-.02em;margin:12px 0 14px}
#v-cases .big{display:flex;align-items:baseline;gap:10px}
#v-cases .big b{font-size:44px;font-weight:800;letter-spacing:-.04em;white-space:nowrap}
#v-cases .big span{font-size:12px;color:var(--mu)}
#v-cases .fx{margin-top:14px;font-size:12.5px;color:#c9c9d1;background:rgba(255,255,255,.03);border:1px solid var(--ln);border-radius:12px;padding:10px 12px}
#v-cases .fx i{font-style:normal;color:var(--r);font-size:10px;letter-spacing:.14em;font-family:Inter,system-ui,sans-serif;font-weight:700;display:block;margin-bottom:3px}
#v-cases .so{margin-top:14px;font-size:15px}
#v-cases .find{margin-top:8px;font-size:12px;color:#62626b}
#v-cases .split{display:flex;height:12px;border-radius:99px;overflow:hidden;margin-top:16px;background:#1d1d22}
#v-cases .split .a{background:linear-gradient(90deg,var(--r),var(--r2))}#v-cases .split .b{background:#f4f4f6}
#v-cases .leg{display:flex;gap:16px;font-size:11px;color:var(--mu);margin-top:8px}
#v-cases .leg em{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}
#v-cases .bars{display:flex;align-items:flex-end;gap:14px;height:120px;margin-top:10px}
#v-cases .bars>div{flex:1;text-align:center;font-size:11px;color:var(--mu)}
#v-cases .bars .col{border-radius:8px 8px 3px 3px;background:#2a2a31;margin-bottom:6px}
#v-cases .bars .col.r{background:linear-gradient(180deg,var(--r2),var(--r))}
#v-cases .bars b{display:block;color:var(--tx);font-size:12px;margin-bottom:4px}
#v-cases .ring{position:absolute;right:22px;top:22px;width:84px;height:84px;border-radius:50%;background:var(--r);display:flex;align-items:center;justify-content:center}
#v-cases .ring::before{content:"";position:absolute;inset:9px;border-radius:50%;background:#121216}
#v-cases .ring span{position:relative;font-weight:800;font-size:18px}
#v-cases .solved{grid-column:span 2;border-radius:24px;padding:28px;color:#fff;background:radial-gradient(600px 200px at 0% 0%,rgba(255,255,255,.18),transparent),linear-gradient(120deg,#ff2d46,#c8102e 60%,#7a0a1c)}
#v-cases .solved small{font-size:11px;letter-spacing:.16em;font-weight:700;opacity:.85}
#v-cases .solved p{font-size:24px;font-weight:700;letter-spacing:-.02em;line-height:1.3;margin:8px 0 0;max-width:820px}
#v-cases .watch{grid-column:span 2;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
#v-cases .cwt{background:var(--cd);border:1px solid var(--ln);border-radius:18px;padding:16px;font-size:14px}
#v-cases .cwt b{display:block;font-size:11px;color:var(--r);letter-spacing:.12em;margin-bottom:6px}
#v-cases .sech{grid-column:1/-1;margin:22px 0 -4px;display:flex;align-items:baseline;gap:12px}
#v-cases .sech h2{font-size:26px;font-weight:800;letter-spacing:-.03em;margin:0}
#v-cases .sech span{font-size:13px;color:var(--mu)}
#v-cases .kit{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
#v-cases .kg{background:var(--cd);border:1px solid var(--ln);border-radius:20px;padding:16px}
#v-cases .kg>b{font-size:11px;color:var(--r);letter-spacing:.14em;text-transform:uppercase}
#v-cases .kt{padding:12px 0;border-bottom:1px solid var(--ln)}#v-cases .kt:last-child{border:0;padding-bottom:2px}
#v-cases .kt .krow{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
#v-cases .kt .kl{font-size:13px;color:#c9c9d1}
#v-cases .kt .kv{font-size:24px;font-weight:800;letter-spacing:-.03em;white-space:nowrap}
#v-cases .kt .kv.t-good{color:#fff}#v-cases .kt .kv.t-weak{color:var(--r)}#v-cases .kt .kv.t-watch{color:#ffb15c}
#v-cases .kt .ff{font-size:11.5px;color:#7d7d86;margin-top:2px}
#v-cases .kt .km{font-size:13px;margin-top:4px}
#v-cases .rd{grid-column:1/-1}
#v-cases .rd .eq{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}
#v-cases .rd .eq div{flex:1;min-width:120px;background:rgba(255,255,255,.03);border:1px solid var(--ln);border-radius:14px;padding:12px}
#v-cases .rd .eq small{display:block;font-size:11px;color:var(--mu)}
#v-cases .rd .eq b{font-size:22px}
#v-cases .rd .eq .ans{border-color:rgba(255,45,70,.5);background:rgba(255,45,70,.08)}#v-cases .rd .eq .ans b{color:var(--r)}
#v-cases .rd .nt{font-size:12px;color:#62626b;margin-top:8px}
#v-cases .solved.h-good{background:radial-gradient(600px 200px at 0% 0%,rgba(255,255,255,.18),transparent),linear-gradient(120deg,#22c55e,#15803d 60%,#0b4d26)}
#v-cases .solved.h-mixed{background:radial-gradient(600px 200px at 0% 0%,rgba(255,255,255,.2),transparent),linear-gradient(120deg,#f59e0b,#c2410c 60%,#7c2d12)}
#v-cases .hb{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.1em;border-radius:999px;padding:3px 10px;margin-left:8px;vertical-align:1px}
#v-cases .hb.h-good{background:rgba(34,197,94,.15);color:#4ade80;border:1px solid rgba(34,197,94,.4)}
#v-cases .hb.h-mixed{background:rgba(245,158,11,.15);color:#fbbf24;border:1px solid rgba(245,158,11,.4)}
#v-cases .hb.h-weak{background:rgba(255,45,70,.15);color:#ff5a6e;border:1px solid rgba(255,45,70,.4)}
#v-cases .foot{margin-top:28px;font-size:12px;color:#62626b;text-align:center}
#v-cases .lead{color:#b4b4bc;font-size:18px;max-width:56ch;margin:14px 0 0}
#v-cases .srch{margin-top:28px;width:100%;max-width:520px;border:1px solid var(--ln);border-radius:999px;padding:13px 20px;background:#0f0f12;color:var(--tx);font:inherit;font-size:15px;outline:none}
#v-cases .srch:focus{border-color:rgba(255,45,70,.5)}
#v-cases .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
#v-cases .ccard{display:block;background:linear-gradient(180deg,#141418,#0f0f12);border:1px solid var(--ln);border-radius:22px;padding:20px;transition:border-color .15s,transform .15s}
#v-cases .ccard:hover{border-color:rgba(255,45,70,.45);transform:translateY(-2px)}
#v-cases .ccard .no{font-size:11px;color:var(--r);font-weight:700;letter-spacing:.12em}
#v-cases .ccard h3{font-size:22px;letter-spacing:-.03em;margin:8px 0 4px;color:var(--tx)}
#v-cases .ccard .sec{font-size:12px;color:var(--mu)}
#v-cases .ccard p{margin:14px 0 0;font-size:15px;font-weight:600}
#v-cases .ccard .go{margin-top:16px;font-size:12px;color:var(--mu)}
#v-cases .soon{border-style:dashed;color:var(--mu);display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;min-height:170px}
#v-cases .empty{color:var(--mu);margin-top:24px}
@media(max-width:760px){
 #v-cases .cw{padding:26px 14px 50px}#v-cases .hero{grid-template-columns:1fr}
 #v-cases h1{font-size:40px}#v-cases .puzzle{font-size:25px;margin-top:18px}
 #v-cases .cstat{padding:12px;border-radius:14px}#v-cases .cstat .v{font-size:19px}
 #v-cases .bento{grid-template-columns:1fr;gap:12px;margin-top:24px}
 #v-cases .c.wide,#v-cases .solved,#v-cases .watch{grid-column:span 1}
 #v-cases .c{padding:18px;border-radius:20px}#v-cases .big b{font-size:36px}
 #v-cases .ring{width:66px;height:66px;right:18px;top:18px}#v-cases .ring span{font-size:15px}
 #v-cases .watch{grid-template-columns:1fr}#v-cases .solved p{font-size:19px}
 #v-cases .grid{grid-template-columns:1fr}
 #v-cases .kit{grid-template-columns:1fr}#v-cases .sech h2{font-size:22px}
}`;
document.head.appendChild(css);

/* ---------- pages ---------- */
const no = n => '#' + String(n).padStart(3, '0');
const HL = { good: 'HEALTHY', mixed: 'MIXED', weak: 'WEAK' };
const hb = c => c.health ? `<span class="hb h-${c.health}">${HL[c.health]}</span>` : '';
const viz = v => {
  if (!v) return '';
  if (v.type === 'split') return `<div class="split"><div class="a" style="width:${v.a}%"></div><div class="b" style="width:${100 - v.a}%"></div></div>
    <div class="leg"><span><em style="background:var(--r)"></em>${esc(v.la)}</span><span><em style="background:#f4f4f6"></em>${esc(v.lb)}</span></div>`;
  return `<div class="bars">${v.b.map(([val, lab, h, red]) => `<div><b class="mono">${esc(val)}</b><div class="col${red ? ' r' : ''}" style="height:${h}px"></div>${esc(lab)}</div>`).join('')}</div>`;
};
const clue = (k, i) => `<div class="c${k.wide ? ' wide' : ''}"><div class="top"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="src">${esc(k.src)}</span></div>
  ${k.ring ? `<div class="ring"><span class="mono">${esc(k.ring)}</span></div>` : ''}
  <h2>${esc(k.q)}</h2>
  ${k.big ? `<div class="big"><b class="mono">${esc(k.big)}</b><span>${esc(k.bigNote)}</span></div>` : ''}
  ${viz(k.viz)}
  <div class="fx mono"><i>FORMULA</i>${esc(k.f)}</div>
  <div class="so">${esc(k.so)}</div><div class="find">Find it → ${esc(k.find)}</div></div>`;

const kit = c => !c.kit ? '' : `<div class="sech"><h2>Fundamentals file</h2><span>Key numbers, each with its formula</span></div>
  <div class="kit">${c.kit.map(g => `<div class="kg"><b>${esc(g.g)}</b>${g.t.map(([l, v, f, m, t]) => `<div class="kt"><div class="krow"><span class="kl">${esc(l)}</span><span class="kv mono t-${t}">${esc(v)}</span></div><div class="ff mono">${esc(f)}</div><div class="km">${esc(m)}</div></div>`).join('')}</div>`).join('')}</div>`;
const rdcf = c => !c.rdcf ? '' : `<div class="c rd"><div class="top"><span class="n">DCF</span><span class="src">Reverse DCF</span></div>
  <h2>What growth is the price assuming?</h2>
  <div class="eq"><div><small>Free cash flow</small><b class="mono">${esc(c.rdcf.fcf)}</b></div><div><small>Required return</small><b class="mono">${esc(c.rdcf.r)}</b></div><div class="ans"><small>Growth the price assumes</small><b class="mono">${esc(c.rdcf.g)}</b></div></div>
  <div class="fx mono"><i>FORMULA</i>${esc(c.rdcf.f)}</div>
  <div class="so">${esc(c.rdcf.so)}</div><div class="nt">${esc(c.rdcf.note)}</div></div>`;
function casePage(c) {
  return `<div class="cw"><a class="cback" href="#cases">← All case files</a><div class="hero"><div>
  <span class="pill"><span class="dot"></span>Case ${no(c.no)} · ${esc(c.sector)} · Solved</span>
  <h1>${esc(c.name)}</h1>
  <div class="meta">NSE: ${esc(c.sym)} · <b class="mono">${esc(c.price)}</b> · Mcap <b class="mono">${esc(c.mcap)}</b> · ${esc(c.date)}</div>
  <div class="puzzle">${c.puzzle.join('<br>')}</div></div>
  <div class="cstats">${c.stats.map(([v, k, cl]) => `<div class="cstat"><div class="v mono ${cl}">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join('')}</div></div>
  <div class="bento">${c.clues.map(clue).join('')}${kit(c)}${rdcf(c)}
  <div class="sech"><h2>Verdict</h2></div><div class="solved h-${c.health || 'weak'}"><small>CASE SOLVED · BUSINESS HEALTH: ${HL[c.health] || ''}</small><p>${esc(c.solved)}</p></div>
  <div class="watch">${c.watch.map((w, i) => `<div class="cwt"><b>WATCH ${String(i + 1).padStart(2, '0')}</b>${esc(w)}</div>`).join('')}</div></div>
  <div class="foot">Educational only · Not a buy or sell recommendation · Data as of ${esc(String(c.date).replace(/ close$/, ''))}</div></div>`;
}
function home() {
  return `<div class="cw"><span class="pill"><span class="dot"></span>The Business Inspector</span>
  <h1>Case Files</h1>
  <p class="lead">Every company, investigated. One puzzle, five clues from the annual report, each with its formula and where to find it. Then the case is solved.</p>
  <input class="srch" id="cfQ" type="search" placeholder="Search a company or symbol" aria-label="Search case files">
  <div class="grid" id="cfGrid"></div>
  <div class="foot">Educational only · Not a buy or sell recommendation</div></div>`;
}
function grid(q) {
  q = (q || '').trim().toLowerCase();
  const list = CASES.filter(c => !q || c.name.toLowerCase().includes(q) || c.sym.toLowerCase().includes(q));
  const g = document.getElementById('cfGrid');
  g.innerHTML = list.map(c => `<a class="ccard" href="#cases-${c.id}"><div class="no">CASE ${no(c.no)}${hb(c)}</div><h3>${esc(c.name)}</h3><div class="sec">${esc(c.sector)} · NSE: ${esc(c.sym)}</div><p>${esc(c.teaser)}</p><div class="go">Open the case →</div></a>`).join('')
    + (q && !list.length ? '' : '<div class="ccard soon">More companies under investigation</div>');
  const e = document.getElementById('cfEmpty'); if (e) e.remove();
  if (q && !list.length) g.insertAdjacentHTML('afterend', `<p class="empty" id="cfEmpty">No case file for "${esc(q)}" yet.</p>`);
}

window.casesRoute = function (h) {
  const id = h.replace(/^cases-?/, '');
  const c = CASES.find(x => x.id === id);
  if (c) { root.innerHTML = casePage(c); scrollTo(0, 0); document.title = c.name + ' · Case Files · Mooncharts'; return; }
  root.innerHTML = home(); grid('');
  document.getElementById('cfQ').oninput = e => grid(e.target.value);
  scrollTo(0, 0); document.title = 'Case Files · The Business Inspector · Mooncharts';
};
})();
