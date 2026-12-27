/* Local, fictional exercises. No wallet APIs, network calls or secret inputs. */
(function () {
  'use strict';
  function mount(chapter, index, lang, main) {
    const slot = main.querySelector('#lb-quiz-slot');
    if (!slot) return;
    const id = chapter + '/' + index;
    const t = (zh, en) => lang === 'en' ? en : zh;
    const root = document.createElement('section');
    root.className = 'pr';
    const $ = selector => root.querySelector(selector);
    function panel(title, body, source) {
      root.innerHTML = '<small>' + t('动手试试　 /　模拟数据', 'PRACTICE　 /　SIMULATION') + '</small><h3>' + title + '</h3>' + body +
        (source ? '<p><a rel="noopener noreferrer" target="_blank" href="' + source[1] + '">' + source[0] + ' ↗</a></p>' : '');
      slot.before(root);
    }
    const flow = rows => '<div class="pr-flow">' + rows.map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>').join('') + '</div>';
    function switches(title, labels, view, initial=0, source) {
      panel(title,'<div class="pr-options">' + labels.map(x => '<button type="button">' + x + '</button>').join('') + '</div><div data-view aria-live="polite"></div>',source);
      const buttons = root.querySelectorAll('button');
      function show(i) {
        buttons.forEach((b,j) => b.setAttribute('aria-pressed', String(i === j)));
        $('[data-view]').innerHTML = view(i);
      }
      buttons.forEach((b,i) => b.onclick=()=>show(i));
      show(initial);
    }
    const info = text => '<div class="pr-feedback">' + text + '</div>';
    const safety = ['Ethereum · '+t('安全指南','Security'), 'https://ethereum.org/en/security/'];
    if (id === '06/1') {
      panel(t('盘口只有两档，订单会怎样成交？','Two offers. How much fills?'),
        '<div class="pr-line"><b>'+t('卖价','Ask')+'</b><b>'+t('可卖数量','Offered')+'</b><b>'+t('成交数量','Filled')+'</b></div>'+
        '<div data-book></div><label>'+t('模拟买入数量','Order size')+' <b data-size></b><input type="range" min="1" max="8" value="5"></label><div class="pr-options"><button>'+t('市价买入','Market')+'</button><button>'+t('限价 100','Limit 100')+'</button></div><div data-view aria-live="polite"></div>',
        ['Investor.gov · '+t('订单类型','Order types'),'https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders']);
      let limit=false;
      function update() {
        const n=+$('input').value,a=Math.min(2,n),b=limit?0:n-a;
        $('[data-size]').textContent=n;
        root.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===Number(limit))));
        $('[data-book]').innerHTML=[a,b].map((f,i)=>'<div class="pr-line"><span>'+(i?103:100)+'</span><span>'+(i?6:2)+'</span><b>'+f+'</b></div>').join('');
        $('[data-view]').innerHTML=flow([[t('成交','Filled'),a+b],[t('均价','Average'),((100*a+103*b)/(a+b)).toFixed(2)],[t('剩余','Remaining'),n-a-b]])+
          info(t('静态盘口，忽略费用和排队。','Static book without fees or queues. ')+(n<=2?t('第一档数量充足。','The first level covers this order.'):limit?t('103 高于限价，剩余数量等待。','103 exceeds the limit. The rest waits.'):t('第二档价格更高，拉高了成交均价。','Filling at the second level raises the average.')));
      }
      root.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{limit=!!i;update();});
      $('input').oninput=update;update();
    }
    if (id==='06/2') switches(t('读同一天里的两根 K 线','Two candles from the same day'),[t('其中 1 分钟','One minute'),t('全天','Full day')],i=>{
      const values=i?[112,116,94,99]:[100,108,97,104], [o,h,l,c]=values;
      const y=v=>28+(h-v)*158/(h-l), color=c>o?'#31b997':'#de7b87';
      return '<svg viewBox="0 0 320 214" aria-hidden="true"><path stroke="'+color+'" stroke-width="3" d="M154 28V186"/><rect x="127" width="54" y="'+y(Math.max(o,c))+'" height="'+Math.abs(y(c)-y(o))+'" fill="'+color+'"/>'+
        values.map((v,k)=>'<path stroke="currentColor" opacity=".35" stroke-dasharray="3 3" d="M'+(k===0?88:154)+' '+y(v)+'H'+(k===0?127:218)+'"/><text x="'+(k===0?10:224)+'" y="'+(y(v)+5)+'" fill="currentColor" font-size="14">'+t(['开','高','低','收'][k],['Open','High','Low','Close'][k])+' '+v+'</text>').join('')+'</svg>'+
        info('O '+o+' · H '+h+' · L '+l+' · C '+c+'<br>'+t('这一分钟上涨，全天仍可能下跌。仅凭四个价格无法还原高低点的先后。','One minute can rise on a down day. OHLC alone cannot tell which extreme came first.'));
    });
    if (id==='07/0'||id==='07/5') switches(t('同一笔仓位，换个杠杆','Same exposure, different margin'),['1×','2×','10×'],i=>{
      const lev=[1,2,10][i],v=index?6000:1000;
      return flow([[t('名义金额','Exposure'),v],[t('初始保证金','Initial margin'),v/lev],[t('下跌 1%','1% fall'), '−'+v/100]])+
        info(t('单位 USDT。假设线性多仓、未强平、无费用。亏损占初始保证金的 ','USDT, linear long, no fees or liquidation. Loss relative to initial margin: ')+lev+t('%。','%.'));
    });
    if (id==='07/2'||id==='07/3') switches(t('这 20 的亏损由哪里承担？','Which balance absorbs a loss of 20?'),[t('逐仓','Isolated'),t('全仓','Cross')],i=>
      flow(i?[[t('共享余额','Shared'),300],[t('浮亏','Loss'),'−20'],[t('剩余权益','Equity'),280]]:[[t('仓位 A','Position A'),'100 → 80'],[t('仓位 B','Position B'),200]])+
      '<div class="pr-meter"><i style="flex:'+(i?280:80)+'"></i><i style="flex:'+(i?0:200)+'"></i></div>'+info(i?t('共享池减少，两笔仓位的可用缓冲都可能受影响。','Both positions may have less headroom in a shared pool.'):t('假设不开自动追加，B 的独立保证金不补给 A。','Without auto top-up, B’s isolated margin does not support A.'))+
      '<p>'+t('只演示资金边界。真实强平还要看标记价、维持保证金和平台规则。','This illustrates boundaries only. Mark price, maintenance and venue rules affect liquidation.')+'</p>');
    if (id==='08/0'||id==='08/1'||id==='08/7') {
      let step=index===7?2:index===1?1:0;
      panel(t('一部旧手机，一份模拟钱包','A wallet across two phones'),'<div data-view aria-live="polite"></div><button type="button"></button>', ['Ethereum · '+t('钱包','Wallets'),'https://ethereum.org/en/wallets/']);
      function renderWallet() {
        const titles=t(['创建演示钱包','模拟更换手机','查看恢复条件','重新体验'],['Create a demo','Change phones','Review recovery','Restart']);
        $('[data-view]').innerHTML=flow([[t('设备','Device'),t(['未创建','旧手机','新手机','新手机'][step],['None','Old','New','New'][step])],[t('账本','Ledger'),step?'DEMO · 30':'—'],[t('状态','Status'),t(['未开始','可签名','只读','待恢复'][step],['Ready','Can sign','View only','Pending'][step])]])+
          info(t(['这里不会生成真实密钥或地址，也不用输入任何资料。','模拟地址 DEMO 持有 30 枚练习币。钱包负责查看记录和请求签名。','换了设备，仍可查看同一地址的余额。旧手机的解锁密码不能单独恢复签名能力。','助记词钱包要有原恢复材料，其他方案按产品核对设备、备份和账户条件。不要在练习页面输入任何密钥。'][step],['No real address, key or user input.','The demo address has 30 practice tokens. A wallet reads records and requests signatures.','A public balance remains visible. An old phone PIN alone cannot restore signing.','Check the original recovery method, device and backup requirements. Never enter secrets here.'][step]));
        $('button').textContent=titles[step];
      }
      $('button').onclick=()=>{step=(step+1)%4;renderWallet();};renderWallet();
    }
    if(id==='08/2'||id==='08/3') switches(t('把两个问题分开问','Two independent questions'),t(['手机自管','离线签名','交易所托管'],['Mobile wallet','Offline signer','Custodian']),i=>
      flow([[t('谁控制密钥','Key control'),t(['本人','本人','平台'][i],['User','User','Provider'][i])],[t('是否联网','Key online?'),t(['通常联网','离线保管','依平台而定'][i],['Usually','Offline','Varies'][i])]])+info(t('即使用硬件设备，仍要读懂屏幕上将要确认的操作。','Check the requested action on the device even with a hardware wallet.')));
    if(id==='09/6'||id==='09/7') {
      const scenarios = [
        ['客服私信','Support DM','订单异常，发恢复词就能处理。','Send your recovery words to fix an order.','索要恢复材料，立即停止沟通。','Stop. Support does not need recovery words.'],
        ['空投通知','Airdrop','倒计时 60 秒，签署无限额度才能领取。','Approve unlimited spending in 60 seconds.','倒计时在催你忽略权限。拒绝请求。','Time pressure hides broad permissions. Decline.'],
        ['安装提醒','Installer','商店维护中，请安装群文件里的新版。','Install the group attachment during maintenance.','来源不明的安装包，先独立核对发布渠道。','Avoid unverified installers. Verify independently.'],
        ['好友消息','Friend','手机换号了，先帮我垫一笔，稍后解释。','New number. Send money now, details later.','换号加催款，改用原来认识的渠道核实。','Check via a previously known contact method.'],
        ['收益群','Profit group','后台显示有收益，提款前还要补保证金。','Pay a deposit to withdraw the profits shown.','界面数字不能证明能取出钱。别继续付款。','A displayed profit proves no access to funds. Stop paying.'],
        ['合作邀约','Partnership','先用主钱包签一段看不懂的消息，再谈合同。','Sign an unreadable message before seeing terms.','合作无需靠盲签来证明身份。拒绝并另行核实。','Decline unreadable requests and verify independently.']
      ];
      let k=0,score=0,answered=false;
      panel(t('站长防骗训练营','Scam spotting workshop'),'<div data-view></div>',safety);
      function ask(){
        answered=false;
        const s=scenarios[k], L=lang==='en'?1:0;
        const view=$('[data-view]');
        view.innerHTML='<b>'+(k+1)+' / 6　'+s[L]+'</b><p class="pr-message">“'+s[L+2]+'”</p><p>'+t('哪一个细节最值得警惕？','What is the strongest warning sign?')+'</p><div class="pr-list"></div><div class="pr-feedback" role="status"></div><button hidden data-next></button>';
        const correct=t(['索要恢复词','限时要求无限授权','改从群文件安装','陌生号码催付款','先付款才允许提现','签名内容无法核实'],['Recovery words requested','Urgent unlimited approval','Group installer','New number and urgency','Pay to withdraw','Unreadable signature'])[k];
        const options=t([
          ['只说异常，没说明订单类型','没有提供工单编号'],['没有说奖励何时到账','没有标出网络费'],['没有更新日志','没有写维护结束时间'],['没约定还款日期','没有说明金额'],['没有收益明细','没有说到账时间'],['没有列出报酬','没有约定交付日期']
        ],[
          ['No order type','No ticket number'],['No payout date','No fee estimate'],['Missing release notes','No maintenance end time'],['No repayment date','No amount mentioned'],['No profit breakdown','No payout schedule'],['No compensation listed','No delivery date']
        ])[k];
        options.splice([1,0,2,2,0,1][k],0,correct);
        options.forEach((value,j)=>{
          const b=document.createElement('button');b.textContent=value;
          b.onclick=()=>{
            if(answered)return;
            answered=true;
            if(value===correct)score++;
            b.setAttribute('aria-pressed','true');
            $('.pr-feedback').textContent=(value===correct?t('抓到关键了。','Yes. '):t('再看关键要求。','Focus on the request. '))+s[4+L]+'　'+score+' / '+(k+1);
            $('[data-next]').hidden=false;
          };
          $('.pr-list').appendChild(b);
        });
        const next=$('[data-next]');next.textContent=k===5?t('再练一次','Restart'):t('下一条消息 →','Next message →');
        next.onclick=()=>{k=(k+1)%6;if(!k)score=0;ask();$('.pr-list button').focus();};
      }
      ask();
    }
    if(id==='10/2'||id==='17/2') switches(t('给模拟收款页配对','Match a sample deposit page'),['TRON · TRC-20','Ethereum · ERC-20'],i=>
      flow([[t('发送 USDT','Send USDT'),i?'Ethereum':'TRON'],[t('接收 USDT','Receive USDT'),'Ethereum']])+
      info(i?t('网络匹配。还要检查资产版本、地址、备注与最低入账要求。','Network matches. Also check token version, address, memo and minimums.'):t('暂停。收款页只列出 Ethereum，不能凭同名资产推定支持 TRON。','Stop. The recipient only lists Ethereum. The ticker alone cannot confirm TRON support.')),
      0,['Tether · '+t('支持的网络','Networks'),'https://tether.to/en/supported-protocols/']);
    if(chapter==='10' && index>=4){
      const steps=[
        [['发起请求','Request','转出的是 USDT，网络费可能用另一种资产支付。','The fee asset can differ from USDT.'],['检查费用','Fee check','网络费与服务费分开列，确认单位。','Separate network and service fees.'],['代付条件','Sponsorship','检查谁代付、限额与最终扣款。','Check who pays, limits and final charges.']],
        [['已广播','Broadcast','有交易编号，执行结果仍待查。','The hash alone does not show success.'],['链上成功','On chain','显示 4 / 12，模拟平台仍在等待确认。','4 of 12 confirmations. The mock platform waits.'],['平台记账','Credited','达到示例确认数后还要匹配资产与账户。以实际入账记录为准。','After 12 confirmations the platform still checks the account and asset. Verify the actual credit.']],
        [['授权','Approve','允许指定合约动用有限数量。尚未发生兑换。','A specific allowance is granted. No swap yet.'],['核对报价','Quote','预计 100，容忍偏差 1%，简化最低收到 99。另查费用。','Expected 100 with 1% tolerance gives 99 minimum in this example. Check fees.'],['执行结果','Outcome','若只能收到 98，带该最低数量保护的交易会失败，仍可能消耗网络费。','At 98, the minimum check fails. A failed transaction can still cost gas.']],
        [['转出前','Before sending','核对目标网络、应用支持的代币合约、桥的输出版本、费用和最低到账额。','Verify the network, accepted contract, bridge output, fees and minimum receipt.'],['A 链转出','Sent on A','模拟转出 10 枚 USDC。A 链显示成功，先记下这笔转账的编号。','10 USDC sent on A. Save the transfer ID.'],['桥在处理','In progress','桥收到了请求，B 链还没有到账记录。先看进度，别重复转。','The bridge has the request. No receipt on B yet. Check progress before sending again.'],['B 链到账','Received on B','假设桥收 0.2 枚服务费，另付网络费。B 链应收到 9.8 枚 USDC。再核对应用是否支持收到的这个版本。','With a bridge fee of 0.2 USDC and network costs paid separately, B receives 9.8 USDC. Check the app supports this version.']]
      ][index-4];
      switches(t('逐步核对这笔记录','Inspect each step'),steps.map((s,j)=>(j+1)+' · '+t(s[0],s[1])),i=>info(t(steps[i][2],steps[i][3])),0,index===7?['Ethereum · Bridges','https://ethereum.org/en/bridges/']:null);
    }
    if(id==='11/9'){
      const fields=t(['项目名称与官方入口','产品与用户','代币用途','流通、估值与解锁','合约与管理员权限','可验证数据与日期','主要风险与退出方式','我仍然不理解的地方'],['Project and official site','Product and users','Token use','Supply, valuation and unlocks','Contract and admin powers','Data, sources and dates','Risks and exit options','Open questions']);
      const title=t('我的项目笔记','My project notes');
      panel(title,'<details><summary>'+t('展开填写一页研究记录','Fill out the research sheet')+'</summary><div data-fields></div><p>'+t('选填，离开本页前可下载。请勿填写个人或钱包信息。','Optional. Download before leaving. Leave out personal and wallet details.')+'</p><div class="pr-options"><button type="button">'+t('下载笔记','Download notes')+'</button></div></details>');
      $('[data-fields]').innerHTML=fields.map(x=>'<label>'+x+'<textarea maxlength="1600"></textarea></label>').join('');
      $('button').onclick=()=>{
        const a=document.createElement('a');
        const lines=Array.from(root.querySelectorAll('textarea'),(el,i)=>fields[i]+'\n'+el.value);
        a.href=URL.createObjectURL(new Blob([[title,...lines].join('\n\n')],{type:'text/plain;charset=utf-8'}));
        a.download='project-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
      };
    }
    if(id==='12/2'){
      panel(t('抵押物跌多少会碰到清算线？','When can liquidation occur?'),
        '<p>'+t('模拟 Aave 的单一抵押物模型。假设清算阈值 80%，所有金额同一单位，暂不计算利息。','Simplified Aave example. One collateral asset, hypothetical 80% threshold, common units and no interest.')+'</p>'+
        '<label>'+t('抵押物价值','Collateral')+' <b id="pr-c"></b><input type="range" min="500" max="1500" step="10" value="1100"></label>'+
        '<label>'+t('当前债务','Debt')+' <b id="pr-d"></b><input type="range" min="400" max="1000" step="10" value="800"></label><div data-view aria-live="polite"></div><button>'+t('还原例子','Reset')+'</button>',
        ['Aave · '+t('健康因子与清算','Health factor and liquidations'),'https://aave.com/help/borrowing/liquidations']);
      const [a,b]=root.querySelectorAll('input');
      function compute(){
        const c=+a.value,d=+b.value,adjusted=c*8/10,h=adjusted/d;
        $('#pr-c').textContent=c;$('#pr-d').textContent=d;
        $('[data-view]').innerHTML=flow([[t('调整后价值','Adjusted'),adjusted],[t('债务','Debt'),d],[t('健康因子','Health factor'),h.toFixed(3)]])+
          '<p>'+c+' × 80% ÷ '+d+' ≈ '+h.toFixed(3)+'</p>'+info(h<1?t('低于 1，进入可清算范围。这里没有模拟实际清算成交。','Below 1. Eligible for liquidation, not necessarily executed.'):h===1?t('正好等于 1。抵押物再跌一点，就会低于阈值。','Exactly 1. Any further fall crosses the threshold.'):t('高于 1。试着让抵押物降到 '+(d/0.8).toFixed(1)+' 附近。','Above 1. Try collateral near '+(d/0.8).toFixed(1)+'.'));
      }
      a.oninput=b.oninput=compute;$('button').onclick=()=>{a.value=1100;b.value=800;compute();};compute();
    }
    if(id==='12/3') switches(t('赚到手续费，为什么还落后？','Fees earned, but still behind?'),t(['不含手续费','另收 3','另收 10'],['No fees','Add 3','Add 10']),i=>{
      const f=[0,3,10][i],diff=122+f-130;
      return flow([[t('直接持有','Hold'),130],[t('池内含费用','Pool + fees'),122+f],[t('相对差额','Difference'),(diff>0?'+':'')+diff]])+
        info(t('假设同一批资产同一时点，池中份额价值 122，单列费用收益。交易改变了池内两种资产的数量比例。相对持有落后，不代表本金一定亏损。','At the same time the pool share is 122 before fees. Swaps change the mix of assets. Underperforming a hold does not necessarily mean losing principal.'));
    },0,['Uniswap · '+t('无常损失','Impermanent loss'),'https://support.uniswap.org/hc/en-us/articles/20904453751693-What-is-Impermanent-Loss']);
    if(chapter==='12'&&![2,3].includes(index)){
      const examples=[
        ['先看再决定','Explore first','你想弄清一个应用能做什么。页面展示历史提案，又催你连接钱包。','A site shows previous votes and asks for a connection.','查看公开提案','Read proposals','先读提案的内容、时间和执行状态。这个步骤不需要花钱或签名。','Read dates, text and execution status without spending or signing.','申请操作权限','Request access','签名可能产生实际权限，当前任务只需要读记录。','A signature may grant powers. This task needs only public data.'],
        ['一次兑换有几笔成本？','What does a swap cost?','小安想用代币换取另一种资产。甲预计收到 102，乙预计收到 100。两种费用已折成同一单位。','Two quotes return 102 and 100. Costs use the same unit.','甲 · 看明细','A · Details','网络成本 4，模拟净到手 98。还要看最低收到量。','Network cost 4. Net 98. Check minimum received.','乙 · 看明细','B · Details','网络成本 1，模拟净到手 99。报价变化和合约风险另计。','Network cost 1. Net 99. Quotes and contract risks can change.'],
        null,null,
        ['两个 5% 背后的区别','Two offers at 5%','小安两天后要用钱。两个产品都显示年化 5%，你会先查哪份条款？','You need funds in two days. Both offers display 5% annually.','原生质押','Staking','参与验证获得奖励。本例退出需排队，时间未定，还要查验证失误的惩罚。','Rewards come from validation. Exit queues and penalties matter.','借贷产品','Lending','借款人支付利息。本例可申请赎回，但池子流动性不足会影响到账。','Borrowers pay interest. Low liquidity can delay redemption.'],
        ['积分到底值多少？','What are points worth?','完成测试任务用了两小时，页面显示 500 分。有人在群里报出兑换价。','Two hours earned 500 points. A chat claims a conversion rate.','查看条款','Read terms','条款只说积分记录参与，不承诺兑换。可确认的成本有时间，收益仍未知。','The terms track activity only. Time is spent. Rewards remain unknown.','核对领取页','Inspect claim','陌生页面要求签署大额授权。先停止，不要为未经证实的奖励扩大权限。','An unfamiliar page requests broad spending rights. Stop and verify.'],
        ['收藏品与使用许可','Collectible and licence','创作者把作品做成数字收藏品。小安想在咖啡杯上印这张图出售。','A collector wants to print digital artwork on mugs for sale.','看链上记录','Read record','转移记录能帮助核对代币归属，不能单凭它推断图像商用范围。','A transfer record alone cannot establish commercial rights.','看授权说明','Read licence','假设仅限个人展示，商用超出示例许可范围。另查授权主体、期限和费用。','The sample licence covers personal display. Check issuer, scope, duration and fees.'],
        ['一场社区投票','A community vote','虚构游戏的社区想用金库奖励玩家。投票已通过，奖励还没到账。','A game community approves player rewards. No payment is visible.','看投票','Vote','参与者按规则表达意见。模拟提案还要等待两天才允许执行。','The vote expresses support. A two-day delay still applies.','看执行','Execution','还缺执行记录。奖励从金库支出，需核对预算、领取条件和权限。','No execution record yet. Check treasury budget, eligibility and permissions.'],
        ['估值与退出','Value versus exit','同一枚热门代币显示最新价 10。模拟买盘只有 5 枚愿出 10，其余最多 95 枚愿出 6。','Last price 10. Bids cover 5 units at 10 and another 95 at 6.','模拟卖 5 枚','Sell 5','5 × 10 = 50。小额成交价不能直接套用到大额。','5 × 10 = 50. A small fill does not establish a large exit price.','模拟卖 100 枚','Sell 100','5 × 10 + 95 × 6 = 620。余额页按最新价估算为 1,000。还未计费用。','5 × 10 + 95 × 6 = 620 before fees, despite a displayed value of 1,000.'],
        ['同一个事件，两种规则','Same event, different rules','12 月 31 日发布预告，1 月 3 日才开放使用。判断「年底前上线」前先读模拟条款。','A teaser appears Dec 31. Public access opens Jan 3. Did it launch by year-end?','以预告为准','Teaser','按第一份条款满足条件。还应核对时区和指定来源。','Yes under these terms. Check the time zone and named source.','以开放为准','Access','按第二份条款未满足。读错裁决规则可能损失全部投入。','No under these terms. Misreading the rules can cost the whole stake.'],
        ['名字里有股票代码','A ticker in a name','两个虚构代币都跟踪同一指数。为什么还要读两份文件？','Two fictional instruments track one index. Why read both documents?','产品甲','Product A','条款约定按指数变化结算差价，未授予股东投票权。要查对手方履约风险。','Cash settlement tracks changes. No votes are specified. Check counterparty risk.','产品乙','Product B','声称有托管资产，尚未提供赎回说明。先查托管证据和持有人权利。','Custody is claimed. Redemption terms are missing. Check evidence and rights.'],
        ['算力收入还是补贴？','Revenue or subsidy?','一个虚构算力节点本月收 80，运行成本 60。AI 助手只负责读取运行记录。','A compute node receives 80 and spends 60. An AI assistant only reads logs.','拆分收入','Revenue','客户实际支付 30，另有项目补贴 50。补贴消失后，只算这两项将亏 30。','Clients paid 30 and subsidies added 50. Without subsidies the shortfall is 30.','检查权限','Permissions','只读日志已够用。付款和提取权限会增加不必要的损失风险。','Read-only logs suffice. Payment and withdrawal powers add risk.']
      ][index];
      const l=lang==='en'?1:0;
      panel(examples[l],'<p>'+examples[2+l]+'</p>'+[4,8].map(j=>'<details><summary>'+examples[j+l]+'</summary><p>'+examples[j+l+2]+'</p></details>').join(''));
    }
  }
  window.CoursePractice={mount};
})();
