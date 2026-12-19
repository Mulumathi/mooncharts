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
{id:"cpr", title:"CPR and pivot levels", level:"Beginner", blurb:"How traders turn yesterday's high, low and close into today's map of levels. Every formula worked by hand, then checked against five years of Nifty and Bank Nifty data.",
 ch:[
 {t:"What a pivot level is", m:4, h:`
<p>Before the market opens, most intraday traders draw a few horizontal lines on their chart. These lines come from one place: <b>yesterday's high, low and closing price</b>. Plug those three numbers into a simple formula and you get today's <b>pivot levels</b>.</p>
<p>Three things make pivot levels popular.</p>
<ul><li><b>They are known before the open.</b> Moving averages and indicators change with every candle. Pivot levels are fixed for the whole day, so you can plan around them at 9 a.m.</li><li><b>Everyone gets the same numbers.</b> The formula is public. A trader in Chennai and a fund desk in Mumbai see the same lines, so orders tend to gather around them.</li><li><b>They work on any chart.</b> The levels are the same on a 5-minute, 15-minute or 1-hour chart, because they come from the daily candle.</li></ul>
<figure data-fig="c_map"></figure>
<ol class="stg"><li><b>R1 and S1.</b> The first resistance above and the first support below.</li><li><b>The CPR.</b> The shaded band in the middle, built from three lines: top, pivot and bottom.</li><li><b>Price.</b> It moves between the lines. The lines show where to look, not what will happen.</li></ol>
<p>The <b>central pivot range</b>, or CPR, is the band in the middle. Traders treat it as the day's balance point: above it buyers have been in control, below it sellers have. The idea was made popular by Frank Ochoa in his book <i>Secrets of a Pivot Boss</i>, and it is now one of the most watched tools among Indian index traders.</p>
<div class="rule"><b>Before you start</b><p>A level is a place to pay attention. It is not a reason to buy or sell. This course shows how to calculate and read the levels, and then tests the popular claims about them on real NSE data, so you know which ones hold up.</p></div>
<ul class="kp"><li>Pivot levels come from yesterday's high, low and close.</li><li>They are fixed for the day and the same on every intraday timeframe.</li><li>The CPR is the band in the middle; R and S levels sit above and below it.</li></ul>`},
 {t:"Building the CPR by hand", m:5, h:`
<p>You need three numbers from the previous trading day: the <b>high</b> (H), the <b>low</b> (L) and the <b>close</b> (C). From them you get three lines.</p>
<div class="tblw"><table><thead><tr><th>Line</th><th>Formula</th></tr></thead><tbody>
<tr><td><b>Pivot (P)</b></td><td>(H + L + C) ÷ 3<br><span class="mut sm">the average of the three prices</span></td></tr>
<tr><td><b>Bottom central (BC)</b></td><td>(H + L) ÷ 2<br><span class="mut sm">the middle of yesterday's range</span></td></tr>
<tr><td><b>Top central (TC)</b></td><td>(P − BC) + P<br><span class="mut sm">same distance from P as BC, on the other side</span></td></tr></tbody></table></div>
<p>If the result gives TC below BC, swap the names. The higher line is always the top of the band. Most charting software does this for you.</p>
<div class="ex"><b>Worked example: Nifty 50 for 17 December 2026</b><p>On 16 December Nifty made a high of 25,880.40, a low of 25,637.00 and closed at 25,666.70.</p><p>P = (25,880.40 + 25,637.00 + 25,666.70) ÷ 3 = <b>25,728.03</b><br>BC = (25,880.40 + 25,637.00) ÷ 2 = <b>25,758.70</b><br>TC = (25,728.03 − 25,758.70) + 25,728.03 = <b>25,697.37</b></p><p>TC came out below BC, so we swap: the CPR for 17 December runs from <b>25,697.37 to 25,758.70</b>, with the pivot at 25,728.03 in the middle. The band is 61.33 points wide.</p></div>
<h4>Why the band is sometimes upside down</h4>
<p>BC is the middle of yesterday's range. The pivot leans toward the close. If yesterday closed in the upper half of its range, P sits above BC. If it closed in the lower half, as on 16 December, P sits below BC and the formula gives an "inverted" band. Nothing is wrong; it only tells you where yesterday closed.</p>
<h4>Width</h4>
<p>Width is the gap between the top and bottom of the band, usually shown as a percentage of the pivot: 61.33 ÷ 25,728.03 × 100 = <b>0.24%</b>. The Levels page on this site calls a CPR <b>narrow</b> below 0.25%, <b>wide</b> above 0.5%, and normal in between. Chapter 5 looks at what width really tells you.</p>
<h4>Try it</h4>
<p>Enter any day's high, low and close. The calculator is filled with Nifty's numbers from 16 December.</p>
<div id="cprTool" class="card" style="box-shadow:none"></div>
<ul class="kp"><li>P = (H + L + C) ÷ 3, BC = (H + L) ÷ 2, TC = 2P − BC.</li><li>The higher of TC and BC is the top of the band.</li><li>Width = top minus bottom, as a percentage of P.</li></ul>`},
 {t:"Support and resistance levels", m:4, h:`
<p>The same pivot also gives levels further away from price: three resistance levels above (R1, R2, R3) and three support levels below (S1, S2, S3). These are called <b>standard</b> or <b>classic</b> pivots.</p>
<div class="tblw"><table><thead><tr><th>Level</th><th>Formula</th><th>Nifty, 17 Dec 2026</th></tr></thead><tbody>
<tr><td>R3</td><td>H + 2 × (P − L)</td><td>26,062.47</td></tr>
<tr><td>R2</td><td>P + (H − L)</td><td>25,971.43</td></tr>
<tr><td>R1</td><td>2 × P − L</td><td>25,819.07</td></tr>
<tr class="pv"><td><b>Pivot</b></td><td>(H + L + C) ÷ 3</td><td><b>25,728.03</b></td></tr>
<tr><td>S1</td><td>2 × P − H</td><td>25,575.67</td></tr>
<tr><td>S2</td><td>P − (H − L)</td><td>25,484.63</td></tr>
<tr><td>S3</td><td>L − 2 × (H − P)</td><td>25,332.27</td></tr></tbody></table></div>
<p>Notice the pattern. R1 and S1 sit roughly half of yesterday's range away from the pivot. R2 and S2 sit a full range away. So the levels spread out after a big day and bunch up after a quiet one.</p>
<h4>How often each level is reached</h4>
<p>We counted, for every session from December 2021 to December 2026, whether the day's high reached each R level and the day's low reached each S level.</p>
<div class="tblw"><table><thead><tr><th>Level reached during the day</th><th>Nifty 50</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>R1 or S1 (at least one)</td><td>86%</td><td>82%</td></tr>
<tr><td>R1</td><td>50%</td><td>50%</td></tr>
<tr><td>S1</td><td>45%</td><td>44%</td></tr>
<tr><td>R2</td><td>23%</td><td>23%</td></tr>
<tr><td>S2</td><td>23%</td><td>21%</td></tr>
<tr><td>R3</td><td>9%</td><td>9%</td></tr>
<tr><td>S3</td><td>11%</td><td>10%</td></tr></tbody></table></div>
<p>This is useful for planning targets. R1 or S1 is reached on most days, so it is a realistic first target. R3 or S3 is reached about one day in ten, so a plan that needs R3 is a plan that usually fails.</p>
<h4>Weekly and monthly pivots</h4>
<p>Use the same formulas with last week's or last month's high, low and close, and you get weekly and monthly levels. They change less often, so swing traders use them. When a weekly pivot sits close to a daily level, many traders treat that area as more important, because two groups of traders are watching it.</p>
<ul class="kp"><li>R1 = 2P − L and S1 = 2P − H; R2 and S2 are a full day's range from P.</li><li>R1 or S1 is touched on more than eight days in ten. R3 and S3 are rare.</li><li>Weekly and monthly pivots use the same formulas on longer candles.</li></ul>`},
 {t:"Where the day opens", m:5, h:`
<p>The first thing a CPR trader checks at 9:15 is where Nifty opens compared with the band.</p>
<div class="tblw"><table><thead><tr><th>Open</th><th>The usual reading</th></tr></thead><tbody>
<tr><td>Above the CPR</td><td>Buyers in control. Look for buying on dips toward the band.</td></tr>
<tr><td>Below the CPR</td><td>Sellers in control. Look for selling on rallies toward the band.</td></tr>
<tr><td>Inside the CPR</td><td>Undecided. Wait for price to leave the band.</td></tr></tbody></table></div>
<h4>What five years of data says</h4>
<p>We checked every Nifty and Bank Nifty session from 21 December 2021 to 17 December 2026: 1,239 days each.</p>
<div class="tblw"><table><thead><tr><th>Nifty 50</th><th>Opened above</th><th>Opened below</th><th>Opened inside</th></tr></thead><tbody>
<tr><td>Share of days</td><td>52%</td><td>35%</td><td>13%</td></tr>
<tr><td>Closed above the CPR</td><td>69%</td><td>20%</td><td>42%</td></tr>
<tr><td>Closed below the CPR</td><td>24%</td><td>69%</td><td>42%</td></tr>
<tr><td>Came back to touch the band</td><td>60%</td><td>64%</td><td>100%</td></tr>
<tr><td>Closed higher than it opened</td><td>47%</td><td>50%</td><td>49%</td></tr></tbody></table></div>
<p>Read the table in two parts.</p>
<ol class="stg"><li><b>Where you open is usually where you close.</b> A day that opened above the CPR closed above it 69% of the time. That part of the textbook holds.</li><li><b>But it is not a free trade.</b> Days that opened above the band closed higher than their opening price only 47% of the time, about the same as any other day (48%). Most of the "bullish" move had already happened before the open, in the gap.</li><li><b>The band pulls price back.</b> Six days in ten, price returned to touch the CPR even after opening away from it. That is why traders wait for a pullback to the band rather than buying the open.</li></ol>
<p>Bank Nifty showed the same picture: 69% of above-the-band opens closed above it, yet only 45% closed higher than they opened.</p>
<div class="rule"><b>The lesson</b><p>The CPR describes who has been in control. It does not predict the next move from the open. What you do when price comes back to the band, and how it behaves there, decides the trade.</p></div>
<ul class="kp"><li>An open above the CPR usually leads to a close above it.</li><li>That does not mean buying the open pays: the move is mostly in the gap.</li><li>Price comes back to the band on most days. The test of the band is where the information is.</li></ul>`},
 {t:"Narrow and wide CPR", m:3, h:`
<p>The most repeated CPR rule is about width.</p>
<figure data-fig="c_width"></figure>
<ol class="stg"><li><b>Narrow CPR.</b> Expect a bigger day.</li><li><b>Wide CPR.</b> Expect a smaller day.</li></ol>
<h4>What the data says</h4>
<div class="tblw"><table><thead><tr><th>Today's range ÷ yesterday's</th><th>Nifty</th><th>Bank Nifty</th><th>BTC</th><th>ETH</th></tr></thead><tbody>
<tr><td>After a narrow CPR</td><td>1.23×</td><td>1.21×</td><td>1.39×</td><td>1.31×</td></tr>
<tr><td>After a wide CPR</td><td>0.71×</td><td>0.68×</td><td>0.68×</td><td>0.69×</td></tr></tbody></table></div>
<p><b>True:</b> after a narrow CPR, the day is usually bigger than yesterday. After a wide CPR, it is usually smaller.</p>
<p><b>Not true:</b> a narrow CPR does not mean a trending day. Trend days were no more common than on any other day.</p>
<h4>Why</h4>
<p>The width is mostly yesterday's range in disguise. A quiet day leaves a narrow CPR, and quiet days are usually followed by bigger ones. A big day leaves a wide CPR, and is usually followed by a calmer one.</p>
<ul class="kp"><li>Narrow CPR: plan for a bigger day than yesterday.</li><li>It does not tell you the direction, or whether the day will trend.</li></ul>`},
 
{t:"Two-day relationship and virgin CPR", m:5, h:`
<p>Two more ideas compare today's band with earlier ones.</p>
<h4>Higher value and lower value</h4>
<figure data-fig="c_twoday"></figure>
<p>When today's entire CPR sits above yesterday's, it is called <b>higher value</b>: the balance point has moved up. When today's entire band sits below yesterday's, it is <b>lower value</b>. Overlapping bands mean no clear shift.</p>
<div class="tblw"><table><thead><tr><th>Day closed higher than the day before</th><th>Nifty 50</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>After a higher-value CPR</td><td>57%</td><td>53%</td></tr>
<tr><td>After a lower-value CPR</td><td>50%</td><td>55%</td></tr>
<tr><td>All days</td><td>53%</td><td>53%</td></tr></tbody></table></div>
<p>On Nifty there is a small tilt in the expected direction. On Bank Nifty there is none. Treat the two-day relationship as a gentle tilt, never as a signal on its own.</p>
<h4>Virgin CPR</h4>
<p>A <b>virgin CPR</b> is a band that price never touched during its day. Many traders keep it on the chart afterwards, expecting price to come back to it later.</p>
<figure data-real="r_virgin"></figure>
<ol class="stg"><li><b>Gap down.</b> Nifty opened at 25,596, below the CPR for the day.</li><li><b>Down to S2.</b> It fell to 25,456, just under S2.</li><li><b>Back up, but not far enough.</b> It recovered to 25,680 late in the day and still stayed under the band, which started at 25,697. That day's CPR is virgin.</li></ol>
<p>How often does price come back? On Nifty about one day in three leaves its CPR untouched. Of those bands:</p>
<div class="tblw"><table><thead><tr><th>Virgin CPR touched again within</th><th>Nifty 50</th><th>Bank Nifty</th></tr></thead><tbody>
<tr><td>1 session</td><td>23%</td><td>26%</td></tr>
<tr><td>3 sessions</td><td>43%</td><td>42%</td></tr>
<tr><td>5 sessions</td><td>51%</td><td>49%</td></tr>
<tr><td>10 sessions</td><td>60%</td><td>61%</td></tr></tbody></table></div>
<p>About half are revisited within a week. That makes a virgin CPR a reasonable level to watch, but not a magnet you can rely on. Four in ten were still untouched two weeks later.</p>
<ul class="kp"><li>Higher value: today's band fully above yesterday's. Lower value: fully below.</li><li>The two-day tilt is small on Nifty and absent on Bank Nifty.</li><li>A virgin CPR is revisited within five sessions about half the time.</li></ul>`},
 {t:"Putting it on your chart", m:5, h:`
<p>Here is how to use the levels without expecting more from them than they give.</p>
<h4>Before 9:15</h4>
<ol><li>Mark yesterday's high and low.</li><li>Mark today's CPR, R1 and S1. Add R2 and S2 if yesterday was quiet and they sit close.</li><li>Mark any virgin CPR from the last week and the weekly pivot.</li><li>Note the width and India VIX, so you know how big a move is normal today.</li><li>Write one sentence: what would make you buy, what would make you sell, and what would make you do nothing.</li></ol>
<h4>An example plan at the CPR</h4>
<figure data-fig="c_plan"></figure>
<ol class="stg"><li><b>Opens above the CPR.</b> Buyers have the upper hand. Do not chase the open.</li><li><b>Pulls back into the band.</b> This is the test chapter 4 talked about.</li><li><b>Closes back above the top.</b> Buyers defended the band. Entry on that close.</li><li><b>Target R1.</b> Reached on about half of all days. The stop goes below the bottom of the band.</li></ol>
<div class="ex"><b>Example in points</b><p>CPR 25,700 to 25,760, R1 25,820. Nifty opens at 25,790, dips to 25,745 and a 15-minute candle closes back at 25,770. Entry 25,770, stop 25,690 (below the band): risk 80 points. Target R1 at 25,820: 50 points. That is only 0.6R, so this trade is skipped. If R2 at 25,970 were the target it would be 2.5R, but R2 is reached on fewer than one day in four.</p></div>
<p>The example shows the most common problem with CPR trades on Nifty: the band is often close to R1 and S1, so the reward is small next to the stop. Check the arithmetic before every trade, and size the position from the stop as shown in the Risk course.</p>
<div class="rule"><b>Use it with other tools</b><p>The levels tell you where. Market structure and price action, covered in the Market structure course, tell you whether buyers or sellers actually won at that level. We tested the book’s CPR setups on five years of data. See “Busted: the famous CPR book” in the Tested and Busted course.</p></div>
<ul class="kp"><li>Mark the levels before the open and write the plan down.</li><li>Wait for price to test a level and show its hand before acting.</li><li>Skip trades where the next level is too close to pay for the stop.</li></ul>`}
 ]},
{id:"structure", title:"Market structure", level:"Beginner", blurb:"How to read any chart as a sequence of highs and lows: trends, ranges, breaks of structure, changes of character and the continuation setup, each drawn step by step.",
 ch:[
 {t:"Swings: the building blocks", m:3, h:`
<p>Price never moves in a straight line. It pushes, pulls back, and pushes again. Each turning point is a <b>swing</b>: a swing high is a peak with lower prices on both sides, a swing low is a trough with higher prices on both sides.</p>
<p>Market structure is nothing more than comparing each new swing with the one before it. Four labels cover every case.</p>
<figure data-fig="s_swings"></figure>
<div class="tblw"><table><tr><th>Label</th><th>Meaning</th><th>What it tells you</th></tr>
<tr><td>HH</td><td>Higher high</td><td>Buyers pushed further than last time</td></tr>
<tr><td>HL</td><td>Higher low</td><td>Buyers stepped in earlier than last time</td></tr>
<tr><td>LH</td><td>Lower high</td><td>Sellers stepped in earlier than last time</td></tr>
<tr><td>LL</td><td>Lower low</td><td>Sellers pushed further than last time</td></tr></table></div>
<h4>How to mark them</h4>
<ol><li>Open a chart and zoom out until you can see 100 to 150 candles.</li><li>Mark only the turning points you can see without squinting. If you have to argue about one, skip it.</li><li>Label each one against the previous swing of the same kind.</li></ol>
<div class="rule"><b>Rule 1</b><p>Mark the swings before you form an opinion. The labels decide the trend; your view does not.</p></div>
<ul class="kp"><li>A swing is a visible turning point.</li><li>HH, HL, LH and LL are the whole vocabulary of structure.</li></ul>`},
 {t:"Trend and range", m:3, h:`
<p>Once the swings are labelled, the market is in one of three states.</p>
<h4>Uptrend: higher highs and higher lows</h4>
<figure data-fig="s_swings"></figure>
<p>Each pullback stops above the previous one. The uptrend stays valid for as long as the most recent higher low holds.</p>
<h4>Downtrend: lower highs and lower lows</h4>
<figure data-fig="s_down"></figure>
<p>Each bounce stops below the previous one. The downtrend stays valid for as long as the most recent lower high holds.</p>
<h4>Range: neither</h4>
<p>Highs and lows stop making progress and price moves between a ceiling and a floor. Markets spend more time in ranges than in trends, and most trend-following losses come from treating a range as a trend.</p>
<div class="ex"><b>Why this matters</b><p>In an uptrend, pullbacks are chances to buy and breakouts tend to continue. In a range, breakouts tend to fail and the edges are where the trades are. The same candle pattern means opposite things in the two states.</p></div>
<ul class="kp"><li>Name the state first: uptrend, downtrend or range.</li><li>One level keeps a trend alive: the last higher low in an uptrend, the last lower high in a downtrend.</li></ul>`},
 {t:"Break of structure", m:3, h:`
<p>A <b>break of structure</b>, written BOS, is a trend doing what it is supposed to do: in an uptrend, price closes above the previous swing high. It confirms that the trend has continued.</p>
<figure data-fig="s_bos"></figure>
<ol class="stg"><li><b>A swing high forms.</b> Mark it with a horizontal line.</li><li><b>Price pulls back</b> and holds above the previous low: a higher low.</li><li><b>Price closes above the line.</b> That close is the break of structure.</li><li><b>The pullback low becomes the new level</b> that keeps the trend valid.</li></ol>
<h4>Close, not wick</h4>
<p>A candle that pokes above the high and closes back below it has not broken structure. It has swept the stops above the high, which is a different event with a different meaning. The Liquidity course covers it.</p>
<div class="rule"><b>Rule 2</b><p>Count a break only when a candle closes beyond the level on the timeframe you are trading.</p></div>
<ul class="kp"><li>BOS confirms continuation in the direction of the trend.</li><li>After each BOS, move your "trend is valid" level to the newest pullback low.</li></ul>`},
 {t:"Change of character", m:4, h:`
<p>A <b>change of character</b>, written CHoCH and also called a market structure break (MSB), is the first break against the trend. In an uptrend it is a close below the most recent higher low.</p>
<figure data-fig="s_choch"></figure>
<ol class="stg"><li><b>The last higher high.</b> The trend is still intact here.</li><li><b>The last higher low.</b> This is the level that keeps the uptrend valid.</li><li><b>A lower high.</b> Buyers fail to reach the previous peak. This is a warning, not a signal.</li><li><b>Close below the higher low.</b> The character has changed: sellers have done something they could not do during the whole trend.</li></ol>
<h4>What it does and does not mean</h4>
<p>A change of character says the uptrend is no longer confirmed. It does not say a downtrend has started. Often the market simply moves into a range. A downtrend is confirmed only when a lower high forms and price then breaks the new low.</p>
<div class="ex"><b>BOS and CHoCH side by side</b><p>Both are closes beyond a swing level. A BOS is with the trend and confirms it. A CHoCH is against the trend and questions it.</p></div>
<div class="rule"><b>Rule 3</b><p>After a change of character, stop buying pullbacks. Wait to see whether the market ranges or reverses before doing anything new.</p></div>
<ul class="kp"><li>CHoCH or MSB: the first close beyond the level that kept the trend valid.</li><li>It ends the old trend's confirmation. It does not start a new trend by itself.</li></ul>`},
 {t:"Ranges and deviations", m:4, h:`
<p>When a trend pauses, the first high and the first pullback low after it become the edges of a <b>range</b>. Everyone can see those two lines, so stops collect just outside them.</p>
<figure data-fig="s_dev"></figure>
<ol class="stg"><li><b>Range high.</b> Buy stops rest above it.</li><li><b>Range low.</b> Sell stops rest below it.</li><li><b>Deviation.</b> Price slips below the low for a moment.</li><li><b>Reclaim.</b> Price closes back inside and heads for the high.</li></ol>
<p>A <b>deviation</b> is a false break of a range edge. It triggers the stops below the low, finds no further selling, and returns. Because the stops above the range high are still untouched, the opposite edge becomes the natural target.</p>
<h4>Deviation or real breakdown?</h4>
<ul><li>A deviation is short: a few candles outside, then a close back inside.</li><li>A real breakdown closes outside, retests the edge from the other side and is rejected there.</li><li>You cannot tell them apart in the first candle. Wait for the close back inside.</li></ul>
<ul class="kp"><li>The first high and low after a trend pause define the range.</li><li>A deviation below the low often leads to a move toward the high, and the reverse.</li></ul>`},
 {t:"The bullish continuation setup", m:5, h:`
<p>This setup puts the last four chapters together. An uptrend pauses in a range, shakes out the buyers below the range low, and then resumes.</p>
<figure data-fig="s_cont"></figure>
<ol class="stg"><li><b>Range high forms.</b> The uptrend takes a rest.</li><li><b>Range low forms.</b> The first pullback sets the floor.</li><li><b>Fails to make a new high.</b> Price turns and goes for the low instead.</li><li><b>Deviation.</b> Price dips below the low, takes the stops, and the stops above the range are still waiting.</li><li><b>Back in range.</b> Price breaks the last small high (MSB) and leaves a demand zone.</li></ol>
<h4>The trade plan</h4>
<div class="tblw"><table><tr><th>Part</th><th>Where</th></tr>
<tr><td>Entry</td><td>A pullback into the demand zone after the break back into the range</td></tr>
<tr><td>Stop</td><td>Below the deviation low</td></tr>
<tr><td>First target</td><td>The middle of the range</td></tr>
<tr><td>Final target</td><td>The range high and the stops above it</td></tr></table></div>
<div class="ex"><b>Example in points</b><p>Range 25,400 to 25,900. Deviation low 25,310. Break back and pullback entry at 25,420, stop 25,290: risk 130 points. Middle of the range 25,650: 230 points, about 1.8R. Range high 25,900: 480 points, about 3.7R.</p></div>
<div class="rule"><b>Rule 4</b><p>The setup needs an uptrend before the range. The same shape after a downtrend is a different pattern.</p></div>
<ul class="kp"><li>Trend, range, failed high, deviation, break back.</li><li>Entry in demand, stop under the deviation, target the untouched side.</li></ul>`},
 {t:"The bearish continuation setup", m:3, h:`
<p>The mirror image. A downtrend pauses in a range, shakes out the sellers above the range high, and then resumes lower.</p>
<figure data-fig="s_contb"></figure>
<ol class="stg"><li><b>Range low forms.</b> The downtrend takes a rest.</li><li><b>Range high forms.</b> The first bounce sets the ceiling.</li><li><b>Fails to make a new low.</b> Price turns and goes for the high instead.</li><li><b>Deviation.</b> Price pokes above the high, takes the stops, and the stops below the range are still waiting.</li><li><b>Back in range.</b> Price breaks the last small low (MSB) and leaves a supply zone.</li></ol>
<p>For investors who only buy shares, this is the pattern to recognise and stay out of: a stock in a downtrend that jumps above a recent high and falls back the same week.</p>
<ul class="kp"><li>Same five steps, inverted.</li><li>A sharp move above a range in a downtrend is more often a trap than a recovery.</li></ul>`},
 {t:"Two timeframes", m:3, h:`
<p>Structure exists on every timeframe at once, and they often disagree. The daily chart can be in an uptrend while the 15-minute chart is in a downtrend: that is simply a pullback on the daily.</p>
<h4>A working method</h4>
<ol><li><b>Higher timeframe for direction.</b> Label the daily chart. Decide: uptrend, downtrend or range. Mark the level that keeps it valid.</li><li><b>Lower timeframe for timing.</b> Drop to 15-minute or hourly. Wait for its structure to turn in the direction of the higher timeframe: a change of character followed by a break of structure.</li><li><b>Trade only when both agree.</b></li></ol>
<div class="tblw"><table><tr><th>Style</th><th>Direction chart</th><th>Timing chart</th></tr>
<tr><td>Intraday index trading</td><td>Hourly</td><td>5-minute</td></tr>
<tr><td>Swing trading stocks</td><td>Weekly</td><td>Daily</td></tr>
<tr><td>Positional</td><td>Monthly</td><td>Weekly</td></tr></table></div>
<div class="rule"><b>Rule 5</b><p>A lower-timeframe signal against the higher-timeframe trend is a pullback until the higher timeframe says otherwise.</p></div>
<ul class="kp"><li>One chart for direction, one for timing, roughly four to six times apart.</li><li>Most confusing charts become clear one timeframe higher.</li></ul>`}
 ]},
{id:"liquidity", title:"Liquidity", level:"Intermediate", blurb:"Where orders collect on a chart and how price behaves around them: equal highs and lows, sweeps, inducement, fair value gaps, demand zones and premium and discount, with notes for NSE.",
 ch:[
 {t:"Where stops rest", m:4, h:`
<p>A market moves toward orders. The most predictable orders are stop-losses, because nearly every trader is taught to put them in the same places.</p>
<figure data-fig="liq"></figure>
<h4>The usual locations</h4>
<div class="tblw"><table><tr><th>Level</th><th>Who has orders there</th></tr>
<tr><td>Equal highs or equal lows</td><td>Traders fading the level, and breakout traders waiting beyond it</td></tr>
<tr><td>Previous day's high and low</td><td>Intraday traders using them as stops and triggers</td></tr>
<tr><td>Previous week's high and low</td><td>Swing traders</td></tr>
<tr><td>The first 15 minutes' range</td><td>Opening-range breakout traders</td></tr>
<tr><td>Round numbers</td><td>Everyone: 25,000 on Nifty, ₹1,000 on a stock</td></tr>
<tr><td>Trendlines with three touches</td><td>Stops just behind the line</td></tr></table></div>
<p>The cleaner and more obvious a level looks, the more orders sit behind it. Two highs at almost the same price look like strong resistance. In practice they are a marked target.</p>
<div class="rule"><b>Rule 1</b><p>Before each session, mark the previous day's high and low, the week's high and low, and any equal highs or lows. Those are the day's liquidity levels.</p></div>
<ul class="kp"><li>Liquidity means resting orders, mostly stops.</li><li>Obvious levels hold the most orders.</li></ul>`},
 {t:"The liquidity sweep", m:4, h:`
<p>A <b>sweep</b> is a move through a liquidity level that fails to continue. Price trades beyond the level, the stops fire, and price returns to the other side.</p>
<figure data-fig="l_sweep"></figure>
<ol class="stg"><li><b>Equal lows form.</b> Sell stops build underneath.</li><li><b>Price drops through them.</b> The stops are triggered: longs are sold out and breakout sellers enter.</li><li><b>Price closes back above the level.</b> The selling was absorbed. Everyone who sold the break is now trapped.</li></ol>
<h4>Sweep or breakout</h4>
<div class="tblw"><table><tr><th></th><th>Sweep</th><th>Breakout</th></tr>
<tr><td>Candle close</td><td>Back inside the level</td><td>Beyond the level</td></tr>
<tr><td>Time spent beyond</td><td>One to three candles</td><td>Stays and builds</td></tr>
<tr><td>Retest</td><td>None needed</td><td>Level holds from the other side</td></tr>
<tr><td>What follows</td><td>Move toward the opposite liquidity</td><td>Continuation</td></tr></table></div>
<p>A sweep is not a trade by itself. It becomes one when the lower timeframe then shows a change of character in the new direction, as covered in the Market structure course.</p>
<div class="rule"><b>Rule 2</b><p>Never enter on the wick. Wait for the close back inside the level and a structure break in your direction.</p></div>
<ul class="kp"><li>Sweep: beyond the level, then a close back inside.</li><li>Sweep plus change of character is the setup. A sweep alone is only information.</li></ul>`},
 {t:"Inducement", m:3, h:`
<p><b>Inducement</b> is a small, obvious level that forms just before the level that matters. It invites traders in early, and their stops become fuel for the real move.</p>
<figure data-fig="l_induce"></figure>
<ol class="stg"><li><b>A small pullback low forms</b> above a demand zone. It looks like the higher low of an uptrend.</li><li><b>Early buyers enter</b> with stops just below that small low.</li><li><b>Price takes the small low</b> and continues down into the demand zone beneath it.</li><li><b>The real move starts from the zone,</b> after the early buyers have been stopped out.</li></ol>
<h4>How to use it</h4>
<ul><li>When you see a tidy pullback low sitting just above a demand zone, expect it to be taken first.</li><li>Place your order in the zone, not at the tidy low.</li><li>If the tidy low holds and price leaves without you, let it go. There is always another setup.</li></ul>
<ul class="kp"><li>The first obvious level is often the bait, and the zone behind it is the destination.</li><li>Patience here costs a few missed trades and saves many stopped ones.</li></ul>`},
 {t:"Fair value gaps", m:4, h:`
<p>When price moves very fast in one direction, it can leave a stretch where almost no two-way trading took place. On a chart this shows as three candles where the first and third do not overlap. The space between them is a <b>fair value gap</b>, also called an imbalance.</p>
<figure data-fig="l_fvg"></figure>
<h4>How to mark a bullish gap</h4>
<ol><li>Find a large up candle.</li><li>Draw a box from the high of the candle before it to the low of the candle after it.</li><li>If those two do not overlap, the box is the gap.</li></ol>
<h4>How price behaves around it</h4>
<ul><li>Price often comes back into the gap before continuing. Buyers who missed the fast move get a second chance there.</li><li>A gap that holds on the first return supports continuation.</li><li>A gap that price closes straight through has failed. Do not keep trusting it.</li></ul>
<div class="ex"><b>Not the same as an opening gap</b><p>On NSE, "gap" usually means the jump between yesterday's close and today's open. A fair value gap forms inside the session, between three consecutive candles. Both are areas of thin trading, and both tend to attract price back.</p></div>
<ul class="kp"><li>Three candles, no overlap between the first and third.</li><li>Use the first return to the gap. Later returns are less reliable.</li></ul>`},
 {t:"Demand and supply zones", m:4, h:`
<p>A <b>demand zone</b> is the small area where a strong rally began. A <b>supply zone</b> is where a strong fall began. The last opposite-coloured candle before the move is often called an <b>order block</b>.</p>
<figure data-fig="l_ob"></figure>
<ol class="stg"><li><b>The origin.</b> A small down move or pause just before the rally.</li><li><b>A strong move away</b> that breaks structure. Without the break, the zone is not valid.</li><li><b>The return.</b> Price comes back to the zone. This is where the trade is considered.</li></ol>
<h4>What makes a zone worth using</h4>
<div class="tblw"><table><tr><th>Stronger</th><th>Weaker</th></tr>
<tr><td>Price left fast and broke structure</td><td>Price drifted away</td></tr>
<tr><td>A sweep happened just before it formed</td><td>No liquidity was taken</td></tr>
<tr><td>First return to the zone</td><td>Third or fourth visit</td></tr>
<tr><td>In the direction of the higher-timeframe trend</td><td>Against it</td></tr></table></div>
<div class="rule"><b>Rule 3</b><p>A zone is used once. After price has traded through most of it, remove it from the chart.</p></div>
<ul class="kp"><li>Zone = origin of a move that broke structure.</li><li>Stop goes beyond the far side of the zone.</li></ul>`},
 {t:"Premium and discount", m:3, h:`
<p>Take the range you are trading and draw a line through its middle. The upper half is called <b>premium</b>, the lower half <b>discount</b>.</p>
<figure data-fig="l_pd"></figure>
<p>The idea is the same as in any market: buy in the cheaper half, sell in the dearer half.</p>
<ul><li>In an uptrend, look for buys only when a pullback reaches the discount half of the last up-move.</li><li>In a downtrend, look for sells only when a bounce reaches the premium half of the last down-move.</li><li>A buy signal high in premium has little room to the target and a long way to the stop.</li></ul>
<div class="ex"><b>Example</b><p>A stock rallies from ₹800 to ₹1,000. The middle is ₹900. A demand zone at ₹860 is in discount and worth watching. A demand zone at ₹960 is in premium: skip it, however clean it looks.</p></div>
<ul class="kp"><li>Midpoint of the range divides premium from discount.</li><li>It is a filter that removes trades. It does not create them.</li></ul>`},
 {t:"Liquidity on NSE", m:5, h:`
<p>These ideas were developed on currency and US index futures that trade almost around the clock. The Indian market has its own features, and they change how the concepts behave.</p>
<h4>The opening gap</h4>
<p>NSE cash and derivatives trade from 9:15 to 15:30. Global markets move for the other hours, so Nifty often opens above or below the previous day's range. A level can be swept at the open in a single print, with no chance to enter. Treat the first 15 minutes as information and wait for structure to form.</p>
<h4>The levels Indian traders watch</h4>
<ul><li>Previous day's high, low and close.</li><li>The 9:15 to 9:30 opening range.</li><li>Round strikes: every 50 points on Nifty, every 100 on Bank Nifty.</li><li>The weekly expiry day's high and low.</li></ul>
<h4>Open interest: liquidity you can see</h4>
<p>NSE publishes open interest for every strike. The strike with the largest call open interest often acts as a ceiling and the largest put open interest as a floor, because option sellers defend those levels. This is real position data, which currency traders do not have. The Options page on this site shows it for each index.</p>
<h4>Expiry days</h4>
<p>On expiry day, option positions drive the index more than chart structure does. Moves toward and away from heavy strikes can be sharp in the last hour. Sweeps are frequent and follow-through is unreliable.</p>
<h4>Where it does not apply</h4>
<ul><li><b>Illiquid stocks.</b> In thinly traded shares a "sweep" is often one small order. Stay with index and liquid F&amp;O names.</li><li><b>Circuit limits.</b> A stock locked at its limit cannot reach your target or your stop.</li><li><b>News days.</b> Budget, RBI policy and results override structure.</li></ul>
<div class="rule"><b>Rule 4</b><p>Use these tools on Nifty, Bank Nifty and liquid F&amp;O stocks first. Check each idea against past charts before trusting it with money.</p></div>
<ul class="kp"><li>Gaps, expiry and open interest make NSE different from a 24-hour market.</li><li>Open interest gives evidence for levels that chart reading alone can only guess.</li></ul>`}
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
{id:"busted", title:"Tested and Busted", level:"Must read", blurb:"Popular setups from YouTube and Instagram, tested on five years of Nifty, Bank Nifty, BTC and ETH. Read this before you pay for any trading course.",
 ch:[
 {t:"Why we tested", m:4, h:`
<span class="busted">TESTED AND BUSTED</span>
<p>Every day, someone posts a chart with a perfect setup: a sweep, a break of structure, a gap, and a rocket to the target. It looks like a system. So we took the most popular ones, wrote the rules down exactly, and ran them on five years of real data.</p>
<figure data-fig="tb_score"></figure>
<h4>How the test worked</h4>
<ul><li><b>Markets:</b> Nifty 50 and Bank Nifty (NSE), BTC and ETH (Binance USDT futures).</li><li><b>Period:</b> January 2022 to December 2026, every 15-minute and 5-minute candle.</li><li><b>Rules fixed first:</b> written down before the data was opened, so nothing was tuned to look good.</li><li><b>Costs included:</b> 2 points per Nifty trade, 6 per Bank Nifty trade, 0.10% per crypto trade.</li><li><b>Honest fills:</b> if stop and target are hit in the same candle, it counts as a loss.</li></ul>
<h4>What R means</h4>
<p>Results are in <b>R</b>, the amount you risk on one trade. Risk ₹1,000 and lose: −1R. Make ₹2,000: +2R. A result of −100R with ₹1,000 risk per trade means you lost ₹1,00,000.</p>
<div class="rule"><b>The point</b><p>We are not saying these ideas are useless. We are saying they do not make money as automatic buy and sell rules. Each chapter shows why, and what you can still use.</p></div>
<ul class="kp"><li>18 of 20 tests lost money after costs.</li><li>The two that did not made about 0.01R per trade, and each lost on its sister market.</li></ul>`},
 {t:"Busted: the sweep + BOS + gap entry", m:6, h:`
<p><b>The claim:</b> wait for price to sweep a high or low, break structure the other way, and leave a gap. Enter when price comes back to the gap. This is the most posted "smart money" entry.</p>
<figure data-real="tb_m1miss"></figure>
<h4>The result</h4>
<figure data-fig="tb_c_M1base"></figure>
<p>After costs it lost money on all four markets. On BTC and ETH it lost heavily: −228.6R and −104.0R. Even before costs, it made almost nothing.</p>
<h4>Why it fails</h4>
<figure data-fig="tb_funnel"></figure>
<ol class="stg"><li><b>The best setups never fill.</b> When the turn is strong, price runs to the target without coming back. You see a winner. Your order never filled.</li><li><b>The ones that fill are weaker.</b> If price came back to your gap, the turn was often not strong.</li><li><b>Targets are too far.</b> On Nifty, only 1 of 53 filled trades reached its target the same day.</li><li><b>Posted charts are picked afterwards.</b> Nobody posts the trade that stopped out.</li></ol>
<div class="rule"><b>Busted</b><p>Followed mechanically, it lost on Nifty, Bank Nifty, BTC and ETH over five years. Changing the target or the timeframe made it worse, not better.</p></div>
<ul class="kp"><li>A chart where price went to the target without you is not a win.</li><li>Ask anyone selling this setup how many of their posted trades actually filled.</li></ul>`},
 {t:"Busted: the previous-day high/low trap", m:6, h:`
<p><b>The claim:</b> when price breaks yesterday's high or low and quickly comes back inside, the break was a trap. Trade back toward the other side of yesterday's range.</p>
<figure data-real="tb_m2short"></figure>
<figure data-real="tb_m2fail"></figure>
<p>Both charts follow the same rules. Only one gets posted.</p>
<h4>The result</h4>
<figure data-fig="tb_c_M2base"></figure>
<h4>Why it fails: costs</h4>
<figure data-fig="tb_costs"></figure>
<p>This is the one idea with a real effect. Before costs, it made money on every market. But the profit per trade is so small that brokerage, taxes and slippage take all of it, and more. Two points on a Nifty trade sounds like nothing. Over 557 trades it decided the result.</p>
<h4>Why it fails: luck of the year</h4>
<figure data-fig="tb_years"></figure>
<p>Someone who tested it only in 2024 would think they found gold. The next year took it all back.</p>
<div class="rule"><b>Busted</b><p>Before costs: positive everywhere. After costs: negative on Nifty, BTC and ETH, and close to zero on Bank Nifty.</p></div>
<ul class="kp"><li>A small edge before costs is not an edge you can trade.</li><li>Any result from one year, or three months, is not evidence.</li></ul>`},
 {t:"Busted: \"price must fill the gap\"", m:4, h:`
<p><b>The claim:</b> a fair value gap is a magnet. Price comes back to fill it, so you can trade toward the gap or from it.</p>
<figure data-fig="l_fvg"></figure>
<h4>The test</h4>
<p>We found every daily fair value gap in five years, and checked how often price came back into it within 20 days. Then we did the same for random zones of the same size, placed just under an ordinary up day.</p>
<figure data-fig="tb_fvg"></figure>
<p>Real gaps were revisited about 80% of the time. So were random zones. On BTC and ETH the random zones were revisited slightly <i>more</i> often.</p>
<h4>Why it fails</h4>
<p>Prices wander up and down. Any area close to the current price gets visited again sooner or later. The gap is not pulling price back; price is simply moving around, and the gap happens to be nearby.</p>
<div class="rule"><b>Busted</b><p>A fair value gap is revisited no more often than any random zone of the same size.</p></div>
<ul class="kp"><li>"80% of gaps get filled" sounds impressive until you see 80% of random zones also get filled.</li><li>Always ask: compared to what?</li></ul>`},
 {t:"Busted: BOS and CHoCH as signals", m:4, h:`
<p><b>The claim:</b> a break of structure confirms the trend, so buy it. A change of character means the trend has turned, so reverse.</p>
<figure data-fig="s_choch"></figure>
<h4>The test</h4>
<p>On daily candles, we marked every swept low, every break of structure and every change of character, then measured the move over the next 5 to 10 days. We compared it with the move after any ordinary day.</p>
<figure data-fig="tb_daily"></figure>
<p>On BTC and ETH, buying after a break of structure did slightly <i>worse</i> than buying on a random day. On Nifty it did slightly better, but the difference is small enough to be luck.</p>
<h4>Why it fails</h4>
<ul><li><b>Everyone sees it.</b> A break of a clean high is on every chart. Anything that obvious is already in the price.</li><li><b>Labels come late.</b> A swing is only confirmed after a few more candles, so the signal arrives after much of the move.</li><li><b>Hindsight.</b> On a past chart you know which break mattered. Live, every break looks the same.</li></ul>
<div class="rule"><b>Busted</b><p>BOS and CHoCH describe what happened. They do not tell you what happens next.</p></div>
<ul class="kp"><li>Use structure to describe the chart, not to predict it.</li><li>No signal in this test beat a random day by more than luck.</li></ul>`},
 {t:"Busted: 5-minute scalping", m:3, h:`
<p><b>The claim:</b> the same setups on a 5-minute chart give more trades and tighter stops, so more profit.</p>
<figure data-fig="tb_tf"></figure>
<h4>Why it fails</h4>
<p>A tighter stop sounds safer, but costs stay the same size. A 2-point cost on a 40-point stop is 5% of your risk. On a 10-point stop it is 20%. You pay that on every trade, win or lose.</p>
<div class="ex"><b>The numbers</b><p>Same rules, 2R target. On 5-minute charts Nifty lost 45.7R over 259 trades, eight times worse than on 15-minute. BTC lost 537R over 988 trades.</p></div>
<div class="rule"><b>Busted</b><p>More trades on a smaller timeframe means more costs, not more profit.</p></div>
<ul class="kp"><li>The smaller the stop, the bigger the share eaten by costs.</li><li>Brokers earn on every trade. Scalping makes them rich first.</li></ul>`},
 {t:"Busted: the famous CPR book", m:4, h:`
<span class="busted">TESTED AND BUSTED</span>
<p><b>The book:</b> <i>Secrets of a Pivot Boss</i> by Frank Ochoa, the source of most CPR courses. We tested its ideas on five years of Nifty, Bank Nifty, BTC and ETH, with costs included.</p>
<h4>Result: the trading setups</h4>
<p>Average profit or loss for every ₹100 risked, after costs, 2022 to 2026:</p>
<div class="tblw"><table class="score"><tr><th>Setup, followed exactly</th><th>Nifty</th><th>Bank Nifty</th><th>BTC</th><th>ETH</th></tr><tr><td>Breakaway gap</td><td class="pos" style="white-space:nowrap">+22</td><td class="neg" style="white-space:nowrap">−21</td><td>–</td><td>–</td></tr><tr><td>Gap fill to CPR (magnet)</td><td class="neg" style="white-space:nowrap">−18</td><td class="neg" style="white-space:nowrap">−50</td><td>–</td><td>–</td></tr><tr><td>Golden pivot zone</td><td class="neg" style="white-space:nowrap">−7</td><td class="neg" style="white-space:nowrap">−13</td><td class="neg" style="white-space:nowrap">−12</td><td class="" style="white-space:nowrap">0</td></tr><tr><td>Camarilla reversal (H3/L3)</td><td class="neg" style="white-space:nowrap">−10</td><td class="neg" style="white-space:nowrap">−6</td><td class="neg" style="white-space:nowrap">−10</td><td class="neg" style="white-space:nowrap">−10</td></tr><tr><td>Camarilla breakout (H4/L4)</td><td class="neg" style="white-space:nowrap">−13</td><td class="neg" style="white-space:nowrap">−11</td><td class="neg" style="white-space:nowrap">−8</td><td class="neg" style="white-space:nowrap">−4</td></tr></table></div>
<p>Breakaway on Nifty made money in 2022–24, then lost in 2025–26. Gap trades are tested on Nifty and Bank Nifty only, because crypto has no opening gap.</p>
<h4>Result: the popular claims</h4>
<ul><li><b>"Price bounces at CPR, R1 and S1."</b> No more often than at random lines: about half the time.</li>
<li><b>"Narrow CPR means a trending day."</b> No. Trend days were as common as on any other day.</li>
<li><b>"Higher value CPR means a bullish day."</b> No. Up days were as common as on any other day.</li>
<li><b>"Reversal candles at a level mean a turn."</b> No. Right about half the time.</li></ul>
<h4>What is true</h4>
<ul><li><b>A narrow CPR means a bigger day than yesterday</b>, about 1.2 to 1.4 times. A wide CPR means a smaller one, about 0.7 times.</li><li><b>R1 or S1 is reached on most days</b> (72% to 86%). R3 or S3 on fewer than 1 day in 5. Useful for targets.</li></ul>
<div class="rule"><b>Busted</b><p>Use the CPR as a map of levels and a guide to day size. Its setups did not make money as buy and sell rules on any of the four markets.</p></div>
<ul class="kp"><li>Tested: Nifty and Bank Nifty from Feb 2022, BTC and ETH from Jan 2022, to Dec 2026. Rules fixed before the test.</li><li>Costs: 0.04% per trade on NSE futures, 0.12% on Binance.</li></ul>`},
 {t:"What survives", m:5, h:`
<p>After all these tests, some things are still true and still useful. They just are not buy and sell signals.</p>
<h4>1. Keep your stop away from obvious levels</h4>
<p>Price does run through obvious highs and lows. After Nifty swept and reclaimed a daily low, it traded below that low again within five days 62% of the time. If your stop sits just under yesterday's low, it is sitting where everyone else's is.</p>
<h4>2. Do not chase a move beyond yesterday's range at the open</h4>
<p>Nifty opened above the previous day's high on 27% of days and below the low on 16%. Some run, some reverse, and the tests found no reliable way to tell which in advance.</p>
<h4>3. Count costs before anything else</h4>
<p>The only idea with a real effect lost it all to costs. Work out your cost per trade as a share of your stop before you start.</p>
<h4>4. Five questions to ask any setup seller</h4>
<ol><li>How many trades, over how many years?</li><li>Are costs included?</li><li>Does it count the trades that never filled?</li><li>Were the rules fixed before the test, or adjusted after?</li><li>Does it work on a second market it was not designed on?</li></ol>
<p>If the answer to any of these is "no" or "I don't know", treat the setup as unproven.</p>
<div class="rule"><b>Our promise</b><p>Every number in this course comes from a test you can check: the code is published on our GitHub. When we test something new, it goes here, whether it passes or fails.</p></div>
<ul class="kp"><li>Learn structure and liquidity to read charts and place stops.</li><li>Do not pay for a "system" built on them without five years of tested results.</li></ul>`}
 ]},
{id:"unlearn", title:"Unlearn the market", level:"Must read", blurb:"RSI, Supertrend, breakouts, moving averages, MACD and Bollinger Bands, tested on five years of Nifty, Bank Nifty, BTC and ETH. What to unlearn, and the one rule to keep.",
 ch:[
 {t:"Why unlearn", m:3, h:`
<span class="busted">UNLEARN THE MARKET</span>
<p>We learned it all: CPR, RSI, Supertrend, volume profile, market structure, liquidity sweeps. We still lost money.</p>
<p>So we tested the most popular tools on five years of real data: Nifty, Bank Nifty, BTC and ETH. This course shows what we found.</p>
<h4>How we tested</h4>
<ul><li><b>Swing trades</b> on daily candles, March 2022 to December 2026.</li><li><b>The textbook rule</b>, written down before the test. Signal at the close, trade at the next open.</li><li><b>Costs included:</b> 0.04% per trade on NSE futures, 0.12% plus funding on Binance.</li><li><b>Two comparisons:</b> buying on random days for the same holding time, and simply buying and holding.</li></ul>
<div class="rule"><b>The point</b><p>If a tool cannot beat random buying, it is not giving you an edge. It is giving you confidence.</p></div>
<ul class="kp"><li>No tool in this course worked on all four markets.</li><li>The one thing that decided survival was the size of each bet. That is the last chapter.</li></ul>`},
 {t:"RSI: buy oversold, sell overbought", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> RSI below 30 means the price has fallen too much and will bounce. Above 70, it will fall.</p>
<p><b>The rule we tested:</b> Buy when RSI(14) rises back above 30. Sell when it drops back below 70.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>4 trades</small></td><td class="pos" style="white-space:nowrap">+14%</td><td class="pos" style="white-space:nowrap">+13%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>7 trades</small></td><td class="pos" style="white-space:nowrap">+54%</td><td class="pos" style="white-space:nowrap">+16%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>8 trades</small></td><td class="pos" style="white-space:nowrap">+44%</td><td class="pos" style="white-space:nowrap">+12%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>7 trades</small></td><td class="neg" style="white-space:nowrap">−37%</td><td class="neg" style="white-space:nowrap">−16%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> It traded only 4 to 8 times in five years, too rarely to tell skill from luck. It did well on Bank Nifty and lost 37% on ETH.</p>
<p><b>Why:</b> Oversold can stay oversold. RSI tells you what already happened, not what comes next.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"Supertrend: buy when it turns green", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> Green Supertrend means an uptrend has started. Buy and ride it.</p>
<p><b>The rule we tested:</b> Buy when Supertrend (10, 3) turns green. Sell when it turns red.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>21 trades</small></td><td class="pos" style="white-space:nowrap">+4%</td><td class="pos" style="white-space:nowrap">+19%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>20 trades</small></td><td class="neg" style="white-space:nowrap">−4%</td><td class="pos" style="white-space:nowrap">+31%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>22 trades</small></td><td class="pos" style="white-space:nowrap">+0%</td><td class="neg" style="white-space:nowrap">−15%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>20 trades</small></td><td class="pos" style="white-space:nowrap">+12%</td><td class="neg" style="white-space:nowrap">−42%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> On Nifty and Bank Nifty it did worse than buying on random days. It won only 30% to 45% of trades. On BTC it made almost nothing in five years.</p>
<p><b>Why:</b> A trend signal arrives after the move has started, and pays for every false start.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"Buy the high, sell the low", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> When price breaks its 20-day high, a new trend begins. Buy the breakout.</p>
<p><b>The rule we tested:</b> Buy when the close beats the highest high of the last 20 days. Sell when it breaks the 20-day low.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>15 trades</small></td><td class="pos" style="white-space:nowrap">+7%</td><td class="pos" style="white-space:nowrap">+20%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>14 trades</small></td><td class="pos" style="white-space:nowrap">+6%</td><td class="pos" style="white-space:nowrap">+34%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>21 trades</small></td><td class="neg" style="white-space:nowrap">−3%</td><td class="pos" style="white-space:nowrap">+1%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>17 trades</small></td><td class="neg" style="white-space:nowrap">−5%</td><td class="neg" style="white-space:nowrap">−33%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> It did worse than random buying on Nifty, Bank Nifty and BTC. About half the breakouts failed.</p>
<p><b>Why:</b> Everyone sees the same high. The breakout is crowded before it starts.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"Moving average crossover", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> When the 20-day average crosses above the 50-day, buy. When it crosses below, sell.</p>
<p><b>The rule we tested:</b> Buy when the 20-day EMA crosses above the 50-day EMA. Sell when it crosses below.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>8 trades</small></td><td class="pos" style="white-space:nowrap">+34%</td><td class="pos" style="white-space:nowrap">+25%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>13 trades</small></td><td class="pos" style="white-space:nowrap">+10%</td><td class="pos" style="white-space:nowrap">+33%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>15 trades</small></td><td class="pos" style="white-space:nowrap">+39%</td><td class="pos" style="white-space:nowrap">+10%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>16 trades</small></td><td class="pos" style="white-space:nowrap">+15%</td><td class="neg" style="white-space:nowrap">−33%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> It beat random buying on Nifty, BTC and ETH, but lost to it on Bank Nifty. Only 8 to 16 trades in five years.</p>
<p><b>Why:</b> A crossover is two lagging lines agreeing late. It can help you stay out of a crash, but it is not a buy signal you can trust.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"MACD crossover", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> MACD crossing above its signal line means momentum has turned up. Buy.</p>
<p><b>The rule we tested:</b> Buy when MACD (12, 26, 9) crosses above the signal line. Sell when it crosses below.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>45 trades</small></td><td class="pos" style="white-space:nowrap">+26%</td><td class="pos" style="white-space:nowrap">+20%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>45 trades</small></td><td class="pos" style="white-space:nowrap">+28%</td><td class="pos" style="white-space:nowrap">+27%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>66 trades</small></td><td class="pos" style="white-space:nowrap">+7%</td><td class="neg" style="white-space:nowrap">−27%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>64 trades</small></td><td class="neg" style="white-space:nowrap">−38%</td><td class="neg" style="white-space:nowrap">−55%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> On Nifty and Bank Nifty it did about the same as random buying. It won only about 1 trade in 3.</p>
<p><b>Why:</b> MACD is built from moving averages, so it lags in the same way, with more signals and more costs.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"Bollinger Bands: buy the lower band", m:3, h:`
<span class="busted">UNLEARN THIS</span>
<p><b>What people believe:</b> A close below the lower band is too far from normal. Buy, and sell back at the middle.</p>
<p><b>The rule we tested:</b> Buy when the close is below the lower band (20, 2). Sell when it gets back to the middle band.</p>
<div class="tblw"><table class="score"><tr><th>Market</th><th>Signals</th><th>Random</th><th>Hold</th></tr><tr><td>Nifty<small>21 trades</small></td><td class="pos" style="white-space:nowrap">+31%</td><td class="pos" style="white-space:nowrap">+8%</td><td class="pos" style="white-space:nowrap">+52%</td></tr><tr><td>Bank Nifty<small>22 trades</small></td><td class="pos" style="white-space:nowrap">+38%</td><td class="pos" style="white-space:nowrap">+13%</td><td class="pos" style="white-space:nowrap">+79%</td></tr><tr><td>BTC<small>29 trades</small></td><td class="pos" style="white-space:nowrap">+4%</td><td class="neg" style="white-space:nowrap">−10%</td><td class="pos" style="white-space:nowrap">+1%</td></tr><tr><td>ETH<small>29 trades</small></td><td class="neg" style="white-space:nowrap">−44%</td><td class="neg" style="white-space:nowrap">−34%</td><td class="neg" style="white-space:nowrap">−52%</td></tr></table></div><p class="mut sm">Five years, after costs. Signals: buying only when the rule says buy. Random: buying on random days and holding for the same number of days. Hold: buying once and keeping it.</p>
<p><b>The fact:</b> This was the best result on Nifty and Bank Nifty: 73% to 81% of trades won. The same rule lost 44% on ETH, where falls kept going.</p>
<p><b>Why:</b> It works while the market keeps bouncing back. When a market trends down, the lower band keeps buying the fall.</p>
<div class="rule"><b>Unlearn</b><p>On Nifty and Bank Nifty, just buying and holding beat this rule.</p></div>`},
 {t:"The only rule that held: bet small", m:3, h:`
<span class="busted">KEEP THIS</span>
<p>Every tool above won some years and lost others. What decided whether a trader survived was not the tool. It was how much they risked on each trade.</p>
<p>We simulated 10,000 traders. Each one wins 40% of trades and makes 1.5 times the loss on a win. That is no real edge, which is what most of the tools above gave. The only difference between them is the bet size.</p>
<div class="tblw"><table class="score"><tr><th>Risk</th><th>Lost half</th><th>After 200 trades</th></tr><tr><td>1%</td><td class="">0%</td><td class="neg" style="white-space:nowrap">−1%</td></tr><tr><td>2%</td><td class="neg">6%</td><td class="neg" style="white-space:nowrap">−6%</td></tr><tr><td>5%</td><td class="neg">55%</td><td class="neg" style="white-space:nowrap">−31%</td></tr><tr><td>10%</td><td class="neg">87%</td><td class="neg" style="white-space:nowrap">−77%</td></tr><tr><td>20%</td><td class="neg">99%</td><td class="neg" style="white-space:nowrap">−100%</td></tr></table></div>
<p><b>The fact:</b> at 1% risk, nobody lost half the account. At 10% risk, 87% did. Same trader, same skill.</p>
<div class="rule"><b>Keep</b><p>Risk 1% of your account or less on any trade. It will not make you rich fast. It keeps you in the game long enough to learn.</p></div>
<ul class="kp"><li>No indicator replaces position size.</li><li>Use the Risk course calculator to turn 1% into a quantity.</li></ul>`}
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
/* Real NSE candles used in figures: [time, open, high, low, close]. */
window.REAL = {"r_virgin":{"name":"Nifty 50","tf":"m15","k":[["2026-12-16T09:15",25791.15,25880.4,25790.75,25812.2],["2026-12-16T09:30",25812.55,25826.9,25736.65,25738.7],["2026-12-16T09:45",25740.2,25756.95,25695.65,25752.85],["2026-12-16T10:00",25752.95,25785.75,25745.25,25748.9],["2026-12-16T10:15",25748.5,25812.2,25746.3,25791.65],["2026-12-16T10:30",25792.05,25819.4,25765.1,25814.3],["2026-12-16T10:45",25815.0,25821.15,25770.45,25773.9],["2026-12-16T11:00",25773.8,25792.1,25766.9,25772.6],["2026-12-16T11:15",25772.7,25794.1,25771.4,25791.15],["2026-12-16T11:30",25792.05,25797.0,25746.4,25781.75],["2026-12-16T11:45",25781.55,25783.7,25735.5,25757.7],["2026-12-16T12:00",25758.1,25769.9,25710.5,25712.95],["2026-12-16T12:15",25713.25,25728.95,25685.35,25690.85],["2026-12-16T12:30",25691.5,25705.3,25662.75,25703.65],["2026-12-16T12:45",25704.15,25706.75,25680.1,25694.2],["2026-12-16T13:00",25694.1,25726.45,25687.55,25723.35],["2026-12-16T13:15",25723.8,25738.15,25714.85,25725.2],["2026-12-16T13:30",25725.7,25726.6,25693.75,25708.5],["2026-12-16T13:45",25708.45,25720.5,25690.7,25691.1],["2026-12-16T14:00",25691.4,25692.75,25652.65,25663.95],["2026-12-16T14:15",25663.7,25695.65,25649.55,25692.05],["2026-12-16T14:30",25691.8,25706.45,25662.1,25663.5],["2026-12-16T14:45",25663.15,25686.75,25657.55,25677.15],["2026-12-16T15:00",25677.0,25691.8,25656.35,25656.35],["2026-12-16T15:15",25656.65,25668.0,25637.0,25652.2],["2026-12-17T09:15",25596.2,25596.2,25503.2,25550.2],["2026-12-17T09:30",25550.25,25555.95,25470.05,25502.85],["2026-12-17T09:45",25503.3,25516.05,25455.9,25473.6],["2026-12-17T10:00",25473.55,25538.2,25461.7,25511.75],["2026-12-17T10:15",25511.85,25566.85,25508.0,25560.4],["2026-12-17T10:30",25560.3,25595.4,25539.15,25593.15],["2026-12-17T10:45",25593.0,25618.5,25573.2,25578.45],["2026-12-17T11:00",25578.4,25587.85,25561.65,25566.15],["2026-12-17T11:15",25566.15,25580.95,25546.9,25558.7],["2026-12-17T11:30",25558.75,25583.25,25551.0,25573.75],["2026-12-17T11:45",25573.85,25627.45,25567.05,25616.4],["2026-12-17T12:00",25616.4,25655.65,25610.75,25630.65],["2026-12-17T12:15",25630.0,25647.7,25618.25,25635.25],["2026-12-17T12:30",25635.3,25644.8,25616.9,25641.65],["2026-12-17T12:45",25641.85,25665.45,25629.3,25643.9],["2026-12-17T13:00",25643.95,25646.75,25591.25,25618.2],["2026-12-17T13:15",25617.55,25627.85,25605.4,25619.15],["2026-12-17T13:30",25619.15,25626.75,25588.95,25623.5],["2026-12-17T13:45",25623.4,25640.5,25598.25,25601.1],["2026-12-17T14:00",25601.15,25659.55,25600.55,25658.3],["2026-12-17T14:15",25658.3,25669.4,25637.55,25664.0],["2026-12-17T14:30",25663.8,25664.0,25636.95,25647.3],["2026-12-17T14:45",25647.25,25653.35,25614.55,25615.6],["2026-12-17T15:00",25615.6,25652.15,25611.8,25641.4],["2026-12-17T15:15",25641.6,25679.65,25623.5,25662.55]],"lines":[[25758.7,25,49,"CPR top","brand"],[25697.37,25,49,"CPR bottom","brand",1],[25575.67,25,49,"S1","mut"],[25484.63,25,49,"S2","mut",1]],"marks":[[25,25624.2,1],[27,25427.9,2],[49,25707.65,3]],"cap":"Nifty 50, 16 and 17 December 2026. The CPR for 17 December (blue lines) was never touched that day."}};
