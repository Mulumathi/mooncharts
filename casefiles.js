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
  sources: 'FY26 audited and Q2 FY27 results (company filings); price, book value, equity, cash flow, debtor days and promoter holding from Screener.in. Core profit is approximate: exceptional gains are taken before tax.'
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
  sources: 'FY26 annual figures and price from Screener.in (18 Dec 2026); Q2 FY27 results, volume split, cash and registrations from company release and concall (30 Oct 2026).'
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
  sources: 'Annual figures, price, holdings and working capital from Screener.in (18 Dec 2026); Q1 and Q2 FY27 results and concall (23 Oct 2026); FY26 annuity share and Labour Code charge from company results.'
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
  sources: 'Standalone annual figures, price and holdings from Screener.in (18 Dec 2026); business description from the company website (gevernova.com India page); Q2 FY27 results and concall (Oct–Nov 2026); FY26 concall (May 2026); OFS filings on NSE (Sep and Nov 2024).'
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
  sources: 'Consolidated figures, price and holdings from Screener.in (18 Dec 2026); Q2 FY27 results, press release and investor presentation (Nov 2026).'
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
  sources: 'Standalone figures, price and holdings from Screener.in (18 Dec 2026); Q2 FY27 results, investor presentation and concall (Nov 2026); company annual report.'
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
  sources: 'Consolidated figures, price and holdings from Screener.in (18 Dec 2026); business and Kavach outlook from the company\'s FY25 and FY26 annual reports; Q2 FY27 results (7 Nov 2026).'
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
      ['ROE (post-IPO)', '24%', 'TTM profit ÷ Equity = ₹181 ÷ ₹739', 'Screener shows 42% on old equity.', 'good'],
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
  sources: 'Figures, price and holdings from Screener.in (18 Dec 2026); business, capacity, segment mix and order book from the IPO prospectus (Sep 2026); RDSO vendor documents.'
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
      ['ROE (post-IPO)', '20%', 'FY26 profit ÷ Equity = ₹107 ÷ ₹532', 'Screener shows 69% on old equity.', 'good'],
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
  sources: 'Figures, price and holdings from Screener.in (18 Dec 2026); business, customers and product mix from the IPO prospectus (Aug 2026); Q2 FY27 results and investor presentation (Nov 2026). Reverse DCF not shown: free cash flow is negative.'
}, {
  id: 'ardee', health: 'mixed', no: 10, name: 'Ardee Industries', sym: 'ARDEE', sector: 'Lead recycling',
  price: '₹37.8', mcap: '₹1,193 Cr', date: '18 Dec 2026 close',
  puzzle: ['ROE <span class="cg">81%</span> on Screener.', 'Margins falling, stock <span class="cg">29%</span> below IPO price. What is real?'],
  teaser: 'ROE 81% on Screener, margins falling, stock 29% below IPO price. What is real?',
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
      ['ROE (post-IPO)', '16%', 'TTM profit ÷ Equity = ₹75 ÷ ₹472', 'Screener shows 81% on old equity.', 'watch'],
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
  sources: 'Figures, price and holdings from Screener.in (18 Dec 2026); business, capacity and LME listing from the company\'s Q1 FY27 investor presentation; customer concentration from the IPO prospectus (Aug 2026); Q2 FY27 results (12 Nov 2026).'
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
  <div class="foot">Educational only · Not a buy or sell recommendation · Sources: ${esc(c.sources)}</div></div>`;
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
