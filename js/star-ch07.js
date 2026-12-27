(function (P) {
  var bi = P.bi, opt = P.opt, quiz = P.quiz, lesson = P.lesson;
  P.chapters['07'] = {
    title: bi('项目研究与市场叙事', 'Project research and narratives'),
    lessons: [
      P.evidence({
        id: '01', title: bi('项目研究：别只看币价', 'Project research: do not look only at the coin price'),
        scene: bi("500 个地址就代表 500 位顾客吗？", "Do 500 addresses mean 500 customers?"),
        one: bi("一个项目热不热门、有多少人在用、用过的人愿不愿意再来，是三个不同的问题。先确定你想回答哪一个。", "Attention, use and repeat use are three different questions. Decide which one you are trying to answer."),
        example: bi("某项目的月报显示，本月 500 个不同的钱包地址共用了 800 次优惠。", "A project reports that this month 500 distinct wallet addresses used the offer 800 times."),
        ask: bi("平均每个地址用了几次优惠？", "Average redemptions per participating address?"),
        result: bi("1.6 次", "1.6"),
        mistake: bi("0.625 次", "0.625"),
        claim: bi("恰好有 500 位付费顾客", "Exactly 500 paying customers"),
        source: bi("去重口径和付费记录", "Deduplication and paid-order records"),
        pitfall: bi("把地址数当独立人数", "Equate addresses with individuals"),
        method: bi("假设一款应用有 1 万次广告展示，100 人注册，20 人付了钱。用注册人数作分母，付费比例是 20 ÷ 100 ＝ 20%。广告可能被同一个人看了好几遍，不能直接当成 1 万位顾客。", "An app records 10,000 ad impressions, 100 registrations and 20 paying users. Among signups, 20 ÷ 100 = 20% paid. Repeated views make impressions a poor count of people."),
        alternate: bi("每个地址恰好 1 次", "Exactly once each"),
        proof: bi("800 ÷ 500 = 1.6。同一个人可能有多个地址，也可能在一家店多次消费。", "800 ÷ 500 = 1.6. One person can use several addresses or return multiple times."),
        walk: bi("再过一个月，原来 20 位付费顾客里有 5 位回来付费。这批人的再次付费比例是 5 ÷ 20 ＝ 25%。新来的顾客另算，否则就看不出老顾客到底回来了多少。", "A month later, five of those 20 pay again. The repeat payment rate for the original group is 5 ÷ 20 = 25%. Keep new customers separate to track returns."),
        takeaway: bi("链上数据常常只能看到地址。一个地址用过几次优惠可以算，真人有几个却未必知道。即使产品有收入，还要看规则有没有把收入分给持币人。", "On-chain data often counts addresses. You can measure uses per address without knowing how many people participated. Product revenue alone doesn’t establish a payout to holders."),
        concept: [
          bi("哪项记录最能说明老顾客愿意回来？", "What best shows that paying users returned?"),
          bi("上月付费的人里，本月又付费的人数", "Last month’s payers who paid again this month"),
          bi("本月所有新注册人数", "New registrations"),
          bi("推广视频播放量", "Video views"),
          bi("先找同一批人，再看他们有没有回来完成相同的动作。", "Track the same group and the same action across both months.")
        ],
        calculationHints: [
          bi("检查除法顺序。题目问「每个地址多少次」，你的式子算的是每次对应多少地址。", "Check the division order. You calculated addresses per use."),
          bi("如果每个地址刚好一次，使用次数应该和地址数一样多。再看题里的两个数。", "If each address used it once, the two totals would match. Check them again.")
        ],
        conceptHints: [
          bi("新注册的顾客没有回答上个月来过的人怎么样了。", "New registrations say little about last month’s customers."),
          bi("看过视频和回来付费是两种行为。", "Watching a video and returning to pay are different actions.")
        ],
        sourceWhy: bi("先看同一个人用两个钱包会被算几次，再看哪些订单真的付了钱。", "Check how one person with two wallets is counted, then identify which orders involved payment."),
        claimWhy: bi("一位顾客可以有好几个钱包，用了优惠也可能一分钱没花。钱包数不能直接当成付费人数。", "One customer can use several wallets, and a discount might cover the whole order. Wallet counts cannot establish a paying customer count."),
        sourceChecks: [
          [bi("只看累计下载量", "Lifetime downloads"), bi("下载发生在使用之前，也可能来自重复安装。", "Downloads can include reinstalls and precede actual use.")],
          [bi("只看优惠券发放总数", "Coupons issued"), bi("发出去的优惠券不一定被用过。", "Some issued coupons may never be used.")]
        ],
        claimChecks: [
          [bi("月报统计了 500 个不同地址", "The report counts 500 distinct addresses"), bi("报告统计的是钱包地址，这句话保留了原来的单位。", "That statement uses the same unit as the report.")],
          [bi("这个月共用了 800 次优惠", "There were 800 discount uses this month"), bi("这是报告记录的使用次数，尚未涉及使用者的身份。", "The report gives a count of uses, without identifying the users.")]
        ],
      }),
      P.evidence({
        id: '02', title: bi('Tokenomics：供应与解锁', 'Tokenomics: supply and unlocks'),
        scene: bi("代币解锁后，哪些数字能确定？", "What can an unlock establish?"),
        one: bi("Tokenomics 指代币怎么分、什么时候能转让、能拿来做什么。看解锁消息时，先把「现在流通多少」和「接下来解除限制多少」分开。", "Tokenomics covers allocation, transfer schedules and utility. Separate current circulating supply from the amount about to unlock."),
        example: bi("当前流通 500 万枚，下月计划解锁 100 万枚，均已发行。", "Current float 5M. Another 1M already issued units are scheduled to unlock."),
        ask: bi("相对当前流通量，计划解锁规模是多少？", "Scheduled unlock relative to current float?"),
        result: bi("20%", "20%"),
        mistake: bi("约 16.7%", "About 16.7%"),
        claim: bi("解锁后会先跌再反弹", "A fall and rebound will follow"),
        source: bi("解锁条款、实际转移与成交数据", "Schedule, transfers and executed trades"),
        pitfall: bi("把已解锁数量当成已卖出数量", "Treat unlocked amounts as completed sales"),
        method: bi("假设现在有 100 枚在外流通，团队另有 25 枚下月解锁。你想知道这批币相对今天有多大，就算 25 ÷ 100 ＝ 25%。", "Suppose 100 tokens circulate and 25 team tokens unlock next month. Relative to today’s float, the unlock is 25 ÷ 100 = 25%."),
        alternate: bi("约 120%", "About 120%"),
        proof: bi("分母为当前 500 万。16.7% 用了假设全部进入流通后的分母。持有人的后续选择仍未知。", "Use the current 5M denominator. 16.7% assumes 6M in circulation. Holders’ decisions remain unknown."),
        walk: bi("如果这 25 枚全进入流通，届时一共有 125 枚。这批币占新总量的 25 ÷ 125 ＝ 20%。同一件事能算出两个比例，因为一个拿今天的总量比，一个拿假设中的新总量比。", "If all 25 enter circulation, the new total is 125. The batch is 25 ÷ 125 = 20% of that new total. Different denominators answer different questions."),
        takeaway: bi("最后看看分给了谁、是一次全部解锁还是每月释放。即便都能转让，也要另外找成交记录，才知道实际卖了多少。", "Check recipients and whether the release is a single cliff or monthly installments. Transfer eligibility alone cannot tell you what was sold."),
        concept: [
          bi("流通 100 枚，另有 25 枚全部进入流通。这 25 枚占新总量多少？", "100 tokens circulate and 25 more enter circulation. What share of the new total is the batch?"),
          bi("20%", "20%"),
          bi("25%", "25%"),
          bi("125%", "125%"),
          bi("题目问新的总量，所以分母是 100 ＋ 25 ＝ 125。", "Use the new denominator of 125.")
        ],
        calculationHints: [
          bi("你把还没解锁的数量也放进分母了。再看题目问的是哪个时点。", "Your denominator includes the future unlock. Which date is the question asking about?"),
          bi("你算的是假设解锁后全部流通的总量与今天的比例。题目问的是其中哪一批？", "You compared the whole potential future float with today’s float. Which batch is requested?")
        ],
        conceptHints: [
          bi("你用了原来的流通量。再看题目要比较的是变动前还是变动后的总量。", "You used the initial float. Which total does the question ask for?"),
          bi("这个比例表示新总量相对于旧总量的大小。只问其中一批时，分子应该是哪一部分？", "That compares the new total with the old total. Which batch belongs in the numerator?")
        ],
        sourceWhy: bi("先看哪天可以动用这些币，再查它们有没有转走、有没有成交。每一步都需要不同的记录。", "Check when the tokens become transferable, then look for transfers and trades. Each step has its own record."),
        claimWhy: bi("解锁只说明这批币可以转了。持有人会不会卖、有没有人接手，都会影响后面的价格。", "An unlock makes tokens transferable. Later prices also depend on whether holders sell and whether buyers show up."),
        sourceChecks: [
          [bi("只看代币的历史最高价", "The token’s highest historical price"), bi("历史价格没有给出解除转让限制的日期和数量。", "The price high gives neither release dates nor quantities.")],
          [bi("只看项目公布的发行上限", "Only the maximum supply"), bi("发行上限里还可能有尚未进入流通的部分。", "Maximum supply can include tokens that are not circulating.")]
        ],
        claimChecks: [
          [bi("目前流通 500 万枚", "Five million tokens circulate now"), bi("这句话只引用了练习给出的当前数量。", "The current amount is stated in the exercise.")],
          [bi("计划下月解锁 100 万枚", "One million tokens are scheduled to unlock next month"), bi("计划日期和数量都在题里，留意这里用的是「计划」。", "The timing and size are supplied as a schedule.")]
        ],
      }),
      P.evidence({
        id: '03', title: bi('市场叙事：热度不是基本面', 'Narratives: attention is not fundamentals'),
        scene: bi("讨论声量变大，产品也在增长吗？", "Does social attention mean product growth?"),
        one: bi("大家都在讲同一个故事，比如「以后每台手机都能共享算力」，这就是一种市场叙事。要判断生意有没有变好，还得看谁付钱、付了多少。", "A market narrative is a widely shared story, such as phones selling spare computing power. To check the business, look for customers and payments."),
        example: bi("上周 100 个账号发了 300 条，这周仍是 100 个账号，共 900 条。", "100 accounts made 300 posts last week and 900 this week, with the same account count."),
        ask: bi("每个账号的平均发帖量变为原来的几倍？", "How did mean posts per account change?"),
        result: bi("3 倍", "Tripled"),
        mistake: bi("9 倍", "Ninefold"),
        claim: bi("产品付费用户也变成了原来的三倍", "Paying users also tripled"),
        sourceQuestion: bi("要判断发帖热度是否转化为持续使用和付费，应优先查什么？", "What would show whether increased posting converted into repeat use and payments?"),
        source: bi("活跃留存和真实付费样本", "Retention and paid user samples"),
        pitfall: bi("把热度当作收入", "Treat attention as revenue"),
        method: bi("假设项目推出发帖送积分的活动。活动前 10 个账号发 20 条，平均每个账号 2 条。活动后还是这 10 个账号，发了 60 条，平均每个账号 6 条。你刷到的帖子变成原来的三倍，参与账号却没增加。", "A points campaign starts. Ten accounts post 20 times before it and 60 times after it. Posts per account rise from two to six. Exposure triples while the number of accounts stays flat."),
        alternate: bi("保持不变", "Unchanged"),
        proof: bi("每账号平均从 3 条变 9 条。发帖频率变化无法给出交易方向。", "Posts per account rose from 3 to 9. Posting frequency does not establish price direction."),
        walk: bi("想知道这些讨论有没有带来生意，接着查当周有多少人真的购买算力。再等活动结束，看这些人有没有继续付费。比较时，两边都取完整的一周。", "Check how many people actually paid for computing power that week. After the promotion, look for repeat payments. Compare equal periods."),
        takeaway: bi("把「谁在讲」和「谁在用」分别写下来。一次营销可以让前一列很热闹，后一列却没什么变化。", "Keep separate columns for who talks and who uses the product. A campaign can fill the first column without moving the second."),
        concept: [
          bi("发帖送积分的活动结束后，最值得查哪项？", "What would you check after a points campaign ends?"),
          bi("付费顾客是否继续使用", "Whether paying users keep using the service"),
          bi("活动海报转发总数", "Reposts of the campaign flyer"),
          bi("奖励积分发了多少", "Points distributed"),
          bi("活动结束后的重复付费，能帮助判断需求能否持续。", "Repeat payments after incentives end help test demand.")
        ],
        calculationHints: [
          bi("你算出了本周平均发帖条数。题目还要和上周的平均数比较。", "That is this week’s posts per account. Compare with the previous week."),
          bi("没变的是账号数，再看同一批账号发了多少条。", "Account count was unchanged. Check what happened to the number of posts.")
        ],
        conceptHints: [
          bi("转发能看出宣传有多广，不能反映活动结束后谁还留下来。", "Reposts measure reach during the campaign. What happened afterward?"),
          bi("积分数量反映活动奖励的规模。它能说明后来有人自费使用吗？", "Points measure incentives. Do they tell you about later customer spending?")
        ],
        sourceWhy: bi("要看热度有没有变成生意，可以查有多少人回来继续用，又有多少人真的付了钱。", "To see whether attention led to business, check how many people returned and how many paid."),
        claimWhy: bi("发帖的账号还是 100 个，只是发得更勤了。这里没统计付费人数。", "The same number of accounts posted more often. The example gives no paying user count."),
        sourceChecks: [
          [bi("只统计热搜出现的次数", "Trending appearances alone"), bi("同一话题可以多次上榜，使用产品的人数却没有变化。", "The same topic can trend repeatedly without attracting new users.")],
          [bi("只看活动当天的访问峰值", "Peak visits on launch day"), bi("峰值是短时间内的热度，看不到活动结束后的行为。", "A short peak does not show behavior after the campaign.")]
        ],
        claimChecks: [
          [bi("两周发帖账号数相同", "Both weeks had the same number of posting accounts"), bi("题目给出了两周各自的账号数量。", "Both account counts are in the exercise.")],
          [bi("这周的发帖量超过上周", "More posts appeared this week"), bi("两周的帖子总数可以直接比较。注意题目要找缺少依据的那一项。", "The post totals can be compared directly.")]
        ],
      }),
      P.evidence({
        id: '04', title: bi('项目尽调：写出可以被推翻的结论', 'Diligence: write a conclusion that can be overturned'),
        scene: bi("宣传说规则永久不变，报告却写着可升级。怎么记录？", "The project claims immutable rules. The audit reports an upgrade key. What now?"),
        one: bi("做项目尽调，就是把一句宣传拆成可以查证的小问题。先写下你准备相信什么，再写清看到什么证据就会改口。", "Due diligence turns a promotional claim into questions you can check. Write down what you believe and what evidence would change your mind."),
        example: bi("旧版 v1 的报告写着一个管理员就能升级合约。线上已是 v2，还没找到新版的权限清单。", "A v1 report says one admin could upgrade the contract. Version 2 is live and its permissions are unknown."),
        ask: bi("现在可以采用哪句结论？", "Which conclusion is supportable?"),
        result: bi("v2 权限待核实", "Verify v2 permissions"),
        mistake: bi("v2 一定与 v1 相同", "v2 must match v1"),
        claim: bi("已确认新版只能由三个人共同批准升级", "The new version requires three people to approve upgrades"),
        source: bi("v2 发布记录、管理员和延迟机制", "v2 deployment, admin and delay controls"),
        pitfall: bi("用过去未升级证明未来不可升级", "Treat disuse as proof of immutability"),
        method: bi("比如官网说「没有人能单独改规则」。你想确认的是，现在运行的程序里，一个管理员能不能自己换掉这段程序？如果一个人就能直接升级，这句宣传至少需要重新解释。", "Suppose a site says no person can change the rules alone. Check whether one administrator can replace the running program. Evidence of unilateral upgrades would challenge the claim."),
        alternate: bi("v2 已移除升级权限", "v2 removed upgrade rights"),
        proof: bi("旧报告是线索。先看 v2 是否还保留同样的升级路径，再讨论谁能改变规则和可能影响谁。", "The report is a lead. Check whether the same upgrade path exists in v2 before assessing its impact."),
        walk: bi("先看报告查的是哪一版，再把报告上的合约地址与当前使用的地址核对。接着找谁能升级，需要几个人同意，批准后多久生效。即便写着「多人批准」，也要查有没有其他入口可以绕过这一步。", "Match the report version and contract address to the live deployment. Check who can upgrade, how many approvals are needed and the delay. Look for other paths that might allow an upgrade without those approvals."),
        takeaway: bi("笔记可以这样写。「截至今天，我只看到旧版报告。等拿到新版的权限记录，再判断有没有人能单独改规则。」这样下一次回来，就知道该补查什么。", "A useful note might read, “I have only seen the old report. I need the current permissions before deciding whether one person can change the rules.” Now you know what to check next."),
        concept: [
          bi("哪条证据能推翻「没有人能单独升级」？", "What would refute “nobody can upgrade alone”?"),
          bi("现行合约允许一个管理员直接升级", "One administrator can directly upgrade the live contract"),
          bi("旧版报告上写着三人批准", "An old report required three approvals"),
          bi("官网公布了新版界面", "The site has a new interface"),
          bi("关键是现在运行的程序允许谁执行升级。旧报告和界面都回答不了这点。", "Current permissions determine who can perform the upgrade.")
        ],
        calculationHints: [
          bi("版本发生了变化，哪里能看到两版权限设置没有改过？", "The version changed. What shows that permissions stayed the same?"),
          bi("找不到新版权限说明，和已经删除权限有什么区别？", "Does missing documentation demonstrate removal of a permission?")
        ],
        conceptHints: [
          bi("旧报告描述的是当时的权限。先核对它适用于哪一版。", "The report describes past permissions. Check which version it covered."),
          bi("网页界面变了，能不能从中看出谁有权改合约？", "Can a redesigned interface identify who may upgrade the contract?")
        ],
        sourceWhy: bi("先核对正在运行的版本，再看谁能发起升级、需要几人批准、批准后多久生效。", "Match the live version first. Then check who can request an upgrade, how many approvals it needs and when it takes effect."),
        claimWhy: bi("旧报告只写了 v1 的规则。还没看到 v2 的权限清单，连需要几个人同意都不能确定。", "The old report covers only v1. Without the v2 permissions, even the number of approvals remains unknown."),
        sourceChecks: [
          [bi("只看旧版报告的签字页", "The signature page of the old report"), bi("签名可以帮助核对报告来源，回答不了现行权限。", "A signature may help verify authorship, but it cannot establish current privileges.")],
          [bi("只看过去有没有升级过", "Past upgrade history alone"), bi("没用过某项权限，和根本没有这项权限是两回事。", "An unused permission can still exist.")]
        ],
        claimChecks: [
          [bi("旧报告写着一人可升级 v1", "The old report describes a single administrator for v1"), bi("这句话限定了旧版本，可以直接回到对应报告核实。", "The claim is limited to the version covered by the report.")],
          [bi("当前使用的是 v2", "The live version is v2"), bi("练习已经说明了线上版本。知道版本号和知道具体权限之间还隔着一步。", "The version is given. Knowing it alone does not establish the permission rules.")]
        ],
      })
    ]
  };
})(window.STAR_PACK);
