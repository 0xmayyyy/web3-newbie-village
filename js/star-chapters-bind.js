/* Attach chapters 2–8 without rewriting chapter 1. */
(function () {
  var star = window.ADVANCED_STAR;
  var pack = window.STAR_PACK && window.STAR_PACK.chapters;
  if (!star || !pack) return;
  Object.keys(pack).forEach(function (id) {
    star.chapters[id] = pack[id];
    (star.modules || []).forEach(function (mod) {
      if (mod.id !== id) return;
      mod.status = 'open';
      var n = pack[id].lessons.length;
      mod.liveNote = { zh: n + ' 节', en: n + ' lessons' };
    });
  });

  // Combine the chosen applied questions with the original quiz, without
  // changing the simulations or the chapter data used by the chart engines.
  var include = ['0101','0201','0203','0205','0206','0207','0304','0305','0403','0404'];
  var keepClaim = ['0502','0503','0602','0604','0701','0702','0703','0704'];
  Object.keys(star.chapters).forEach(function (chapter) {
    star.chapters[chapter].lessons.forEach(function (lesson) {
      var id = chapter + lesson.id;
      var items = lesson.quizzes || [lesson.quiz];
      var check = lesson.check;
      if (check && check.whyFor && check.q) {
        // Keep one case and two complementary follow-ups, including its source.
        lesson.questions = [check, items[1], items[keepClaim.includes(id) ? 2 : 0]];
      } else if (include.includes(id)) {
        var applied = {q:check.ask, options:check.options, answer:check.answer, why:check.note || check.miss};
        lesson.questions = [applied].concat(items);
      } else {
        lesson.questions = items;
      }
    });
  });
})();
