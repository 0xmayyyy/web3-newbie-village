/* Chapter 01 lesson shell. Structure and CSS match demo-b (night) and demo-a (day).
   Module titles are the only added words. Lesson sentences stay the site's own. */
(function (global) {
  var LABELS = {
    intro: { zh: '介绍', en: 'Introduction', eye: 'INTRODUCTION' },
    diagram: { zh: '图解', en: 'Diagram', eye: 'DIAGRAM' },
    example: { zh: '例子', en: 'Example', eye: 'EXAMPLE' },
    risk: { zh: '风险提醒', en: 'Risk note', eye: 'RISK NOTE' },
    quiz: { zh: '小测', en: 'Short quiz', eye: 'QUIZ' }
  };
  var ICONS = ['book', 'code', 'chart', 'cube', 'grid', 'check'];
  var SPRITE = "<svg aria-hidden=\"true\" style=\"position:absolute;width:0;height:0;overflow:hidden\"><defs>\n<symbol id=\"lb-compass\" viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".7\"/><path d=\"M20 1l4.4 14.6L39 20l-14.6 4.4L20 39l-4.4-14.6L1 20l14.6-4.4z\" fill=\"currentColor\" opacity=\".85\"/><path d=\"M20 7v26M7 20h26\" stroke=\"#151222\" stroke-width=\".8\"/><circle cx=\"20\" cy=\"20\" r=\"3\" fill=\"#151222\"/></symbol>\n<symbol id=\"lb-book\" viewBox=\"0 0 24 24\"><path d=\"M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-code\" viewBox=\"0 0 24 24\"><path d=\"M8 6l-6 6 6 6m8-12l6 6-6 6M14 3l-4 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-chart\" viewBox=\"0 0 24 24\"><path d=\"M3 3v18h18M6 15l5-5 4 3 6-8m-5 0h5v5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-cube\" viewBox=\"0 0 24 24\"><path d=\"M12 2L3 7v10l9 5 9-5V7zm0 0v10m-9-5l9 5 9-5m-9 5v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-bulb\" viewBox=\"0 0 24 24\"><path d=\"M8 16c0-3-3-3-3-7a7 7 0 0114 0c0 4-3 4-3 7M8 18h8m-7 3h6M12 5v5m-3-2l3 2 3-2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"lb-clock\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M12 6v6l4 2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"lb-sound\" viewBox=\"0 0 24 24\"><path d=\"M4 9h4l5-4v14l-5-4H4zM17 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"lb-bookmark\" viewBox=\"0 0 24 24\"><path d=\"M6 3h12v18l-6-4-6 4z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-check\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M7 12l3 3 7-7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n<symbol id=\"lb-lock\" viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M8 10V7a4 4 0 018 0v3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></symbol>\n<symbol id=\"lb-menu\" viewBox=\"0 0 24 24\"><path d=\"M4 6h16M4 12h16M4 18h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></symbol>\n<symbol id=\"lb-grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/></symbol>\n</defs></svg>";
  var current = null;

  function kindOf(tag, className, text) {
    tag = String(tag || '').toUpperCase();
    className = className || '';
    var flat = String(text || '').replace(/\s+/g, ' ').trim();
    if (/(^|\s)quiz(\s|$)/.test(className)) return 'quiz';
    if (tag === 'TABLE' || className.indexOf('table-wrap') >= 0) return 'diagram';
    if (tag === 'UL' || tag === 'OL') return 'example';
    if (tag !== 'P') return 'intro';
    if (/白皮书原文|bitcoin\.org|white paper\?/i.test(flat)) return 'example';
    if (/^「记录防篡改」也不等于|^A record that resists tampering does not mean/.test(flat)) return 'risk';
    if (/^但「Web3」标签不保证|^But a Web3 label does not mean/.test(flat)) return 'risk';
    if (/^代码会有漏洞|^Code can have bugs/.test(flat)) return 'risk';
    if (/^价格上涨不一定代表|^A rising price does not necessarily mean/.test(flat)) return 'risk';
    return 'intro';
  }

  function label(kind, lang) {
    var row = LABELS[kind] || LABELS.intro;
    return lang === 'en' ? row.en : row.zh;
  }

  function eye(kind) {
    return (LABELS[kind] || LABELS.intro).eye;
  }

  function plan(blocks) {
    var lead = -1;
    var kinds = blocks.map(function (block, index) {
      var kind = kindOf(block.tag, block.className, block.text);
      if (lead < 0 && kind !== 'quiz' && String(block.tag || '').toUpperCase() === 'P') lead = index;
      return kind;
    });
    return kinds.map(function (kind, index) {
      if (index === lead) return 'hero';
      if (kind === 'quiz') return 'quiz';
      if (kind === 'risk') return 'takeaway';
      return 'tab';
    });
  }

  function splitSentences(text, lang) {
    var flat = String(text || '').replace(/\s+/g, ' ').trim();
    var parts = [];
    var buf = '';
    var i;
    for (i = 0; i < flat.length; i++) {
      buf += flat[i];
      var ch = flat[i];
      var end = false;
      if ('。！？'.indexOf(ch) >= 0) end = true;
      else if (lang === 'en' && (ch === '.' || ch === '!' || ch === '?')) {
        var prev = flat[i - 1] || '';
        var next = flat[i + 1] || '';
        if (ch === '.' && /\d/.test(prev) && /\d/.test(next)) end = false;
        else if (next && /[A-Za-z0-9]/.test(next)) end = false;
        else end = true;
      }
      if (end) {
        if (buf.trim()) parts.push(buf.trim());
        buf = '';
      }
    }
    if (buf.trim()) parts.push(buf.trim());
    return parts;
  }

  function blockIsRich(block) {
    var tag = String(block.tag || '').toUpperCase();
    var cls = String(block.className || '');
    if (tag === 'UL' || tag === 'OL' || tag === 'TABLE') return true;
    if (cls.indexOf('table-wrap') >= 0) return true;
    if (block.el && block.el.querySelector && block.el.querySelector('a, table, ul, ol, img')) return true;
    if (/<a\b|<table\b|<ul\b|<ol\b/i.test(block.raw || '')) return true;
    return false;
  }

  function isExampleSentence(sentence) {
    return /^(例如|比如|for example\b|e\.g\.)/i.test(String(sentence || '').trim());
  }

  function splitClaim(sentence, lang) {
    var s = String(sentence || '').trim();
    if (lang !== 'en') {
      var at = s.indexOf('，');
      if (at > 1 && at < s.length - 1) return { title: s.slice(0, at + 1), body: s.slice(at + 1).trim() };
      return { title: '', body: s };
    }
    var i;
    for (i = 0; i < s.length; i++) {
      if (s.charAt(i) !== ',') continue;
      var prev = s.charAt(i - 1);
      var after = s.slice(i + 1);
      if (/\d/.test(prev) && /^\s*\d/.test(after)) continue;
      if (i > 1 && i < s.length - 2) return { title: s.slice(0, i + 1).trim(), body: after.trim() };
    }
    return { title: '', body: s };
  }

  function shortLabel(sentence, fallback) {
    var s = String(sentence || '').replace(/[「」"'“”]/g, '').replace(/^[📄\s]+/, '').trim();
    var cut = s.split(/[，,、：:。！？!?]/)[0].trim();
    var max = /[A-Za-z]/.test(cut) ? 24 : 8;
    if (cut.length > max) cut = cut.slice(0, max).trim();
    if (cut.length < 2) return fallback;
    return cut;
  }

  function blockText(group) {
    return group.map(function (block) { return block.text || ''; }).join('\n');
  }

  function isListBlock(block) {
    var tag = String(block.tag || '').toUpperCase();
    var cls = String(block.className || '');
    return tag === 'UL' || tag === 'OL' || tag === 'TABLE' || cls.indexOf('table-wrap') >= 0;
  }

  /* Keep original paragraphs whole. Link intros stay with the list that follows.
     More than four groups collapse by a few markers that are already in the text
     (white paper, genesis block, issuance cap, the link list). Anything still
     over four becomes one 介绍 block. Titles are never a cut-off sentence. */
  function groupIntro(intro) {
    var groups = [];
    var i;
    for (i = 0; i < intro.length; i++) {
      var block = intro[i];
      var next = intro[i + 1];
      var linkIntro = /白皮书原文|white paper\?|Want to read the white paper/i.test(block.text || '');
      if (linkIntro && next && isListBlock(next)) {
        groups.push([block, next]);
        i++;
        continue;
      }
      groups.push([block]);
    }
    if (groups.length <= 4) return groups;
    var story = [];
    var genesis = null;
    var supply = null;
    var links = null;
    groups.forEach(function (group) {
      var text = blockText(group);
      var hasList = group.some(isListBlock);
      if ((hasList || /白皮书原文|Want to read the white paper|white paper\?/i.test(text)) && !links) {
        links = group;
        return;
      }
      if (/发行总量|issuance cap/i.test(text) && !supply) {
        supply = group;
        return;
      }
      if (/创世区块|genesis block/i.test(text) && !genesis) {
        genesis = group;
        return;
      }
      story = story.concat(group);
    });
    var folded = [];
    if (story.length) folded.push(story);
    if (genesis) folded.push(genesis);
    if (supply) folded.push(supply);
    if (links) folded.push(links);
    if (!folded.length || folded.length > 4) {
      return [intro.slice()];
    }
    return folded;
  }

  /* Only the chapter 02 CEX/DEX lesson: two short openers stay prose, then CEX and DEX. */
  function splitCexDex(blocks) {
    if (!blocks || blocks.length !== 5) return null;
    var venue = null;
    var lead = null;
    var cex = null;
    var dex = null;
    var parts = null;
    var other = 0;
    blocks.forEach(function (block) {
      var text = block.text || '';
      if (/交易场所的分类|classify the venue/i.test(text) && !venue) venue = block;
      else if (/公司帮你管账|keeping the books/i.test(text) && !lead) lead = block;
      else if (/中心化交易所|is a centralized exchange/i.test(text) && !cex) cex = block;
      else if (/去中心化交易|decentralized trading/i.test(text) && !dex) dex = block;
      else if (/中心化环节|centralized pieces/i.test(text) && !parts) parts = block;
      else other++;
    });
    if (!venue || !lead || !cex || !dex || !parts || other) return null;
    return { prose: [venue, lead], cex: [cex], dex: [dex, parts] };
  }

  function titleFor(group, lang, total) {
    var text = blockText(group);
    var topic = topicLabel(text, lang);
    if (topic) return { label: topic, nodes: group };
    var hasList = group.some(isListBlock);
    if (hasList || /白皮书原文|Want to read the white paper/i.test(text)) {
      return { label: lang === 'en' ? 'The white paper' : '白皮书原文', nodes: group };
    }
    if (/发行总量|issuance cap/i.test(text)) {
      return { label: lang === 'en' ? 'The issuance cap' : '发行总量', nodes: group };
    }
    if (/创世区块|genesis block/i.test(text)) {
      return { label: lang === 'en' ? 'The genesis block' : '创世区块', nodes: group };
    }
    if (group.length > 1 && /白皮书|white paper/i.test(text)) {
      return { label: lang === 'en' ? 'The Bitcoin white paper' : '比特币白皮书', nodes: group };
    }
    if (group.length === 1 && !blockIsRich(group[0]) && String(group[0].tag || '').toUpperCase() === 'P') {
      var sens = splitSentences(group[0].text, lang);
      if (sens.length) return { sentence: sens[0], rest: sens.slice(1), index: group[0].index };
    }
    return { label: label('intro', lang), nodes: group };
  }

  function topicLabel(text, lang) {
    var en = lang === 'en';
    if (/教学虚构|Fictional teaching example/i.test(text)) return en ? 'Teaching example' : '教学例子';
    if (/早期参与|Early participation/i.test(text)) return en ? 'Early-stage risk' : '早期风险';
    if (/首次发行|first issuance/i.test(text)) return en ? 'Issuance and subscription' : '发行与认购';
    return '';
  }

  function isOrdinaryParagraph(block) {
    if (String(block.tag || '').toUpperCase() !== 'P') return false;
    if (blockIsRich(block) || isListBlock(block)) return false;
    if (/白皮书原文|white paper\?|Want to read the white paper|bitcoin\.org/i.test(block.text || '')) return false;
    return true;
  }

  /* One or two ordinary paragraphs do not need tabs.
     A table plus one following short paragraph also stays together as prose. */
  function isShortProse(groups) {
    if (!groups.length || groups.length > 2) return false;
    var i;
    for (i = 0; i < groups.length; i++) {
      if (groups[i].length !== 1 || !isOrdinaryParagraph(groups[i][0])) return false;
    }
    return true;
  }

  function isOneParagraph(groups) {
    return groups.length === 1 && groups[0].length === 1 && String(groups[0][0].tag || '').toUpperCase() === 'P';
  }

  function isTableWithNote(groups) {
    if (groups.length < 1 || groups.length > 2) return false;
    var lists = 0;
    var paras = 0;
    var i;
    for (i = 0; i < groups.length; i++) {
      if (groups[i].length === 1 && isListBlock(groups[i][0])) lists++;
      else if (groups[i].length === 1 && isOrdinaryParagraph(groups[i][0])) paras++;
      else return false;
    }
    return lists === 1 && paras <= 1;
  }

  function namedSplit(groups, lang) {
    if (!groups || groups.length < 2 || groups.length > 4) return false;
    var i;
    for (i = 0; i < groups.length; i++) {
      var titled = titleFor(groups[i], lang, groups.length);
      if (!labelFits(groups[i], titled)) return false;
    }
    return true;
  }

  function labelFits(group, titled) {
    if (!titled || titled.sentence || !titled.label) return false;
    var text = blockText(group);
    var name = titled.label;
    if (name === '比特币白皮书' || name === 'The Bitcoin white paper') return group.length > 1 && /白皮书|white paper/i.test(text);
    if (name === '创世区块' || name === 'The genesis block') return /创世区块|genesis block/i.test(text);
    if (name === '发行总量' || name === 'The issuance cap') return /发行总量|issuance cap/i.test(text);
    if (name === '白皮书原文' || name === 'The white paper') return /白皮书原文|Want to read the white paper|bitcoin\.org/i.test(text);
    if (name === '发行与认购' || name === 'Issuance and subscription') return group.length === 1 && /首次发行|first issuance/i.test(text);
    if (name === '教学例子' || name === 'Teaching example') return group.length === 1 && /教学虚构|Fictional teaching example/i.test(text);
    if (name === '早期风险' || name === 'Early-stage risk') return group.length === 1 && /早期参与|Early participation/i.test(text);
    return false;
  }

  /* Later chapters: whole paragraphs, 2–4 short names. Trailing labs and tools stay outside the cards. */
  var MANUAL = {
    '03/0': [['意思', 'Meaning', 2], ['教学例子', 'Teaching example', 1], ['容易搞错', 'Easy to mix up', 1]],
    '03/1': [['市值', 'Market cap', 3], ['FDV', 'FDV', 1], ['容易搞错', 'Easy to mix up', 1]],
    '03/2': [['占比', 'Your share', 1], ['三个量', 'Three amounts', 2], ['增发解锁', 'Issuance and unlocks', 1], ['要查清', 'What to check', 1]],
    '03/3': [['两回事', 'Not the same', 2], ['教学例子', 'Teaching example', 1], ['刷量', 'Wash volume', 1]],
    '03/4': [['价差', 'The spread', 1], ['价格影响', 'Price impact', 1], ['滑点', 'Slippage', 1], ['教学例子', 'Teaching example', 1]],
    '03/5': [['每一步', 'Each step', 2], ['提现费', 'Withdrawal fee', 1], ['算一笔', 'A sample sum', 3]],
    '03/6': [['回本', 'Getting back', 2], ['公式', 'The formula', 3], ['教学例子', 'Teaching example', 1]],
    '03/7': [['买什么', 'What you buy', 2], ['花多少', 'What you pay', 1], ['能不能退', 'Can you exit', 1], ['最坏', 'Worst case', 2]],
    '04/0': [['入金出金', 'In and out', 2], ['三种位置', 'Three places', 2], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 1]],
    '04/1': [['不是一家', 'Not one company', 2], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 1]],
    '04/2': [['先保管', 'Lock it first', 1], ['设置顺序', 'The order', 2], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 1]],
    '04/3': [['看到手', 'What you receive', 2], ['教学例子', 'Teaching example', 3], ['充值网络', 'Deposit network', 1]],
    '04/4': [['截图不够', 'Screenshots', 2], ['操作顺序', 'The order', 2], ['别踩坑', 'Pitfalls', 1]],
    '04/5': [['先看懂', 'Learn the flow', 1], ['下单步骤', 'The steps', 2], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 1]],
    '04/6': [['三件事', 'Three actions', 4], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 2]],
    '04/7': [['余额在哪', 'Where it sits', 2], ['几个账户', 'The accounts', 3], ['教学例子', 'Teaching example', 1], ['别踩坑', 'Pitfalls', 1]],
    '05/1': [['CEX', 'CEX', 1], ['DEX', 'DEX', 1], ['中心化环节', 'Centralized parts', 1]],
    '05/5': [['是什么', 'What it is', 1], ['真实案例', 'A real case', 1]],
    '06/2': [['四价', 'Four prices', 1], ['别只看色', 'Not just color', 1], ['教学例子', 'Teaching example', 1]],
    '07/0': [['杠杆', 'Leverage', 1], ['合约', 'Contracts', 1], ['教学例子', 'Teaching example', 1]],
    '07/2': [['保证金', 'Margin', 1], ['影响范围', 'What is at risk', 1], ['教学例子', 'Teaching example', 1]],
    '07/3': [['爆仓', 'Liquidation', 1], ['触发价', 'The trigger', 1], ['没有公式', 'No shortcut', 1], ['教学例子', 'Teaching example', 1]],
    '07/5': [['风险预算', 'Risk budget', 3], ['怎么算', 'The calculation', 5], ['杠杆', 'Leverage', 2], ['教学例子', 'Teaching example', 1]],
    '07/6': [['量与位', 'Volume and levels', 1], ['不够', 'Not enough', 1], ['常见指标', 'Common indicators', 1]],
    '08/0': [['是什么', 'What it is', 1], ['恢复方式', 'Recovery', 1], ['教学例子', 'Teaching example', 1]],
    '08/1': [['三样东西', 'Three secrets', 1], ['密码', 'The password', 1], ['教学例子', 'Teaching example', 1]],
    '08/2': [['两种分法', 'Two ways to sort', 1], ['硬件', 'Hardware', 1], ['教学例子', 'Teaching example', 1]],
    '08/4': [['是什么', 'What it is', 4], ['和交易所', 'Versus the exchange', 2], ['怎么开始', 'How to start', 3], ['资料', 'Sources', 1]],
    '08/5': [['先学会', 'Learn first', 1], ['小额', 'Small amounts', 1], ['长期存放', 'Long-term holding', 1], ['不是保险箱', 'Not a safe', 1]],
    '09/0': [['不外传', 'Do not share', 1], ['离线备份', 'Offline backup', 1], ['假客服', 'Fake support', 1]],
    '09/2': [['连接', 'Connecting', 1], ['签名', 'Signing', 1], ['授权', 'Approval', 1], ['先停', 'Stop first', 2]],
    '09/3': [['能查什么', 'What it checks', 1], ['官网', 'The site', 1], ['扩展', 'The extension', 1], ['只是辅助', 'Only a helper', 1]],
    '09/7': [['黑U', 'Dirty funds', 2], ['杀猪盘', 'Romance scams', 2], ['跑分', 'Mule accounts', 2]],
    '09/8': [['别复制', 'Do not copy', 1], ['清应用', 'Clean the device', 1], ['清空不够', 'Not undone', 1], ['地址被换', 'Swapped addresses', 1]],
    '10/1': [['四项检查', 'Four checks', 1], ['真实案例', 'A real case', 1], ['还要看', 'Also check', 1]],
    '10/2': [['选对网络', 'Match the network', 3], ['教学例子', 'Teaching example', 1]],
    '10/4': [['路费', 'The fee', 3], ['教学例子', 'Teaching example', 1]],
    '10/5': [['怎么查', 'How to look', 1], ['两件事', 'Two statuses', 1], ['教学例子', 'Teaching example', 1]],
    '10/6': [['是什么', 'What it is', 1], ['先授权', 'Approve first', 1], ['教学例子', 'Teaching example', 1]],
    '10/7': [['是什么', 'What it is', 1], ['要检查', 'What to check', 1], ['教学例子', 'Teaching example', 3]],
    '12/0': [['先有钱包', 'Start with a wallet', 1], ['币安钱包', 'Binance Wallet', 4]],
    '12/4': [['原生质押', 'Native staking', 1], ['平台理财', 'Platform yield', 1], ['年化', 'The annual rate', 1]],
    '12/8': [['涨和归零', 'Surge and zero', 1], ['不是彩票', 'Not a lottery', 1], ['一起算', 'Count both', 1]],
    '12/9': [['是什么', 'What it is', 2], ['不一定赚', 'Not a sure gain', 1], ['先看清', 'Read the rules', 2]],
    '17/0': [['案例', 'The case', 3], ['两个平台', 'Two platforms', 2], ['怎么判断', 'How to tell', 3], ['先确认', 'Confirm first', 2]],
    '17/1': [['对照', 'Side by side', 1], ['三步', 'Three checks', 1], ['核心', 'The point', 1]],
    '17/2': [['总览', 'The path', 1], ['确认平台', 'The platform', 4], ['核对信息', 'The details', 5], ['自检', 'The self-check', 7]],
    '17/3': [['先留证', 'Save proof', 4], ['不能划走', 'Cannot seize', 3], ['链上难追', 'On-chain is hard', 2], ['转前核对', 'Check first', 5]]
  };

  function isChrome(block) {
    var cls = String(block.className || '');
    if (cls.indexOf('ch03-lab') >= 0 || cls.indexOf('tool-grid') >= 0) return true;
    if (block.widget) return true;
    if (block.el && block.el.getAttribute && block.el.getAttribute('data-widget')) return true;
    if (/data-widget=/.test(block.raw || '')) return true;
    return false;
  }

  function manualSplit(intro, lessonKey, lang) {
    var spec = MANUAL[lessonKey];
    if (!spec) return null;
    var end = intro.length;
    var chrome = [];
    while (end > 0 && isChrome(intro[end - 1])) {
      chrome.unshift(intro[end - 1]);
      end--;
    }
    var body = intro.slice(0, end);
    var need = 0;
    var i;
    for (i = 0; i < spec.length; i++) need += spec[i][2];
    if (need !== body.length || spec.length < 2 || spec.length > 4) return null;
    var cursor = 0;
    var cards = spec.map(function (row) {
      var nodes = body.slice(cursor, cursor + row[2]);
      cursor += row[2];
      var name = lang === 'en' ? row[1] : row[0];
      return { kind: 'intro', heading: name, tabLabel: name, nodes: nodes, countHeading: false };
    });
    return { cards: cards, after: chrome };
  }

  function cardsFromBlocks(blocks, lang, lessonKey) {
    var where = plan(blocks);
    var tip = null;
    var intro = [];
    blocks.forEach(function (block, index) {
      block.index = index;
      var slot = where[index];
      if (slot === 'takeaway') tip = { index: index, kind: 'risk', text: block.text || '' };
      else if (slot === 'tab') intro.push(block);
    });
    var manual = manualSplit(intro, lessonKey, lang);
    if (manual) return { cards: manual.cards, after: manual.after, tip: tip };
    var cexDex = splitCexDex(intro);
    if (cexDex) {
      return {
        cards: [
          { kind: 'intro', heading: 'CEX', tabLabel: 'CEX', nodes: cexDex.cex, countHeading: false },
          { kind: 'intro', heading: 'DEX', tabLabel: 'DEX', nodes: cexDex.dex, countHeading: false }
        ],
        prose: cexDex.prose,
        tip: tip
      };
    }
    var groups = groupIntro(intro);
    if (!groups.length) return { cards: [], tip: tip };
    if (isShortProse(groups) || isTableWithNote(groups) || isOneParagraph(groups) || !namedSplit(groups, lang)) {
      return {
        cards: [{
          kind: 'intro',
          heading: label('intro', lang),
          tabLabel: label('intro', lang),
          nodes: intro,
          countHeading: false,
          plain: true
        }],
        tip: tip,
        plain: true
      };
    }
    var cards = groups.map(function (group) {
      var titled = titleFor(group, lang, groups.length);
      if (titled.sentence) {
        return {
          kind: 'intro',
          heading: titled.sentence,
          tabLabel: titled.sentence,
          rest: titled.rest,
          sourceIndex: titled.index,
          countHeading: true
        };
      }
      var kind = 'intro';
      group.forEach(function (block) {
        var nextKind = kindOf(block.tag, block.className, block.text);
        if (nextKind === 'diagram' || nextKind === 'example') kind = nextKind;
      });
      return {
        kind: kind,
        heading: titled.label,
        tabLabel: titled.label,
        nodes: titled.nodes,
        countHeading: false
      };
    });
    return { cards: cards, tip: tip };
  }

  function layoutPieces(blocks, lang, lessonKey) {
    var built = cardsFromBlocks(blocks, lang, lessonKey);
    var where = plan(blocks);
    var pieces = [];
    blocks.forEach(function (block, index) {
      if (where[index] === 'hero' || where[index] === 'quiz') {
        pieces.push({ index: index, slot: where[index], role: where[index], text: block.text || '' });
      }
    });
    if (built.tip) pieces.push({ index: built.tip.index, slot: 'takeaway', role: 'tip', text: built.tip.text });
    (built.prose || []).forEach(function (block) {
      pieces.push({ index: block.index, slot: 'prose', role: 'body', text: block.text || '' });
    });
    (built.after || []).forEach(function (block) {
      pieces.push({ index: block.index, slot: 'after', role: 'body', text: block.text || '' });
    });
    built.cards.forEach(function (card) {
      if (card.plain && card.nodes) {
        card.nodes.forEach(function (block) {
          pieces.push({ index: block.index, slot: 'prose', role: 'body', text: block.text || '' });
        });
        return;
      }
      if (card.nodes) {
        card.nodes.forEach(function (block) {
          pieces.push({ index: block.index, slot: 'tab', role: 'body', text: block.text || '' });
        });
        return;
      }
      if (card.countHeading && card.heading) {
        pieces.push({ index: card.sourceIndex, slot: 'tab', role: 'title', text: card.heading });
      }
      (card.rest || []).forEach(function (sentence) {
        pieces.push({ index: card.sourceIndex, slot: 'tab', role: 'text', text: sentence });
      });
    });
    return pieces;
  }

  function uiPack(lang) {
    var en = lang === 'en';
    return {
      universe: en ? 'Explore the universe' : '探索宇宙',
      learn: en ? 'Learning center' : '学习中心',
      lab: en ? 'Market lab' : '行情实验室',
      back: en ? 'Explore every planet' : '探索全部星球',
      journey: 'YOUR LEARNING JOURNEY',
      menu: en ? 'Lessons' : '目录',
      save: en ? 'Save a note' : '收藏笔记',
      saved: en ? 'Saved' : '已收藏',
      day: en ? 'Day mode' : '日间模式',
      night: en ? 'Night mode' : '夜间模式',
      toDay: en ? 'Switch to day mode' : '切换至日间模式',
      toNight: en ? 'Switch to night mode' : '切换至夜间模式',
      caption: en ? 'Open a card to read the original text of this lesson.' : '点开卡片，查看这一节的原文。',
      quizBadge: en ? 'Checked as soon as you answer' : '一点就对答案',
      progress: function (n, m) { return en ? 'Finished ' + n + ' / ' + m + ' lessons' : '已完成 ' + n + ' / ' + m + ' 节'; },
      minutes: function (n) { return en ? 'About ' + n + ' min' : '约 ' + n + ' 分钟'; },
      eyebrow: function (n, chapterId) { return 'CHAPTER ' + (chapterId || '01') + ' · LESSON ' + n; },
      nav: en ? 'Main' : '主导航',
      lessons: en ? 'Lessons' : '课程目录'
    };
  }

  function minutesOf(text, lang) {
    var n = String(text || '').replace(/\s+/g, '').length;
    var rate = lang === 'en' ? 800 : 280;
    var m = Math.round(n / rate);
    if (m < 2) m = 2;
    if (m > 8) m = 8;
    return m;
  }

  function headline(title, esc) {
    var keys = ['加密货币', '智能合约', '稳定币', '区块链', '关系表', '比特币', 'crypto scene', 'cryptocurrency', 'smart contract', 'public chain', 'stablecoin', 'blockchain', '币圈', '代币', '公链', '钱包', '价格', 'Web3', 'Bitcoin', 'token', 'table', 'BTC', 'ETH'];
    var best = '';
    var at = -1;
    keys.forEach(function (key) {
      var i = title.indexOf(key);
      if (i < 0 || key.length <= best.length) return;
      var before = i > 0 ? title.charAt(i - 1) : '';
      var after = title.charAt(i + key.length) || '';
      if (/[A-Za-z0-9]/.test(before) || /[A-Za-z0-9]/.test(after)) return;
      best = key;
      at = i;
    });
    if (!best) return esc(title).replace(/领投|交易所|流动性|手续费|助记词|私钥|钱包|参与|转账|网络|安全/g, '<span class="word-unit">$&</span>');
    var before = title.slice(0, at);
    var after = title.slice(at + best.length);
    var em = '<em>' + esc(best) + '</em>';
    if (title.length <= 12 || /^[A-Za-z]/.test(title)) return esc(before) + em + esc(after);
    var prev = at > 0 ? title.charAt(at - 1) : '';
    var joined = /[\u3400-\u9FFF\uF900-\uFAFF]/.test(prev) || /[A-Za-z0-9]/.test(prev);
    if (joined) return esc(before) + em + esc(after);
    if (!before.trim()) return em + (after ? '<br>' + esc(after) : '');
    return esc(before) + '<br>' + em + esc(after);
  }

  function clauseHtml(text, esc) {
    var flat = String(text || '').replace(/\s+/g, ' ').trim();
    if (!flat) return '';
    var parts = [];
    var buf = '';
    var i;
    for (i = 0; i < flat.length; i++) {
      var ch = flat.charAt(i);
      buf += ch;
      if ('，、；：,;:'.indexOf(ch) >= 0) {
        parts.push(buf);
        buf = '';
      }
    }
    if (buf) parts.push(buf);
    var html = '';
    parts.forEach(function (part, index) {
      var leadSpace = index > 0 && /^\s/.test(part);
      var piece = part.replace(/^\s+/, '');
      if (!piece) return;
      if (leadSpace) html += ' ';
      html += '<span class="clause">' + esc(piece) + '</span>';
    });
    return html;
  }

  var clauseFit = null;
  function fitClauses(root) {
    if (!root || !root.isConnected) return;
    root.querySelectorAll('.hero p, .section-caption').forEach(function (para) {
      var limit = para.clientWidth;
      para.querySelectorAll('.clause').forEach(function (span) {
        span.classList.remove('clause-wrap');
        if (limit > 0 && span.scrollWidth > limit + 1) span.classList.add('clause-wrap');
      });
    });
  }
  function bindClauseFit(root) {
    if (clauseFit) window.removeEventListener('resize', clauseFit);
    clauseFit = function () { fitClauses(root); };
    window.addEventListener('resize', clauseFit);
    fitClauses(root);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitClauses(root); });
    }
  }

  function icon(name, cls) {
    return '<svg class="' + (cls || '') + '" aria-hidden="true"><use href="#lb-' + name + '"/></svg>';
  }

  function artForTitle(title) {
    var t = String(title || '').trim();
    if (t === '公链是什么？' || t === 'What is a public chain?') return 'mesh';
    if (t === '币与代币有什么区别？' || t === 'Coin or token?') return 'coins';
    if (t === '智能合约是什么？' || t === 'What is a smart contract?') return 'code';
    if (t === '正经术语' || t === 'Serious terms' || t === '社区玩梗翻译' || t === 'Community jokes') return 'planet';
    if (t === '借贷' || t === 'Lending') return 'lending';
    return '';
  }

  function art(type, lang) {
    if (type === 'chain') {
      return '<div class="chain-art">' + [1, 2, 3].map(function (n) {
        return (n > 1 ? '<div class="chain-dash"></div>' : '') + '<div class="block">' + icon('cube') + '<span>BLOCK ' + n + '</span></div>';
      }).join('') + '</div>';
    }
    if (type === 'wallet') {
      return '<div class="orbit two"></div><div class="wallet-art"><div class="wallet-flap">' + icon('lock') + '</div></div>';
    }
    if (type === 'mesh') {
      return '<div class="mesh-art"><svg class="mesh-svg" viewBox="0 0 280 200">' +
        '<g class="mesh-lines">' +
        '<line x1="140" y1="100" x2="48" y2="46"/><line x1="140" y1="100" x2="232" y2="44"/>' +
        '<line x1="140" y1="100" x2="46" y2="158"/><line x1="140" y1="100" x2="234" y2="160"/>' +
        '<line x1="140" y1="100" x2="140" y2="28"/><line x1="48" y1="46" x2="140" y2="28"/>' +
        '<line x1="140" y1="28" x2="232" y2="44"/><line x1="48" y1="46" x2="46" y2="158"/>' +
        '<line x1="232" y1="44" x2="234" y2="160"/><line x1="46" y1="158" x2="234" y2="160"/>' +
        '</g>' +
        '<g class="mesh-nodes">' +
        '<circle cx="140" cy="28" r="13"/><circle cx="48" cy="46" r="13"/><circle cx="232" cy="44" r="13"/>' +
        '<circle cx="46" cy="158" r="13"/><circle cx="234" cy="160" r="13"/><circle cx="140" cy="100" r="18"/>' +
        '</g></svg></div>';
    }
    if (type === 'coins') {
      var native = lang === 'en' ? 'native coin' : '原生币';
      var token = lang === 'en' ? 'token' : '代币';
      return '<div class="pair-art">' +
        '<div class="kind-coin is-native"><span class="coin-own"></span><span class="coin-disc"></span><b>' + native + '</b></div>' +
        '<div class="kind-coin is-token"><span class="coin-own"></span><span class="coin-disc"></span><b>' + token + '</b></div>' +
        '</div>';
    }
    if (type === 'lending') {
      return '<img class="lending-art" src="assets/teach/lesson-12-lending.webp?v=20261202084500" alt="">';
    }
    if (type === 'code') {
      return '<div class="code-art"><div class="code-panel"><span class="code-mark">{ }</span><pre class="code-lines">function run() {\n  return ok\n}</pre></div></div>';
    }
    return '<div class="orbit two"></div><div class="planet"><span class="planet-label">Web3</span></div><div class="orbit"></div>' +
      '<span class="orbit-star" style="top:42px;left:49px"></span>' +
      '<span class="orbit-star" style="top:20px;left:51%"></span>' +
      '<span class="orbit-star" style="bottom:39px;right:70px"></span>' +
      '<div class="satellite s1">' + icon('book') + '</div>' +
      '<div class="satellite s2">' + icon('code') + '</div>' +
      '<div class="satellite s3">' + icon('chart') + '</div>' +
      '<div class="satellite s4">' + icon('cube') + '</div>';
  }

  // Reuse the matching home planet as a purely decorative night-mode badge.
  function journeyLabel(label, index) {
    var image = Number.isInteger(index) && index >= 0 && index <= 6
      ? '<span class="journey-orb" aria-hidden="true" style="background-image:url(assets/planets/night/orb' + index + '.webp)"></span>' : '';
    return '<div class="sidebar-label">' + image + label + '</div>';
  }

  function mode() {
    try { return localStorage.getItem('w3nv-lb-mode') === 'day' ? 'day' : 'night'; } catch (e) { return 'night'; }
  }

  function sun() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
  }
  function moon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 14.2A9 9 0 019.8 3.4a9 9 0 1010.8 10.8z"/></svg>';
  }

  function paintTheme(root) {
    var day = root.getAttribute('data-mode') === 'day';
    document.body.classList.toggle('is-lb-day', day);
    var button = root.querySelector('#lb-mode');
    var pack = root._lb && root._lb.pack;
    if (!button || !pack) return;
    button.innerHTML = (day ? sun() : moon()) + '<span class="theme-label">' + (day ? pack.day : pack.night) + '</span>';
    button.setAttribute('aria-pressed', day ? 'true' : 'false');
    button.setAttribute('aria-label', day ? pack.toNight : pack.toDay);
  }

  function bookKey(index, chapterId) { return (chapterId || '01') + '-' + index; }
  function readBooks() {
    try {
      var raw = JSON.parse(localStorage.getItem('w3nv-lb-bookmarks') || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  function paintSave(root) {
    var btn = root.querySelector('#lb-save');
    var pack = root._lb && root._lb.pack;
    var index = root._lb && root._lb.index;
    if (!btn || !pack) return;
    var on = readBooks().indexOf(bookKey(index, root._lb && root._lb.chapterId)) >= 0;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var span = btn.querySelector('span');
    if (span) span.textContent = on ? pack.saved : pack.save;
  }

  function sync() {
    var root = document.querySelector('.lb-root');
    if (!root || !root._lb) return;
    var ctx = root._lb;
    var passedN = 0;
    root.querySelectorAll('.lesson-link').forEach(function (btn) {
      var i = +btn.getAttribute('data-sec');
      var passed = ctx.passed(i);
      var open = ctx.canEnter(i);
      if (passed) passedN++;
      btn.classList.toggle('completed', passed);
      btn.classList.toggle('active', i === ctx.index);
      btn.classList.toggle('locked', !open);
      btn.disabled = !open;
      if (i === ctx.index) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
      var node = btn.querySelector('.node');
      if (node) node.textContent = passed ? '✓' : '';
    });
    var pct = ctx.total ? Math.round(passedN / ctx.total * 100) : 0;
    var bar = root.querySelector('#lb-progress');
    var mobile = root.querySelector('#lb-mobile-progress');
    if (bar) bar.style.width = pct + '%';
    if (mobile) mobile.style.width = pct + '%';
    var text = root.querySelector('#lb-progress-text');
    var percent = root.querySelector('#lb-progress-percent');
    if (text) text.textContent = ctx.pack.progress(passedN, ctx.total);
    if (percent) percent.textContent = pct + '%';
  }

  function dressQuiz(quiz, pack, esc) {
    var header = document.createElement('div');
    header.className = 'quiz-header';
    var heading = document.createElement('div');
    heading.className = 'quiz-heading';
    heading.innerHTML = icon('check');
    var h3 = quiz.querySelector('h3');
    if (h3) heading.appendChild(h3);
    else heading.appendChild(document.createTextNode(label('quiz', quiz.lang || 'zh')));
    var badge = document.createElement('span');
    badge.className = 'quiz-badge';
    badge.textContent = quiz.getAttribute('data-badge') || pack.quizBadge;
    header.appendChild(heading);
    header.appendChild(badge);
    quiz.insertBefore(header, quiz.firstChild);
    var q = quiz.querySelector('p');
    if (q) q.classList.add('question');
    var answers = document.createElement('div');
    answers.className = 'answers';
    answers.setAttribute('role', 'group');
    var feedback = quiz.querySelector('.feedback');
    if (feedback) feedback.setAttribute('role', 'status');
    // Shuffle the nodes once per render. Correctness and feedback stay on the node.
    var choices = Array.from(quiz.querySelectorAll('.option'));
    for (var i = choices.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = choices[i]; choices[i] = choices[j]; choices[j] = temp;
    }
    choices.forEach(function (btn, index) {
      btn.classList.add('answer');
      btn.textContent = btn.textContent.trim().replace(/^[A-D][.．]\s*/, '');
      var mark = document.createElement('span');
      mark.textContent = 'ABCD'[index];
      btn.insertBefore(mark, btn.firstChild);
      answers.appendChild(btn);
    });
    if (feedback) quiz.insertBefore(answers, feedback);
    else quiz.appendChild(answers);
  }

  function render(main, ctx) {
    var lang = ctx.lang === 'en' ? 'en' : 'zh';
    var esc = ctx.esc;
    var pack = uiPack(lang);
    var parsed = new DOMParser().parseFromString('<div id="lb-src">' + (ctx.html || '') + '</div>', 'text/html');
    var src = parsed.getElementById('lb-src');
    var demoEl = src.querySelector('script.lb-demo');
    var packDemo = null;
    if (demoEl) {
      try {
        var demoAll = JSON.parse(demoEl.textContent);
        packDemo = demoAll.roles ? demoAll : (demoAll[lang] || demoAll.zh || null);
      } catch (eDemo) { packDemo = null; }
    }
    var nodes = Array.prototype.filter.call(src.children, function (el) { return el.nodeType === 1 && el.tagName !== 'SCRIPT'; });
    var described = nodes.map(function (el) {
      return { tag: el.tagName, className: typeof el.className === 'string' ? el.className : '', text: el.textContent || '', el: el };
    });
    var where = plan(described);
    var built = cardsFromBlocks(described, lang, (ctx.chapterId || '') + '/' + ctx.index);
    var lead = null;
    var quiz = null;
    described.forEach(function (block, index) {
      if (where[index] === 'hero') lead = block.el;
      else if (where[index] === 'quiz') quiz = block.el;
    });
    var cards = built.cards;
    var tip = built.tip;
    var plainIntro = !!built.plain;
    var proseLead = built.prose || null;
    var afterNodes = built.after || null;
    var day = mode() === 'day';
    var artType = artForTitle(ctx.title);
    var lessonNo = ('0' + (ctx.pos + 1)).slice(-2);
    var sectionKind = 'intro';
    cards.forEach(function (card) { if (card.kind === 'diagram') sectionKind = 'diagram'; });
    var sectionHeading = label(sectionKind, lang);
    var sectionCaption = pack.caption;
    var crumbText = ctx.title || '';
    var shownMinutes = pack.minutes(minutesOf(src.textContent, lang));
    var tipLabel = lang === 'en' ? 'A note from the site owner' : '站长提醒';
    if (packDemo) {
      sectionHeading = packDemo.diagram || sectionHeading;
      sectionCaption = packDemo.caption || sectionCaption;
      if (packDemo.time) shownMinutes = pack.minutes(packDemo.time);
      if (packDemo.art) artType = packDemo.art;
      tipLabel = packDemo.tipLabel || tipLabel;
      if (packDemo.intro) lead = { textContent: packDemo.intro };
      cards = (packDemo.roles || []).map(function (role) {
        return {
          kind: 'intro',
          rich: false,
          heading: role.title,
          body: role.text,
          example: role.example,
          tabLabel: role.label,
          eyeText: role.tag,
          iconName: role.icon
        };
      });
      tip = packDemo.tip ? { text: packDemo.tip } : null;
      plainIntro = false;
      if (quiz && packDemo.quizBadge) quiz.setAttribute('data-badge', packDemo.quizBadge);
    }
    var savedOn = readBooks().indexOf(bookKey(ctx.index, ctx.chapterId)) >= 0;
    var listen = (ctx.listen || '听这节').replace(/^🔊\s*/, '');
    var rows = ctx.sections.map(function (item) {
      var passed = ctx.passed(item.i);
      var open = ctx.canEnter(item.i);
      var cls = 'lesson-link' + (item.i === ctx.index ? ' active' : '') + (passed ? ' completed' : '') + (open ? '' : ' locked');
      return '<li><button type="button" class="' + cls + '"' + (open ? '' : ' disabled') + (item.i === ctx.index ? ' aria-current="step"' : '') + ' data-sec="' + item.i + '"><span class="node">' + (passed ? '✓' : '') + '</span><span>' + esc(item.title) + '</span>' + (open ? '' : icon('lock', 'lock')) + '</button></li>';
    }).join('');
    var passedN = 0;
    ctx.sections.forEach(function (item) { if (ctx.passed(item.i)) passedN++; });
    var pct = ctx.total ? Math.round(passedN / ctx.total * 100) : 0;
    main.innerHTML =
      '<div class="lb-root lesson-blocks"' + (day ? ' data-mode="day"' : '') + '>' +
      SPRITE +
      '<div class="mobile-progress" aria-hidden="true"><span id="lb-mobile-progress" style="width:' + pct + '%"></span></div>' +
      '<div class="scrim" id="lb-scrim"></div>' +
      '<div class="shell"><aside class="sidebar" id="lb-sidebar" aria-label="' + esc(pack.lessons) + '">' +
      '<a class="back-home" href="#/">' + icon('grid') + esc(pack.back) + '</a>' +
      journeyLabel(esc(pack.journey), ctx.planetIndex) +
      '<div class="course-heading">' + esc(ctx.planetName || '') + '</div>' +
      '<div class="course-sub">' + esc(ctx.planetSub || '') + '</div>' +
      '<div class="progress-line"><span id="lb-progress" style="width:' + pct + '%"></span></div>' +
      '<div class="progress-caption"><span id="lb-progress-text">' + esc(pack.progress(passedN, ctx.total)) + '</span><span id="lb-progress-percent">' + pct + '%</span></div>' +
      '<div class="chapter"><span>' + esc(ctx.chapterNumber || ctx.chapterId || '01') + '</span>' + esc(ctx.chapterTitle || '') + '</div>' +
      '<ol class="lesson-list">' + rows + '</ol>' +
      '<div class="sidebar-bottom"><div class="sidebar-note"><p>' + esc(ctx.tip || '') + '</p></div></div></aside>' +
      '<main class="content-wrap"><div class="content reading" id="reader-prose">' +
      lessonTools(pack, esc) + '<div class="breadcrumb"><a href="#/">' + esc(pack.universe) + '</a><i>/</i><span>' + esc(ctx.planetName || '') + '</span><i>/</i><span>' + esc(crumbText) + '</span></div>' +
      '<div class="lesson-meta"><span class="eyebrow">' + esc(pack.eyebrow(lessonNo, ctx.chapterNumber || ctx.chapterId)) + '</span><span class="duration">' + icon('clock') + '<span>' + esc(shownMinutes) + '</span></span></div>' +
      '<section class="hero" aria-labelledby="lb-title"><div class="hero-copy"><h1 id="lb-title">' + headline(ctx.title || '', esc) + '</h1>' +
      '<p>' + clauseHtml(lead ? lead.textContent : '', esc) + '</p>' +
      '<div class="hero-tools"><button type="button" class="pill" id="listen-toggle" aria-pressed="false">' + icon('sound') + '<span>' + esc(listen) + '</span></button>' +
      '<span class="listen-live" id="listen-live" hidden><button type="button" class="pill" id="listen-stop">' + esc(ctx.stopLabel || '停止') + '</button></span>' +
      '<button type="button" class="pill" id="lb-save" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + icon('bookmark') + '<span>' + esc(savedOn ? pack.saved : pack.save) + '</span></button></div></div>' +
      '<div class="hero-art" aria-hidden="true">' + (artType ? art(artType, lang) : window.LessonArt.draw(ctx.chapterId,ctx.index,false)) + '</div></section>' +
      (plainIntro ? '<section class="section lb-plain" aria-labelledby="lb-section"><div class="section-heading"><span class="marker"></span><h2 id="lb-section">' + esc(sectionHeading) + '</h2></div><div class="lb-prose course-reader" id="lb-prose"></div></section>' : (cards.length ? '<section class="section" aria-labelledby="lb-section"><div class="section-heading"><span class="marker"></span><h2 id="lb-section">' + esc(sectionHeading) + '</h2></div>' + (proseLead ? '<div class="lb-prose course-reader" id="lb-prose"></div>' : '') + '<p class="section-caption">' + clauseHtml(sectionCaption, esc) + '</p><div class="role-tabs" id="lb-tabs" role="tablist" style="--tab-count:' + Math.max(1, Math.min(4, cards.length)) + '"></div><div id="lb-panels"></div>' + (afterNodes && afterNodes.length ? '<div class="lb-prose course-reader" id="lb-after"></div>' : '') + '</section>' : '')) +
      (tip ? '<aside class="takeaway" id="lb-takeaway">' + icon('bulb', 'takeaway-icon') + '<div><b>' + esc(tipLabel) + '</b><div id="lb-takeaway-body"></div></div></aside>' : '') +
      '<div id="lb-quiz-slot"></div>' +
      '<div class="lesson-footer"><div class="footer-status"><button type="button" class="lb-prev" id="reader-prev"' + (ctx.atStart ? ' disabled' : '') + '>' + esc(ctx.prevLabel || '') + '</button></div>' +
      '<button type="button" class="next-button" id="reader-next"' + (ctx.ended ? ' disabled' : '') + '>' + esc(ctx.nextLabel) + '</button></div>' +
      '</div><footer class="site-note"><span>' + esc(ctx.disclaimer || '') + '</span><span>' + esc(ctx.privacy || '') + '</span></footer></main></div></div>';

    var root = main.querySelector('.lb-root');
    bindClauseFit(root);
    root._lb = {
      pack: pack,
      index: ctx.index,
      total: ctx.total,
      passed: ctx.passed,
      canEnter: ctx.canEnter,
      chapterId: ctx.chapterId || '01'
    };
    current = root._lb;
    paintTheme(root);

    var afterHost = root.querySelector('#lb-after');
    if (afterHost && afterNodes && afterNodes.length) {
      afterNodes.forEach(function (block) { afterHost.appendChild(block.el); });
    }
    var proseHost = root.querySelector('#lb-prose');
    if (proseHost && proseLead && proseLead.length) {
      proseLead.forEach(function (block) { proseHost.appendChild(block.el); });
    } else if (proseHost && plainIntro && cards[0] && cards[0].nodes) {
      cards[0].nodes.forEach(function (block) { proseHost.appendChild(block.el); });
    }
    var tabsHost = root.querySelector('#lb-tabs');
    var panelsHost = root.querySelector('#lb-panels');
    if (tabsHost && panelsHost) {
      var roleIcons = ['book', 'code', 'chart', 'cube'];
      cards.forEach(function (card, index) {
        var kind = card.kind || 'intro';
        var headingText = card.heading || label(kind, lang);
        var tabText = card.tabLabel || shortLabel(card.heading || card.tabFrom || card.body, label(kind, lang));
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'role-tab';
        btn.id = 'lb-tab-' + index;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        btn.setAttribute('aria-controls', 'lb-panel-' + index);
        btn.tabIndex = index === 0 ? 0 : -1;
        btn.innerHTML = icon(card.iconName || (kind === 'diagram' ? 'chart' : kind === 'example' ? 'cube' : roleIcons[index % roleIcons.length])) + esc(tabText);
        tabsHost.appendChild(btn);
        var panel = document.createElement('div');
        panel.className = 'role-detail' + (index === 0 ? '' : ' hidden');
        panel.id = 'lb-panel-' + index;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', btn.id);
        var copy = document.createElement('div');
        copy.className = 'role-copy course-reader';
        if (card.nodes && card.nodes.length) {
          card.nodes.forEach(function (block) { copy.appendChild(block.el); });
        } else if (card.rich) {
          copy.appendChild(described[card.index].el);
        } else {
          var para = document.createElement('p');
          if (card.body) para.appendChild(document.createTextNode(card.body));
          (card.rest || []).forEach(function (sentence, sentenceIndex) {
            if (sentenceIndex || card.body) para.appendChild(document.createElement('br'));
            para.appendChild(document.createTextNode(sentence));
          });
          if (card.example) {
            var ex = document.createElement('span');
            ex.className = 'detail-example';
            ex.textContent = card.example;
            para.appendChild(ex);
          }
          if (para.childNodes.length) copy.appendChild(para);
        }
        panel.innerHTML = '<div><div class="detail-label">' + esc(card.eyeText || eye(kind)) + '</div><h3>' + esc(headingText) + '</h3></div>';
        panel.appendChild(copy);
        panelsHost.appendChild(panel);
      });
      function show(index, focus) {
        var buttons = tabsHost.querySelectorAll('.role-tab');
        var panels = panelsHost.querySelectorAll('.role-detail');
        buttons.forEach(function (btn, i) {
          var on = i === index;
          btn.setAttribute('aria-selected', on ? 'true' : 'false');
          btn.tabIndex = on ? 0 : -1;
        });
        panels.forEach(function (panel, i) { panel.classList.toggle('hidden', i !== index); });
        if (focus && buttons[index]) buttons[index].focus();
      }
      tabsHost.addEventListener('click', function (e) {
        var btn = e.target.closest('.role-tab');
        if (!btn) return;
        show(+btn.id.replace('lb-tab-', ''), false);
      });
      tabsHost.addEventListener('keydown', function (e) {
        var buttons = Array.prototype.slice.call(tabsHost.querySelectorAll('.role-tab'));
        var currentIndex = buttons.findIndex(function (btn) { return btn.getAttribute('aria-selected') === 'true'; });
        var next = null;
        if (e.key === 'ArrowRight') next = (currentIndex + 1) % buttons.length;
        if (e.key === 'ArrowLeft') next = (currentIndex - 1 + buttons.length) % buttons.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = buttons.length - 1;
        if (next == null) return;
        e.preventDefault();
        show(next, true);
      });
    }

    var takeBody = root.querySelector('#lb-takeaway-body');
    if (takeBody && tip) {
      var tipPara = document.createElement('p');
      tipPara.textContent = String(tip.text || '').replace(/\s+/g, ' ').trim();
      takeBody.appendChild(tipPara);
    }
    if (quiz) {
      quiz.lang = lang;
      dressQuiz(quiz, pack, esc);
      root.querySelector('#lb-quiz-slot').appendChild(quiz);
    }

    bindTools(root, ctx);
    var save = root.querySelector('#lb-save');
    if (save) save.addEventListener('click', function () {
      var list = readBooks();
      var key = bookKey(ctx.index, ctx.chapterId);
      var at = list.indexOf(key);
      if (at >= 0) list.splice(at, 1);
      else list.push(key);
      try { localStorage.setItem('w3nv-lb-bookmarks', JSON.stringify(list)); } catch (e) {}
      paintSave(root);
    });
    sync();
  }

  function lessonTools(pack, esc) {
    return '<div class="lesson-tools"><button type="button" class="mobilebar" id="lb-menu-button" aria-expanded="false" aria-controls="lb-sidebar">' +
      icon('menu') + esc(pack.menu) + '</button><button type="button" class="theme-switch" id="lb-mode"></button></div>';
  }
  function bindTools(root, ctx) {
    function menu(open) {
      var side = root.querySelector('#lb-sidebar');
      var scrim = root.querySelector('#lb-scrim');
      var button = root.querySelector('#lb-menu-button');
      if (side) side.classList.toggle('open', open);
      if (scrim) scrim.classList.toggle('open', open);
      if (button) button.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    var menuBtn = root.querySelector('#lb-menu-button');
    if (menuBtn) menuBtn.addEventListener('click', function () { menu(!root.querySelector('#lb-sidebar').classList.contains('open')); });
    var scrim = root.querySelector('#lb-scrim');
    if (scrim) scrim.addEventListener('click', function () { menu(false); });
    root.querySelectorAll('button.lesson-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        menu(false);
        location.hash = '#/c/' + (ctx.chapterId || '01') + '/' + btn.getAttribute('data-sec');
      });
    });
    var themeBtn = root.querySelector('#lb-mode');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-mode') === 'day' ? 'night' : 'day';
      if (next === 'day') root.setAttribute('data-mode', 'day');
      else root.removeAttribute('data-mode');
      try { localStorage.setItem('w3nv-lb-mode', next); } catch (e) {}
      paintTheme(root);
    });
    root.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        menu(false);
        menuBtn.focus();
      }
    });
  }

  // Text and table lessons use the same chapter list and typography as the basic courses.
  function advancedReader(main, api, chapter, chapterId, lesson) {
    var pack = uiPack(api.lang);
    var en = api.lang === 'en';
    var title = function(item) { return api.esc(item.title[api.lang] || item.title.zh); };
    var items = chapter.lessons.filter(function(l){ return l.status === 'live'; });
    var links = items.map(function(l) {
      var active = lesson.id === l.id;
      return '<li><a class="lesson-link' + (active ? ' active' : '') + '" href="#/star/' + chapterId + '/' + l.id +
        '" data-star-item="' + l.id + '"' + (active ? ' aria-current="step"' : '') + '><span class="node"></span><span>' +
        title(l) + '</span></a></li>';
    }).join('');
    var root = main.querySelector('.star-page');
    var article = root.querySelector('.star-lesson');
    var crumb = root.querySelector('.star-crumb');
    document.body.classList.add('is-lb');
    root.className = 'lb-root lesson-blocks star-reader';
    root._lb = {pack:pack};
    if (mode() === 'day') root.setAttribute('data-mode','day');
    var art = window.LessonArt.draw(chapterId,Number(lesson.id)-1,true);
    root.innerHTML = SPRITE + '<div class="scrim" id="lb-scrim"></div><div class="shell"><aside class="sidebar" id="lb-sidebar" aria-label="' +
      api.esc(pack.lessons) + '"><a class="back-home" href="#/star">' + icon('grid') + api.t('atlas.advanced.name') +
      '</a>' + journeyLabel(api.esc(pack.journey), 6) + '<div class="course-heading">' + api.t('atlas.advanced.name') +
      '</div><div class="progress-line"><span></span></div><div class="progress-caption"></div><div class="chapter"><span>' +
      window.CourseOrder.advanced(chapterId) + '</span>' + title(chapter) + '</div><ol class="lesson-list">' + links +
      '</ol></aside><div class="content-wrap"><div class="content course-reader">' + lessonTools(pack, api.esc) + '</div></div></div>';
    crumb.className='breadcrumb';
    root.querySelector('.content').append(crumb,article);
    var hero = document.createElement('div');
    hero.className = 'reader-intro';
    var heading = document.createElement('h1');
    var headingText = article.querySelector('h1').textContent;
    heading.innerHTML = api.esc(headingText).replace(/：(?=.{5})/,'：<wbr>').replace(/进交易所|未平仓量|净流入|不等于|放量|换算|背离|市场|价格|买盘|流动性|使用者|项目|机构|交易|成交|解锁|日历|验证|风险|上涨|存入/g,'<span class="word-unit">$&</span>');
    article.querySelector('h1').replaceWith(hero);
    hero.innerHTML = '<div></div><div aria-hidden="true">' + art + '</div>';
    hero.firstChild.append(heading,article.querySelector('.star-one'));
    var listen = article.querySelector('.listen-bar');
    if (listen) hero.firstChild.append(listen);
    var scene = article.querySelector('.star-scene');
    scene.querySelector('img').remove();
    var definition=article.querySelector('.star-prose');
    definition.querySelector('h3').textContent = scene.querySelector('h3').textContent;
    scene.replaceWith(definition);
    paintTheme(root);
    bindTools(root, {});
    function progress() {
      var n=0;
      root.querySelectorAll('[data-star-item]').forEach(function(a) {
        var passed=api.isDone('star-'+chapterId+'-'+a.dataset.starItem);
        if (passed) n++;
        a.classList.toggle('completed',passed);
        a.querySelector('.node').textContent=passed?'✓':'';
      });
      var pct = Math.round(n/items.length*100);
      root.querySelector('.progress-line span').style.width=pct+'%';
      root.querySelector('.progress-caption').textContent=pack.progress(n,items.length)+' · '+pct+'%';
    }
    progress();
    return progress;
  }

  global.LESSON_BLOCKS = {
    advancedReader: advancedReader,
    kindOf: kindOf,
    label: label,
    plan: plan,
    cardsFromBlocks: cardsFromBlocks,
    layoutPieces: layoutPieces,
    render: render,
    sync: sync,
    LABELS: LABELS
  };
})(typeof window !== 'undefined' ? window : globalThis);
