(function (P) {
  var bi = P.bi, opt = P.opt, quiz = P.quiz, lesson = P.lesson;
  P.chapters['08'] = {
    title: bi('交易心理与复盘', 'Trading psychology and review'),
    lessons: [
      lesson({
        id: '01', title: bi('FOMO：怕错过时先看计划', 'FOMO: when you fear missing out, look at the plan first'),
        scene: bi("价格很快从 100 涨到 120。你的进场条件满足了吗？", "Price moved quickly from 100 to 120. Are your entry conditions met?"),
        one: bi("看到别人盈利，先对照自己写下的条件。涨得快不能说明下一步方向，也无法判断你是否错过机会。", "When others report gains, return to your own conditions. A fast rise cannot establish the next direction or prove you missed an opportunity."),
        explain: bi("FOMO 是担心错过机会而急着行动。价格从 100 经 105、112 到 120，说明过去涨了 20%。即使此时成交量、资金费率和未平仓量都很高，也需要单独核对计划条件。", "FOMO is the urge to act for fear of missing out. A move from 100 through 105 and 112 to 120 is a 20% gain. Even high volume, funding and open interest cannot replace checking your plan."),
        topic: {
          title: bi("成交量和未平仓量能说明什么？", "What can volume and open interest tell us?"),
          body: bi("未平仓量上升，表示按同一合约张数统计的未结清合约增加。成交量放大，表示这段时间交易更活跃。\n这些数据无法告诉你有多少独立参与者，也不能说明趋势处于哪一段。计划若要求回撤或确认，价格到 120 仍未满足条件时，可以继续观察。", "Rising open interest in contracts means more outstanding contracts. Higher volume means more trading activity. Neither identifies the number of people or the stage of a trend. If the plan requires a pullback, reaching 120 alone is insufficient.")
        },
        example: bi('教学模拟：聊天里说再不买就没了，这是情绪。\n后面可以继续到 125、130，也可以跌到 110、95。\n两条都可能，所以不交易也可以是按计划留下的结果。', 'Teaching simulation: a chat line that says it will be gone if you do not buy is emotion.\nAfterward it can continue to 125 or 130, and it can also fall to 110 or 95.\nBoth are possible, so no trade can also be the result left by following the plan.'),
        pitfalls: [
          bi('用别人的盈利代替自己的条件', 'Replacing your own conditions with someone else’s profit'),
          bi('费率很高还当成趋势刚开始', 'Treating a very high funding rate as the start of the trend')
        ],
        practice: bi("对照图上 100 到 120 的走势，写下已经发生的变化，再写一条还不能确定的判断。", "Review the move from 100 to 120. Write down one observation and one unresolved question."),
        check: {
          ask: bi("成交量和未平仓合约张数都上升，能确认什么？", "Volume and open contracts both increased. What is known?"),
          options: [
            opt('A', '费率高说明多头还能续，通常要追', 'High funding means longs can continue, so you usually chase'),
            opt('B', '未平仓量一冲，越早越安全', 'Once open interest spikes, earlier is safer'),
            opt('C', '放量上涨就是趋势刚开始', 'A volume jump means the trend is just starting'),
            opt('D', '成交更活跃，未结清合约增加', 'More volume and more outstanding contracts')
          ],
          answer: 'D',
          note: bi("两项数据无法直接说明参与人数或行情阶段。", "Neither identifies participant counts or the stage of a trend."),
          miss: bi("两项数据无法直接说明参与人数或行情阶段。", "Neither identifies participant counts or the stage of a trend.")
        },
        quizzes: [
          quiz("计划要求等回撤，价格停在 120 没有回落。哪项符合原计划？", "Your plan requires a pullback. Price stops at 120 without falling. Which follows the plan?", [opt('A', "等待回撤", "Wait for a pullback"), opt('B', "立即追入", "Chase now"), opt('C', "只看群聊", "Only read the chat"), opt('D', "把 120 当成回撤", "Count 120 as a pullback")], 'A', {A: ["上涨到 120 后尚未出现计划所要求的回撤。", "The required pullback has not occurred."], B: ["再看题设。「立即追入」不符合条件。上涨到 120 后尚未出现计划所要求的回撤。", "Recheck “Chase now”. The required pullback has not occurred."], C: ["再看题设。「只看群聊」不符合条件。上涨到 120 后尚未出现计划所要求的回撤。", "Recheck “Only read the chat”. The required pullback has not occurred."], D: ["再看题设。「把 120 当成回撤」不符合条件。上涨到 120 后尚未出现计划所要求的回撤。", "Recheck “Count 120 as a pullback”. The required pullback has not occurred."]}),










          quiz('很直的上涨后面继续到 130，这说明什么？', 'A very straight rise continues to 130, what does that say?', [
            opt('A', '到 130 说明当时的计划条件已经满足', 'Reaching 130 means the plan condition was already met'),
            opt('B', '强趋势可以继续，回落不是必来的', 'A strong trend can continue, and a pullback is not guaranteed'),
            opt('C', '120 因此变成计划里的起涨点', '120 therefore becomes the start in the plan'),
            opt('D', '继续涨说明费率不高', 'Continuing up means funding is not high')
          ], 'B', {
            A: ['后来到了 130，不能倒回去说当时计划条件已经满足。', 'Reaching 130 later does not go back and say the plan condition was already met.'],
            B: ['可以继续到 130，所以回落不是必来的，不追也会错过。', 'It can continue to 130, so a pullback is not guaranteed, and not chasing can miss it.'],
            C: ['继续涨不把 120 改成计划里的起涨点。', 'Continuing up does not turn 120 into the start in the plan.'],
            D: ['继续涨不能说明费率不高。', 'Continuing up does not mean funding is not high.']
          }),
          quiz("群里都在喊买入，能由此判断行情走到哪一段吗？", "Can repeated calls to buy in a chat establish the trend stage?", [opt('A', "肯定是起点", "Definitely the start"), opt('B', "肯定已见顶", "Definitely the top"), opt('C', "不能，群聊只反映部分人的情绪", "No, they reflect some participants’ sentiment"), opt('D', "一定处于中段", "Always the middle")], 'C', {A: ["再看题设。「肯定是起点」不符合条件。要区分情绪、可验证数据与预先设定的条件。", "Recheck “Definitely the start”. Separate sentiment, verifiable data and predefined conditions."], B: ["再看题设。「肯定已见顶」不符合条件。要区分情绪、可验证数据与预先设定的条件。", "Recheck “Definitely the top”. Separate sentiment, verifiable data and predefined conditions."], C: ["要区分情绪、可验证数据与预先设定的条件。", "Separate sentiment, verifiable data and predefined conditions."], D: ["再看题设。「一定处于中段」不符合条件。要区分情绪、可验证数据与预先设定的条件。", "Recheck “Always the middle”. Separate sentiment, verifiable data and predefined conditions."]})










        ],
        study: { kind: 'levels', closes: [100, 105, 112, 120], levels: [{ price: 120, label: '120' }], caption: bi('已发生：100 → 105 → 112 → 120。后面分支未展示。', 'Already printed: 100 → 105 → 112 → 120. Later branches are not shown.'), start: 4 }
      }),
      lesson({
        id: '02', title: bi('亏损厌恶与报复性交易', 'Loss aversion and revenge trading'),
        scene: bi('亏了一笔就加大风险，后面账户通常怎么掉？', 'You raise the risk after one loss, how does the account usually fall next?'),
        one: bi('亏了一笔就加大风险去翻本，下一笔再亏时掉得更快，钱通常不会因此马上回来。', 'Raising the risk after a loss to win it back makes the next loss fall faster, and the money usually does not come back right away because of that.'),
        explain: bi('亏了以后最想马上赚回来。\n把下一笔的风险加大，亏的时候掉得更快。\n一次比一次加大，剩下的更少，不是赚回来了。', 'After a loss, the strongest urge is to earn it back at once.\nRaising the risk of the next trade makes the fall faster when you lose.\nMaking each loss larger than the last leaves less, and it is not earned back.'),
        topic: {
          title: bi('亏了想翻本时，账户通常怎么掉', 'When you want the loss back, how the account usually falls'),
          body: bi('刚亏完就加大，下一笔再亏是常见的，不是少见的。\n价格不会因为你想翻本，就走出相反的方向。\n一次比一次加大，剩下的更少。\n先停一下，是为了打断这一下，不是保证下一笔会赚。\n暂停是风控，不是认输。\n加大之后下一笔也可能赚，于是更敢再加，直到一次大亏把赚回来的吐出去。', 'Right after a loss, sizing up and then losing again is common, not rare.\nPrice does not walk the other way just because you want the money back.\nMaking each loss larger than the last leaves less.\nPausing first is to interrupt that moment, not to guarantee the next trade wins.\nA pause is risk control, not giving up.\nThe next trade after sizing up can also win, which makes another increase easier, until one large loss gives back what was earned back.')
        },
        example: bi('教学模拟：三次都亏剩余的 1%，大约剩 970。\n改成 1%，再 2%，再 4%，大约剩 931。\n加大并没有把钱赚回来。', 'Teaching simulation: three losses of 1% of what remains leave about 970.\nChanging it to 1%, then 2%, then 4% leaves about 931.\nSizing up did not earn the money back.'),
        pitfalls: [
          bi('亏了就加大风险想回本', 'Sizing up after a loss to get it back'),
          bi('把暂停当成认输', 'Treating a pause as giving up')
        ],
        practice: bi('刚亏完手想加大时，先记住按 1%、2%、4% 会比每次 1% 掉得更多。', 'When you want to size up right after a loss, remember that 1%, then 2%, then 4% drops more than 1% each time.'),
        check: {
          ask: bi('刚亏完手想马上加大，更稳的一步是？', 'Right after a loss you want to size up at once, what is the steadier next step?'),
          options: [
            opt('A', '先加大，下一笔通常能赚回来', 'Size up first, because the next trade usually earns it back'),
            opt('B', '先停一下，打断这一下', 'Pause first, and interrupt this moment'),
            opt('C', '价格会替你反向，所以马上做', 'Price will reverse for you, so trade at once'),
            opt('D', '停一下就是认输，所以不能停', 'A pause is giving up, so you cannot pause')
          ],
          answer: 'B',
          note: bi('先停一下是打断这一下，暂停是风控，不是认输。', 'Pausing first interrupts this moment, and a pause is risk control, not giving up.'),
          miss: bi('先停一下是打断这一下，暂停是风控，不是认输。', 'Pausing first interrupts this moment, and a pause is risk control, not giving up.')
        },
        quizzes: [
          quiz('刚亏完把风险加大，下一笔又亏了，账户通常怎样？', 'You size up right after a loss, and the next trade loses too, what does the account usually do?', [
            opt('A', '停一下和加大掉得一样快', 'A pause and a larger size fall equally fast'),
            opt('B', '加大以后通常下一笔会赚回来', 'After sizing up the next trade usually earns it back'),
            opt('C', '掉得比按原来的小比例再亏更快', 'It falls faster than another loss at the old small rate'),
            opt('D', '价格会因为你想翻本而反向', 'Price reverses because you want the money back')
          ], 'C', {
            A: ['停一下是少做一笔，不是和加大掉得一样快。', 'A pause is skipping a trade, not falling as fast as the larger size.'],
            B: ['加大不会让下一笔通常赚回来。', 'Sizing up does not make the next trade usually earn it back.'],
            C: ['风险加大后再亏，掉得比原来的小比例更快。', 'A loss after the risk is raised falls faster than the old small rate.'],
            D: ['价格不因为你想翻本就反向。', 'Price does not reverse just because you want the money back.']
          }),
          quiz('亏完一笔后把风险缩回每次 1%，三笔都亏，账户通常？', 'After a loss you shrink the risk back to 1% each time, and all three lose, what does the account usually do?', [
            opt('A', '掉得更慢，大约剩 970，比 1%、2%、4% 那条剩的 931 多', 'It falls more slowly, about 970 is left, more than the 931 left on the 1%, 2%, 4% path'),
            opt('B', '缩回 1% 以后，三次通常能把亏损赚回来', 'After shrinking back to 1%, three trades usually earn the loss back'),
            opt('C', '每次 1% 和 1%、2%、4% 剩下的一样多', '1% each time and 1%, 2%, 4% leave the same amount'),
            opt('D', '缩得越小掉得越快，大约只剩 931', 'The smaller the size, the faster it falls, and about 931 is left')
          ], 'A', {
            A: ['每次只亏 1%，大约剩 970，比 1%、2%、4% 剩的 931 多。', 'Losing only 1% each time leaves about 970, more than the 931 left by 1%, 2%, 4%.'],
            B: ['三次都亏，不是把亏损赚回来。', 'Three losses do not earn the loss back.'],
            C: ['1%、2%、4% 掉得更多，剩下的不一样。', '1%, 2%, 4% falls more, so what is left is not the same.'],
            D: ['缩回 1% 掉得更慢，不是只剩 931。', 'Shrinking back to 1% falls more slowly, and it is not only 931 left.']
          }),
          quiz('加大之后下一笔碰巧赚了，通常接着会怎样？', 'After sizing up, the next trade happens to win, what usually follows?', [
            opt('A', '赢了一次通常就收手，不再加大', 'One win usually means you stop, and you do not size up again'),
            opt('B', '这次赚的通常够补上 1%、2%、4% 那条差额', 'This win usually covers the gap on the 1%, 2%, 4% path'),
            opt('C', '风险会自己缩回原来的 1%', 'The risk shrinks itself back to the old 1%'),
            opt('D', '更容易再加，直到一次大亏把赚回来的吐出去', 'It gets easier to size up again, until one large loss gives back what was earned back')
          ], 'D', {
            A: ['碰巧赚了常常让人更敢再加，不是收手。', 'A lucky win often makes another increase easier, and it is not a stop.'],
            B: ['一次碰巧的赚，不是用来补 1%、2%、4% 那条差额的方法。', 'One lucky win is not a method for covering the gap on the 1%, 2%, 4% path.'],
            C: ['风险不会因为赚了就自己缩回 1%。', 'The risk does not shrink itself back to 1% because you won.'],
            D: ['碰巧赚了会让人更敢再加，直到一次大亏吐回去。', 'A lucky win makes another increase easier, until one large loss gives it back.']
          })
        ],
        study: { kind: 'panel', rows: [
          bi('从 1000 起，每次亏剩余的 1%，三次后大约剩 970。', 'Start at 1000, lose 1% of what remains each time, and after three times about 970 is left.'),
          bi('先亏 1%，再亏 2%，再亏 4%，大约剩 931。', 'Lose 1% first, then 2%, then 4%, and about 931 is left.')
        ] }
      }),
      lesson({
        id: '03', title: bi('复盘闭环：过程与结果分开看', 'A review loop: separate process from outcome'),
        scene: bi('违规却赚了，这笔该怎么记？', 'You broke the rule and made money, how should this trade be written down?'),
        one: bi('复盘先把每笔分成按计划和没按计划，违规却赚了的先标成没守规矩，再看看有没有值得参考的地方。', 'A review first sorts each trade into followed the plan or did not, and a win that broke the rule is marked as a broken rule first, then checked for anything worth learning from.'),
        explain: bi('每笔记成四格：按计划赚、按计划亏、违规赚、违规亏。\n赚钱只说明结果，不说明这次守没守规矩。\n教学模拟的十笔里，赢 5 笔亏 5 笔，有 4 笔没按计划。\n这 50% 不是以后的胜率。\n违规却赚了，先标成没守规矩。', 'Put each trade in one of four cells: followed the plan and made money, followed the plan and lost, broke the rule and made money, broke the rule and lost.\nMaking money only describes the outcome, and it does not say whether this trade kept the rule.\nIn the ten-trade teaching set, 5 wins and 5 losses, and 4 did not follow the plan.\nThat 50% is not the future win rate.\nA win that broke the rule is marked as a broken rule first.'),
        topic: {
          title: bi('复盘时，先标没守规矩，再看有没有可学的', 'In a review, mark the broken rule first, then see if anything is worth learning'),
          body: bi("先看当时是否满足预先写下的条件，再单独记录结果。未经计划的冲动操作即使赚钱，仍要标为偏离计划。严格按计划也可能亏损。\n不要用之后才知道的高点或低点评价当时的决定。十笔记录可以用来查找偏差，不能确定下一笔的结果。", "Check the prewritten conditions using information available at the time. Record the outcome separately. An unplanned gain still departs from the plan, and a planned trade can lose. Avoid hindsight about highs or lows. Ten records cannot predict the next outcome.")
        },
        example: bi('教学模拟：十笔合计赚 50，胜率 50%，其中 4 笔没按计划。\n没按计划却赚钱的那几笔，先标成没守规矩。\n标完再看这笔，而不是因为赚了就放过。', 'Teaching simulation: ten trades made 50 in total, the win rate is 50%, and 4 did not follow the plan.\nThe ones that made money without following the plan are marked as a broken rule first.\nAfter the mark, look at this trade again, instead of letting it pass because it made money.'),
        pitfalls: [
          bi('用盈利把没守规矩的单放过', 'Letting a broken rule pass because it made money'),
          bi('按计划亏了就改做法去翻本', 'Changing the way you trade after a loss that followed the plan, just to win it back')
        ],
        practice: bi('先把没按计划的单标出来，再单独看这一小段。', 'First mark the trades that did not follow the plan, then look at this small stretch on its own.'),
        check: {
          ask: bi('违规却赚了钱，这笔该怎么记？', 'You broke the rule and made money, how should this trade be written down?'),
          options: [
            opt('A', '先标成没守规矩，再看有没有值得参考的地方', 'Mark it as a broken rule first, then see if anything is worth learning from'),
            opt('B', '先看赚了多少，规矩以后再补', 'Look at the profit first, and add the rule later'),
            opt('C', '赚了就可以放过', 'A win can be let go'),
            opt('D', '标成没守规矩以后，就不用再看这笔', 'Once it is marked as a broken rule, you do not look at this trade again')
          ],
          answer: 'A',
          note: bi('违规却赚了，先标成没守规矩。', 'A win that broke the rule is marked as a broken rule first.'),
          miss: bi('违规却赚了，先标成没守规矩。', 'A win that broke the rule is marked as a broken rule first.')
        },
        quizzes: [
          quiz("计划要求等收盘确认。小安盘中因恐慌提前退出，后来价格继续下跌。复盘时怎么记？", "The plan required a closing confirmation. An exited early in panic. Price then fell further. How should execution be logged?", [opt('A', "按计划盈利", "Planned profit"), opt('B', "下跌证明守了规则", "The drop proves compliance"), opt('C', "无法记录执行情况", "Impossible to classify"), opt('D', "提前退出，偏离计划", "Early exit outside the plan")], 'D', {A: ["再看题设。「按计划盈利」不符合条件。后续价格不能改变当时提前退出的事实。执行与盈亏要分开记。", "Recheck “Planned profit”. Later prices cannot change an early exit. Log process and outcome separately."], B: ["再看题设。「下跌证明守了规则」不符合条件。后续价格不能改变当时提前退出的事实。执行与盈亏要分开记。", "Recheck “The drop proves compliance”. Later prices cannot change an early exit. Log process and outcome separately."], C: ["再看题设。「无法记录执行情况」不符合条件。后续价格不能改变当时提前退出的事实。执行与盈亏要分开记。", "Recheck “Impossible to classify”. Later prices cannot change an early exit. Log process and outcome separately."], D: ["后续价格不能改变当时提前退出的事实。执行与盈亏要分开记。", "Later prices cannot change an early exit. Log process and outcome separately."]}),










          quiz('按计划做了但亏了，该怎么看？', 'You followed the plan and lost, how should you read it?', [
            opt('A', '亏了就说明计划该改', 'A loss means the plan should be changed'),
            opt('B', '做法可以是对的，不要为了翻本改做法', 'The way can still be right, so do not change it to win the money back'),
            opt('C', '低点卖出才算按计划', 'Only a sale at the low counts as following the plan'),
            opt('D', '和违规却赚了是同一类', 'It is the same kind as a win that broke the rule')
          ], 'B', {
            A: ['一次按计划的亏损，不是把计划改掉的理由。', 'One loss that followed the plan is not a reason to rewrite the plan.'],
            B: ['做法可以是对的，结果可以是亏的，不要为了翻本改做法。', 'The way can still be right, and the outcome can still be a loss, so do not change the way to win the money back.'],
            C: ['按计划不是专指卖在低点。', 'Following the plan does not mean only selling at the low.'],
            D: ['按计划亏了，和没守规矩却赚了，要分开放。', 'A loss that followed the plan, and a win that broke the rule, go in different cells.']
          }),
          quiz('这十笔里有 4 笔没按计划，50% 的胜率该怎么用？', 'Four of these ten trades did not follow the plan, how should the 50% win rate be used?', [
            opt('A', '写成以后也会五五开', 'Write it down as a future that also splits half and half'),
            opt('B', '只看赚的 5 笔，4 笔可以先拿掉', 'Look only at the 5 winners, and set the 4 aside first'),
            opt('C', '只说明这一小段，不外推', 'It only describes this small stretch, and you do not extrapolate'),
            opt('D', '样本这么小，通常说明计划已经失败', 'A sample this small usually means the plan has already failed')
          ], 'C', {
            A: ['十笔不是以后的分布。', 'Ten trades are not the future distribution.'],
            B: ['拿掉没按计划的 4 笔，毛病就看不见了。', 'If you set aside the 4 that broke the plan, the weaknesses disappear.'],
            C: ['只说明这一小段，不外推成以后的胜率。', 'It only describes this small stretch, and you do not extrapolate it into a future win rate.'],
            D: ['样本小不是计划失败，它只是这一小段。', 'A small sample is not a failed plan, and it is only this small stretch.']
          })
        ],
        study: { kind: 'panel', headers: [bi('项目', 'Item'), bi('十笔教学记录', 'Ten-trade teaching record')], cells: [[bi('盈亏合计', 'Total PnL'), '+50'], [bi('赢 / 亏', 'Wins / losses'), '5 / 5'], [bi('胜率', 'Win rate'), '50%'], [bi('未按计划', 'Did not follow the plan'), bi('4 笔', '4 trades')]], rows: [
          bi('十笔合计赚 50，赢 5 笔亏 5 笔，4 笔没按计划。', 'Ten trades made 50 in total, 5 wins and 5 losses, and 4 did not follow the plan.')
        ] }
      })
    ]
  };
})(window.STAR_PACK);
