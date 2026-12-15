(function (P) {
  var bi = P.bi, opt = P.opt, quiz = P.quiz, lesson = P.lesson;
  P.chapters['04'] = {
    title: bi('合约与市场微观结构', 'Contracts and market microstructure'),
    lessons: [
      lesson({
        id: '01',
        title: bi('现货与永续：持币和持仓不是一回事', 'Spot and perpetual: holding coins is not holding a position'),
        scene: bi('开了 10 倍永续，是不是就等于拿着那些币？', 'You opened a 10x perpetual. Does that mean you hold those coins?'),
        one: bi('永续合约是保证金上的多空仓位，不是钱包里的币。杠杆放大的是盈亏相对保证金的比例。', 'A perpetual is a long or short position on margin, not coins in a wallet. Leverage scales profit and loss relative to margin.'),
        explain: bi('现货买入后，币在你的账户里。\n永续做多或做空，结算的是价格差，不自动变成持币。\n线性 USDT 本位、不计费用时，未实现盈亏=数量×(标记价−进场价)，空单符号相反。\n保证金大约是名义金额除以杠杆。', 'After a spot buy, the coins are in your account.\nA perpetual long or short settles the price difference. It does not automatically become coins you hold.\nFor a linear USDT-margined contract with no fees, unrealized PnL=quantity×(mark−entry). A short flips the sign.\nMargin is about the notional divided by the leverage.'),
        example: bi('数量 10，进场 100，名义金额=1000。\n10 倍保证金约等于 100。\n标记价 101，多单未实现盈亏=+10。\n标记价 99，则为 −10。', 'Quantity 10, entry 100, notional=1000.\nMargin at 10x is about 100.\nMark 101, long unrealized PnL=+10.\nMark 99, it is −10.'),
        pitfalls: [bi('把永续仓位当成已经持有币', 'Treating a perpetual position as coins you already hold'), bi('把杠杆当成稳赚开关', 'Treating leverage as a switch that guarantees profit')],
        practice: bi('用数量 10 和价格差 1，算出盈亏绝对值是 10。', 'Use quantity 10 and a price difference of 1 to get an absolute PnL of 10.'),
        check: { ask: bi('数量 10、进场 100，标记价到 99。多单大约盈亏多少？', 'Quantity 10, entry 100, and the mark falls to 99. About how much is the long’s profit or loss?'), options: [opt('A', '−10', '−10'), opt('B', '+10', '+10'), opt('C', '0', '0'), opt('D', '−100', '−100')], answer: 'A', miss: bi('价格少了 1，数量是 10，多单大约亏 10。+10 是涨到 101 的时候。', 'Price is lower by 1 and the quantity is 10, so the long is down about 10. Plus 10 is when the mark rises to 101.') },
        quizzes: [
          quiz('数量 10、进场 100、10 倍，保证金约为？', 'Quantity 10, entry 100, 10x. About what is the margin?', [opt('A', '1000', '1000'), opt('B', '100', '100'), opt('C', '10', '10'), opt('D', '200', '200')], 'B', {A: ['1000 是名义金额，不是保证金。', '1000 is the notional, not the margin.'], B: ['10 个、每个 100，名义是 1000。10 倍时保证金大约是 100。', '10 units at 100 each make a notional of 1000. At 10x the margin is about 100.'], C: ['10 是数量，不是保证金。', '10 is the quantity, not the margin.'], D: ['200 不是 1000 的十分之一，也不是数量。', '200 is not one tenth of 1000, and it is not the quantity.']}),
          quiz('永续持仓等于持有这些币吗？', 'Does a perpetual position equal holding those coins?', [opt('A', '等于', 'Yes'), opt('B', '做空时等于', 'Yes when short'), opt('C', '不是', 'No'), opt('D', '只有盈利时等于', 'Only while it is in profit')], 'C', {A: ['永续结算价格差，币并不因此进钱包。', 'A perpetual settles a price difference. The coins do not enter the wallet because of that.'], B: ['做空更不是持有币，方向还是空的。', 'A short is even less “holding the coins.” The direction is short.'], C: ['持仓和持币是两本账。', 'A position and coins held are two different balances.'], D: ['盈亏只改变合约权益，盈利也不会自动交付标的币。', 'A profitable contract does not automatically deliver the underlying asset.']}),
          quiz('杠杆保证盈利吗？', 'Does leverage guarantee a profit?', [opt('A', '保证', 'Yes'), opt('B', '10 倍以上才保证', 'Only above 10x'), opt('C', '方向对了就保证', 'Yes, if the direction is right'), opt('D', '否', 'No')], 'D', {A: ['杠杆同时放大亏损。标记价向反方向走，盈亏就是负的。', 'Leverage also magnifies losses. If the mark moves against you, PnL is negative.'], B: ['更高杠杆不会把方向变成保证。', 'Higher leverage does not turn direction into a guarantee.'], C: ['方向判断还要和费用、持仓路径及清算风险一起看。', 'Fees, price path and liquidation can still change the outcome.'], D: ['例子里标记价 99，多单就是 −10。', 'In the example, mark 99 makes the long −10.']})
        ],
        study: { kind: 'perpcalc', rows: [bi('名义金额 10×100=1000。10 倍保证金约 100。', 'Notional 10×100=1000. Margin at 10x is about 100.'), bi('标记价 101，多单 +10。标记价 99，多单 −10。', 'Mark 101, long +10. Mark 99, long −10.')] }
      }),
      lesson({
        id: '02',
        title: bi('强平：不只是 100 除以杠杆', 'Liquidation: it is not just 100 divided by leverage'),
        scene: bi('10 倍是不是跌 10% 就一定强平？', 'At 10x, does a 10% drop always liquidate you?'),
        one: bi('强平不能只拿 100 去除以杠杆，还要看维持保证金、标记价，以及是逐仓还是全仓。', 'Liquidation is not just dividing 100 by the leverage, because it also depends on maintenance margin, the mark, and whether the margin is isolated or cross.'),
        explain: bi('杠杆越高，价格不用走太远，仓位就可能被强平。\n做多时，价格要往下跌到那条线。\n做空时，价格要往上涨到那条线。\n下面可以改方向、进场价、杠杆和数量，看粗估强平价，以及价格大约要走多远。\n这只是教学粗估，不是某一家交易所的真实强平价。\n逐仓大致只用这一笔保证金。\n全仓还会动用账户里别的余额，所以到强平的距离可以差一截。\n标记价和最新成交价不同时，触发也可以不一样。', 'The higher the leverage, the less price has to move before the position can be liquidated.\nFor a long, price has to fall to that line.\nFor a short, price has to rise to that line.\nBelow, you can change the direction, entry, leverage, and quantity, and see the rough liquidation price and about how far price has to move.\nThis is only a teaching estimate, not one exchange’s real liquidation price.\nIsolated margin mostly uses just this position’s margin.\nCross margin can also use other balances in the account, so the distance to liquidation can differ.\nWhen the mark and the last trade differ, the trigger can differ too.'),
        example: bi('进场 100、数量 10、10 倍时，做多的粗估强平价大约在 90.5。\n不是刚好从 100 跌掉 10。\n同一笔换成做空，粗估要涨到大约 109.5。', 'At entry 100, quantity 10, and 10x, the rough liquidation price for a long is about 90.5.\nIt is not a drop of exactly 10 from 100.\nThe same position as a short has to rise to about 109.5.'),
        pitfalls: [bi('用 100 除以杠杆当作唯一的强平距离', 'Using 100 divided by the leverage as the only liquidation distance'), bi('用最新价代替标记价', 'Using the last price in place of the mark')],
        practice: bi('在图上把方向改成做空，进场保持 100、杠杆保持 10，看强平价是在进场价上面还是下面。', 'On the figure, switch the direction to short, keep entry 100 and leverage 10, and see whether the liquidation price is above or below the entry.'),
        check: { ask: bi('同一笔仓位做多时，粗估强平价在进场价的哪一边？', 'For the same position held long, which side of the entry is the rough liquidation price on?'), options: [opt('A', '在上面，价格要涨到那条线', 'Above, price has to rise to the line'), opt('B', '就贴着进场价', 'Right on the entry'), opt('C', '和做空在同一边', 'On the same side as a short'), opt('D', '在下面，价格要跌到那条线', 'Below, price has to fall to the line')], answer: 'D', miss: bi('做多时价格要往下跌到那条线。做空才是往上涨。', 'For a long, price has to fall to that line. A short is the one that rises to it.') },
        quizzes: [
          quiz('只用杠杆倍数就能得到强平价吗？', 'Can leverage alone give the liquidation price?', [opt('A', '否', 'No'), opt('B', '能', 'Yes'), opt('C', '整数杠杆能', 'Yes for whole-number leverage'), opt('D', '只看标记价就能', 'Yes, from the mark price alone')], 'A', {A: ['粗估还要看维持保证金，不是单独拿杠杆去除。', 'The estimate still looks at maintenance margin, not leverage alone.'], B: ['只拿 100 去除以杠杆，得到的只是一个很粗的距离，不是强平价。', 'Dividing 100 by the leverage only gives a rough distance, not the liquidation price.'], C: ['杠杆是整数，也同样少了维持保证金。', 'A whole-number leverage is still missing maintenance margin.'], D: ['只看标记价，还不知道进场价和杠杆，算不出那条线。', 'The mark alone, without the entry and the leverage, does not give the line.']}),
          quiz('标记价和最新成交价不同，会影响触发吗？', 'If the mark and the last price differ, can that change the trigger?', [opt('A', '不会', 'No'), opt('B', '会', 'Yes'), opt('C', '只影响现货', 'Only spot'), opt('D', '只影响资金费', 'It only affects funding')], 'B', {A: ['两个价格不同，比较的对象就不同。', 'If the two prices differ, the thing being compared differs.'], B: ['强平看的是合约规则里的标记价，不是必然等于最后一笔成交。', 'Liquidation uses the mark in the contract rules. It is not necessarily the last trade.'], C: ['这是合约仓位的问题，不是现货持币。', 'This is a contract position, not spot coins.'], D: ['要先确认触发规则引用哪种价格，两种价格可能先后跨过阈值。', 'Check the specified trigger reference. The two prices may cross at different times.']}),
          quiz('开多价格 100，用 10 倍杠杆（逐仓），价格大概跌到多少会被强平？', 'You go long at 100 with 10x leverage, isolated. About what price does it fall to before it is liquidated?', [opt('A', '50', '50'), opt('B', '99', '99'), opt('C', '90', '90'), opt('D', '0', '0')], 'C', {A: ['50 是跌掉一半，10 倍不用跌这么多。', '50 is a fall of half, and at 10x it does not have to fall that far.'], B: ['99 只跌了 1，10 倍时大约要跌一成。', '99 is a fall of only 1, and at 10x it is about a tenth.'], C: ['10 倍逐仓，价格大约跌一成，到 90 附近就会被强平。', 'At 10x isolated, price falls about a tenth, to around 90, and then it is liquidated.'], D: ['不用跌到 0，大约到 90 附近就会被强平。', 'It does not have to fall to 0, and around 90 is enough for a liquidation.']})
        ],
        study: { kind: 'liq' }
      }),
      lesson({
        id: '03',
        title: bi('资金费率：谁付给谁', 'Funding: who pays whom'),
        scene: bi('费率为正的时候，是多头付钱还是空头付钱？', 'When the funding rate is positive, do longs pay or shorts pay?'),
        one: bi('资金费用来把永续拉回现货附近：永续更贵、多头更挤时多头付给空头，永续更便宜、空头更挤时方向反过来。', 'Funding pulls the perpetual back toward spot: when the perpetual is richer and longs are crowded, longs pay shorts, and when it is cheaper and shorts are crowded, the direction reverses.'),
        explain: bi('本课费用大约是名义金额乘上这一期的费率。\n费率为正：多头支付，空头收取。\n费率为负：方向反过来。\n费率为 0：这一期教学模型里不支付。\n下一期的费率可以不同。\n资金费用来把永续价格拉回现货价附近。\n永续比现货贵、做多的人更挤时，费率通常为正，多头付给空头。\n永续比现货便宜、做空的人更挤时，费率通常为负，空头付给多头。\n付钱的是更挤的那一边。', 'In this lesson the fee is about the notional times that period’s rate.\nA positive rate: longs pay and shorts receive.\nA negative rate: the direction reverses.\nA zero rate: this teaching model pays nothing that period.\nThe next period’s rate can be different.\nFunding pulls the perpetual price back toward the spot price.\nWhen the perpetual is richer than spot and longs are more crowded, the rate is usually positive, and longs pay shorts.\nWhen the perpetual is cheaper than spot and shorts are more crowded, the rate is usually negative, and shorts pay longs.\nThe more crowded side is the one that pays.'),
        example: bi('名义金额 2000，这一期费率是正的 0.01%。\n费用大约是 0.2 USDT。\n后面两期如果是负的 0.02% 和 0，要各自再算一次，不能用第一期代替。', 'The notional is 2000, and this period’s rate is a positive 0.01%.\nThe fee is about 0.2 USDT.\nIf the next two periods are a negative 0.02% and zero, each one is counted again, and the first period does not stand in for them.'),
        pitfalls: [bi('把正费率理解成空头付给多头', 'Reading a positive rate as shorts paying longs'), bi('把某一期费率当成永远不变', 'Treating one period’s rate as permanent')],
        practice: bi('算 2000×0.01% ，确认是 0.2。', 'Compute 2000×0.01% and confirm it is 0.2.'),
        check: { ask: bi('资金费主要是为了什么？', 'What is funding mainly for?'), options: [opt('A', '把永续价格拉回现货价附近', 'To pull the perpetual price back toward spot'), opt('B', '保证做多一定赚钱', 'To guarantee a long makes money'), opt('C', '代替止损', 'To replace the stop'), opt('D', '按天数收一笔固定管理费', 'To charge a fixed management fee by the day')], answer: 'A', miss: bi('永续偏离现货时，更挤的一边付钱，用来把两边价格拉近。它不保证赚钱，也不是止损。', 'When the perpetual moves away from spot, the more crowded side pays, which pulls the two prices closer. It does not guarantee a profit, and it is not a stop.') },
        quizzes: [
          quiz('费率为正时，谁付给谁？', 'When the rate is positive, who pays whom?', [opt('A', '空头付给多头', 'Shorts pay longs'), opt('B', '交易所必赔', 'The exchange must pay'), opt('C', '多空一起付给交易所', 'Longs and shorts both pay the exchange'), opt('D', '多头付给空头', 'Longs pay shorts')], 'D', {A: ['那是费率为负时的方向。', 'That direction is for a negative rate.'], B: ['资金费是多空之间的支付，不是交易所保证赔偿。', 'Funding is a payment between longs and shorts, not a guaranteed exchange payout.'], C: ['题设采用多空双方互付的规则。平台交易费另算。', 'In this example funding passes between sides. Trading fees are separate.'], D: ['本课正费率：多头支付，空头收取。', 'In this lesson a positive rate means longs pay and shorts receive.']}),
          quiz('名义 2000、费率 +0.01%，费用是？', 'Notional 2000 and rate +0.01%. What is the fee?', [opt('A', '0.2', '0.2'), opt('B', '2', '2'), opt('C', '20', '20'), opt('D', '0.02', '0.02')], 'A', {A: ['0.01%=0.0001，2000×0.0001=0.2。', '0.01%=0.0001, and 2000×0.0001=0.2.'], B: ['2 会是 0.1%，大了 10 倍。', '2 would be 0.1%, ten times larger.'], C: ['20 会是 1%。', '20 would be 1%.'], D: ['0.01% 写成小数是 0.0001，乘 2000 得 0.2。', '0.01% is 0.0001. Multiplying by 2000 gives 0.2.']}),
          quiz('资金费率会永远固定吗？', 'Is the funding rate fixed forever?', [opt('A', '会，一直固定不变', 'Yes, it stays fixed the whole time'), opt('B', '不会，会跟着多空力量变化', 'No, it changes with the balance between longs and shorts'), opt('C', '只在上线时调整一次', 'It is adjusted only once, when it first lists'), opt('D', '只有交易所倒闭时才变', 'It changes only if the exchange shuts down')], 'B', {A: ['例子里三期就不一样，不是一直固定。', 'The three periods in the example are already different, so it is not fixed the whole time.'], B: ['多头更挤或空头更挤时，费率会跟着变，下一期还可以换方向。', 'When longs or shorts are more crowded, the rate changes with them, and the next period can switch direction.'], C: ['不是只在上线时改一次，每一期都可以变。', 'It is not adjusted only once at listing, because each period can change.'], D: ['交易所还开着，费率也会变，不用等到倒闭。', 'The rate can change while the exchange is still open, and it does not wait for a shutdown.']})
        ],
        study: { kind: 'panel', headers: [bi('期', 'Period'), bi('费率', 'Rate'), bi('2000 的费用', 'Fee on 2000')], cells: [['1', '+0.01%', '0.2'], ['2', '−0.02%', '−0.4'], ['3', '0', '0']], rows: [bi('正数表示多头支付。', 'A positive number means longs pay.')] }
      }),
      lesson({
        id: '04',
        title: bi('订单簿：看到 100 不等于全买在 100', 'The book: seeing 100 does not mean the whole buy fills at 100'),
        scene: bi('卖一只有 1 个，市价买 3 个，成交价还全是 100 吗？', 'The best ask has size 1. You market-buy 3. Do they all fill at 100?'),
        one: bi('市价单会吃掉多层报价，所以均价可以差于你看见的第一档。限价单则可能留下未成交。', 'A market order lifts several price levels, so the average can be worse than the first price you see. A limit order can leave a remainder unfilled.'),
        explain: bi('从最优卖价开始逐档成交。\n花费=各档价格×吃到的数量。\n均价=花费/成交数量。\n已知深度不够时，剩余数量不能假装仍按最后一档成交。\n限价单只在限价可以被满足时成交。', 'Fill from the best ask upward, level by level.\nCost=each level’s price×the size taken there.\nAverage=cost/filled size.\nIf the known depth runs out, do not pretend the remainder still fills at the last level.\nA limit fills only when its limit can be met.'),
        example: bi('卖盘：100 有 1 个，101 有 2 个。\n市价买 3 个，花费=100×1+101×2=302。\n均价=302/3=100.666667，约 100.667。\n再买第 4 个时，已知深度已经不够。', 'Asks: size 1 at 100 and size 2 at 101.\nA market buy of 3 costs 100×1+101×2=302.\nAverage=302/3=100.666667, about 100.667.\nThe 4th unit is beyond the known depth.'),
        pitfalls: [bi('用第一档价格乘以全部数量', 'Multiplying the first price by the whole quantity'), bi('以为限价单挂上就一定成交', 'Assuming a limit fills just because it was placed')],
        practice: bi('算买 3 个的花费 302 和均价。', 'Compute the cost 302 and the average for buying 3.'),
        check: { ask: bi('卖盘只看到 100 的 1 个和 101 的 2 个。第 4 个还能按已知价格成交吗？', 'The book only shows size 1 at 100 and size 2 at 101. Can a 4th unit still fill at a price you can see?'), options: [opt('A', '能，按 101 继续', 'Yes, it keeps filling at 101'), opt('B', '不能，已知深度已经不够', 'No, the depth you can see has run out'), opt('C', '能，自动回到 100', 'Yes, it goes back to 100 by itself'), opt('D', '能，限价会帮你补上', 'Yes, a limit order fills the rest for you')], answer: 'B', miss: bi('看得到的只有 3 个。第 4 个超出已知深度，不能假装还按 100 或 101 成交。', 'Only 3 units are visible. The 4th is past that depth, so do not pretend it still fills at 100 or 101.') },
        quizzes: [
          quiz('卖盘 100 有 1 个、101 有 2 个。市价买 3 个，均价约为多少？', 'The asks are size 1 at 100 and size 2 at 101. You market-buy 3. About what is the average?', [opt('A', '100', '100'), opt('B', '103', '103'), opt('C', '100.667', '100.667'), opt('D', '101', '101')], 'C', {A: ['100 上只有 1 个数量。', 'There is only size 1 at 100.'], B: ['没有任何一档是 103。', 'No level is at 103.'], C: ['1 个在 100、2 个在 101，均价约 100.667。', 'Size 1 at 100 and size 2 at 101, so the average is about 100.667.'], D: ['101 只是第二档的价格，不是三个的均价。', '101 is only the second level, not the average of the three.']}),
          quiz('市价单会不会滑价？', 'Can a market order slip?', [opt('A', '不会', 'No'), opt('B', '只有卖出会', 'Only sells slip'), opt('C', '数量小就不会', 'Not if the size is small'), opt('D', '会', 'Yes')], 'D', {A: ['第一档数量不够时，不可能全部停在 100。', 'When the first level is not large enough, the whole order cannot stay at 100.'], B: ['买入一样会往更高的卖价吃。', 'A buy also lifts higher asks.'], C: ['即使数量小，报价也可能在委托到达前变化。', 'Even for a small order, quotes may change before it arrives.'], D: ['吃到下一档 101，均价就高于 100。', 'Lifting the next level at 101 makes the average higher than 100.']}),
          quiz('限价单是否总会成交？', 'Does a limit order always fill?', [opt('A', '否', 'No'), opt('B', '总会', 'Always'), opt('C', '市价才不会', 'Only market orders may fail'), opt('D', '价格一到就一定全成', 'It always fills completely once price arrives')], 'A', {A: ['限价的含义就是可以不成交。', 'The meaning of a limit is that it may not fill.'], B: ['价格没有碰到限价，订单就还挂着。', 'If price never reaches the limit, the order stays open.'], C: ['市价会去吃现有深度。限价才是可能不成交的那一种。', 'A market order lifts the current depth. The limit is the one that may not fill.'], D: ['触价时前面可能还有排队订单，可成交数量也可能不足。', 'Orders ahead in the queue may use up available liquidity at that price.']})
        ],
        study: { kind: 'book', headers: [bi('卖价', 'Ask'), bi('数量', 'Size')], cells: [['100', '1'], ['101', '2']], rows: [bi('买 3：花费 302，均价约 100.667。第 4 个超出已知深度。', 'Buy 3: cost 302, average about 100.667. The 4th unit is past the known depth.')] }
      }),
      P.evidence({
        id: '05', title: bi('未平仓量：单看它看不出方向', 'Open interest: it alone does not show the direction'),
        scene: bi("价格上涨时，未平仓量为什么还能下降？", "How can price rise as open interest falls?"),
        one: bi("未平仓量（OI）就是此刻还没结束的合约有多少张。一张合约有买卖双方，数一次就好。", "Open interest (OI) counts contracts still open at a point in time. Each contract has two sides but counts once."),
        example: bi("早上有 1,000 张未平仓合约。当天双方新开 300 张、共同平掉 500 张，价格从 100 涨到 104。", "Start with 1,000 open contracts. Both sides open 300 new contracts and jointly close 500. Price rises from 100 to 104."),
        ask: bi("收盘时还有多少张合约没结清，也就是期末未平仓量是多少？", "How many contracts are still open at the close, also called ending open interest?"),
        result: bi("800 张", "800 contracts"),
        mistake: bi("1,800 张", "1,800 contracts"),
        claim: bi("空头一直在主动平仓", "Shorts initiated every close"),
        source: bi("分时成交与清算记录", "Time-stamped trades and liquidation records"),
        pitfall: bi("把所有平仓都算成强平", "Count every close as a liquidation"),
        method: bi("想象桌上放着一摞有效合同。双方新签一张，桌上多一张。双方一起结清一张，桌上少一张。如果只是换了一个人接手，桌上这张还在。", "Imagine a stack of active contracts. Add a sheet when both parties open a new contract. Remove one when both close it. If someone takes over an existing position, the sheet stays."),
        alternate: bi("1,200 张", "1,200 contracts"),
        proof: bi("1,000 + 300 − 500 = 800。平仓可能出于多种原因，单凭净额推不出发起方或上涨能延续多久。", "1,000 + 300 − 500 = 800. Net change does not identify the initiator or determine how long a rally will last."),
        walk: bi("早上有 10 张没结清，白天新增 4 张、结清 3 张。晚上剩下 10 ＋ 4 − 3 ＝ 11 张。晚上就是这段时间的终点，报表把此时的 11 张叫「期末未平仓量」。", "Start the morning with 10 open contracts. Create 4 and close 3. That leaves 10 + 4 − 3 = 11 at the end of the day. This last count is called ending open interest."),
        takeaway: bi("成交量数这段时间成交了多少张，未平仓量数最后还剩多少张。价格涨跌不参与这道加减法，所以价格上涨时，没结清的合约也可能变少。", "Volume counts trades during the period. Open interest counts what remains. Price does not enter this calculation, so a higher price can coexist with fewer contracts."),
        concept: [
          bi("老持仓换人接手，双方都没新建或结清一张合约。未平仓量怎么变？", "A position changes hands without creating or retiring a contract. What happens to OI?"),
          bi("数量不变", "It stays the same"),
          bi("增加一张", "It rises by one"),
          bi("减少一张", "It falls by one"),
          bi("换手产生了成交，但桌上的合同总数没变。", "There was a trade, but the stack still has the same number of contracts.")
        ],
        calculationHints: [
          bi("你把开仓和平仓都加进去了。结清一张后，它还留在账上吗？", "You added both opens and closes. Does a settled contract stay on the books?"),
          bi("检查加减号。你是不是把新开的减掉、把平掉的加回去了？", "Check whether you subtracted openings and added closings.")
        ],
        conceptHints: [
          bi("换人接手时，有没有多签一份新合约？", "Did the transfer create another contract?"),
          bi("原持有人离开后，接手的人还持有这张合约吗？", "After the seller leaves, is someone still holding that contract?")
        ],
        sourceWhy: bi("分时记录能帮你看清哪段时间成交多，再对照清算记录，看看有没有被迫平仓的情况。", "Compare trade times with liquidation records to check whether positions were forced closed."),
        claimWhy: bi("合约少了，可能有人主动平仓，也可能有人被迫平仓。收盘时只剩多少张，区分不了这两种情况。", "Fewer open contracts could reflect voluntary or forced closures. The closing count cannot tell them apart."),
        sourceChecks: [
          [bi("只看收盘价格", "Closing price alone"), bi("价格告诉你最后报多少，看不到哪些合约在什么时候结束。", "Price shows the last quote, not which contracts closed or when.")],
          [bi("看全天成交总量", "Total daily volume"), bi("同一张合约换手也会有成交。总量里能分出哪些是强平吗？", "A transfer also adds volume. Can the total identify liquidations?")]
        ],
        claimChecks: [
          [bi("收盘时未平仓量比早上少", "Fewer contracts were open at the close"), bi("比较新增和结清的张数，就能核对这句话。题目要找的是缺少依据的推断。", "Compare contracts created and closed. This statement can be checked.")],
          [bi("当天收盘价高于开盘价", "The close was above the open"), bi("题干直接给了起点和终点的价格。再找找哪句话需要额外的交易记录。", "Both prices are given. Which claim would need extra trade records?")]
        ],
      })
    ]
  };
})(window.STAR_PACK);
