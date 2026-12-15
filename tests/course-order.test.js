const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const order=require('../js/course-order');
test('the seven planets have continuous chapters and each source lesson has one place',()=>{
  const {SITE_DATA}=vm.runInNewContext(fs.readFileSync(require.resolve('../js/data.js'),'utf8')+';window',{window:{}});
  const covered=new Set();
  let count=0;
  for(const planet of order.planets) {
    const routes=new Set();
    for(const item of planet.chapters) {
      assert.equal(+item.number,++count);
      assert(!routes.has(item.route));
      routes.add(item.route);
      const source=SITE_DATA.chapters.find(ch=>ch.id===item.id);
      const sections=item.sections || source.sections.map((_,i)=>i);
      sections.forEach((section,i)=>{
        assert(source.sections[section]);
        assert.equal(order.lookup(item.id,section),item);
        assert.equal(order.lesson(item.id,section),item.number+'-'+String(i+1).padStart(2,'0'));
        const key=item.id+'/'+section;
        assert(!covered.has(key));
        covered.add(key);
      });
    }
  }
  for(const chapter of SITE_DATA.chapters) {
    chapter.sections.forEach((_,i)=>assert.equal(covered.has(chapter.id+'/'+i),!['14','16'].includes(chapter.id)));
  }
  assert.deepEqual(order.planets[1].chapters.map(it=>it.number),['04','05','06','07']);
  assert.equal(order.lesson('09',6),'05-01');
  assert.equal(order.lesson('12',8),'17-02');
  assert.equal(order.advanced('01'),'18');
  assert.equal(order.advancedLesson('02',3),'19-04');
  assert.equal(order.advanced('08'),'25');
});
