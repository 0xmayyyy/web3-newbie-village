const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const stub = {querySelector:()=>stub, querySelectorAll:()=>[], addEventListener(){},dataset:{}};
const context = vm.createContext({
  document:{...stub,body:stub,getElementById:()=>stub,documentElement:{lang:'zh-CN'}}
});
context.window = context;
for (const file of ['data','i18n','lesson-index','academy']) {
  vm.runInContext(read('js/'+file+'.js'),context);
}
const {Academy, SITE_DATA} = context;
const entries = SITE_DATA.chapters.flatMap(c=>c.sections.map((section,s)=>({
  c,s,title:section.title,text:Academy.plain(section.text)
})));
function first(query) {
  const [hit] = Academy.rank(query,[query],entries,Academy.topics('zh'),'zh');
  return hit.extra ? hit.extra.href : '/c/'+hit.it.c.id+'/'+hit.it.s+'/';
}
test('incident searches show the emergency lesson first',()=>{
  for (const query of ['助记词泄露','助记词 泄露','助记词被盗','私钥泄露','seed phrase leaked']) {
    assert.equal(first(query),'/c/15/7/',query);
  }
});
test('study topics and tools are searchable without opening the advanced reader',()=>{
  assert.equal(first('OI'),'/star/04/05/');
  assert.equal(first('MACD'),'/star/02/02/');
  assert.equal(first('rsi'),'/star/02/03/');
  assert.equal(first('Punycode'),'/punycode/');
  assert.equal(Academy.plain('**[帮助](https://example.com)**'),'帮助');
});
test('every public page has one sharing card and a canonical URL',()=>{
  const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)];
  assert.ok(urls.length);
  for (const [,url] of urls) {
    const html = read(new URL(url).pathname+'index.html');
    assert.ok(html.includes('rel="canonical" href="'+url+'"'),url);
    for (const key of ['title','description','image','url']) {
      const matches = [...html.matchAll(new RegExp('property="og:'+key+'" content="([^"]+)"','g'))];
      assert.equal(matches.length,1,url+' '+key);
      const value = matches[0][1];
      if(key==='url') assert.equal(value,url);
      if(key==='description') assert.doesNotMatch(value,/^学会了吗？试一题/);
      if(key==='image') assert.ok(fs.existsSync(path.join(__dirname,'..',new URL(value).pathname)));
    }
  }
});
