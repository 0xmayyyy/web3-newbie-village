const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({window: {}});
for (const file of ['star-pack','star-ch04','star-ch05','star-ch06','star-ch07']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'..','js',file+'.js'),'utf8'),context);
}
const chapters = context.window.STAR_PACK.chapters;
const lessons = Object.values(chapters).flatMap(c=>c.lessons.filter(l=>l.worked));

test('each practice and quiz option has its own bilingual explanation', () => {
  assert.equal(lessons.length,14);
  for (const l of lessons) {
    assert.equal(l.quizzes.length,3);
    for(const q of [l.check,...l.quizzes]){
      assert.equal(q.options.length,3);
      for(const lang of ['zh','en']){
        const answer = q.options.find(x=>x.id===q.answer)[lang];
        const hints=q.options.map(x=>q.whyFor[x.id][lang]);
        assert.equal(new Set(hints).size,3);
        assert.equal(q.whyFor[q.answer][lang],q.why[lang]);
        for(const option of q.options){
          const note=q.whyFor[option.id][lang];
          assert.ok(note.trim().length>0);
          if (option.id!==q.answer) {
            assert.ok(!note.includes(answer),l.title.zh+' / '+q.q.zh+' / '+note);
          }
        }
      }
    }
  }
});
test('netflow hints distinguish internal transfers from adding both directions',()=>{
  const practice=chapters['06'].lessons[1].check;
  const hint=amount=>practice.whyFor[practice.options.find(x=>x.zh===amount).id].zh;
  assert.match(hint('360 枚'),/圈/);
  assert.match(hint('1,540 枚'),/相加|加在一起/);
  assert.match(hint('260 枚'),/900 − 640/);
});
test('three reviewed pitfalls explain how to check the claim',()=>{
  for(const [chapter,id] of [['05',1],['05',3],['06',4]]){
    const note=chapters[chapter].lessons[id-1].pitfalls[0];
    assert.match(note.zh,/。.+。$/);
    assert.match(note.en,/\. .+\.$/);
  }
});
