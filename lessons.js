/* Mooncharts Academy content. Each chapter: t = title, m = minutes, h = HTML body.
   <figure data-fig="name"> is drawn by the page. Examples use round numbers, not live prices. */
window.COURSES = [
{id:"fundamentals", title:"Investing fundamentals", level:"Start here", blurb:"For readers with no background. One real company, Tata Consultancy Services, and its results for the year ended 31 March 2026, used to explain every idea.",
 ch:[
 {t:"What a share is", m:3, h:`
<p>A company is owned by its shareholders. The ownership is cut into equal pieces called shares. If you hold one share you own that fraction of everything the company has and earns.</p>
<p>Throughout this course we use one company so the numbers connect: <b>Tata Consultancy Services (TCS)</b>, India's largest IT services firm. It builds and runs software systems for banks, retailers and other large companies around the world, and employed 5,84,519 people in March 2026.</p>
<div class="ex"><b>TCS</b><p>TCS has about 362 crore shares. Someone holding 100 shares owns 100 ÷ 362 crore of the business: a tiny slice, but a real one. They get that slice of the dividends and one vote per share at shareholder meetings.</p></div>
<p>The share price is set every second by buyers and sellers on the exchange. Price × number of shares is the <b>market capitalisation</b>: what the market is currently willing to pay for the whole company.</p>
<p>The price tells you what people will pay today. It does not tell you what the business is worth. The rest of this course is about judging the business, so that you can compare the two.</p>
<ul class="kp"><li>A share is part-ownership of a business, not a lottery ticket.</li><li>Market capitalisation = share price × number of shares.</li><li>TCS is used here as a teaching example. Nothing in this course is a recommendation to buy or sell it.</li></ul>`},
 {t:"Where the numbers come from", m:3, h:`
<p>Every listed company in India must publish its accounts. The year runs from 1 April to 31 March, so "FY26" means the year ended 31 March 2026. Results come out every quarter, and once a year the company issues an <b>annual report</b> with audited accounts. All of it is free on the company's investor relations page and on the NSE and BSE websites.</p>
<p>The accounts have three main statements. Each answers a different question.</p>
<div class="tblw"><table><thead><tr><th>Statement</th><th>Question it answers</th><th>Covers</th></tr></thead><tbody>
<tr><td><b>Profit and loss</b></td><td>Did the business make money this year?</td><td>The whole year</td></tr>
<tr><td><b>Balance sheet</b></td><td>What does it own and owe?</td><td>One day: 31 March</td></tr>
<tr><td><b>Cash flow</b></td><td>Did real cash come in?</td><td>The whole year</td></tr></tbody></table></div>
<p>Two labels to know. <b>Consolidated</b> accounts include all subsidiaries and are the ones to use. <b>Standalone</b> accounts cover the parent company only. And large Indian numbers are quoted in <b>crore</b>: 1 crore is 1,00,00,000, so ₹1 lakh crore is ₹1 trillion.</p>
<p>All TCS figures in this course are consolidated, from its results for the year ended 31 March 2026. Where we work out a ratio ourselves, we say so.</p>
<ul class="kp"><li>Three statements: profit and loss, balance sheet, cash flow.</li><li>Use consolidated figures and compare with the previous year.</li></ul>`},
 {t:"The profit and loss statement", m:5, h:`
<p>The profit and loss statement starts with everything the company earned and subtracts every cost until only the owners' profit is left.</p>
<figure data-fig="pnl"></figure>
<p><b>Revenue</b> is what customers paid for the company's work: ₹2,67,021 crore, up 4.6% from ₹2,55,324 crore the year before. Adding interest and other income gives a total income of ₹2,71,423 crore.</p>
<p><b>Expenses</b> for an IT company are mostly salaries. After all of them, <b>profit before tax</b> was ₹65,487 crore. Tax took about ₹16,033 crore, roughly a quarter. What remained, <b>net profit</b>, was ₹49,454 crore.</p>
<h4>Margins</h4>
<p>A margin is profit as a share of revenue. It tells you how much of each ₹100 of sales the company keeps.</p>
<ul><li><b>Operating margin</b>: 25.0%. From every ₹100 billed, ₹25 was left after running costs.</li><li><b>Net margin</b>: 49,454 ÷ 2,67,021 = 18.5% as reported.</li></ul>
<h4>One-off items</h4>
<p>FY26 included three unusual charges: ₹1,388 crore for restructuring, ₹2,128 crore for the new Labour Codes and ₹1,010 crore for a legal claim. Leaving those out, the company states its net margin as 19.8%. Always check for one-offs. They are real costs, but they distort the comparison with other years.</p>
<ul class="kp"><li>Revenue − expenses − tax = net profit.</li><li>Margins show how much of each rupee of sales is kept.</li><li>Read the notes for one-off items before comparing years.</li></ul>`},
 {t:"Earnings per share and growth", m:4, h:`
<p>Net profit belongs to all shareholders together. Dividing it by the number of shares gives <b>earnings per share</b> (EPS): the profit earned for each share you hold.</p>
<div class="ex"><b>TCS, FY26 (our calculation)</b><p>Profit attributable to TCS shareholders: ₹49,210 crore. Shares: about 362 crore. EPS ≈ 49,210 ÷ 362 = <b>about ₹136</b> per share.</p></div>
<p>EPS is the number that links the business to the share price, as the valuation chapter will show.</p>
<h4>Growth</h4>
<p>One year's profit says little. What matters is the direction over several years.</p>
<div class="tblw"><table><thead><tr><th></th><th>FY25</th><th>FY26</th><th>Change</th></tr></thead><tbody>
<tr><td>Revenue (₹ crore)</td><td>2,55,324</td><td>2,67,021</td><td class="up">+4.6%</td></tr>
<tr><td>Net profit to shareholders (₹ crore)</td><td>48,553</td><td>49,210</td><td class="up">+1.3%</td></tr></tbody></table></div>
<p>Revenue grew 4.6% but profit only 1.3%. The gap is explained by the one-off charges in the last chapter. A second detail: in constant currency, TCS says revenue fell 2.4%. Part of the rupee growth came from a weaker rupee, because most of its customers pay in dollars, pounds and euros. Over five years the company reports revenue growth of 10.2% a year.</p>
<ul class="kp"><li>EPS = profit for shareholders ÷ number of shares.</li><li>Look at five years or more, and ask what caused the growth: more business, higher prices, or currency.</li></ul>`},
 {t:"The balance sheet", m:5, h:`
<p>The balance sheet is a photograph taken on the last day of the year. One side lists what the company <b>owns</b> (assets). The other side shows who has a claim on those assets: outsiders (liabilities) and the shareholders (equity). The two sides always match.</p>
<p class="formula">Assets = Liabilities + Equity</p>
<figure data-fig="bs"></figure>
<p>On 31 March 2026 TCS had total assets of ₹1,82,372 crore. Most of that, ₹1,35,705 crore, was current assets: cash, investments and money customers owe for work already billed.</p>
<p>Liabilities were ₹73,894 crore, mainly salaries and bills due, taxes payable and leases on office buildings. What is left for shareholders is <b>equity</b> of ₹1,08,478 crore, also called net worth or book value.</p>
<h4>Two checks</h4>
<ul><li><b>Can it pay its bills?</b> Current assets ÷ current liabilities = 1,35,705 ÷ 60,914 = 2.2. The company holds ₹2.20 of near-cash for every ₹1 due within a year. Above 1.5 is comfortable for most businesses.</li><li><b>How much does it owe lenders?</b> TCS has almost no bank loans. Its only debt-like item is lease liabilities of about ₹11,283 crore, against equity of over ₹1 lakh crore. A company with heavy borrowing must pay interest in good years and bad, which is what sinks businesses in a downturn.</li></ul>
<ul class="kp"><li>Equity = assets − liabilities. It is what owners would have if everything were settled.</li><li>Low debt gives a company time to survive bad years.</li></ul>`},
 {t:"The cash flow statement", m:4, h:`
<p>Profit is an accounting figure. A company records a sale when the work is done, even if the customer pays three months later. The cash flow statement strips that out and shows the money that really moved, in three parts.</p>
<ul><li><b>Operating</b>: cash from the day-to-day business.</li><li><b>Investing</b>: cash spent on buildings, equipment and acquisitions, or put into deposits.</li><li><b>Financing</b>: cash raised from or returned to lenders and shareholders, including dividends.</li></ul>
<div class="ex"><b>TCS, FY26</b><p>The company reports operating cash flow at 106.7% of net income. On ₹49,210 crore of profit that is roughly ₹52,500 crore of cash (our calculation). For every ₹100 of profit reported, about ₹107 arrived in the bank.</p></div>
<p>That ratio is the quickest honesty test in the accounts. Profit that turns into cash year after year is real. Profit that keeps rising while operating cash stays flat or negative means customers are not paying, or the profit is being flattered. Many accounting scandals were visible here years before they broke.</p>
<p><b>Free cash flow</b> is operating cash minus what is spent on equipment and buildings. It is the money available for dividends, buybacks, acquisitions or repaying debt. A software services firm needs little equipment, so most of its operating cash is free.</p>
<ul class="kp"><li>Compare operating cash flow with net profit over several years. They should move together.</li><li>Free cash flow is what the owners can actually take out.</li></ul>`},
 {t:"Return on equity", m:4, h:`
<p>Two shopkeepers each earn ₹10 lakh a year. One needed ₹20 lakh of his own money in the shop to do it, the other ₹1 crore. The first is running the better business. <b>Return on equity</b> (ROE) measures exactly this: profit earned for each rupee of shareholders' money in the company.</p>
<p class="formula">ROE = net profit ÷ average shareholders' equity</p>
<div class="ex"><b>TCS, FY26 (our calculation)</b><p>Profit to shareholders ₹49,210 crore. Shareholders' equity was ₹94,756 crore at the start of the year and ₹1,07,240 crore at the end, an average of about ₹1,01,000 crore. ROE ≈ 49,210 ÷ 1,01,000 = <b>about 49%</b>.</p></div>
<p>For comparison, a fixed deposit earns 6 to 7%, and many good Indian companies earn 15 to 20% on equity. Nearly 50% is unusually high, and it has two causes. The business is asset-light: it needs people and laptops, not factories. And TCS pays out most of its profit each year, which keeps the equity base small.</p>
<h4>What to watch</h4>
<ul><li>A high ROE produced by heavy borrowing is fragile. Check the balance sheet before admiring it.</li><li>Consistency matters more than one good year. Look for ROE that stays high across a decade.</li><li>Banks and lenders are judged differently, since borrowing is their raw material.</li></ul>
<ul class="kp"><li>ROE shows how well management uses the owners' money.</li><li>High and steady ROE with low debt is the mark of a strong business.</li></ul>`},
 {t:"Dividends", m:3, h:`
<p>A company can do two things with its profit: keep it to grow the business, or hand it to shareholders. Cash handed over is a <b>dividend</b>, paid per share.</p>
<div class="ex"><b>TCS, FY26</b><p>Dividends for the year total ₹110 per share: three interim dividends of ₹11 each, a special dividend of ₹46, and a final dividend of ₹31 proposed for approval at the annual meeting. The company puts the shareholder payout at ₹39,571 crore.</p></div>
<p>Two ratios describe a dividend.</p>
<ul><li><b>Payout ratio</b>: dividends ÷ profit = 39,571 ÷ 49,210, about 80% (our calculation). TCS returns four-fifths of what it earns, because the business does not need the money to grow.</li><li><b>Dividend yield</b>: dividend per share ÷ share price. It is the cash return on what you pay for the share. The next chapter calculates it at the current price.</li></ul>
<p>A special dividend is a one-time payment and should not be counted on for next year. Without it, the regular dividends were ₹64 per share.</p>
<p>A high dividend is not automatically good. A young company with many profitable projects should keep its profit and invest it. And a very high yield can be a warning that the market expects the dividend to be cut. In India dividends are added to your income and taxed at your slab rate.</p>
<ul class="kp"><li>Payout ratio shows how much profit is returned; yield shows what you earn on the price paid.</li><li>Separate regular dividends from special ones.</li></ul>`},
 {t:"Valuation: is the price reasonable?", m:5, h:`
<p>A wonderful business can be a poor investment if you pay too much for it. Valuation compares the price with what the business earns and owns.</p>
<div class="tool" id="valTool"></div>
<h4>Price to earnings (P/E)</h4>
<p>P/E is the share price divided by EPS. It says how many rupees you pay for each rupee of yearly profit. A P/E of 20 means that if profit stayed flat, the company would take 20 years to earn what you paid. Investors accept a high P/E when they expect profit to grow quickly, and a low one when they expect it to stall.</p>
<h4>Price to book (P/B)</h4>
<p>P/B is the price divided by equity per share. TCS's book value is about ₹296 per share (1,07,240 ÷ 362, our calculation). Asset-light companies with high ROE always trade at many times book value. P/B is more useful for banks and manufacturers.</p>
<h4>How to use them</h4>
<ul><li>Compare a company's P/E with its own range over ten years, and with direct competitors such as Infosys, HCLTech and Wipro.</li><li>A low P/E is not a bargain if profits are about to fall. A high P/E is not expensive if growth is real and lasts.</li><li>No single ratio decides. Use them to ask better questions.</li></ul>
<ul class="kp"><li>P/E = price ÷ EPS. P/B = price ÷ book value per share.</li><li>Price is what you pay. Value is what the business earns over the years you hold it.</li></ul>`},
 {t:"Beyond the numbers", m:4, h:`
<p>The accounts tell you what happened. To judge what will happen you have to understand the business itself. Four questions cover most of it.</p>
<h4>1. How does it make money, and will customers keep paying?</h4>
<p>TCS sells the time and skill of its engineers to large companies on multi-year contracts. It reported new contract wins of $40.7 billion in FY26, which gives some view of future revenue.</p>
<h4>2. What protects it from competitors?</h4>
<p>Scale, long client relationships and the cost of switching a bank's core systems to another vendor. Protection of this kind is often called a moat.</p>
<h4>3. What could go wrong?</h4>
<ul><li>Most revenue comes from North America and Europe, so a slowdown there cuts client budgets.</li><li>Earnings are in foreign currency and costs in rupees, so exchange rates move the profit.</li><li>Artificial intelligence may reduce the hours clients need to buy. The company reports its AI revenue separately for this reason.</li><li>Visa rules, wage inflation and attrition affect costs.</li></ul>
<h4>4. Is management honest and sensible with money?</h4>
<p>Look at how consistently they have paid dividends, whether they explain bad news plainly, and whether promoters are selling shares. Tata Sons owns about 72% of TCS.</p>
<h4>A beginner's checklist</h4>
<ul><li>Revenue and profit growing over five years or more.</li><li>Operating cash flow close to or above net profit.</li><li>Little debt, or debt the profit covers easily.</li><li>ROE above 15% without heavy borrowing.</li><li>A price that is reasonable against its own history.</li><li>A business you can explain in two sentences.</li></ul>
<ul class="kp"><li>Numbers screen companies in or out. Understanding the business decides.</li><li>Spread your money across several companies and sectors. Even careful analysis is wrong sometimes.</li><li>This case study is for learning. It is not advice to buy or sell TCS.</li></ul>`}
 ]},
{id:"options", title:"Options from zero", level:"Beginner", blurb:"From what a call is to building a trade with a known maximum loss. Every idea is worked through in rupees on a Nifty example.",
 ch:[
 {t:"What an option is", m:4, h:`
<p>An option is a contract that gives its buyer a right and its seller a duty. The buyer of a <b>call</b> may buy the underlying at a fixed price, the <b>strike</b>, on the expiry date. The buyer of a <b>put</b> may sell at the strike. For that right the buyer pays a <b>premium</b> to the seller, who is usually called the writer.</p>
<p>The buyer can walk away. The writer cannot: if the buyer's right is worth something at expiry, the writer pays.</p>
<div class="ex"><b>Example</b><p>Nifty is at 25,700. You buy one 25,800 call for a premium of ₹120. With a lot of 65 units you pay 120 × 65 = ₹7,800. That ₹7,800 is the most you can lose, whatever Nifty does.</p></div>
<h4>How Indian contracts settle</h4>
<p>Index options on NSE and BSE are European style and settled in cash: nothing is delivered, the difference is credited or debited at expiry. Stock options are settled by delivery of shares if you hold them to expiry in the money, which needs the full value of the shares. Most retail traders therefore close stock options before expiry week.</p>
<ul class="kp"><li>Call = right to buy. Put = right to sell.</li><li>The buyer's loss is capped at the premium. The writer's is not, unless hedged.</li><li>Lot sizes and expiry days change by exchange circular. Check the current contract specification before trading.</li></ul>`},
 {t:"Calls and puts at expiry", m:5, h:`
<p>The cleanest way to understand an option is to ask what it is worth on expiry day at different index levels. That picture is called a payoff diagram.</p>
<h4>A bought call</h4>
<figure data-fig="call"></figure>
<p>You paid ₹120 for the 25,800 call. Below 25,800 it expires worthless and you lose the ₹120. Above 25,800 it gains one rupee for every point. You break even at strike plus premium: 25,800 + 120 = <b>25,920</b>. Nifty has to rise 220 points from 25,700 just for you to get your money back.</p>
<h4>A bought put</h4>
<figure data-fig="put"></figure>
<p>You paid ₹100 for the 25,600 put. It pays when Nifty falls below 25,600 and breaks even at 25,600 − 100 = <b>25,500</b>.</p>
<h4>The writer's view</h4>
<p>Flip either chart upside down and you have the seller's payoff. The seller keeps the premium in the large flat region and loses point for point beyond the break-even. That is why sellers win often and occasionally lose big.</p>
<ul class="kp"><li>Call break-even = strike + premium. Put break-even = strike − premium.</li><li>Being right about direction is not enough. The move has to be bigger than the premium.</li></ul>`},
 {t:"Moneyness and what the premium is made of", m:4, h:`
<p>With Nifty at 25,700, a 25,500 call already has 200 points of real value: you could buy at 25,500 something worth 25,700. That is <b>intrinsic value</b>, and the option is <b>in the money</b> (ITM). A 25,700 call is <b>at the money</b> (ATM). A 25,900 call has no intrinsic value and is <b>out of the money</b> (OTM).</p>
<p>Whatever the premium is above intrinsic value is <b>time value</b>: what the market charges for what might still happen before expiry.</p>
<div class="tblw"><table><thead><tr><th>Call strike</th><th>Premium</th><th>Intrinsic</th><th>Time value</th><th>Type</th></tr></thead><tbody>
<tr><td>25,500</td><td>₹290</td><td>₹200</td><td>₹90</td><td>ITM</td></tr>
<tr><td>25,700</td><td>₹170</td><td>₹0</td><td>₹170</td><td>ATM</td></tr>
<tr><td>25,900</td><td>₹80</td><td>₹0</td><td>₹80</td><td>OTM</td></tr></tbody></table></div>
<p>Two things stand out. Time value is largest at the money. And an OTM option is made of time value only, so if the move does not arrive, all of it disappears.</p>
<ul class="kp"><li>Premium = intrinsic value + time value.</li><li>Cheap OTM options are cheap because they usually expire worthless.</li></ul>`},
 {t:"Time decay", m:4, h:`
<p>Time value is not lost evenly. An option with 30 days left loses a little each day. In the last week it loses a lot each day. The loss per day is called <b>theta</b>.</p>
<figure data-fig="decay"></figure>
<p>The curve follows the square root of time. An ATM option with 4 days left has roughly half the time value of one with 16 days left, not a quarter. So the final days carry most of the decay.</p>
<div class="ex"><b>Example</b><p>An ATM Nifty call with 4 days to expiry costs ₹125 and has a theta of about −18. If Nifty stands still for one day, the premium falls to roughly ₹107. On 65 units that is ₹1,170 gone with no move against you.</p></div>
<p>Decay is the buyer's cost and the seller's income. Buyers need the move soon. Sellers are paid to wait and carry the risk of a sudden move.</p>
<ul class="kp"><li>Theta speeds up as expiry approaches.</li><li>Weekly options decay fastest, which is why they attract both sellers and losses.</li></ul>`},
 {t:"Volatility and implied volatility", m:5, h:`
<p>An option on a calm index is worth less than one on a jumpy index, because a big move is less likely. The market's estimate of future movement, read back from option prices, is <b>implied volatility</b> (IV). When IV rises, every option on that underlying becomes more expensive, calls and puts alike. India VIX is the IV of Nifty options expressed as one number.</p>
<figure data-fig="iv"></figure>
<p>IV climbs into known events such as results, RBI policy and the Union Budget, because nobody wants to sell cheap insurance beforehand. Once the event passes, uncertainty is resolved and IV falls back, often within minutes. That fall is <b>IV crush</b>.</p>
<div class="ex"><b>Example</b><p>You buy a call for ₹150 before results with IV at 38%. The stock rises 1.5% as you hoped, but IV drops to 24%. The premium is now ₹130. You were right on direction and still lost ₹20, because the option had already priced a bigger move.</p></div>
<ul class="kp"><li>High IV favours sellers; low IV favours buyers. Compare today's IV with its own range over the last year.</li><li>Before an event, ask how big a move the premium already assumes.</li></ul>`},
 {t:"The Greeks", m:5, h:`
<p>The Greeks describe how a premium reacts when one input changes and the rest stay put. You do not need the formulas. You need to know which one is hurting or helping you.</p>
<div class="tblw"><table><thead><tr><th>Greek</th><th>Measures</th><th>ATM call, 4 days</th><th>What it means</th></tr></thead><tbody>
<tr><td><b>Delta</b></td><td>Premium change per 1 point in the index</td><td>0.50</td><td>Nifty +100 → premium about +50</td></tr>
<tr><td><b>Gamma</b></td><td>How fast delta changes</td><td>0.0012</td><td>After +100 points, delta is about 0.62</td></tr>
<tr><td><b>Theta</b></td><td>Premium lost per day</td><td>−18</td><td>One quiet day costs ₹18 per unit</td></tr>
<tr><td><b>Vega</b></td><td>Premium change per 1 point of IV</td><td>11</td><td>IV from 12% to 14% → about +22</td></tr></tbody></table></div>
<p>Delta also works as a rough probability: a 0.20-delta call finishes in the money about one time in five. Gamma is highest at the money near expiry, which is why ATM premiums swing so violently on expiry day.</p>
<p>The <a href="#options">Options page</a> has a calculator. Set days to expiry to 10, then 2, and watch theta and gamma change.</p>
<ul class="kp"><li>Buyers are long gamma and vega, short theta. Sellers are the reverse.</li><li>A position's risk is the sum of its Greeks, not the direction you hope for.</li></ul>`},
 {t:"Reading the option chain", m:5, h:`
<p>The option chain lists every strike with its premium and <b>open interest</b> (OI), the number of contracts still open. Because most open interest is created by writers, the chain shows where sellers are confident.</p>
<ul><li>The strike with the largest call OI above spot is the <b>call wall</b>. Writers there expect the index to stay below it, so it tends to act as resistance.</li><li>The largest put OI below spot is the <b>put wall</b> and tends to act as support.</li><li><b>Change in OI</b> matters more than the total. OI added at a wall strengthens it. OI leaving as price approaches warns that the wall may give way.</li></ul>
<p><b>PCR</b> is total put OI divided by total call OI. Above about 1.2, put writing dominates, which is usually a supportive sign in an uptrend. Below about 0.8, call writing dominates.</p>
<p><b>Max pain</b> is the expiry level at which option buyers as a group are paid the least. In quiet expiry weeks the index often drifts toward it. It moves whenever OI changes, so treat it as a tendency.</p>
<div class="ex"><b>Try it</b><p>Open the <a href="#options">Options page</a>. Find the call wall and put wall for Nifty, then check "Biggest OI changes today" to see which side added positions.</p></div>
<ul class="kp"><li>Walls are zones where writers will defend, not guaranteed turning points.</li><li>Read OI together with price. OI alone does not tell you who is winning.</li></ul>`},
 {t:"Strategies with a known maximum loss", m:6, h:`
<p>A naked bought option has a small chance of paying. A naked sold option has unlimited risk. Spreads sit between the two: you buy one option and sell another, so both the profit and the loss are fixed before you enter.</p>
<div class="tool" id="payTool"></div>
<h4>Bull call spread</h4>
<p>Buy the 25,700 call at ₹170, sell the 25,900 call at ₹80. Net cost ₹90. Maximum loss ₹90, maximum profit 200 − 90 = ₹110, break-even 25,790. Compared with the naked 25,700 call you risk about half and break even 80 points sooner, in exchange for capping the upside.</p>
<h4>Bear put spread</h4>
<p>The mirror image for a fall: buy the 25,700 put, sell the 25,500 put.</p>
<h4>Iron condor</h4>
<p>Sell a call spread above and a put spread below. You collect a credit and keep it if Nifty stays between the short strikes. In the example the credit is ₹55 and the maximum loss ₹45, with break-evens at 25,445 and 25,955.</p>
<ul class="kp"><li>Know the maximum loss in rupees before entry: points × lot size.</li><li>Spreads need lower margin than naked selling because the bought leg caps the risk.</li><li>Close or adjust before expiry day. Gamma makes the last hours unpredictable.</li></ul>`}
 ]},
{id:"futures", title:"Futures", level:"Beginner", blurb:"How a futures contract works, why it needs cash every day, and how to read price together with open interest.",
 ch:[
 {t:"The contract", m:4, h:`
<p>A futures contract is an agreement to buy or sell the underlying at a set price on a future date. Nobody pays a premium. Both sides are committed, and profit or loss runs point for point with the price.</p>
<div class="ex"><b>Example</b><p>You buy one Nifty future at 25,750 with a lot of 65. The contract value is 25,750 × 65 = ₹16,73,750. Each point is worth ₹65. If Nifty futures rise to 25,850 you are up ₹6,500. If they fall to 25,650 you are down ₹6,500.</p></div>
<p>Compare that with the option buyer in the last course, who could lose at most the premium. The futures trader has no such floor. The compensation is that there is no time decay: if the price comes back, so does your money.</p>
<p>Index futures are settled in cash. Stock futures held to expiry are settled by delivery of the shares.</p>
<ul class="kp"><li>P&amp;L = points moved × lot size.</li><li>No premium, no decay, no cap on loss.</li></ul>`},
 {t:"Margin and daily settlement", m:4, h:`
<p>You do not pay the full ₹16.7 lakh. The exchange collects a <b>margin</b>, a fraction of the contract value that covers a bad day's move, and recalculates it as volatility changes. The broker blocks it from your account.</p>
<p>Every evening the position is <b>marked to market</b>: the day's profit is credited and the day's loss debited in cash. If losses eat into the margin, you must add funds by the next morning or the broker will close the position at whatever price is available.</p>
<div class="ex"><b>Example</b><p>Margin blocked: about ₹2,00,000. Nifty futures fall 300 points over three days. Loss: 300 × 65 = ₹19,500, debited as it happens. That is a 1.2% move in the index and nearly a 10% loss on the margin you put up.</p></div>
<p>That multiplication is <b>leverage</b>. It is the reason futures are attractive and the reason accounts are wiped out.</p>
<ul class="kp"><li>Margin is a deposit, not the size of your risk.</li><li>Keep spare cash in the account. Forced exits happen at the worst prices.</li></ul>`},
 {t:"Basis: premium and discount", m:4, h:`
<p>Futures rarely trade at exactly the spot price. The gap, futures minus spot, is the <b>basis</b>. Normally it is positive: buying the future instead of the shares saves you the interest on the money, so the future costs a little more. As expiry approaches there is less interest left to save and the gap closes to zero.</p>
<figure data-fig="basis"></figure>
<p>Departures from the normal premium carry information:</p>
<ul><li>A premium larger than interest cost alone explains shows aggressive buying.</li><li>A shrinking premium, or a discount, shows selling or hedging pressure.</li><li>In stock futures a discount just before a dividend is normal, because futures holders do not receive the dividend.</li></ul>
<p>The <a href="#futures">Futures page</a> shows the basis for every contract as a percentage of spot.</p>
<ul class="kp"><li>Basis = futures − spot, and it converges to zero at expiry.</li><li>Compare the basis with its usual level for the days left, not with zero.</li></ul>`},
 {t:"Price and open interest together", m:5, h:`
<p>Price tells you who won today. Open interest tells you whether new money came in or old positions left. Put together they give four readings.</p>
<figure data-fig="matrix"></figure>
<p>A <b>long build-up</b> means buyers opened new positions and paid up. A <b>short build-up</b> means sellers did. These two are backed by fresh commitments and tend to continue.</p>
<p><b>Short covering</b> is a rise caused by sellers buying back. It can be sharp, but it runs out when the shorts are gone. <b>Long unwinding</b> is a fall caused by buyers exiting. Both are moves made of closing positions and are weaker evidence of a new trend.</p>
<div class="ex"><b>Try it</b><p>On the <a href="#futures">Futures page</a>, filter by "Long build-up" and sort is already by OI change. A stock up 2% with OI up 8% is a stronger signal than one up 2% with OI flat.</p></div>
<ul class="kp"><li>Rising OI = new positions. Falling OI = positions closing.</li><li>One day is noise. Look for the same reading over several sessions.</li></ul>`},
 {t:"Rollover and expiry", m:3, h:`
<p>Futures expire monthly. A trader who wants to stay in the position closes the expiring contract and opens the same position in the next month. That is a <b>rollover</b>, and in expiry week it moves open interest from the near month to the next.</p>
<p>Two numbers are watched: how much of the open interest was rolled, compared with previous months, and at what cost. A high rollover at a rising premium suggests longs are being carried forward. A high rollover at a discount suggests shorts are.</p>
<p>Practical points for expiry week:</p>
<ul><li>Liquidity moves to the next month. Spreads in the expiring contract can widen on the last day.</li><li>Stock futures held to expiry become a delivery obligation. Brokers raise margins in the final days and may square off positions.</li><li>The cost of rolling is the difference between the two contracts. It is a real cost of holding a futures position for months.</li></ul>
<ul class="kp"><li>Decide before expiry week whether to roll or close.</li><li>Expiry schedules are set by exchange circular and have changed more than once. Check the current calendar.</li></ul>`}
 ]},
{id:"charts", title:"Charts and price action", level:"Beginner", blurb:"Reading candles, trend, support and resistance, and volume, and what the screeners on this site are actually testing.",
 ch:[
 {t:"Candles", m:3, h:`
<p>A candle packs four prices of a period into one shape: the open, high, low and close.</p>
<figure data-fig="candle"></figure>
<p>The <b>body</b> runs from open to close. A green body closed above its open; a red one closed below. The thin lines are <b>wicks</b>, showing prices that were reached and then rejected.</p>
<ul><li>A long body with small wicks: one side controlled the whole period.</li><li>A long upper wick: buyers pushed up and were sold into.</li><li>A long lower wick: sellers pushed down and were bought.</li><li>A tiny body: nobody won.</li></ul>
<p>Named patterns exist by the dozen. More useful than memorising them is asking two questions of any candle: who was in control at the close, and where in the trend did it appear? A long lower wick at a support level after a fall means something. The same candle in the middle of a range means little.</p>
<ul class="kp"><li>Read candles in context, never alone.</li><li>The close matters most. It is the price people agreed to hold overnight.</li></ul>`},
 {t:"Trend and moving averages", m:4, h:`
<p>An uptrend is a series of higher highs and higher lows. A downtrend is lower highs and lower lows. When neither holds, the market is in a range. Most losses come from using a trend method in a range or a range method in a trend.</p>
<figure data-fig="trend"></figure>
<p>A <b>moving average</b> smooths price by averaging the last N closes. The 20-day average tracks the short-term trend and the 50-day the medium term. A common definition of an uptrend is: price above the 20-day, and the 20-day above the 50-day. The Screeners page uses exactly that test for its Uptrend and Downtrend filters.</p>
<p>Averages lag. They confirm a trend after it has started and signal its end after it has turned. Use them to decide which side to trade, not to time entries to the tick.</p>
<ul class="kp"><li>Decide first: trend up, trend down, or range.</li><li>Trading with the trend improves the odds of every other signal.</li></ul>`},
 {t:"Support and resistance", m:4, h:`
<p>Support is a price zone where buying has stopped falls before. Resistance is a zone where selling has stopped rises. They exist because people remember prices: those who missed buying at a level buy when it returns, and those stuck in a losing position sell when they can get out even.</p>
<figure data-fig="sr"></figure>
<p>Useful reference levels, roughly in order of how many people watch them:</p>
<ul><li>The previous day's high and low.</li><li>The 52-week high and low.</li><li>Round numbers such as 26,000 on Nifty.</li><li>Option strikes with very large open interest.</li><li>Pivot levels calculated from the last session.</li></ul>
<p>When resistance breaks, it often turns into support, because the sellers who defended it have been cleared. The <a href="#levels">Levels page</a> lists pivots, the central range and OI walls in one ladder so you can see where several of them cluster.</p>
<ul class="kp"><li>Levels are zones a few points wide, not exact prices.</li><li>The more reasons at one price, the more it matters.</li></ul>`},
 {t:"Volume", m:3, h:`
<p>Volume is the number of shares traded. It measures how many participants stood behind a move. A breakout to a new high on double the usual volume has many buyers committed. The same breakout on thin volume can be a handful of orders and reverses easily.</p>
<p>The Screeners page shows today's volume as a multiple of the 20-day average. Read it with the time of day in mind: at 10:00 a multiple of 0.4 may already be high, because the session has barely started. By the close, 1.5 or more is a clear spike.</p>
<ul><li>Rising price on rising volume: healthy.</li><li>Rising price on falling volume: the move is running out of buyers.</li><li>A very large volume day after a long run can mark exhaustion, as late buyers pile in and early buyers sell to them.</li></ul>
<ul class="kp"><li>Volume confirms. It does not predict direction.</li><li>For F&amp;O stocks, check futures OI as well: volume with rising OI means new positions.</li></ul>`},
 {t:"Gaps and breakouts", m:4, h:`
<p>A <b>gap</b> is an open well away from the previous close, almost always caused by news arriving while the market was shut. A gap up that holds above the previous day's high through the first hour shows real demand. A gap that is filled within the hour shows the news was already priced or the reaction was overdone.</p>
<p>A <b>breakout</b> is a move through a level that had contained price. The screeners test for three:</p>
<ul><li><b>Above yesterday's high</b>: buyers have taken out the previous session's range.</li><li><b>Near 52-week high</b>: within 2% of the highest price in a year. Almost nobody holding the stock is at a loss, so there are few forced sellers.</li><li><b>Volume spike</b>: participation well above normal.</li></ul>
<p>Many breakouts fail. Three checks reduce the failures: the broader market is not falling, volume is above average, and the close is beyond the level, not only the intraday high.</p>
<ul class="kp"><li>A breakout is confirmed by the close and by volume.</li><li>Place the stop back inside the old range. If price returns there, the breakout has failed.</li></ul>`},
 {t:"Pivots and indicators", m:4, h:`
<p><b>Pivot points</b> are levels worked out from the last session's high, low and close. The pivot itself is their average: (H + L + C) ÷ 3. Resistance levels R1 and R2 and supports S1 and S2 step out from it by the size of the session's range. The <b>central pivot range</b> is a narrow band around the pivot. After a quiet day it is narrow, and a trending day often follows. After a volatile day it is wide.</p>
<p>Pivots work to the extent that many intraday traders watch the same numbers. They are one input on the Levels page, alongside OI walls.</p>
<h4>Three indicators worth knowing</h4>
<ul><li><b>RSI</b> measures the speed of recent price changes from 0 to 100. Above 70 means the rise has been fast. In a strong trend it can stay there for weeks, so it is not a sell signal alone.</li><li><b>VWAP</b> is the day's average price weighted by volume. Institutions use it as a benchmark. Intraday, price above VWAP means the average buyer today is in profit.</li><li><b>Moving averages</b> were covered under trend.</li></ul>
<p>Every indicator is a calculation on price and volume. None of them knows anything the chart does not. Pick two that you understand and ignore the rest.</p>
<ul class="kp"><li>Indicators summarise the past. They confirm; they do not forecast.</li><li>More indicators do not mean more information.</li></ul>`}
 ]},
{id:"model", title:"The market maker model", level:"Intermediate", blurb:"A step-by-step guide to one popular way of reading a full price swing: where stops collect, how a fall is built, how it turns, and where a trade fits. Illustrated stage by stage.",
 ch:[
 {t:"Liquidity: where the orders are", m:4, h:`
<p>Every trade needs someone on the other side. A large buyer cannot simply click "buy": there have to be enough sell orders waiting, or the price runs away from them. Places where many orders wait are called <b>liquidity</b>.</p>
<p>The most predictable orders in any market are stop-losses, because traders put them in the same obvious places.</p>
<ul><li>Traders who are long place sell stops just <b>below</b> a recent low. That pool is called <b>sell-side liquidity</b>.</li><li>Traders who are short place buy stops just <b>above</b> a recent high. That is <b>buy-side liquidity</b>.</li><li>Breakout traders add to both pools with entry orders at the same prices.</li></ul>
<figure data-fig="liq"></figure>
<p>When price pushes a little beyond an obvious high or low, those stops fire, a burst of volume trades, and price often snaps back. This is a <b>liquidity sweep</b>, also called a stop hunt. It does not need a villain. It happens because that is where the orders were.</p>
<div class="rule"><b>Rule 1</b><p>Before any trade, mark the obvious highs and lows on the chart. Ask where your own stop would go, and assume everyone else's is there too.</p></div>
<p>The market maker model, taught widely by the trading educator known as ICT, is a way of describing a whole swing as a trip from one pool of liquidity to another. The next chapters walk through it one stage at a time.</p>
<ul class="kp"><li>Stops cluster above highs and below lows.</li><li>A sweep is a brief move through such a level that fails to continue.</li></ul>`},
 {t:"The buy model in six stages", m:5, h:`
<p>The buy model describes a fall that is built in steps, a turn at a level that mattered beforehand, and a climb back to where it started. Read the chart from left to right.</p>
<figure data-fig="mm"></figure>
<ol class="stg">
<li><b>Original consolidation.</b> Price moves sideways in a range. Buy stops build up above its highs. The whole model ends by coming back for them.</li>
<li><b>Redistribution.</b> Price steps down and pauses, steps down and pauses. Each pause leaves a lower high with fresh stops above it.</li>
<li><b>The reversal.</b> The final low is made inside a support zone from a higher timeframe, usually just after sweeping an obvious low. Price leaves quickly.</li>
<li><b>Low-risk buy.</b> The first pullback after the turn is confirmed. Risk is smallest here because the stop sits just under the reversal low.</li>
<li><b>Re-accumulation.</b> Price climbs in steps, pausing near the same levels where it paused on the way down.</li>
<li><b>The return.</b> Price is back at the original range and trades through the stops above it. The model is complete.</li>
</ol>
<p>The left half, stages 1 to 3, is called the <b>sell side of the curve</b>. The right half, stages 4 to 6, is the <b>buy side of the curve</b>. The practical point of the model is simple: do nothing on the left, look for the turn, and trade the right.</p>
<ul class="kp"><li>The left side builds the targets that the right side later reaches.</li><li>The same shape appears on a 5-minute chart and a daily chart. Pick one timeframe to trade and one higher timeframe for the level.</li></ul>`},
 {t:"The left side: how the fall is built", m:4, h:`
<p>It begins with a range. Both sides get comfortable and stops pile up above the highs and below the lows. Mark the highs: that is the model's final target.</p>
<p>Then price leaves the range downward in a staircase: drop, pause, drop, pause. Each pause is a small rally that fails below the previous one.</p>
<figure data-fig="mmleft"></figure>
<p>Every pause traps somebody. Traders who bought the dip are stopped out on the next leg. Traders who sold short during the pause put their stops just above it. Those stops stay there, and you will need them later: they are the stepping stones for the way back up.</p>
<p>This is where most money is lost with this model. Each bounce looks like the bottom and feels cheap. People buy the second step, then the third.</p>
<div class="rule"><b>Rule 2</b><p>While each bounce makes a lower high, the structure is still pointing down. Do not buy on the left side.</p></div>
<h4>What to do instead</h4>
<ul><li>Mark each lower high as it forms. Number them.</li><li>Look left on the daily or hourly chart for the next support zone below. That is where a turn is most likely to be worth watching.</li><li>Wait. The left side can have two steps or five.</li></ul>
<ul class="kp"><li>Lower highs are the evidence that sellers are still in control.</li><li>The stops above each lower high become the targets on the right side.</li></ul>`},
 {t:"The turn: how to recognise it", m:5, h:`
<p>A turn is only worth trading if it happens somewhere that mattered before price arrived. Three things should line up.</p>
<figure data-fig="mmturn"></figure>
<h4>a. A higher-timeframe level</h4>
<p>Before the fall reaches it, you should already have a zone marked from the daily or hourly chart: an old low, the origin of a previous strong rally, or an unfilled gap. A reversal in the middle of nowhere is only a bounce.</p>
<h4>b. A sweep of an obvious low</h4>
<p>Price dips under a low that everyone can see, triggers the sell stops, and fails to continue. The large wick or fast rejection shows that the selling was absorbed.</p>
<h4>c. A change in structure</h4>
<p>Price then closes above the high of the last down-move. Until that close, the staircase of lower highs is intact and nothing has changed. This close is often called a change in the state of delivery.</p>
<p>A fourth, optional clue: two closely related markets disagree. If Nifty makes a new low and Bank Nifty refuses to, or the reverse, the selling is not broad. Traders call this a divergence between correlated markets.</p>
<div class="rule"><b>Rule 3</b><p>No level, no trade. A sharp bounce without a higher-timeframe level, a sweep and a close above the last lower high is not a reversal yet.</p></div>
<ul class="kp"><li>Level first, then sweep, then the close that breaks structure.</li><li>You will miss the exact low. That is the price of confirmation.</li></ul>`},
 {t:"The right side: entry, stop and targets", m:5, h:`
<p>Once the turn is confirmed, the model gives a plan with every number defined before entry.</p>
<figure data-fig="mmright"></figure>
<h4>Entry</h4>
<p>Do not chase the first rally. Wait for the first pullback after the structure break and buy as it holds above the reversal low. This is the low-risk buy: the idea is wrong only if the low breaks, and that low is close.</p>
<h4>Stop</h4>
<p>Just below the reversal low. If price trades there, the turn has failed and there is nothing to argue about.</p>
<h4>Targets</h4>
<p>Each lower high from the left side, in reverse order, then the original range high. Those are the places where buy stops are resting, so they are where the rally is most likely to pause.</p>
<div class="ex"><b>Example in points</b><p>Reversal low 25,200. Entry on the pullback at 25,290, stop at 25,180: risk 110 points. First target, the nearest lower high, 25,480: reward 190 points, or 1.7R. Final target, the original range high, 25,900: 610 points, or 5.5R. Taking part of the position off at the first target and moving the stop to entry removes the risk from the rest.</p></div>
<h4>On the way up</h4>
<p>Expect the climb to pause near the levels where the fall paused. These re-accumulations are a second chance to enter, with the stop under the pause.</p>
<div class="rule"><b>Rule 4</b><p>Size the trade from the distance to the stop, not from how confident the pattern looks. Use the position-size calculator in the Risk course.</p></div>
<ul class="kp"><li>Entry on the first pullback, stop under the reversal low, targets at the old lower highs.</li><li>If the first target gives less than about 1.5 times the risk, skip the trade.</li></ul>`},
 {t:"The sell model", m:3, h:`
<p>Turn everything upside down and you have the sell model. It starts with a range, climbs in steps, turns at a resistance zone from a higher timeframe, and falls back through the range.</p>
<figure data-fig="mmsell"></figure>
<ol class="stg">
<li><b>Original consolidation.</b> Sell stops build below the range lows.</li>
<li><b>Re-accumulation.</b> Price steps up, leaving higher lows with stops beneath each one.</li>
<li><b>The reversal.</b> The final high is made inside a higher-timeframe resistance zone, usually after sweeping an obvious high.</li>
<li><b>Low-risk sell.</b> The first bounce after price closes below the last higher low.</li>
<li><b>Redistribution.</b> Price falls in steps, pausing near the earlier pauses.</li>
<li><b>The return.</b> Price trades through the stops below the original range.</li>
</ol>
<p>The rules are the same with the directions reversed: do not sell short on the left side while higher lows are forming, wait for the level, the sweep and the close below structure, then use the first bounce.</p>
<p>For someone who does not trade futures, the sell model is still useful as a warning: it describes what a top looks like while you are holding shares, and when buying the dip is likely to fail.</p>
<ul class="kp"><li>Buy model: fall, turn at support, return upward. Sell model: rise, turn at resistance, return downward.</li><li>Decide which one you are in from the higher timeframe, not the chart you trade on.</li></ul>`},
 {t:"Using it honestly", m:4, h:`
<p>The model is a way of organising what you see. It is not a law, and you should know its limits before risking money on it.</p>
<h4>What is solid</h4>
<ul><li>Stops do cluster at obvious highs and lows, and sweeps of those levels are common.</li><li>Defining entry, stop and targets before the trade, with the stop close to the entry, is sound practice under any method.</li><li>Waiting for a higher-timeframe level filters out many poor trades.</li></ul>
<h4>What is not proven</h4>
<ul><li>The story that large players deliberately engineer each stage is an interpretation. The same shapes can arise from ordinary order flow.</li><li>There is little independent, published testing of these rules. Most evidence is hand-picked charts, where the model is always clearest after the fact.</li><li>In real time the stages are ambiguous. A "reversal" often becomes one more pause on the left side.</li></ul>
<h4>How to test it yourself</h4>
<ol><li>Pick one market and one timeframe pair, for example Nifty on 15-minute with the daily chart for levels.</li><li>Write the rules down exactly: what counts as a level, a sweep and a structure break.</li><li>Go back through three months of charts bar by bar and record every setup, including the ones that failed.</li><li>Work out the win rate and the average win and loss in R. The Risk course shows how to turn those into expectancy.</li><li>Only trade it live, with small size, if the recorded result is positive after costs.</li></ol>
<div class="rule"><b>Rule 5</b><p>A setup you have not counted is a story. Count fifty of them before you believe it.</p></div>
<ul class="kp"><li>Use the model to plan trades, not to predict with certainty.</li><li>Your own records are the only evidence that matters for your trading.</li></ul>`}
 ]},
{id:"entry", title:"Entry models, tested on NSE", level:"Advanced", blurb:"Two popular entry models from liquidity trading, explained on real Nifty and Bank Nifty charts and tested on five years of NSE data. Neither works as a mechanical rule. Here is the evidence, and what the models are still good for.",
 ch:[
 {t:"What an entry model is", m:5, h:`
<p>An entry model is a written recipe for one kind of trade. It says what has to happen on the chart before you act, where you get in, where you admit you are wrong, and where you take profit. If two traders follow the same model on the same chart, they should take the same trade.</p>
<p>That last point is what separates a model from a feeling. "Price looked weak at the high" cannot be checked. "A 15-minute candle closed back below the previous day high" can, and so it can be tested.</p>
<h4>The five parts</h4>
<div class="tblw"><table><thead><tr><th>Part</th><th>Question it answers</th></tr></thead><tbody>
<tr><td><b>Context</b></td><td>Where are the obvious highs and lows, the places stop orders collect?</td></tr>
<tr><td><b>Trigger</b></td><td>What has to happen at that level before you act?</td></tr>
<tr><td><b>Entry</b></td><td>At what exact price do you buy or sell?</td></tr>
<tr><td><b>Stop</b></td><td>Which price proves the idea wrong?</td></tr>
<tr><td><b>Target</b></td><td>Which price is the trade aiming for, and why there?</td></tr></tbody></table></div>
<p>Both models in this course come from liquidity trading, covered in <a href="#learn-model-1">The market maker model</a>. The idea underneath them is the same: stop orders sit just beyond obvious highs and lows; price often runs through them; and when it runs through and comes straight back, the move beyond the level may have been the last of the selling (or buying) rather than the start of more.</p>
<h4>Measuring results in R</h4>
<p>Results here are counted in <b>R</b>, the amount risked on the trade. If you risk 40 Nifty points and make 80, that is +2R. A stop-out is −1R. R lets a 30-point trade on Nifty and a 300-point trade on Bank Nifty be compared fairly, and it ties straight into position size: if 1R is ₹5,000 of your money, +2R is ₹10,000.</p>
<h4>Rules shared by both models</h4>
<ul><li><b>Know the target before you enter.</b> No clear level to aim for, no trade.</li><li><b>Reward at least 1.5 times the risk</b> at entry, measured to the first target.</li><li><b>Do not put your stop where other people's stops are.</b> If there is an untouched obvious low just beyond your stop, price is likely to visit it.</li><li><b>Cancel an unfilled order once the target is reached.</b> The move has happened without you.</li><li><b>After two losses in a row in one direction, stop for the day.</b> The market may be trending against the model.</li></ul>
<h4>Why we test on NSE</h4>
<p>Most material on these models is written for crypto and forex, which trade around the clock. NSE does not. Every morning at 9:15 the index can jump straight over yesterday's levels, and on expiry days option positions pull prices around. So each model below comes with its results on five years of real Nifty and Bank Nifty candles. Neither model passed. We show the evidence rather than hide it, because a course that only shows winners is part of the reason most traders lose.</p>
<ul class="kp"><li>A model is a recipe precise enough that two people would take the same trade.</li><li>Measure results in R so different trades can be compared.</li><li>Ideas from 24-hour markets have to be re-tested on NSE, where the open often gaps past the levels.</li></ul>`},
 {t:"Model 1: sweep, structure break, gap entry", m:7, h:`
<p>The first model is the more selective of the two. It waits for three things in order: an obvious high or low is swept; price then turns hard enough to break the most recent swing in the other direction; and that turn leaves a gap in the candles, which becomes the entry.</p>
<h4>The rules, exactly as tested</h4>
<ol><li><b>Liquidity:</b> a clear 15-minute swing low (for a buy) from the last three sessions that price has not yet traded below.</li><li><b>Sweep:</b> price trades below it.</li><li><b>Structure break:</b> within the next three hours, a candle <i>closes</i> above the last swing high made before the sweep. A wick above is not enough; a close is required.</li><li><b>Gap:</b> the move up from the low leaves a fair value gap, three candles where the third candle's low is above the first candle's high. No gap, no trade.</li><li><b>Entry:</b> a buy order at the top of the gap, waiting for price to come back.</li><li><b>Stop:</b> below the sweep low.</li><li><b>Target:</b> the nearest untouched swing high above. The reward must be at least 1.5 times the risk, and the order is cancelled if the target is reached before it fills.</li></ol>
<p>The sell version is the mirror image: a swing high is swept, price closes below the last swing low, and the entry is a sell order at the bottom of the gap left by the fall.</p>
<figure data-real="m1bn"></figure>
<p>Fig. 1 shows every stage. Bank Nifty gapped down on 7 October, straight through the swing low at 54,950 and the stops under it. Within an hour it had closed above 55,201, breaking the structure, and the fast move up left a large gap. Price drifted back into the gap and filled the buy order at 13:00. The idea was right, but the target, the next untouched high at 55,763, was too far for one session, and the trade was closed at the end of the day for +0.25R.</p>
<figure data-real="m1miss"></figure>
<p>Fig. 2 is the other common outcome. The read was correct: sweep of the high, break of structure, a gap left behind. But the gap was small and price never came back to it. It fell straight to the target, so the order was cancelled. On a chart afterwards this looks like a perfect setup. In real trading it was no trade at all.</p>
<h4>Results on NSE: five years</h4>
<p>We tested the rules above on every 15-minute candle from January 2022 to December 2026: 1,230 sessions for each index. We also tested two changes, written down before the test was run: a fixed target of 2R with unfilled orders cancelled after two hours, and the same rules on 5-minute candles.</p>
<div class="tblw"><table><thead><tr><th></th><th>Nifty</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>Setups that met every rule (15-min)</td><td>138</td><td>147</td></tr>
<tr><td>Orders filled</td><td>53</td><td>63</td></tr>
<tr><td>Missed: target reached before the fill</td><td>30</td><td>30</td></tr>
<tr><td><b>Result, 15-min, as described</b></td><td><b>−5.7R</b></td><td><b>−0.2R</b></td></tr>
<tr><td>Result, 15-min, 2R target</td><td>−5.6R (28 trades)</td><td>−1.3R (37 trades)</td></tr>
<tr><td>Result, 5-min, 2R target</td><td>−45.7R (259 trades)</td><td>−11.9R (229 trades)</td></tr></tbody></table></div>
<p class="sm mut">1,230 sessions per index, 3 January 2022 to 17 December 2026. After costs of 2 Nifty points and 6 Bank Nifty points per round trip. Stop and target touched in the same candle are counted as a loss.</p>
<p>Every version loses money after costs, on both indices, and in both halves of the data (2022–2024 and 2025–2026). The 5-minute version, which produces the most trades, loses the most: smaller stops make costs a bigger share of each trade.</p>
<p>The numbers also show why the model looks better on posted charts than in practice:</p>
<ul><li><b>Most setups never become trades.</b> Of 138 Nifty setups, only 53 filled. In 30 more, price went to the target without coming back to the entry. Those are the "perfect" charts people post.</li><li><b>The trades that do fill are the weaker ones.</b> When the turn is strong, price does not come back to the gap. When it does come back, the turn was often not strong.</li><li><b>Targets are too far for one session.</b> Only 3 of the 116 filled trades across both indices reached the untouched swing target the same day.</li></ul>
<div class="rule"><b>Our verdict</b><p>Followed mechanically, this model does not make money on Nifty or Bank Nifty, on 15-minute or 5-minute charts. Its parts are still useful for reading price, which the last chapter covers. Treat anyone who shows only winning examples of it with care.</p></div>
<ul class="kp"><li>Three steps in order: sweep, a close beyond the last swing, a gap to enter in.</li><li>Over five years it lost after costs on both indices and on both timeframes tested.</li><li>Most "perfect" setups never fill; the ones that fill are the weaker ones.</li></ul>`},
 {t:"Model 2: the previous-day range deviation", m:7, h:`
<p>This model is simpler than the first and needs no judgement at all, which makes it easy to test. The idea: yesterday's high and low are the most watched levels on the chart. When price pushes beyond one of them and then cannot stay there, the push has probably used up the orders beyond the level, and the other side of yesterday's range becomes the target.</p>
<h4>The rules, exactly as tested</h4>
<ol><li><b>Range:</b> the previous session's high and low.</li><li><b>Deviation:</b> today, price trades beyond one end of that range.</li><li><b>Reclaim:</b> a 15-minute candle <i>closes</i> back inside the range within 90 minutes of the first break. If price stays outside longer, treat it as a breakout and leave it alone.</li><li><b>Entry:</b> at the close of the candle that came back inside.</li><li><b>Stop:</b> just beyond the most extreme price reached outside the range.</li><li><b>Target:</b> the other end of the previous day's range.</li><li><b>Time exit:</b> if neither stop nor target is hit, close at the last candle of the day. One trade per day.</li></ol>
<figure data-real="m2short"></figure>
<p>Fig. 3 is the model at its best. On 16 October Nifty's range was 22,914 to 23,150. On the 19th it opened at 23,151, a point above the high, and spiked to 23,175. The buy stops above yesterday's high were taken, and there was nobody left to push higher. The 09:30 candle closed back inside at 23,145. A short there with a stop above the spike risked 30 points; the target at the bottom of the range was 231 points away.</p>
<div class="ex"><b>Worked numbers</b><p>Entry 23,145, stop 23,175, target 22,914. Risk 30 points, reward 231 points: 7.6R. With one lot of 65, the risk is 30 × 65 = ₹1,950 and the profit at target ₹15,015, before costs.</p></div>
<figure data-real="m2long"></figure>
<p>The long side works the same way, turned upside down. In Fig. 4 the first candle of 19 November dips below the previous day's low, runs the sell stops, and the next candle closes back inside. The stop goes under the dip and the target is the previous day's high, which is reached shortly after lunch.</p>
<figure data-real="m2bn"></figure>
<h4>When it fails</h4>
<figure data-real="m2fail"></figure>
<p>Fig. 6 is the trade every user of this model will meet. On 30 October Nifty opened above the previous day's high and the 09:30 candle closed back inside, but only by a fraction of a point. The short was stopped within fifteen minutes. This was not a failed rally; it was the first day of a run of about 2,000 points in a week.</p>
<p>A model that sells into new highs will lose on the days a strong trend starts, and those days come without warning. A reclaim by a hair also looks like weak evidence, so we tested a stricter version that needs the close to be well inside the range. It did not help (see the table below).</p>
<h4>Results on NSE: five years</h4>
<p>Our first test covered three months and looked good: about +10R on each index. Three months is too short, so we fetched every 15-minute candle since January 2022 and ran the same rules, unchanged. We also tested one change fixed in advance: requiring the close back inside to be at least a fifth of the way into the range.</p>
<div class="tblw"><table><thead><tr><th></th><th>Nifty</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>Trades</td><td>557</td><td>637</td></tr>
<tr><td>Winning trades</td><td>41%</td><td>42%</td></tr>
<tr><td>Result before costs</td><td>+19.5R</td><td>+38.6R</td></tr>
<tr><td><b>Result after costs</b></td><td><b>−7.0R</b></td><td><b>+6.7R</b></td></tr>
<tr><td>Average per trade after costs</td><td>−0.01R</td><td>+0.01R</td></tr>
<tr><td>2022–2024</td><td>+17.6R</td><td>+20.3R</td></tr>
<tr><td>2025–2026</td><td>−24.7R</td><td>−13.7R</td></tr>
<tr><td>Worst drop from a peak</td><td>−50.4R</td><td>−37.7R</td></tr>
<tr><td>Deeper-reclaim version</td><td>−4.4R (337 trades)</td><td>−35.7R (397 trades)</td></tr></tbody></table></div>
<p class="sm mut">1,230 sessions per index, 3 January 2022 to 17 December 2026. Costs of 2 Nifty points and 6 Bank Nifty points per round trip. Stop and target touched in the same candle are counted as a loss.</p>
<h4>Year by year, after costs</h4>
<div class="tblw"><table><thead><tr><th></th><th>2022</th><th>2023</th><th>2024</th><th>2025</th><th>2026</th></tr></thead><tbody>
<tr><td><b>Nifty</b></td><td>+25.9R</td><td>−35.4R</td><td>+27.1R</td><td>−16.8R</td><td>−7.8R</td></tr>
<tr><td><b>Bank Nifty</b></td><td>−1.0R</td><td>−1.9R</td><td>+23.2R</td><td>−26.9R</td><td>+13.2R</td></tr></tbody></table></div>
<p>Over 1,194 trades the model makes almost exactly nothing after costs: about one-hundredth of R per trade, sometimes up and sometimes down. The swings from year to year (+27R, then −35R) are what chance alone produces with this many trades. Before costs there is a small positive result, but the cost of trading takes all of it.</p>
<p>Note what happened to our first test. The three months we started with, September to December 2026, came out at +9.6R on Nifty. The whole of 2026 came out at −7.8R. A short sample showed a lucky stretch. This is the most common way traders and courses fool themselves, and we nearly did too.</p>
<div class="rule"><b>Our verdict</b><p>No edge. Taken mechanically, the previous-day range deviation breaks even before costs and loses slightly after them, on both indices, over five years. The examples above are real trades, but they were picked to show the rules. The table is what following the rules every day would have produced.</p></div>
<ul class="kp"><li>Range = yesterday's high and low; the trade is the failure to stay outside.</li><li>Three months of results looked strong. Five years showed no edge after costs.</li><li>It loses on the first day of a strong trend, and nothing in the rules warns you which day that is.</li></ul>`},
 {t:"What the tests tell us", m:6, h:`
<p>Here is everything we tested in this course, with the rules fixed before each test and every case counted.</p>
<div class="tblw"><table><thead><tr><th>Test</th><th>Data</th><th>Nifty</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>Model 1, 15-min</td><td>5 years intraday</td><td>−5.7R</td><td>−0.2R</td></tr>
<tr><td>Model 1, 5-min, 2R target</td><td>5 years intraday</td><td>−45.7R</td><td>−11.9R</td></tr>
<tr><td>Model 2, 15-min</td><td>5 years intraday</td><td>−7.0R</td><td>+6.7R</td></tr>
<tr><td>Swept and reclaimed daily low, next 5 days</td><td>5 years daily</td><td>+0.19% (any day +0.19%)</td><td>+0.38% (any day +0.27%)</td></tr></tbody></table></div>
<p class="sm mut">Intraday results are after costs, over 1,230 sessions per index from January 2022 to December 2026. The daily test also covered 210 F&amp;O stocks: +0.40% after a reclaimed sweep against +0.45% on any day.</p>
<p>The answer is the same in every test: <b>a sweep of an obvious high or low followed by a reversal is not, by itself, a profitable signal on NSE.</b> Not on daily, 15-minute or 5-minute charts, and not on Nifty, Bank Nifty or F&amp;O stocks.</p>
<h4>Why the charts online look so convincing</h4>
<ul><li><b>They are chosen afterwards.</b> Our own examples in this course are real trades and look clean, yet the same rules over five years made nothing.</li><li><b>Missed trades are shown as wins.</b> In Model 1 the cleanest setups are the ones where price never came back to the entry. On a chart they look like winners; in an account they are nothing.</li><li><b>Samples are short.</b> Our own three-month test showed about +10R. Five years showed nothing. Most published results we have seen cover a few weeks.</li><li><b>Costs are left out.</b> Model 2 was positive before costs and not after. Two points per Nifty trade sounds trivial; over 557 trades it decided the result.</li></ul>
<h4>What the ideas are still good for</h4>
<p>None of this means liquidity is a myth. Stops do collect at obvious highs and lows, and price does run through them: after a swept and reclaimed daily low, Nifty traded below that low again within five days 62% of the time. What the tests show is narrower. <i>Knowing where the stops are does not tell you which way price goes next.</i></p>
<ul><li><b>Keep your own stop away from obvious levels.</b> A stop just under yesterday's low or a clean swing low sits where everyone else's does. This is the most practical lesson in the course.</li><li><b>Do not treat a move beyond yesterday's range at the open as an entry.</b> Nifty opened above the previous day's high on 27% of days and below the low on 16%. Some of those moves reverse and some run; the test shows no reliable way to tell in advance.</li><li><b>Use structure to describe, not to predict.</b> "Price swept the low and broke structure" is a useful description of what happened. On its own it is not a reason to trade.</li></ul>
<h4>What we will test next</h4>
<p>A pattern with no edge on its own might have one in the right conditions: with the trend, on expiry days, when open interest is building, or when volatility is low. We will test these one at a time with the same method: rules written down first, five years of data, results after costs, an early and a late period checked separately, and the outcome published whatever it is.</p>
<div class="rule"><b>How these tests are run</b><p>Rules are fixed before each test and applied to every case with no hand-picking. Every result is measured from the close of the signal candle, so nothing uses information that was not available at the time. Costs are deducted from every trade. Stop and target touched in the same candle count as a loss.</p></div>
<ul class="kp"><li>Over five years, sweep-and-reverse models showed no edge after costs on Nifty and Bank Nifty.</li><li>Hand-picked charts, missed trades shown as wins, short samples and ignored costs explain why they look convincing.</li><li>The useful lesson is defensive: keep your stop away from the obvious levels everyone else uses.</li></ul>`}
 ]},
{id:"risk", title:"Risk and discipline", level:"Essential", blurb:"The part that decides whether you are still trading in a year. Position size, stops, expectancy and leverage, with a calculator.",
 ch:[
 {t:"Position size", m:4, h:`
<p>Before asking how much you can make, decide how much you will lose if you are wrong. Professional practice is to risk a small fixed share of capital on any one trade, commonly 1% or less. At 1%, ten losses in a row cost about 10% of the account, which is recoverable. At 10% per trade, the same streak ends it.</p>
<p>The quantity follows from the stop:</p>
<p class="formula">Quantity = amount you will risk ÷ (entry price − stop price)</p>
<div class="tool" id="sizeTool"></div>
<p>If the calculator says less than one lot, the trade is too large for the account at that stop. The honest choices are a tighter stop that still makes sense on the chart, a defined-risk option spread, or no trade.</p>
<ul class="kp"><li>Risk per trade is chosen first. Quantity is the output.</li><li>Never widen the stop to make a position fit.</li></ul>`},
 {t:"The stop-loss", m:3, h:`
<p>A stop-loss is the price at which your reason for the trade is no longer true. If you bought because support held at 1,220, the idea is wrong below 1,220, so the stop goes a little under it. It does not go at "the most I can bear to lose".</p>
<p>Three rules cover most of it:</p>
<ul><li>Set the stop when you enter, as an order in the system. A stop kept in your head moves when it is tested.</li><li>Never move it further away. You may move it in your favour as the trade works.</li><li>Leave room for normal noise. A stop inside the average daily range will be hit by ordinary movement.</li></ul>
<p>Gaps can jump over a stop, so the actual loss is sometimes larger than planned. That is one more reason to keep the planned loss small and to avoid holding large leveraged positions through results and policy announcements.</p>
<ul class="kp"><li>The chart decides where the stop goes. The stop decides the quantity.</li><li>A small loss taken on time is a cost of doing business.</li></ul>`},
 {t:"Risk, reward and expectancy", m:4, h:`
<p>Call the amount risked on a trade 1R. A trade that makes twice its risk is a 2R winner. What matters over many trades is <b>expectancy</b>: the average result per trade in R.</p>
<p class="formula">Expectancy = (win rate × average win) − (loss rate × average loss)</p>
<div class="tblw"><table><thead><tr><th>Win rate</th><th>Average win</th><th>Average loss</th><th>Expectancy per trade</th></tr></thead><tbody>
<tr><td>40%</td><td>2R</td><td>1R</td><td class="up">+0.20R</td></tr>
<tr><td>60%</td><td>1R</td><td>1R</td><td class="up">+0.20R</td></tr>
<tr><td>70%</td><td>0.5R</td><td>1R</td><td class="dn">−0.05R</td></tr>
<tr><td>90%</td><td>0.2R</td><td>2R</td><td class="dn">−0.02R</td></tr></tbody></table></div>
<p>The first row wins less than half the time and makes money. The last row wins nine times in ten and loses money. That last row is the profile of careless option selling: many small wins and a rare large loss.</p>
<p>You can only know your own numbers by recording every trade. Fifty trades is a start. Fewer than that is luck.</p>
<ul class="kp"><li>Win rate alone tells you nothing.</li><li>Cutting average loss is usually easier than raising win rate.</li></ul>`},
 {t:"Leverage", m:3, h:`
<p>Leverage lets a small deposit control a large position. Futures and option selling both use it. The profit or loss is calculated on the whole position while your capital is only the margin.</p>
<div class="ex"><b>Example</b><p>Account: ₹3,00,000. Two Nifty futures lots control about ₹33.5 lakh, eleven times the account. A 2% fall in Nifty, an ordinary bad day, costs about ₹67,000, or 22% of the account. Recovering from a 22% loss needs a 28% gain.</p></div>
<p>Losses compound against you: lose 50% and you need 100% to get back. This is why survival comes before return.</p>
<ul><li>Treat available margin as a ceiling you stay well under.</li><li>Measure position size by contract value against your capital, not by margin used.</li><li>Option buying is leveraged too. The loss is capped, but losing 100% of the premium again and again adds up just as fast.</li></ul>
<ul class="kp"><li>Leverage magnifies mistakes exactly as much as it magnifies skill.</li><li>If one ordinary day could cost more than a few percent of the account, the position is too big.</li></ul>`},
 {t:"Routine and the journal", m:4, h:`
<p>SEBI's own studies of individual traders in equity F&amp;O have found that about nine in ten lost money. The traders who last are not the ones with the best indicator. They are the ones with a process they repeat.</p>
<h4>Before the trade</h4>
<ul><li>Write the entry, the stop and the target, and the reason in one sentence.</li><li>Work out the quantity from the stop.</li><li>Check the calendar for results, policy or expiry that could gap the price.</li></ul>
<h4>After the trade</h4>
<ul><li>Record the result in R, and whether you followed the plan.</li><li>Review weekly. Separate bad trades that followed the plan from good ones that broke it. A profitable trade that broke your rules is a mistake that happened to pay.</li></ul>
<h4>Circuit breakers</h4>
<ul><li>A maximum loss for the day, after which you stop. Trades taken to win back a loss are larger and worse than the ones that caused it.</li><li>A maximum number of trades per day.</li><li>No new positions in the last half hour of expiry day unless that is your tested method.</li></ul>
<ul class="kp"><li>Start with one lot or less until fifty recorded trades show a positive expectancy.</li><li>Protecting capital is the job. Profit is what is left when that is done well.</li></ul>`}
 ]}
];
