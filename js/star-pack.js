/* Helpers for chapters 2–8. Chapter 1 data is not touched. */
(function (global) {
  function bi(zh, en) { return { zh: zh, en: en }; }
  function opt(id, zh, en) { return { id: id, zh: zh, en: en }; }
  function quiz(qzh, qen, options, answer, whys) {
    var whyFor = {};
    Object.keys(whys).forEach(function (key) { whyFor[key] = bi(whys[key][0], whys[key][1]); });
    return {
      q: bi(qzh, qen),
      options: options,
      answer: answer,
      why: whyFor[answer],
      whyFor: whyFor
    };
  }
  function lesson(partial) {
    partial.status = 'live';
    partial.chart = 'study';
    partial.lab = partial.lab || { symbol: 'BTCUSDT', interval: '4h', studies: 'none' };
    return partial;
  }
  // Keep the worked example, observation table and assessment on the same evidence.
  function evidence(row) {
    // Rotate the option and its feedback together. Only a correct pick gets the solution.
    function question(prompt, correct, first, second, shift) {
      var records = [correct, first, second];
      var whyFor = {};
      var opts = records.map(function (_, i) {
        var record = records[(3 + i - shift) % 3];
        var key = 'ABC'[i];
        whyFor[key] = record[1];
        return opt(key, record[0].zh, record[0].en);
      });
      return { q: prompt, ask: prompt, options: opts, answer: 'ABC'[shift], why: correct[1], whyFor: whyFor };
    }
    var seed = Number(row.id);
    var prompt = bi(row.example.zh + row.ask.zh, row.example.en + ' ' + row.ask.en);
    var concept = row.concept;
    return lesson({
      id: row.id, title: row.title, scene: row.scene, one: row.one, explain: row.method,
      worked: true, converter: !!row.converter,
      topic: { title: bi('换个角度看', 'What else matters?'), body: row.takeaway },
      practice: bi('如果只看到一张截图，试着写下一条你还想核对的记录。', 'Given only a screenshot, name one other record you would want to check.'),
      pitfalls: [row.pitfall],
      study: { kind: 'panel', rows: [row.walk] },
      check: question(prompt, [row.result, row.proof],
        [row.mistake, row.calculationHints[0]], [row.alternate, row.calculationHints[1]], seed % 3),
      quizzes: [
        question(concept[0], [concept[1], concept[4]],
          [concept[2], row.conceptHints[0]], [concept[3], row.conceptHints[1]], (seed + 1) % 3),
        question(row.sourceQuestion || bi('要核实第 1 题的情况，优先查什么？', 'Which source would help verify the facts in question 1?'),
          [row.source, row.sourceWhy],
          row.sourceChecks[0], row.sourceChecks[1], (seed * 2 + 1) % 3),
        question(bi('只看第 1 题的记录，哪句话还没有证据支持？', 'Which claim is unsupported by the facts in question 1?'),
          [row.claim, row.claimWhy],
          row.claimChecks[0], row.claimChecks[1], (seed + 2) % 3)
      ]
    });
  }
  global.STAR_PACK = { evidence: evidence, bi: bi, opt: opt, quiz: quiz, lesson: lesson, chapters: {} };
})(window);
