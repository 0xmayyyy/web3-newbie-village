const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ctx = vm.createContext({window:{}});
for (const file of ['data-advanced','star-math','star-pack','star-ch02','star-ch03','star-ch04','star-ch05','star-ch06','star-ch07','star-ch08','star-chapters-bind']) {
  vm.runInContext(fs.readFileSync(require.resolve('../js/'+file+'.js'),'utf8'),ctx);
}
const chapters = ctx.window.ADVANCED_STAR.chapters;
test('all advanced lessons have a single bilingual quiz with explanations',()=>{
  const lessons = Object.values(chapters).flatMap(c=>c.lessons);
  assert.equal(lessons.length,39);
  for(const {questions} of lessons) {
    assert.ok(questions.length>=1 && questions.length<=4);
    for(const lang of ['zh','en']) {
      assert.equal(new Set(questions.map(q=>q.q[lang])).size,questions.length);
      for(const q of questions) {
        assert.equal(q.options.filter(o=>o.id===q.answer).length,1);
        assert.ok(q.q[lang] && q.why[lang] && q.options.every(o=>o[lang]));
      }
    }
  }
});
test('the exchange transfer case leads the quiz and its feedback remains choice-specific',()=>{
  const lesson = chapters['06'].lessons[0];
  assert.equal(lesson.questions.length,3);
  assert.equal(lesson.questions[0],lesson.check);
  const q=lesson.questions[0];
  assert.equal(q.options.find(o=>o.id===q.answer).zh,'200 枚');
  for (const o of q.options) assert.ok(q.whyFor[o.id].zh && q.whyFor[o.id].en);
});
