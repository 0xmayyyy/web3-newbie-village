const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const sample=require('./fixtures/lab-btc-4h.json');
// Run the shipped functions, leaving their closure private in production.
const src=fs.readFileSync(require.resolve('../js/lab.js'),'utf8');
const context={window:{}, document:{addEventListener(){}}};
vm.runInNewContext(src.replace('  window.Lab = {',`window.check = {
  parseKlines,ema,macdCalc,macdVerdict,rsiWilder,bollinger,computeIndicators,detectTechAnnotations,
  detectRsiZoneEvents,detectDivergences,computeLedger,smcStructure,mergeCandles,closedCount
}; window.Lab = {`),context);
const m=context.window.check;
const flat=(n=30)=>Array.from({length:n},(_,i)=>({time:i,open:100,close:100,high:101,low:99,volume:10,closed:true}));
const kinds=rows=>Array.from(m.detectTechAnnotations(rows),e=>e.kind);
test('BTCUSDT 4h response fixture matches independent decimal arithmetic on 399 closed bars',()=>{
  assert.equal(sample.close.length,(sample.last-sample.first)/14400000+1);
  const ind=m.computeIndicators(sample.close.map(close=>({close,high:close,low:close,closed:true})),1);
  for(const [key,v] of Object.entries(sample.expected)) assert.ok(Math.abs(ind[key]-v)<1e-8,key);
});
test('reject corrupt, missing, misordered and duplicated bars, keep partial bars out of confirmation',()=>{
  const a=[0,1,3,1,2,0,59999], b=[60000,2,4,2,3,8,119999];
  for(const bad of [[a,a],[b,a],[a,[180000,2,4,2,3,8,239999]],[[0,2,1,1,2,1,4]],[[0,1,2,1,null,4,5]],[[0,1,2,1,1,-1,5]]])assert.throws(()=>m.parseKlines(bad));
  const rows=m.parseKlines([a,b],63000);
  assert.equal(m.closedCount(rows),1);
  assert.equal(m.closedCount(m.parseKlines([a,b],120000)),2);
  assert.equal(m.mergeCandles(rows,[{...rows[1],close:4}])[1].close,4);
});
test('SMA seeded EMA, MACD warmup, no false crossover from position',()=>{
  const x=flat(202).map((_,i)=>i+1);
  for (const n of [20,50,200]) {
    const ema=m.ema(x,n);
    assert.equal(ema[n-2],null);
    assert.equal(ema[n-1],(1+n)/2);
    assert.equal(ema[n],(1+n)/2+1);
  }
  const a=m.macdCalc(x);
  assert.equal(a.line[25],7);assert.equal(a.signal[32],null);
  assert.ok(Math.abs(a.hist[33])<1e-12);
  assert.doesNotMatch(m.macdVerdict({hist:2,histPrev:1}),/上穿/);
  assert.match(m.macdVerdict({hist:-2,histPrev:1}),/下穿/);
  const rows=flat(205);
  rows.at(-2).close=99;rows.at(-1).close=101;
  for(const kind of ['death','golden','reject','reclaim']) assert.ok(kinds(rows).includes(kind),kind);
  rows.at(-1).closed=false;assert.ok(!kinds(rows).includes('golden'));
});
test('RSI neutral flat rule, extremes and first valid reading are not crossings',()=>{
  for(const [slope,want] of [[1,100],[-1,0],[0,50]]){
    const x=m.rsiWilder(flat().map((_,i)=>100+slope*i));
    assert.equal(x[13],null);assert.equal(x[14],want);
    const e=[];m.detectRsiZoneEvents(flat(),x,e);assert.equal(e.length,0);
  }
  const e=[];m.detectRsiZoneEvents(flat(4),[70,71,30,29],e);
  assert.equal(e.map(x=>x.kind).join(),'overbought,oversold');
  assert.equal(m.computeIndicators(flat()).bbPos,null);
  assert.equal(m.computeIndicators(flat()).bandwidth,0);
  assert.equal(m.bollinger([1,2,3],3).upper[2],4);
});
test('relative volume uses 20 prior bars, applies directional and closed-bar filters',()=>{
  for(const [close,volume,kind] of [[102,18,'vol_break'],[98,18,'vol_dump'],[102,6,'vol_shrink_up'],[98,6,'vol_shrink_down']]){
    const rows=flat(21);
    Object.assign(rows[20],{close,volume,high:103,low:97,closed:false});
    assert.deepEqual(kinds(rows),[]);
    rows[20].closed=true;assert.ok(kinds(rows).includes(kind));
    rows[20].close=100;assert.deepEqual(kinds(rows),[]);
  }
});
test('pivot confirmation, divergence and ledger exclude future and incomplete returns',()=>{
  const rows=flat(35);
  rows[20].high=110;rows[12].high=105;rows[11].low=95;rows[19].low=92;
  assert.ok(kinds(rows).includes('resist'));assert.ok(kinds(rows).includes('support'));
  const rs=rows.map(()=>50);rs[12]=80;rs[20]=70;rs[11]=25;rs[19]=35;
  const ev=[];m.detectDivergences(rows,rs,ev);
  assert.equal(ev.length,2);
  rows[26].close=102;rows[30].close=98;rows[30].closed=false;
  const l=m.computeLedger(rows.slice(0,31),ev).bearish_div.horizons;
  assert.equal(l[0].avg,.02);assert.equal(l[1].count,0);
  assert.equal(m.computeLedger(rows.slice(0,25),ev).bearish_div.samples,0);
  assert.equal(m.computeLedger(rows,[{kind:'resist',index:22}]).resist.horizons[0].up,1);
});
test('BOS and CHoCH require confirmed swings and completed closes',()=>{
  const rows=flat(32);rows[12].high=104;rows[14].low=96;
  Object.assign(rows[28],{high:106,close:105});
  Object.assign(rows[29],{low:94,close:95,closed:false});
  const names=x=>m.smcStructure(x).events.map(e=>e.kind).join();
  assert.equal(names(rows.slice(0,30)),'BOS');
  rows[29].closed=true;assert.equal(names(rows),'BOS,CHoCH');
});
test('FVG respects partial and full fills in both directions',()=>{
  for(const dir of [1,-1]){
    const rows=flat(22);
    const bar=(n,low,high)=>Object.assign(rows[n],dir===1?{low,high,open:high,close:high}:{low:200-high,high:200-low,open:200-high,close:200-high});
    bar(19,100,103);bar(20,102,104);bar(21,101.5,103);
    const z=m.smcStructure(rows).zones;
    assert.equal(z.length,1);assert.equal(z[0].bull,dir===1);assert.equal(z[0].top-z[0].bottom,.5);
    bar(21,101,103);assert.equal(m.smcStructure(rows).zones.length,0);
  }
});

function loadIndicatorLessons() {
  const course={window:{}};
  for (const file of ['star-pack','star-math','star-ch02']) {
    const source=fs.readFileSync(require.resolve('../js/'+file+'.js'),'utf8');
    // Compare the divergence lesson's private MACD too, without changing the lesson API.
    vm.runInNewContext(source.replace('global.STAR_CH02_DIV = {','global.STAR_CH02_DIV = {macd:macd,'),course);
  }
  return course.window;
}
test('indicator lessons agree with the lab on each value, including warm-up and flat prices',()=>{
  const {STAR_CH02_EMA:E,STAR_CH02_MACD:M,STAR_CH02_RSI:R,STAR_CH02_DIV:D}=loadIndicatorLessons();
  const same=(a,b)=>assert.deepEqual(Array.from(a),Array.from(b));
  for (const closes of [sample.close,Array(250).fill(100)]) {
    for (const n of [20,50,200]) same(E.ema(closes,n),m.ema(closes,n));
    for (const lesson of [R,D]) same(lesson.rsi(closes,14),m.rsiWilder(closes,14));
    const result=m.macdCalc(closes);
    for (const lesson of [M,D]) {
      const series=lesson.macd(closes);
      same(series.dif,result.line);
      same(series.dea,result.signal);
      same(series.hist,result.hist);
    }
  }
});
test('displayed SMC markers on the teaching tape do not move during replay',()=>{
  const smc=loadIndicatorLessons().STAR_CH02_SMC;
  const bars=smc.tape(), complete=smc.read(bars);
  for(let n=4;n<bars.length;n++){
    const partial=smc.read(bars.slice(0,n));
    for(const kind of ['bos','choch','fvgs']) {
      assert.deepEqual(partial[kind],complete[kind].filter(event=>event.i<n),kind+' at '+n);
    }
  }
});
