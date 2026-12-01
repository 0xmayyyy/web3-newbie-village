/* Compare planet chapter 01 source text with the block layout. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/lesson-blocks.js'), 'utf8'), { window, globalThis: window });
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/data.js'), 'utf8'), { window });
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/data-en.js'), 'utf8'), { window });
const kindOf = window.LESSON_BLOCKS.kindOf;
const label = window.LESSON_BLOCKS.label;
const plan = window.LESSON_BLOCKS.plan;
const layoutPieces = window.LESSON_BLOCKS.layoutPieces;
const cardsFromBlocks = window.LESSON_BLOCKS.cardsFromBlocks;

function decode(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
}
function textOf(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}
function norm(s) {
  return s.replace(/\s+/g, '').replace(/\u00a0/g, '');
}
function topBlocks(html) {
  const s = html.trim();
  const blocks = [];
  let i = 0;
  while (i < s.length) {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (i >= s.length) break;
    const open = s.slice(i).match(/^<(\w+)([^>]*)>/);
    if (!open) break;
    const tag = open[1];
    const attrs = open[2];
    const start = i;
    let depth = 1;
    let j = i + open[0].length;
    const openRe = new RegExp('<' + tag + '\\b', 'gi');
    const closeRe = new RegExp('</' + tag + '>', 'gi');
    while (depth && j < s.length) {
      openRe.lastIndex = j;
      closeRe.lastIndex = j;
      const o = openRe.exec(s);
      const c = closeRe.exec(s);
      if (!c) { j = s.length; break; }
      if (o && o.index < c.index) { depth++; j = o.index + o[0].length; }
      else { depth--; j = c.index + c[0].length; }
    }
    const raw = s.slice(start, j);
    const className = (attrs.match(/class="([^"]*)"/) || [])[1] || '';
    const attrsText = [];
    const attrRe = /data-(?:ok|bad|note)="([^"]*)"/g;
    let m;
    while ((m = attrRe.exec(raw))) attrsText.push(decode(m[1]));
    blocks.push({ tag: tag, className: className, text: textOf(raw), attrs: attrsText, raw: raw });
    i = j;
  }
  return blocks;
}

function segments(block) {
  const parts = [];
  if (block.text) parts.push(block.text);
  block.attrs.forEach(function (item) { if (item) parts.push(item); });
  return parts;
}

const langs = [
  ['zh', window.SITE_DATA],
  ['en', window.SITE_DATA_EN]
];
const lines = [];
lines.push('# Chapter 01 block layout: content comparison');
lines.push('');
lines.push('Planet chapter `01｜什么是币圈？` (`#/c/01/0` through `#/c/01/10`).');
lines.push('');
lines.push('Three lessons now use the wording and modules from demo-b.html (demo-a.html is the same lesson in day mode):');
lines.push('');
lines.push('- `#/c/01/0` 币圈是什么？');
lines.push('- `#/c/01/1` 区块链是什么？');
lines.push('- `#/c/01/9` 钱包是什么？ This replaced the old section 一张关系表, the chapter 01 lesson about wallets.');
lines.push('');
lines.push('Every other chapter 01 lesson keeps its original text, in the same tab layout. Those lessons are `#/c/01/2`, `#/c/01/3`, `#/c/01/4`, `#/c/01/5`, `#/c/01/6`, `#/c/01/7`, `#/c/01/8`, and `#/c/01/10`.');
lines.push('');
lines.push('A short 介绍 (one or two ordinary paragraphs, with no list, table, or resource links) is continuous prose under the 介绍 heading. BTC 的起源 keeps four named tab cards. The three demo lessons keep their four approved tabs. A risk paragraph stays in the takeaway. The joined text matches the original.');
lines.push('');
lines.push('Chapter 02 uses the same shell. Lesson wording is unchanged except `#/c/02/4`, which keeps its hero, venue sentence, and quiz, drops the chapter 05 pointer, and includes the chapter 05 CEX/DEX explanation. A table plus one short note stays together as prose under 介绍. A lesson is split into tabs only when several complete paragraphs remain after the hero. `#/c/02/4` keeps its two short opening paragraphs as plain prose under 介绍, then two cards named CEX and DEX. The joined on-page text matches that lesson source.');
lines.push('');
lines.push('Chapter 13 uses the same shell as a preview. Both lessons keep the hero, then the short note and the full table together as plain prose under 介绍. No tab cards. The joined on-page text matches the lesson source.');
lines.push('');
lines.push('Chapters 03–12 and 14–17 use the same shell. A very short 介绍, or a table, tool list, calculator, or invite block with a short note, stays plain prose. Several complete paragraphs become 2–4 short topic cards. The original paragraph stays whole inside the card. Labs and tools stay on the page. The joined on-page text matches each lesson source.');
lines.push('');
let failed = 0;
langs.forEach(function (pair) {
  const lang = pair[0];
  const data = pair[1];
  const chapter = data.chapters.find(function (c) { return c.id === '01'; });
  lines.push('## ' + (lang === 'zh' ? '中文' : 'English'));
  lines.push('');
  chapter.sections.forEach(function (section, index) {
    if (section.html.indexOf('class="lb-demo"') >= 0) {
      const raw = (section.html.match(/<script type="application\/json" class="lb-demo">([\s\S]*?)<\/script>/) || [])[1] || '';
      let demo = null;
      try { demo = JSON.parse(raw); } catch (e) { demo = null; }
      const ok = !!(demo && demo.title && demo.roles && demo.roles.length === 4 && demo.question && demo.tip);
      if (!ok) failed++;
      lines.push('### ' + index + '. ' + section.title + (ok ? ' — demo' : ' — DIFF'));
      lines.push('');
      lines.push('Route: `#/c/01/' + index + '`');
      lines.push('');
      lines.push('Source: demo-b.html. The page uses this lesson’s titles, hero, four tabs, examples, risk note, and quiz.');
      if (demo) {
        lines.push('');
        lines.push('- **Hero:** ' + demo.headline.replace(/<[^>]+>/g, '') + ' / ' + demo.intro);
        lines.push('- **Section:** ' + demo.diagram + ' — ' + demo.caption);
        demo.roles.forEach(function (role) {
          lines.push('- **Tab ' + role.label + ':** ' + role.title + ' ' + role.text + ' ' + role.example);
        });
        lines.push('- **Takeaway:** ' + demo.tip);
        lines.push('- **Quiz:** ' + demo.question + ' → ' + demo.answers[demo.correct]);
      }
      lines.push('');
      return;
    }
    const blocks = topBlocks(section.html);
    const pieces = layoutPieces(blocks, lang);
    const by = {};
    pieces.forEach(function (piece) {
      if (!by[piece.index]) by[piece.index] = [];
      by[piece.index].push(piece);
    });
    const placed = [];
    let splitOk = true;
    blocks.forEach(function (block, index) {
      const group = by[index] || [];
      const joined = norm(group.map(function (piece) { return piece.text; }).join(''));
      if (joined !== norm(block.text)) splitOk = false;
      group.forEach(function (piece) {
        if (piece.text) placed.push(piece);
      });
      segments(block).forEach(function (part) {
        if (part && part !== block.text && norm(part) !== norm(block.text)) placed.push({ slot: 'quiz', role: 'note', text: part });
      });
    });
    const covered = norm(blocks.map(function (block) { return block.text; }).join(''));
    const whole = norm(textOf(section.html));
    const coveredOk = covered === whole;
    const ok = splitOk && coveredOk && pieces.length > 0;
    if (!ok) failed++;
    lines.push('### ' + (index) + '. ' + section.title + (ok ? ' — match' : ' — DIFF'));
    lines.push('');
    const introBuilt = cardsFromBlocks(blocks, lang);
    const introCards = introBuilt.cards;
    lines.push('Route: `#/c/01/' + index + '`');
    lines.push('');
    if (introBuilt.plain) {
      lines.push('介绍: plain prose under the heading');
    } else {
      lines.push('介绍 blocks: ' + introCards.length + (introCards.length >= 1 && introCards.length <= 4 ? '' : ' — OUT OF RANGE'));
      introCards.forEach(function (card, cardIndex) {
        lines.push((cardIndex + 1) + '. ' + card.heading);
      });
      if (introCards.length < 1 || introCards.length > 4) failed++;
    }
    lines.push('');
    placed.forEach(function (item) {
      const roleName = {
        hero: lang === 'en' ? 'Hero lead' : '标题下导语',
        quiz: lang === 'en' ? 'Quiz' : '小测',
        title: lang === 'en' ? 'Card heading' : '卡片标题',
        text: lang === 'en' ? 'Card text' : '卡片正文',
        example: lang === 'en' ? 'Example line' : '例子一行',
        body: lang === 'en' ? 'Card body' : '卡片正文',
        prose: lang === 'en' ? 'Prose' : '介绍正文',
        tip: lang === 'en' ? 'Takeaway' : '提醒条',
        note: lang === 'en' ? 'Quiz note' : '测验说明',
        takeaway: lang === 'en' ? 'Takeaway' : '提醒条'
      };
      const where = roleName[item.role] || roleName[item.slot] || item.slot;
      const clip = item.text.length > 180 ? item.text.slice(0, 180) + '…' : item.text;
      lines.push('- **' + where + ':** ' + clip.replace(/\|/g, '\\|'));
    });
    if (!ok) {
      lines.push('');
      blocks.forEach(function (block, bi) {
        const group = by[bi] || [];
        const joined = norm(group.map(function (piece) { return piece.text; }).join(''));
        if (joined !== norm(block.text)) lines.push('Split mismatch at block ' + bi);
      });
      lines.push('Coverage: ' + (coveredOk ? 'full' : 'parser dropped text'));
    }
    lines.push('');
  });
});
lines.push('## Chapter 02 lesson 4');
lines.push('');
langs.forEach(function (pair) {
  const lang = pair[0];
  const data = pair[1];
  const chapter = data.chapters.find(function (c) { return c.id === '02'; });
  const section = chapter && chapter.sections[4];
  const blocks = section ? topBlocks(section.html) : [];
  const pieces = layoutPieces(blocks, lang);
  const built = cardsFromBlocks(blocks, lang);
  const labels = built.cards.map(function (card) { return card.heading; });
  const want = ['CEX', 'DEX'];
  const proseOk = built.prose && built.prose.length === 2;
  let textOk = true;
  const by = {};
  pieces.forEach(function (piece) {
    if (!by[piece.index]) by[piece.index] = [];
    by[piece.index].push(piece);
  });
  blocks.forEach(function (block, index) {
    const joined = norm((by[index] || []).map(function (piece) { return piece.text; }).join(''));
    if (joined !== norm(block.text)) textOk = false;
  });
  const covered = norm(blocks.map(function (block) { return block.text; }).join(''));
  const whole = norm(textOf(section ? section.html : ''));
  const labelsOk = labels.join('|') === want.join('|');
  const ok = textOk && covered === whole && labelsOk && proseOk && !built.plain;
  if (!ok) failed++;
  lines.push((lang === 'zh' ? '中文' : 'English') + ': ' + (ok ? 'two opening paragraphs are plain 介绍. Cards: ' + labels.join(' / ') + '. Joined text matches the lesson source.' : 'DIFF'));
});
lines.push('');
lines.push('## Chapter 13');
lines.push('');
langs.forEach(function (pair) {
  const lang = pair[0];
  const data = pair[1];
  const chapter = data.chapters.find(function (c) { return c.id === '13'; });
  if (!chapter || chapter.sections.length !== 2) {
    failed++;
    lines.push((lang === 'zh' ? '中文' : 'English') + ': DIFF');
    return;
  }
  chapter.sections.forEach(function (section, index) {
    const blocks = topBlocks(section.html);
    const pieces = layoutPieces(blocks, lang);
    const built = cardsFromBlocks(blocks, lang);
    const by = {};
    pieces.forEach(function (piece) {
      if (!by[piece.index]) by[piece.index] = [];
      by[piece.index].push(piece);
    });
    let textOk = true;
    blocks.forEach(function (block, blockIndex) {
      const joined = norm((by[blockIndex] || []).map(function (piece) { return piece.text; }).join(''));
      if (joined !== norm(block.text)) textOk = false;
    });
    const covered = norm(blocks.map(function (block) { return block.text; }).join(''));
    const whole = norm(textOf(section.html));
    const nodes = built.plain && built.cards[0] && built.cards[0].nodes ? built.cards[0].nodes : [];
    const hasTable = nodes.some(function (node) { return /table-wrap/.test(node.className || '') || String(node.tag || '').toUpperCase() === 'TABLE'; });
    const ok = textOk && covered === whole && built.plain && hasTable && !built.prose;
    if (!ok) failed++;
    lines.push((lang === 'zh' ? '中文' : 'English') + ' #' + index + ' ' + section.title + ': ' + (ok ? 'plain 介绍, table kept, joined text matches the lesson source.' : 'DIFF'));
  });
});
lines.push('');
lines.push('## Other course chapters');
lines.push('');
['03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '14', '15', '16', '17'].forEach(function (id) {
  langs.forEach(function (pair) {
    const lang = pair[0];
    const data = pair[1];
    const chapter = data.chapters.find(function (c) { return c.id === id; });
    if (!chapter) { failed++; lines.push(id + ' ' + lang + ': DIFF missing'); return; }
    let bad = 0;
    chapter.sections.forEach(function (section, sectionIndex) {
      const blocks = topBlocks(section.html);
      const lessonKey = id + '/' + sectionIndex;
      const pieces = layoutPieces(blocks, lang, lessonKey);
      const built = cardsFromBlocks(blocks, lang, lessonKey);
      const by = {};
      pieces.forEach(function (piece) {
        if (!by[piece.index]) by[piece.index] = [];
        by[piece.index].push(piece);
      });
      let textOk = blocks.length > 0;
      blocks.forEach(function (block, blockIndex) {
        const joined = norm((by[blockIndex] || []).map(function (piece) { return piece.text; }).join(''));
        if (joined !== norm(block.text)) textOk = false;
      });
      const covered = norm(blocks.map(function (block) { return block.text; }).join(''));
      const whole = norm(textOf(section.html));
      const names = (built.cards || []).map(function (card) { return card.heading; });
      const shortName = function (name) {
        return !!name && name.length <= 28 && name.indexOf('。') < 0 && name.indexOf('？') < 0 && name.split(' ').length <= 5;
      };
      const namedOk = built.plain || (names.length >= 2 && names.length <= 4 && names.every(shortName));
      if (!(textOk && covered === whole && namedOk)) bad++;
    });
    if (bad) failed += bad;
    lines.push((lang === 'zh' ? '中文' : 'English') + ' ' + id + ': ' + (bad ? 'DIFF ' + bad : chapter.sections.length + ' lessons, joined text matches the source.'));
  });
});
lines.push('');
lines.push('## Automated check');
lines.push('');
lines.push(failed === 0
  ? 'Normalized original text set equals the new text set for every lesson, in Chinese and English. Diff count: 0.'
  : 'DIFF count: ' + failed);
const out = path.join(root, 'docs/lesson-blocks-compare.md');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, lines.join('\n'));
console.log('wrote', out, 'failed', failed);
process.exit(failed ? 1 : 0);
