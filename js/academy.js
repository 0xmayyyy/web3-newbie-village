/* Shared by the route loader, global search and the local study log. */
(function () {
  'use strict';
  const groups = new Map();
  function load(name) {
    if (!groups.has(name)) {
      const files = [...document.querySelectorAll('script[data-group="'+name+'"]')];
      const jobs = files.map(source => {
        if (source.dataset.ready) return Promise.resolve();
        return new Promise((resolve,reject) => {
          const script = document.createElement('script');
          script.async = false;
          script.src = source.dataset.src;
          script.onload = () => { source.dataset.ready = '1'; resolve(); };
          script.onerror = () => reject(new Error(source.dataset.src));
          document.head.append(script);
        });
      });
      groups.set(name,Promise.all(jobs).catch(err => {groups.delete(name); throw err;}));
    }
    return groups.get(name);
  }
  const en = () => document.documentElement.lang === 'en';
  const say = (zh,english) => en() ? english : zh;
  const plain = s => String(s || '').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/https?:\/\/\S+/g,'').replace(/[*_`]/g,'').replace(/\s+/g,' ').trim();
  const normalize = s => plain(s).normalize('NFKC').toLowerCase().replace(/[\s，。！？、/]+/g,'');
  function topics(lang) {
    const entries = StarIndex.map(l => ({
      href:'/star/'+l.id+'/'+l.lesson+'/', label:l.number+' · '+l.title[lang], text:plain(l.intro[lang]),
      keys:[l.title.zh,l.title.en,...(l.title.zh.includes('未平仓量') ? ['OI','合约持仓量'] : [])]
    }));
    return entries.concat([
      {href:'/punycode/',label:I18N[lang]['nav.puny'],text:I18N[lang]['puny.lead'],keys:['punycode','域名转换','同形字符','xn--','unicode','钓鱼域名']},
      {href:'/lab/',label:I18N[lang]['nav.lab'],text:lang==='en'?'Charts and indicators':'K 线图与技术指标',keys:['行情','图表','看盘','实验室','market lab','chart']},
      {href:'/c/14/',label:I18N[lang]['q.tools'],text:I18N[lang]['q.tools.d'],keys:['工具','tools']}
    ]);
  }
  function rank(query,terms,index,extras,lang) {
    const q=normalize(query);
    if (!q) return [];
    const incident=/(助记词|私钥|恢复短语|seedphrase|privatekey|recoveryphrase)/.test(q) &&
      /(泄[露漏]|外泄|被盗|暴露|发给|给了|被骗|leak|stolen|exposed|compromised|shared)/.test(q);
    const hits=[];
    const short=/^[a-z0-9]{1,5}$/.test(q);
    const word=short && new RegExp('(?:^|[^a-z0-9])('+q+')(?=$|[^a-z0-9])','i');
    function match(text,term) {
      if (short && normalize(term)===q) return word.test(text);
      return normalize(text).includes(normalize(term));
    }
    for (const e of extras) {
      const direct=e.keys.some(k=>normalize(k)===q);
      const score=direct?150:e.keys.some(k=>match(k,q))?65:match(e.text,q)?18:0;
      if(score) hits.push({score,extra:e});
    }
    for(const it of index) {
      const text=it.text;
      let score=0,hit=null;
      for(const term of terms) {
        const direct=normalize(term)===q;
        const value=normalize(it.title)===normalize(term)?110:match(it.title,term)?60:match(text,term)?15:0;
        const weight=direct?value:value/3;
        if(weight>score) { score=weight; hit={p:Math.max(0,text.toLowerCase().indexOf(term)),term}; }
      }
      if(incident && it.c.id==='15' && it.s===7) score=300;
      if(score) hits.push({score,it,hit});
    }
    return hits.sort((a,b)=>b.score-a.score).slice(0,12);
  }
  const open=document.querySelector('#find-open'), close=document.querySelector('#find-close');
  const search=document.querySelector('#site-find'),input=search.querySelector('input');
  function hide(returnFocus) {
    if(!search.classList.contains('finding')) return;
    search.classList.remove('finding');
    open.setAttribute('aria-expanded','false');
    search.querySelector('.search-results').hidden=true;
    if(returnFocus) open.focus({preventScroll:true});
  }
  open.onclick=()=>{
    search.classList.add('finding');
    open.setAttribute('aria-expanded','true');
    close.setAttribute('aria-label',say('关闭搜索','Close search'));
    input.focus({preventScroll:true});
    if(input.value) input.dispatchEvent(new Event('input'));
  };
  close.onclick=()=>hide(true);
  document.addEventListener('click',e=>{
    if(!open.contains(e.target) && (!search.contains(e.target)||e.target.closest('a'))) hide(false);
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape') hide(true);});
  search.addEventListener('focusout',e=>{if(e.relatedTarget&&!search.contains(e.relatedTarget))hide(false);});
  window.Academy={load,topics,plain,rank,hide,say};
})();

(function (api) {
  'use strict';
  const {say}=api, dialog=document.getElementById('study-center');
  const storageKey='w3nv-lb-bookmarks', reviewKey='w3nv-review-1';
  function read(k,def) {
    try { const value=JSON.parse(localStorage.getItem(k)); return value&&typeof value==='object'&&Array.isArray(value)===Array.isArray(def)?value:def; }
    catch(e) {return def;}
  }
  function save(k,v) {
    try {localStorage.setItem(k,JSON.stringify(v)); return true;} catch(e) {return false;}
  }
  let context, current;
  function list() {
    const {order,chapters,isDone}=context;
    const entries=[];
    order.planets.forEach((planet,idx)=>planet.chapters.forEach(slot=>{
      const ch=chapters.find(c=>c.id===slot.id);
      for(const i of slot.sections||ch.sections.map((_,n)=>n)) {
        entries.push({planet:idx,key:ch.id+'-'+i,code:order.lesson(ch.id,i),name:ch.sections[i].title,
          url:'/c/'+ch.id+'/'+i+'/',done:TEACH.isPassed(ch.id,i)});
      }
    }));
    StarIndex.forEach(l=>{
      const key='star-'+l.id+'-'+l.lesson;
      entries.push({planet:6,key,code:l.number,name:l.title[document.documentElement.lang==='en'?'en':'zh'],
        url:'/star/'+l.id+'/'+l.lesson+'/',done:isDone(key)});
    });
    return entries;
  }
  function totals(rows){
    return Array.from({length:7},(_,i)=>{
      const set=rows.filter(x=>x.planet===i);
      return [set.filter(x=>x.done).length,set.length];
    });
  }
  function adjust(size) {
    document.body.dataset.typeSize=['normal','large','largest'].includes(size)?size:'normal';
    dialog.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.size===document.body.dataset.typeSize));
  }
  adjust(read('w3nv-reader-style',{}).size);
  function center() {
    const {esc,homeLesson,t}=context, rows=list(), books=read(storageKey,[]), errors=read(reviewKey,{});
    const done=rows.filter(x=>x.done).length, next=homeLesson();
    const names=['entry','safety','trade','wallet','world','chance','advanced'];
    const link=l=>'<a class="log-row" href="'+l.url+'"><b>'+l.code+'</b> '+esc(l.name)+'</a>';
    const saved=rows.filter(l=>books.includes(l.key));
    const review=rows.filter(l=>errors[l.key]);
    const groups=totals(rows).map(([n,total],i)=>'<a class="log-row" href="'+(i===6?'/star/':'/p/'+names[i]+'/')+'">'+
      (n===total?'🏅 ':'')+esc(t('atlas.'+names[i]+'.name'))+'<progress max="'+total+'" value="'+n+'"></progress>'+n+' / '+total+'</a>').join('');
    dialog.innerHTML='<button class="log-close" aria-label="'+say('关闭','Close')+'">×</button><h2 id="study-title">'+say('我的学习','My learning')+'</h2>'+
      '<p>'+say('已完成','Completed')+' '+done+' / '+rows.length+' · '+Math.floor(100*done/rows.length)+'%　<a href="'+esc(next.href)+'">'+esc(next.label)+' →</a></p>'+
      '<div class="size-row">'+say('正文字号','Text size')+' '+['normal','large','largest'].map((size,i)=>'<button data-size="'+size+'">'+[say('标准','Normal'),say('大','Large'),say('特大','XL')][i]+'</button>').join('')+'</div>'+
      '<details open><summary>'+say('学习进度与勋章','Progress and badges')+'</summary>'+groups+
      (done===rows.length?'<button id="certificate">'+say('打印结业证书','Print certificate')+'</button>':'<small>'+say('学完一颗星球获得勋章，全部完成可打印结业证书。','Finish a planet for a badge. Complete all planets to print a certificate.')+'</small>')+'</details>'+
      '<details><summary>'+say('收藏夹','Bookmarks')+' · '+saved.length+'</summary>'+(saved.map(link).join('')||say('在课文里点「收藏」保存课程。','Bookmark lessons while reading.'))+'</details>'+
      '<details><summary>'+say('错题本','Review')+' · '+review.length+'</summary>'+(review.map(l=>link(l)+Object.values(errors[l.key]).map(q=>'<p>'+esc(q)+'</p>').join('')).join('')||say('答错的小测会出现在这里，答对后自动移除。','Missed questions appear here until answered correctly.'))+'</details>'+
      '<details><summary>'+say('按目标选路线','Choose a learning path')+'</summary>'+['new','protect','buy'].map(k=>'<a class="log-row" href="/r/'+k+'/">'+esc(t('route.'+k))+' →</a>').join('')+'</details>'+
      '<p><a href="/c/15/">'+say('遇到问题？打开应急指南','Open emergency guide')+'</a></p><small>'+say('数据仅存于当前浏览器。','Stored in this browser only.')+'</small>';
    adjust(document.body.dataset.typeSize);
    if(!dialog.open)dialog.showModal();
  }
  dialog.addEventListener('click',e=>{
    if(e.target.closest('a,.log-close')) dialog.close();
    if(e.target.dataset.size){
      adjust(e.target.dataset.size);
      save('w3nv-reader-style',{size:e.target.dataset.size});
    }
    if(e.target.id==='certificate'){
      const doc=document.createElement('section');
      doc.id='print-proof';
      doc.innerHTML='<h1>Web3 新手村</h1><h2>'+say('课程结业证书','Certificate of completion')+'</h2><p>'+say('已完成七颗星球的全部学习任务','Completed all seven learning planets')+'</p><p>'+new Date().toLocaleDateString()+'</p>';
      dialog.close();document.body.append(doc);window.print();doc.remove();
    }
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-center]')) {center();return;}
    const choice=e.target.closest('.lb-root .quiz .option,.star-q [data-choice]');
    if(!choice||!current) return;
    const box=choice.closest('.quiz,.star-q'), index=choice.dataset.qi||'0';
    const wrong=choice.classList.contains('is-wrong')||choice.classList.contains('wrong');
    const errors=read(reviewKey,{});
    if(wrong){
      const entry=errors[current]||(errors[current]={});
      entry[index]=(box.querySelector('legend,.question,p')?.innerText||document.title).slice(0,300);
    }else if(errors[current]&&(choice.classList.contains('is-right')||choice.classList.contains('correct'))){
      delete errors[current][index];
      if(!Object.keys(errors[current]).length)delete errors[current];
    }else return;
    save(reviewKey,errors);
  });
  api.study=ctx=>{
    context=ctx;
    const {main,m,star}=ctx;
    current=star?.[2]?'star-'+star[1]+'-'+star[2]:m&&main.querySelector('.lb-root')?m[1]+'-'+(m[2]||0):null;
    document.querySelector('#open-study').textContent=say('我的学习','My learning');
    if(star?.[2]){
      const btn=document.createElement('button');
      btn.type='button';btn.className='save-star';
      const paint=()=>{const on=read(storageKey,[]).includes(current);btn.setAttribute('aria-pressed',on);btn.textContent=on?say('✓ 已收藏','✓ Saved'):say('☆ 收藏','☆ Save');};
      btn.onclick=()=>{
        const items=read(storageKey,[]);
        if(save(storageKey,items.includes(current)?items.filter(k=>k!==current):items.concat(current)))paint();
      };
      paint();main.querySelector('.star-kicker')?.append(btn);
    }
    if(!main.querySelector('.planet-card'))return;
    const rows=list(), groups=totals(rows), active=ctx.homeLesson().href.replace(/^#/,'').replace(/\/?$/,'/');
    const last=rows.find(l=>l.url===active);
    main.querySelectorAll('.planet-card').forEach(card=>{
      const i=Number(card.dataset.i),[n,total]=groups[i];
      const label=(n===total?'🏅 ':'')+n+' / '+total;
      card.setAttribute('aria-label',card.getAttribute('aria-label')+' '+label);
      if(last?.planet===i)card.classList.add('current-planet');
      const stat=document.createElement('span');stat.className='orbit-stat';stat.textContent=label;
      card.querySelector('.orb,.planet-wrap').append(stat);
    });
    main.querySelectorAll('.atlas-links').forEach(nav=>{
      const btn=document.createElement('button');btn.dataset.center='';
      btn.textContent=say('我的学习','My learning')+' · '+Math.floor(100*rows.filter(l=>l.done).length/rows.length)+'%';
      nav.prepend(btn);
    });
  };
})(window.Academy);
