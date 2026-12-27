(function (P) {
  var bi = P.bi, opt = P.opt, quiz = P.quiz, lesson = P.lesson;
  P.chapters['05'] = {
    title: bi('宏观经济与市场周期', 'Macroeconomics and market cycles'),
    lessons: [
      P.evidence({
        id: '01', title: bi('CPI/PPI：市场看的是预期差', 'CPI/PPI: the market looks at the surprise'),
        scene: bi("物价同比上涨，怎么还会低于预期？", "How can rising prices come in below expectations?"),
        one: bi("CPI 看消费者买东西和服务要付多少钱。PPI 看生产者卖出产品和服务时收到的价格。", "CPI tracks prices paid by consumers for goods and services. PPI tracks selling prices received by producers."),
        example: bi("虚构 CPI 同比前值 2.6%，预期 3.0%，公布 2.8%。", "Illustrative annual CPI: prior 2.6%, forecast 3.0%, actual 2.8%."),
        ask: bi("实际值相对预期差多少？", "How does the actual compare with the forecast?"),
        result: bi("低 0.2 个百分点", "0.2 percentage points below"),
        mistake: bi("高 0.2 个百分点", "0.2 percentage points above"),
        claim: bi("低于预期就会推动币价上涨", "A downside surprise guarantees a crypto rally"),
        source: bi("同口径预期来源与公布时间", "Comparable forecasts and release timestamps"),
        pitfall: bi("别把同比和环比放在一起比。比如 3 月 CPI 同比涨 2%，环比涨 0.3%。前者和去年 3 月比，后者和今年 2 月比。光看这两个数字，不能说涨幅从 2% 降到了 0.3%。想知道同比涨幅有没有放缓，再找 2 月的同比数据。", "A March CPI increase of 2% year over year compares with last March. A 0.3% monthly rise compares with February. These two numbers cannot show a slowdown from 2% to 0.3%. To test whether annual inflation slowed, look up the annual rate for February."),
        method: bi("拿面包来说，超市里你付的钱是消费端的价格，面包厂卖给超市时收到的钱是生产端的价格。这两个价格还隔着运费、店租和利润，变动幅度未必相同。指数会把很多项目合在一起算。", "For bread, think of what you pay at the store and what the bakery receives from the store. Transport, rent and margins stand between them. Each index combines many items."),
        alternate: bi("与预期持平", "In line"),
        proof: bi("2.8 − 3.0 = −0.2。实际比前值高，同时比预期低。价格反应还会受到其他消息影响。", "2.8 − 3.0 = −0.2. Higher than before and lower than expected can both be true. Other news also matters."),
        walk: bi("假设去年同月一篮子东西要 100 元，大家预计今年要 103 元，最后花了 102 元。跟去年比涨了 2%，但大家原来以为会涨 3%。所以「涨价」和「涨得比预想少」可以同时成立。", "A basket cost 100 a year ago. People expected 103 and paid 102. Prices rose 2% year over year, a full percentage point below the 3% forecast."),
        takeaway: bi("读日历时，「前值」是上次公布的读数，「预期」是这次公布前的估计，「实际」是这次公布的结果。算预期差就用实际减预期。同比跟去年同期比，环比跟上一期比，先确认两列比的是同一件事。", "Previous means the last reading, forecast is the estimate for this release, and actual is the new reading. Subtract forecast from actual. Match year-over-year figures with each other and month-over-month figures with each other."),
        concept: [
          bi("厂商的售价涨了 2%，能直接说超市零售价也涨了 2% 吗？", "Producer prices rose 2%. Did retail prices necessarily rise 2% too?"),
          bi("还要看零售端的实际价格", "Check actual retail prices"),
          bi("可以，两者涨幅必然一样", "Yes, both rates must match"),
          bi("可以，零售价一定先涨", "Yes, retail must rise first"),
          bi("零售价还受运输成本和商家定价影响。一个环节的涨幅不能替另一个环节作答。", "Shipping costs and retail margins can change the outcome.")
        ],
        calculationHints: [
          bi("你可能比较了前值。再看一遍题目里「预期」那一列。", "You may have compared with the prior reading. Check the forecast column."),
          bi("两列数字完全相同才叫持平。再对照小数点后一位。", "A match requires equal readings. Compare the first decimal places.")
        ],
        conceptHints: [
          bi("生产和零售之间还有哪些费用可能变化？", "Which costs can change between production and retail?"),
          bi("这条数据只给了厂商的变化，有没有交代超市改价的时间？", "Is the timing of the store’s price change in the data?")
        ],
        sourceWhy: bi("先确认预期也是同比，而且在实际数字公布前就已经记录下来，两个数才好比较。", "Check that the forecast also covers a year and was recorded before the release."),
        claimWhy: bi("这组数字只告诉你物价涨幅比预期小。要知道币价后来怎么走，还得看公布后的成交记录。", "These figures show a smaller price increase than expected. You need later trades to see how crypto prices responded."),
        sourceChecks: [
          [bi("上个月的环比数据", "Last month’s monthly change"), bi("一个和上个月比，一个和去年同期比。先对齐比较的时间段。", "Monthly and annual readings have different comparison periods.")],
          [bi("公布后的币价走势", "Crypto price after release"), bi("价格走势记录了市场反应，能还原公布前大家估计的数字吗？", "A reaction chart cannot reconstruct the original forecast.")]
        ],
        claimChecks: [
          [bi("本次同比涨幅高于前值", "The annual rate rose from the prior reading"), bi("拿实际值和上次的读数对照，可以核实这句话。", "You can verify this by comparing the actual and prior readings.")],
          [bi("公布的同比涨幅低于预期", "Annual inflation came in below forecast"), bi("预期和公布值都写在题里。这是可以直接比较的两个数字。", "Both forecast and actual are available to compare.")]
        ],
      }),
      P.evidence({
        id: '02', title: bi('利率：降息不是上涨按钮', 'Rates: a cut is not an up button'),
        scene: bi("降息已经写进预期，公布后还要看什么？", "What matters after an expected rate cut?"),
        one: bi("利率可以理解为借钱的成本。央行调整政策利率，会影响银行和市场的资金成本，传到不同贷款上需要时间。", "Interest is the cost of borrowing. A central bank’s policy rate influences funding costs. Changes may reach individual loans at different times."),
        example: bi("政策利率从 4.50% 调至 4.25%，此前预期下调 25 个基点。", "The rate moves from 4.50% to 4.25%. A 25 basis point cut was expected."),
        ask: bi("本次决议相对预期如何？", "How did this compare to expectations?"),
        result: bi("符合预期", "In line"),
        mistake: bi("比预期多降 25 个基点", "25 bp more than expected"),
        claim: bi("年底还会再降两次", "Two more cuts will follow"),
        source: bi("声明原文和未来路径的变化", "Statement and revisions to projections"),
        pitfall: bi("用单次降息推断全年决策", "Extrapolate a whole year from one cut"),
        method: bi("假设借 1 万元一年，按单利算，年利率从 5% 降到 4.75%，利息从 500 元变成 475 元。利率少了 0.25 个百分点，也就是 25 个基点。100 个基点等于 1 个百分点。", "For a one-year loan of 10,000 at simple interest, cutting the rate from 5% to 4.75% reduces interest from 500 to 475. That cut is 0.25 percentage points, or 25 basis points. There are 100 basis points in one percentage point."),
        alternate: bi("没有降息", "No cut"),
        proof: bi("本次降幅为 25 个基点。未来路径仍取决于后续条件，不能从本次数字读出全年结论。", "The cut is 25 bp. The decision does not specify the full future path."),
        walk: bi("大家原来估计会降 50 个基点，最后只降了 25 个。利率确实降了，但借钱没有大家想的那么便宜。有人可能早就按更大的降幅做了打算，消息出来后就要重新估算。", "Imagine people had expected a cut of 50 basis points but got only 25. Borrowing became cheaper, but by less than anticipated. Plans based on the larger cut may need updating."),
        takeaway: bi("所以先看本次到底变了多少，再看比大家预想多还是少。最后读声明有没有提到下一步要看哪些数据。即使这次降息，也不能据此推算币价或下一次会议的决定。", "Compare the actual cut with the forecast. Then check which data the statement says will matter next. One decision cannot predict either crypto prices or the next decision."),
        concept: [
          bi("预期降 50 个基点，实际降 25 个，怎么描述？", "A cut of 50 bp was expected and 25 bp delivered. What happened?"),
          bi("降了，但比预期少", "A smaller cut than expected"),
          bi("没有降息", "No cut"),
          bi("比预期多降了 25 个基点", "A cut 25 bp larger than expected"),
          bi("先确认方向，再比较降幅。25 比 50 少 25 个基点。", "The rate fell, but the cut was 25 bp smaller than expected.")
        ],
        calculationHints: [
          bi("先算本次降了几个基点，再减去市场原来预计的降幅。", "Work out the cut first, then subtract the size of the expected cut."),
          bi("起点和终点不一样。别把「没有意外」当成「没有变化」。", "The endpoints differ. An unsurprising decision can still change the rate.")
        ],
        conceptHints: [
          bi("题里已经给了实际降幅。试着分开看「降没降」和「降得够不够多」。", "Separate whether there was a cut from whether it met expectations."),
          bi("比较大小时，把预期和实际两列的位置再核对一下。", "Double-check which cut was expected and which was delivered.")
        ],
        sourceWhy: bi("决定写的是这次降多少。想看下一次有没有线索，得读声明里谈到未来的那部分。", "The decision gives the size of this cut. Look at the outlook in the statement for clues about the next one."),
        claimWhy: bi("只公布了这次降息的幅度。年底前还会降几次，题里没说。", "The announcement gives the size of this cut. It says nothing about how many more will follow this year."),
        sourceChecks: [
          [bi("上一次会议的利率", "The previous policy rate"), bi("上期利率可以作起点，却没有本次决定和最新表态。", "That gives a starting point but omits the decision and new guidance.")],
          [bi("当天的股票涨幅", "The day’s stock gains"), bi("股价会受其他消息影响，不能代替决策者自己的表述。", "Other headlines can move stocks. Prices do not document the decision.")]
        ],
        claimChecks: [
          [bi("政策利率下调了", "The policy rate fell"), bi("比较决议前后的利率，就能看出方向。", "The before and after rates establish direction.")],
          [bi("本次降幅在预期之内", "The cut matched expectations"), bi("把两次利率之差换成基点，可以和预期直接对照。", "Convert the difference to basis points and compare it with the forecast.")]
        ],
      }),
      P.evidence({
        id: '03', title: bi('DXY 与美债：相关不是因果', 'DXY and Treasuries: correlation is not causation'),
        scene: bi("美元指数和美债收益率同时走高，意味着什么？", "What does a simultaneous rise in the dollar index and yields show?"),
        one: bi("DXY 是美元指数，用来观察美元相对一组其他货币的强弱。十年期美债收益率反映市场按当前价格买入这类债券时对应的年化收益率。", "DXY tracks the US dollar against a basket of currencies. The ten-year Treasury yield is the annualized yield implied by the market price of that debt."),
        example: bi("同一天美元指数从 101 到 102，十年期美债收益率从 4.00% 到 4.10%，BTC 报价下跌。", "In one day the index goes from 101 to 102, the ten-year yield from 4.00% to 4.10%, and BTC falls."),
        ask: bi("收益率变动多少？", "How much did the yield move?"),
        result: bi("上升 10 个基点", "Up 10 bp"),
        mistake: bi("上升 1 个基点", "Up 1 bp"),
        claim: bi("美元是这次下跌的唯一原因", "The dollar alone caused the fall"),
        sourceQuestion: bi("要检验美元走强是否总伴随 BTC 下跌，还需要哪些证据？", "What evidence would test whether BTC always falls when the dollar strengthens?"),
        source: bi("更长样本、重叠事件与反例", "Longer samples, concurrent news and counterexamples"),
        pitfall: bi("同一天发生的事，谁先谁后很重要。假如 BTC 上午已经下跌，美元下午才走强，下午的变化就解释不了上午那一跌。写复盘时，先把两张图调到同一时区，标出转折时间，再看当时还发生了什么。", "Timing matters. If BTC fell in the morning and the dollar strengthened in the afternoon, the later move cannot explain the earlier fall. Align both charts to the same time zone, mark the turning points and check what else happened then."),
        method: bi("美元指数从 100 到 101，叫涨了 1 个指数点。收益率从 3.50% 到 3.70%，叫涨了 0.20 个百分点，也就是 20 个基点。名字里都有「点」，单位却不同。", "DXY moving from 100 to 101 is a gain of one index point. A yield moving from 3.50% to 3.70% rises 0.20 percentage points, or 20 basis points. The units differ."),
        alternate: bi("上升 100 个基点", "Up 100 bp"),
        proof: bi("0.10 个百分点等于 10 个基点。三项数据描述同一时段，没有排除其他因素。", "0.10 percentage points equals 10 bp. The observations do not rule out other drivers."),
        walk: bi("为什么看这两个数字？如果债券能提供更高的收益，一些人会重新比较持有其他资产是否值得。美元同时走强，也可能和同一条利率消息有关。", "A higher bond yield can change how investors compare other assets. The dollar may also respond to the very same rate news."),
        takeaway: bi("比如上午美元上涨，下午某交易平台暂停提现，随后 BTC 下跌。只看当天的收盘价会把两件事混在一起。把时间排好，再找美元上涨而 BTC 也上涨的日子，看看原来的解释是否还站得住。", "Suppose the dollar rises in the morning, an exchange pauses withdrawals in the afternoon and BTC falls later. Daily closes hide the sequence. Look for days when both the dollar and BTC rose to test your explanation."),
        concept: [
          bi("哪条记录最能反驳「美元涨，BTC 就一定跌」？", "Which observation refutes “BTC always falls when the dollar rises”?"),
          bi("同一时段两者一起涨", "Both rise over the same period"),
          bi("美元涨而 BTC 跌", "The dollar rises and BTC falls"),
          bi("只有美元的收盘数据", "Only a dollar closing price"),
          bi("要反驳「一定」，找到同一时段里的一个反例就够了。", "A single comparable counterexample refutes an absolute rule.")
        ],
        calculationHints: [
          bi("再数一遍小数位。1 个基点只占 0.01 个百分点。", "Count the decimal places again. One basis point is 0.01 percentage points."),
          bi("100 个基点是整整 1 个百分点。题里的收益率变动有这么大吗？", "One hundred basis points is a full percentage point. Was the move that large?")
        ],
        conceptHints: [
          bi("这种情况和原说法一致。反例要让原来的断言不成立。", "That fits the claim. Look for an observation that contradicts it."),
          bi("你只知道其中一个市场的表现，另一个市场当时怎样？", "You only have one side. What happened in the other market?")
        ],
        sourceWhy: bi("找几天美元也走强的时候，看看 BTC 有没有反而上涨，再查当天还出了什么消息。", "Look for days when the dollar strengthened and BTC rose too. Check what other news broke on those days."),
        claimWhy: bi("这一天美债收益率也变了。只看当天的涨跌，没法把其他可能的原因都排除。", "Treasury yields also moved that day. One day of prices cannot rule out other explanations."),
        sourceChecks: [
          [bi("只截取当天两张收盘图", "Only two closing charts"), bi("收盘图看得出当天方向，看不出消息和价格变化的先后。", "Closing charts leave out the order of events.")],
          [bi("只挑美元涨、BTC 跌的日子", "Only days with a rising dollar and falling BTC"), bi("筛选条件已经把可能推翻猜想的日子排除了。", "This selection excludes potentially conflicting observations.")]
        ],
        claimChecks: [
          [bi("美元指数上涨了 1 个指数点", "DXY rose one index point"), bi("两个指数读数都在题里，直接相减就能查到。", "Subtract the two index readings to check this.")],
          [bi("美债收益率和美元指数同日上涨", "Yields and DXY rose on the same day"), bi("题里给了两个指标各自的变化方向。先区分「同时发生」和「为什么发生」。", "Both directions are recorded. Separate timing from cause.")]
        ],
      }),
      P.evidence({
        id: '04', title: bi('BTC 减半：减的是新币补贴', 'The BTC halving: what is cut is the new-coin subsidy'),
        scene: bi("比特币减半，谁的数量变了？", "What changes at a Bitcoin halving?"),
        one: bi("矿工每打包一个有效区块，可以获得协议新发的 BTC，还能收到区块内交易支付的手续费。新发的这一部分叫区块补贴。", "Miners can earn newly issued BTC for a valid block plus fees from its transactions. The newly issued part is the block subsidy."),
        example: bi("以补贴从 6.25 BTC 变成 3.125 BTC 为例。某地址原有 1 BTC，期间没有收支。", "The subsidy changes from 6.25 to 3.125 BTC. An address has 1 BTC and no transactions."),
        ask: bi("这个地址还有多少？", "What remains at this address?"),
        result: bi("1 BTC", "1 BTC"),
        mistake: bi("0.5 BTC", "0.5 BTC"),
        claim: bi("币价会在减半当天见顶", "The price will peak on halving day"),
        source: bi("区块高度、补贴和交易费明细", "Block height, subsidy and fee records"),
        pitfall: bi("把补贴等同矿工全部收入", "Equate subsidy with total miner revenue"),
        method: bi("想象一张矿工收入单，第一行是新发的币，第二行是用户付的手续费。比特币每过 21 万个区块，协议把第一行的补贴减半。通常约四年一次，具体时间取决于出块速度。", "Picture a miner’s statement with two lines, new issuance and fees. The protocol halves the first line every 210,000 blocks, roughly four years. The precise date depends on block production."),
        alternate: bi("3.125 BTC", "3.125 BTC"),
        proof: bi("每块新增补贴减半，既有余额不变。供给规则没有包含未来市场需求。", "New subsidy halves. Existing balances stay unchanged. Demand is not encoded in that rule."),
        walk: bi("假设前后两个区块的手续费都是 0.25 BTC。补贴从 6.25 降到 3.125 BTC，加上手续费，矿工分别收到 6.50 和 3.375 BTC。补贴减了一半，总收入却没有刚好减半。", "Suppose both blocks pay 0.25 BTC in fees. A subsidy drop from 6.25 to 3.125 BTC changes total rewards from 6.50 to 3.375 BTC. Total rewards did not fall by exactly half."),
        takeaway: bi("减半改变的是新币出现的速度。你钱包里已经有的 BTC 不会被扣走。买家愿意付多少钱，还得看当时的需求和市场预期。", "Halving slows the creation of new coins. It leaves existing balances alone. What buyers will pay still depends on demand and expectations."),
        concept: [
          bi("哪一项由协议按区块高度减半？", "Which amount halves at the scheduled block height?"),
          bi("每个区块的新币补贴", "New subsidy per block"),
          bi("用户支付的手续费", "Fees paid by users"),
          bi("已经流通的 BTC 总量", "Existing supply"),
          bi("矿工拿到的手续费取决于区块里的交易，已经发行的币不会因此消失。", "Fees depend on the block’s transactions. Previously issued coins remain.")
        ],
        calculationHints: [
          bi("想一想，减半规则改的是哪一行记录？钱包有没有转出？", "Which ledger entry does the rule change? Was there an outgoing payment?"),
          bi("你选的是矿工每块拿到的补贴。题目问的是另一个地址里的余额。", "That is a block subsidy. The question asks about a separate address.")
        ],
        conceptHints: [
          bi("手续费由区块里的交易贡献。再看看协议改变的是哪部分。", "Fees come from transactions. Which component follows the issuance schedule?"),
          bi("已经发行的币如果减少，原有地址里会发生什么？课里的例子有这种变化吗？", "Would existing balances change under that rule? Check the example.")
        ],
        sourceWhy: bi("找到减半前后的区块，把每个区块的补贴和手续费分开看，就知道哪一项变少了。", "Compare subsidy and fees separately in blocks on either side of the halving to see which part changed."),
        claimWhy: bi("区块记录能告诉你新发了多少币。想知道哪天价格最高，还得比较前后多天的成交价。", "Blocks tell you how many coins were issued. Finding a price peak requires comparing trades across days."),
        sourceChecks: [
          [bi("只看矿工收到的总金额", "Only the total miner reward"), bi("总额里有两部分。手续费变化也能改变它。", "The total combines two components and fees can vary.")],
          [bi("只看减半前后的 BTC 价格", "BTC prices around the halving"), bi("价格图里没有每个区块新发多少币的记录。", "A price chart does not record issuance per block.")]
        ],
        claimChecks: [
          [bi("这个地址期间没有收支", "The address had no transfers"), bi("这是练习事先给出的条件。看看哪个说法需要未来的数据。", "This is a stated assumption. Look for a claim requiring future data.")],
          [bi("新补贴是之前的一半", "The new subsidy is half the old one"), bi("把新旧两笔补贴放在一起，能直接算出这个比例。", "The ratio follows from the two subsidy amounts.")]
        ],
      }),
      P.evidence({
        id: '05', title: bi('宏观事件日历：先计划再看结果', 'A macro calendar: plan before the result'),
        scene: bi("同一条数据，为什么日历差了一天？", "Why can two calendars show different dates?"),
        one: bi("同一场发布会，纽约人周三下午看，吉隆坡的你可能得周四凌晨看。先确认日历显示的是哪里的时间。", "One release can fall on Wednesday afternoon in New York and Thursday morning in Kuala Lumpur. Check which time zone the calendar displays."),
        example: bi("假设纽约当日为 UTC−5，周三 14:00 公布一项虚构决议。", "Assume New York is UTC−5. A fictional release occurs Wednesday at 14:00 there."),
        ask: bi("换成吉隆坡时间是？", "What time is that in Kuala Lumpur?"),
        result: bi("周四 03:00", "Thursday 03:00"),
        mistake: bi("周三 03:00", "Wednesday 03:00"),
        claim: bi("公布后的第一笔成交代表全天趋势", "The first trade predicts the day"),
        source: bi("官方日历与当日的 UTC 偏移", "Official calendar and date-specific offset"),
        pitfall: bi("全年套用固定时差", "Apply one offset all year"),
        method: bi("日历上的 ET 代表美国东部时间。纽约冬季通常比吉隆坡慢 13 小时，夏令时期间通常慢 12 小时。吉隆坡和北京都用 UTC+8。", "ET means US Eastern Time. New York usually trails Kuala Lumpur by 13 hours in winter and 12 during daylight saving. Kuala Lumpur and Beijing both use UTC+8."),
        alternate: bi("周四 02:00", "Thursday 02:00"),
        proof: bi("两个时区相差 13 小时，14 + 13 = 27，跨到次日。真实日程应查看主办方最新通知。", "Add 13 hours. Hour 27 is 03:00 the following day. Check the official calendar for actual events."),
        walk: bi("拿纽约下午两点试一试。选一月，吉隆坡是次日凌晨三点。换到七月，吉隆坡就变成次日凌晨两点。日期相差一天，但两边说的是同一次发布。", "Try 2 pm in New York. In January it is 3 am the next day in Kuala Lumpur. In July it is 2 am the next day. The two local dates refer to the same event."),
        takeaway: bi("如果日历已经自动切换到你所在的时区，直接用它显示的时间。再加一次时差，就会错过发布。下方日期是练习用的，实际时间以发布机构的日历为准。", "If the calendar already shows your time zone, use that time directly. The dates below are practice examples. Check the publisher’s calendar for actual release times."),
        converter: true,
        concept: [
          bi("网页已经写着「吉隆坡时间 21:30」。人在吉隆坡还要再换算吗？", "A page already says “21:30 Kuala Lumpur time”. What time should a reader in Kuala Lumpur note?"),
          bi("不用，按当晚 21:30 记", "21:30 as shown"),
          bi("再加 13 小时", "Add 13 hours"),
          bi("再减 12 小时", "Subtract 12 hours"),
          bi("页面已完成换算。只有来源时间仍是外地时间时，才需要再换算。", "The calendar has already converted the time.")
        ],
        calculationHints: [
          bi("小时算完后检查有没有越过午夜。", "After adding the hours, check whether you crossed midnight."),
          bi("你可能用了夏季的时差。题目指定纽约当天采用哪个 UTC 偏移？", "Did you use the summer offset? Check the offset specified for this date.")
        ],
        conceptHints: [
          bi("先看网页显示的城市。这个时间有没有已经换算过？", "Check the displayed city. Has conversion already happened?"),
          bi("减去时差会把你带回另一个地区。你想记的是哪座城市的时间？", "Subtracting moves you to another region. Which city do you need?")
        ],
        sourceWhy: bi("先查主办方写的当地时间，再查当天当地比 UTC 快或慢几小时。换个季节，时差可能就变了。", "Check the local time on the official calendar and the UTC offset on that date. The offset may change with the season."),
        claimWhy: bi("日历只告诉你什么时候公布消息。即使知道第一笔成交价，也还没看到后面一整天的交易。", "A calendar gives you the release time. Even the first trade tells you nothing about the rest of the day."),
        sourceChecks: [
          [bi("去年同一事件的截图", "Last year’s screenshot"), bi("日期可能不同，夏令时状态也可能变化。", "The date and daylight saving status may differ.")],
          [bi("现在两地的时差", "The difference right now"), bi("活动发生在另一天。今天的时差到那天还适用吗？", "Does today’s offset apply on the event date?")]
        ],
        claimChecks: [
          [bi("纽约当地周三下午公布", "The New York release is on Wednesday afternoon"), bi("原始公告已经给了当地日期和时刻。", "The local day and time are given in the example.")],
          [bi("吉隆坡当天采用 UTC+8", "Kuala Lumpur uses UTC+8 on that date"), bi("时区规则可以查证，不用观察市场表现。", "This can be checked from time-zone rules.")]
        ],
      })
    ]
  };
})(window.STAR_PACK);
