(function (P) {
  var bi = P.bi, opt = P.opt, quiz = P.quiz, lesson = P.lesson;
  P.chapters['06'] = {
    title: bi('链上数据与资金流向', 'On-chain data and flows'),
    lessons: [
      P.evidence({
        id: '01', title: bi('大额转账：钱真的进了交易所吗？', 'Large transfers and wallet ownership'),
        scene: bi("看到交易所地址收到 1,000 枚币，能说有大户充值吗？", "An exchange address received 1,000 tokens. Was it a whale deposit?"),
        one: bi("区块浏览器能看到资产从哪个地址转到哪个地址。要解释这笔钱去了哪里，还要弄清这些地址分别由谁控制。", "An explorer shows transfers between addresses. Interpreting them requires knowing who controls each address."),
        example: bi("交易所地址收到 1,000 枚币。已确认 700 枚来自平台自有钱包，200 枚来自外部，另外 100 枚来源不明。", "An exchange address receives 1,000 tokens. Its own wallets sent 700, known external addresses sent 200 and 100 are unclassified."),
        ask: bi("能确认从外部转入的有多少枚？", "How many tokens are confirmed external inflows?"),
        result: bi("200 枚", "200 tokens"),
        mistake: bi("300 枚", "300 tokens"),
        claim: bi("1,000 枚全部来自同一个外部大户", "A single outside whale sent all 1,000"),
        source: bi("平台公开的钱包清单和标签更新时间", "Disclosed wallets and label dates"),
        pitfall: bi("把归属不明的地址直接当作外部用户", "Assuming an unknown address is an outside customer"),
        method: bi("先把同一家平台控制的地址放进一个圈。圈外转进来，平台持有的数量增加。钱从圈内的一个地址转到另一个地址，只是换了存放位置。", "Draw a boundary around addresses controlled by one platform. A transfer in from outside increases the balance inside. Moving coins between two addresses inside only changes storage."),
        alternate: bi("1,000 枚", "1,000 tokens"),
        proof: bi("700 枚只是搬了地方，100 枚暂时不能归类。只有 200 枚确认来自外部，实际外部转入量还可能更高。", "700 moved internally and 100 are unresolved. Only 200 are confirmed external, though the true inflow could be higher."),
        walk: bi("假设平台热钱包有 30 枚币，离线保管的钱包有 70 枚。平台从前者转 20 枚到后者，忽略手续费。现在两个钱包分别有 10 枚和 90 枚，加起来还是 100 枚。只盯着第二个地址，就会误以为有新钱进来了。", "Suppose an exchange has 30 tokens in a hot wallet and 70 offline. Move 20 from the first to the second, ignoring fees. The balances become 10 and 90, still 100 in total. Watching only the receiving wallet would suggest fresh money."),
        takeaway: bi("网站给地址起的名字叫地址标签。不同网站的标签可能过期或互相冲突。先查平台公开说明和标签日期。归属不清时，把这笔单独列出来，等有证据再归类。", "An address label names a possible owner. Labels can be stale or disagree. Check the platform’s disclosures and label dates. Set uncertain transfers aside until you can classify them."),
        concept: [
          bi("两个网站给同一地址标了不同的主人，怎么处理？", "Two services disagree about who owns an address. What should you do?"),
          bi("暂列为归属不明，核实来源和日期", "Keep it unclassified and verify sources and dates"),
          bi("按转账金额大的那一方算", "Choose the larger transfer"),
          bi("直接当成用户充值", "Count it as a customer deposit"),
          bi("金额无法识别钱包的主人。误认归属会把内部转账算成外部存款。", "Amounts cannot establish ownership. A wrong label can turn an internal transfer into a supposed deposit.")
        ],
        calculationHints: [
          bi("这笔计算把来源还没查明的部分也算进去了。", "This counts transfers whose source has not been verified."),
          bi("收款地址收到的每笔钱都来自平台外面吗？", "Did every transfer originate outside the platform?")
        ],
        conceptHints: [
          bi("金额再大也无法证明地址属于谁。", "Transfer size does not establish ownership."),
          bi("还没查明来源，凭什么确定这是用户充值？", "What establishes a customer deposit if the source is unknown?")
        ],
        sourceWhy: bi("先查转出地址是否也属于平台，再看标签是什么时候更新的。过期的标签可能把自家钱包认成外部钱包。", "Check who owns the sending wallet and when the label was updated. An old label can misclassify an internal transfer."),
        claimWhy: bi("其中 700 枚来自平台自己的钱包。还有 100 枚连来源都没查清，不能全算在一个外部大户头上。", "The platform itself sent 700 coins and the origin of another 100 is unknown. They cannot all be attributed to one outside holder."),
        sourceChecks: [
          [bi("只看收款地址余额", "Receiving address balance alone"), bi("余额能告诉你有多少币，单独看它找不到转出方的身份。", "A balance does not identify the sender.")],
          [bi("只看一张大额转账截图", "A large transfer screenshot"), bi("截图可能只显示地址的一部分，留意标签是从哪儿来的。", "Screenshots may truncate addresses or omit label provenance.")]
        ],
        claimChecks: [
          [bi("有一部分币在平台内部移动", "Some tokens moved internally"), bi("题干已经标出了平台自己的钱包，可以据此检查来源。", "The exercise identifies transfers from the platform’s own wallets.")],
          [bi("还有一部分地址归属未确认", "Some origins remain unconfirmed"), bi("这句话保留了题里明确写出的未知信息。", "The exercise explicitly leaves a portion unclassified.")]
        ],
      }),
      P.evidence({
        id: '02', title: bi('交易所净流入：进交易所不等于卖掉', 'Exchange netflow: coins in do not mean coins sold'),
        scene: bi("交易所一天收到 900 枚，净流入也是 900 吗？", "Does receiving 900 units mean net inflow of 900?"),
        one: bi("看一家交易所今天多留下了多少币，要同时看有多少从外面转进来，又有多少转出去。两者相减叫净流入。", "Netflow measures external inflows minus external outflows over the same period."),
        example: bi("已确认外部转入 900，转出 640，另有 100 枚在平台两个已知地址间移动。", "Known external inflow 900, outflow 640 and an internal transfer of 100."),
        ask: bi("按上述口径，净流入多少？", "What is net inflow under this definition?"),
        result: bi("260 枚", "260 units"),
        mistake: bi("360 枚", "360 units"),
        claim: bi("新增余额一定用于卖出", "All new balances will be sold"),
        source: bi("地址标签来源与统计窗口", "Label provenance and measurement window"),
        pitfall: bi("把内部调拨计入外部流入", "Include an internal transfer as an inflow"),
        method: bi("可以把交易所想成有两个仓库的商店。外面送来 50 箱，店里发走 20 箱，另有 10 箱从一号仓挪到二号仓。整家店只多了 30 箱，搬仓的那 10 箱不能再算一次。", "Picture a shop receiving 50 boxes and shipping 20. It also moves 10 boxes between two of its warehouses. The shop gained 30 boxes. The internal move adds nothing."),
        alternate: bi("1,540 枚", "1,540 units"),
        proof: bi("900 − 640 = 260。存入后可能用于保管、抵押或交易，流量不透露用途。", "900 − 640 = 260. Custody, collateral and trading are all possible uses."),
        walk: bi("换成交易所也一样。先选同一种币、同一段时间和同一家交易所。假设一天转入 50 枚、转出 80 枚，50 − 80 ＝ −30。负数表示转出去的更多，也叫净流出 30 枚。", "Choose one asset, time period and exchange. If 50 tokens come in and 80 leave, the result is 50 − 80 = −30. That is a net outflow of 30 tokens."),
        takeaway: bi("有人转币进去准备卖，有人只是换地方保管，也有人拿它作保证金。链上记录能看到转入，却看不到用户后来有没有在平台里成交。", "A depositor might plan to sell, move custody or use collateral. An on-chain deposit alone cannot show a subsequent exchange trade."),
        concept: [
          bi("转入 40 枚，转出 65 枚，应该怎么说？", "40 tokens come in and 65 leave. What happened?"),
          bi("净流出 25 枚", "Net outflow of 25"),
          bi("净流入 25 枚", "Net inflow of 25"),
          bi("平台卖了 105 枚", "The platform sold 105"),
          bi("40 − 65 ＝ −25。方向由正负号决定，两笔相加也看不出成交量。", "40 − 65 = −25. The sign gives direction. Transfers do not reveal trades.")
        ],
        calculationHints: [
          bi("试着把平台的两个钱包画在同一个圈里。那 100 枚币跨过圈的边界了吗？", "Draw a boundary around both exchange wallets. Did the 100 tokens cross it?"),
          bi("你把进出两个方向加在一起了。想一想，转出去的币对平台余额有什么影响？", "You added both directions. How does an outgoing transfer affect the balance?")
        ],
        conceptHints: [
          bi("差额的大小算对了，再看看进来和出去哪个更多。", "The size of the difference is right. Which direction is larger?"),
          bi("你把两笔转账相加后当成了卖出量。题里有没有给出实际成交记录？", "You added transfers and treated them as sales. Is there a trade record?")
        ],
        sourceWhy: bi("先查哪些地址属于同一家交易所，再确认转入和转出算的是同一段时间，才不会把内部转账或隔天的记录算进来。", "Check which addresses belong to the exchange and use the same time range for both directions. This avoids counting internal moves or transfers from a different day."),
        claimWhy: bi("币进了交易所，可以先放着，也可以用作抵押。要证明已经卖了，还得有对应的成交记录。", "Coins can sit on the exchange or serve as collateral. A matching trade record would show a sale."),
        sourceChecks: [
          [bi("只看一天内最大的转入交易", "Only the largest deposit of the day"), bi("最大的一笔可能很显眼，但其余转入和转出去了哪里？", "What about the other deposits and withdrawals?")],
          [bi("看平台当天的买卖成交额", "Trading volume on the exchange"), bi("同一批币可以在平台内多次成交。成交额能说明有多少币跨过平台边界吗？", "The same coins can trade many times. Does volume show what crossed the boundary?")]
        ],
        claimChecks: [
          [bi("平台这段时间从外部收到 900 枚", "The platform received 900 tokens from outside"), bi("900 枚是题干直接给出的转入记录，可以查到。要找的是记录里看不出的事。", "The exercise explicitly records this incoming amount.")],
          [bi("两个自有钱包之间转了 100 枚", "100 tokens moved between exchange wallets"), bi("钱包归属和转账金额都写在题里。这句话只描述币移到了哪里。", "Both the wallet owners and the transfer size are given. This only describes movement.")]
        ],
      }),
      P.evidence({
        id: '03', title: bi('稳定币增发：Mint 不等于买盘', 'Stablecoin minting: a mint is not buying pressure'),
        scene: bi("一条链增发，跨链合计一定增加吗？", "Does a mint on one chain increase the combined supply?"),
        one: bi("Mint 是创建代币，Burn 是销毁代币。看到「增发」消息，先看哪条链增加了多少，再看其他地方有没有减少。", "Minting creates tokens. Burning destroys them. When one chain shows a mint, check whether supply fell elsewhere."),
        example: bi("同一发行方的两条链上，甲铸造 500 万枚，乙销毁 500 万枚。假定没有其他变动。", "The same issuer mints 5M on A and burns 5M on B, with no other changes."),
        ask: bi("两条链合计发行量净变化？", "Net change in combined issuance?"),
        result: bi("0 枚", "Zero"),
        mistake: bi("增加 500 万枚", "Plus 5M"),
        claim: bi("有等额新资金买了 BTC", "An equal sum flowed into BTC"),
        source: bi("发行方金库与各链增减记录", "Treasury and per-chain supply records"),
        pitfall: bi("把金库铸造直接当成交", "Count a treasury mint as a trade"),
        method: bi("想象一家店刚印好一批礼券。礼券可能还在仓库，也可能是为了替换另一批作废的旧券。只看到印刷机开动，没法知道有多少顾客拿券来买了东西。", "A shop prints vouchers. They may remain in storage or replace cancelled vouchers. Watching the printer tells you little about purchases."),
        alternate: bi("减少 500 万枚", "Down 5 million"),
        proof: bi("两边相抵。合计数量不变也不代表各链流动性分布没有变化。", "The changes offset. Liquidity distribution across chains may still change."),
        walk: bi("比如同一种稳定币在 A 链新发 100 万枚，同时在 B 链销毁 80 万枚。假设只有这两笔，合起来只增加了 20 万枚。如果新增部分仍留在发行方的钱包里，还要查它什么时候真正进入流通。", "Suppose 1 million tokens are minted on A while 800,000 are burned on B. With no other changes, supply increases by 200,000. If those tokens remain in the issuer’s treasury, check when they actually circulate."),
        takeaway: bi("查一条增发新闻，可以顺着三步走。先查各链增减，再查发行方把币转到哪里，最后找实际成交记录。中间少一步，都不能直接说有人拿它买了 BTC。", "Check net supply across networks, then transfers from the issuer and finally actual trades. Minting alone does not establish a BTC purchase."),
        concept: [
          bi("刚铸造的币还在发行方的钱包里，能确认什么？", "Newly minted tokens remain in the issuer’s treasury. What is known?"),
          bi("币已创建，后续去向还要查", "They were created. Later use is unknown."),
          bi("已全部交给用户", "Users received every token"),
          bi("已全部换成 BTC", "They all bought BTC"),
          bi("创建、转给用户、拿去成交是三件不同的事。", "Creation, distribution and trading are separate events.")
        ],
        calculationHints: [
          bi("你算了甲链新增的部分，乙链同时发生了什么？", "You counted creation on chain A. What happened on chain B?"),
          bi("只减去了销毁量，还漏了另一条链的变化。", "You counted the burn but missed the change on the other chain.")
        ],
        conceptHints: [
          bi("从发行方的钱包到用户手里，还需要哪一笔记录？", "What record would show a transfer from the issuer to users?"),
          bi("要说已经买了 BTC，还得有对应的交易证据。", "What trading evidence would establish a BTC purchase?")
        ],
        sourceWhy: bi("把同一发行方在各条链上的铸造和销毁记录放在一起看，再查新币还在不在金库里。", "Compare the same issuer’s mints and burns across chains. Then check whether the new tokens are still in the treasury."),
        claimWhy: bi("两条链上只有铸造和销毁记录，没看到谁拿这些币去买 BTC，也没有买入金额。", "The records show minting and burning. They show neither a BTC buyer nor a purchase amount."),
        sourceChecks: [
          [bi("只看甲链的增发通知", "Only the mint notification on chain A"), bi("单看甲链，会漏掉同一时间其他链上的变化。", "That omits changes on other networks during the same period.")],
          [bi("看稳定币当天的市场价格", "The stablecoin’s market price"), bi("价格和枚数是不同单位。价格图不记录销毁数量。", "Price and token counts are different units. A chart omits burns.")]
        ],
        claimChecks: [
          [bi("甲链创建了 500 万枚", "Chain A minted five million tokens"), bi("这是甲链的直接记录。再看哪些说法延伸到了资金用途。", "This is a recorded event on chain A.")],
          [bi("乙链同时销毁了 500 万枚", "Chain B burned five million tokens"), bi("题干给出了乙链减少的数量，核对销毁记录即可。", "The burn amount is part of the stated supply change.")]
        ],
      }),
      P.evidence({
        id: '04', title: bi('TVL 与巨鲸：估值涨不等于流入', 'TVL and large holders: a higher valuation is not an inflow'),
        scene: bi("TVL 变大，怎么拆出价格因素？", "How much of a TVL increase came from price?"),
        one: bi("TVL 是按某套规则统计的锁仓总价值。把池子里的每种币按当时的价格换算成美元，再加在一起，就能理解这个数字怎么来。", "Total value locked (TVL) values assets under a set of counting rules. Multiply each balance by its price and sum the dollar amounts."),
        example: bi("前后两次查看，池里都是 100 枚币。每枚从 2 美元涨到 3 美元。", "At both observations the pool holds 100 tokens. The price rises from $2 to $3."),
        ask: bi("估值增加了多少？", "How much did the valuation increase?"),
        result: bi("100 美元", "100 dollars"),
        mistake: bi("新增 100 枚资产", "100 new units"),
        claim: bi("用户净存入了 100 美元", "Users deposited 100 net dollars"),
        source: bi("逐资产数量和同时间的价格", "Per-asset quantities and matched prices"),
        pitfall: bi("看到 TVL 多了 100 美元，先别写「有人存了 100 美元」。如果币的数量没变，涨价就能让总值变高。想知道有没有大户存钱，再去看那段时间的存取记录。只看期初和期末余额，还可能漏掉中途存入又取出的那一笔。", "A $100 gain in TVL can come from higher prices alone. To check for large deposits, look up transfers during that period. Opening and closing balances can hide a deposit that was withdrawn again before the end."),
        method: bi("想象一只盒子装了 10 枚币，每枚 2 美元，盒子值 20 美元。第二天币涨到 3 美元，盒子就值 30 美元。没人往里多放一枚，显示的价值也涨了 50%。", "A box contains 10 tokens worth $2 each. At $3 each the same box is worth $30 instead of $20. That is a 50% gain without a deposit."),
        alternate: bi("300 美元", "300 dollars"),
        proof: bi("100 × (3 − 2) = 100 美元。两次快照的数量相同，中间依然可能发生存取。", "100 × (3 − 2) = 100 dollars. Equal endpoint balances can conceal intermediate activity."),
        walk: bi("如果第二天还多存了 2 枚呢？先按新价格给原来的 10 枚估值，得到 30 美元。多出的 2 枚按新价格值 6 美元。总价值增加的 16 美元里，10 美元来自涨价，6 美元来自数量增加。", "Suppose two more tokens were deposited as well. The original ten are now worth $30. The extra two add $6 at the new price. Of the $16 gain, $10 comes from price and $6 from quantity at that price."),
        takeaway: bi("看到「巨鲸入场」的标题，还要找大额地址实际存入和取出的记录。大额地址可能替很多用户保管资产。比较不同网站前，先查它们有没有重复计算同一笔资产。", "A headline about a whale needs actual deposits and withdrawals. A large address may hold funds for many customers. Check how providers handle double counting."),
        concept: [
          bi("10 枚币从每枚 2 美元涨到 3 美元，期间没有存取。增加的 10 美元来自哪里？", "Ten tokens rise from $2 to $3 with no transfers. What explains the $10 increase?"),
          bi("原有资产涨价", "A higher valuation"),
          bi("有大户新存了钱", "A whale deposit"),
          bi("平台收到手续费", "A platform fee"),
          bi("币的数量一直是 10 枚。每枚涨了 1 美元，总值就多了 10 美元。", "Each of the ten tokens rose by $1.")
        ],
        calculationHints: [
          bi("看清单位。题目问的是美元价值，选项说的是币的枚数。", "Check the units. The question asks about dollars, but the option counts tokens."),
          bi("你算出了后一次的总价值。再想想「增加了多少」要和哪个数比较。", "You found the ending value. Which earlier value should you compare it with?")
        ],
        conceptHints: [
          bi("先看看例子里有没有人往池子放入新的币。", "Did the example include a new deposit?"),
          bi("题里给了数量和单价，哪里记录了手续费？", "The example gives balances and prices. Where are fees recorded?")
        ],
        sourceWhy: bi("把两次的币数和当时的单价分别列出来，就能看出总值变化有多少来自涨价。", "List the coin count and price at each observation to isolate the effect of price changes."),
        claimWhy: bi("池里前后都是 100 枚币，每枚贵了 1 美元，已经能解释多出来的 100 美元。要查存款还得看转账。", "The same 100 coins gained $1 each. That alone explains the extra $100. Check transfers for any deposits."),
        sourceChecks: [
          [bi("只看美元总值曲线", "Only the dollar value chart"), bi("同一个总值可以由不同数量和单价组成。", "Different combinations of prices and balances can give the same total.")],
          [bi("只看最大地址的转入记录", "Only the largest wallet’s deposit"), bi("单笔转入遗漏了其他人的存取，也解释不了单价变化。", "One deposit omits other activity and price changes.")]
        ],
        claimChecks: [
          [bi("两次查看时池里都是 100 枚", "Both snapshots showed 100 tokens"), bi("题目写明了两个时点的余额，能直接对照。", "The two observed balances are explicitly stated.")],
          [bi("每枚币的价格上涨了 1 美元", "The price per token rose by one dollar"), bi("比较两次单价就能算出差额，注意它的单位。", "The price change follows from the two unit prices.")]
        ],
      })
    ]
  };
})(window.STAR_PACK);
