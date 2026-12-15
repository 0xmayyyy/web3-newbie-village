/* Calendar times are wall times in the selected UTC offset or city, independent of the device zone. */
(function (root) {
  'use strict';
  const cities = [
    ['America/New_York','纽约','New York'], ['Asia/Kuala_Lumpur','吉隆坡','Kuala Lumpur'],
    ['Asia/Shanghai','北京','Beijing'], ['Asia/Hong_Kong','香港','Hong Kong'],
    ['Asia/Singapore','新加坡','Singapore'], ['Europe/London','伦敦','London'],
    ['Asia/Tokyo','东京','Tokyo'], ['America/Los_Angeles','洛杉矶','Los Angeles']
  ];
  // Fixed offsets never observe daylight saving. Named zones follow the chosen date.
  const fixed = new Map();
  const fractions = [-570,-210,210,270,330,345,390,525,570,630,765,825];
  const minutes = Array.from({length:27},(_,i)=>(i-12)*60).concat(fractions);
  for (const n of minutes.sort((a,b)=>a-b)) fixed.set(utc(n),n);
  const formats = new Map();
  function wall(ms, zone) {
    if (fixed.has(zone)) return ms + fixed.get(zone) * 60000;
    if (!formats.has(zone)) formats.set(zone,new Intl.DateTimeFormat('en-GB',{
      timeZone: zone, year:'numeric', month:'2-digit', day:'2-digit',
      hour:'2-digit', minute:'2-digit', hourCycle:'h23'
    }));
    const v = {};
    for (const p of formats.get(zone).formatToParts(ms)) v[p.type]=Number(p.value);
    return Date.UTC(v.year,v.month-1,v.day,v.hour,v.minute);
  }
  const day = 86400000;
  // Probe both sides of any DST change, then verify each candidate by a round trip.
  // Zero matches is a skipped local time. Two is the repeated hour in autumn.
  function convert(date, time, from, to) {
    const input = date+'T'+time;
    const stamp = Date.parse(input+':00Z');
    if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0,16)!==input) return null;
    const offsets = new Set([-day,0,day].map(d=>wall(stamp+d,from)-(stamp+d)));
    return [...offsets].map(offset=>stamp-offset).filter(ms=>wall(ms,from)===stamp)
      .sort((a,b)=>a-b).map(ms=>{
        const local=wall(ms,to);
        return {
          date:new Date(local).toISOString().slice(0,10),
          time:new Date(local).toISOString().slice(11,16),
          weekday:new Date(local).getUTCDay(),
          days:Math.floor(local/day)-Math.floor(stamp/day),
          fromOffset:(stamp-ms)/60000, toOffset:(local-ms)/60000
        };
      });
  }
  function utc(minutes) {
    const n=Math.abs(minutes);
    return 'UTC'+(minutes<0?'-':'+')+String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  }
  function mount(el, lang) {
    const en=lang==='en', t=(zh,english)=>en?english:zh;
    const weeks=t(['周日','周一','周二','周三','周四','周五','周六'],['Sun','Mon','Tue','Wed','Thu','Fri','Sat']);
    const fixedOptions=[...fixed.keys()].map(label=>'<option value="'+label+'">'+label+'</option>').join('');
    const cityOptions=cities.map(([zone,zh,english])=>'<option value="'+zone+'">'+t(zh,english)+'</option>').join('');
    const options='<optgroup label="'+t('固定 UTC 时差','Fixed UTC offsets')+'">'+fixedOptions+'</optgroup>'+
      '<optgroup label="'+t('按城市自动调整夏令时','Automatic daylight saving by city')+'">'+cityOptions+'</optgroup>';
    el.innerHTML='<h3>'+t('时间转换器','Event time converter')+'</h3><p>'+
      t('公告写 UTC 就选 UTC+00:00，吉隆坡和北京选 UTC+08:00。公告只写美东时间（ET）时，选列表底部的纽约，自动计算夏令时。','Choose UTC+00:00 for UTC, or UTC+08:00 for Kuala Lumpur and Beijing. For US Eastern Time (ET), select New York at the bottom to adjust for daylight saving.')+'</p>'+
      '<div class="et-grid"><label>'+t('公告时区','Source')+'<select name="from">'+options+'</select></label>'+
      '<label>'+t('换算到','Destination')+'<select name="to">'+options+'</select></label>'+
      '<label>'+t('公告日期','Date')+'<input type="date" name="date" min="1970-01-01" max="2100-12-31"></label>'+
      '<label>'+t('公告时间','Time')+'<input type="time" name="time" step="60"></label></div>'+
      '<div class="et-examples"><button type="button" data-month="">'+t('UTC 示例','UTC example')+'</button><button type="button" data-month="01">'+t('纽约 1 月示例','January in New York')+'</button>'+
      '<button type="button" data-month="07">'+t('纽约 7 月示例','July in New York')+'</button></div>'+
      '<div class="et-result" role="status" aria-live="polite"></div>';
    const [from,to]=el.querySelectorAll('select');
    const [date,time]=el.querySelectorAll('input');
    const output=el.querySelector('.et-result');
    function render(){
      const results=date.validity.valid&&time.validity.valid ? convert(date.value,time.value,from.value,to.value) : null;
      if(!results){output.textContent=t('请填入完整的日期和时间，年份范围为 1970 至 2100。','Enter a valid date and time between 1970 and 2100.');return;}
      if(!results.length){output.textContent=t('这个时刻因夏令时跳过了，请核对公告。','This local time was skipped by daylight saving. Check the announcement.');return;}
      output.textContent=results.length>1?t('这段时间在当地出现两次，请按公告上的 UTC 时差选择。','This hour occurs twice. Match the UTC offset in the announcement.'):'';
      results.forEach(r=>{
        const title=document.createElement('strong'),desc=document.createElement('span');
        const shift=[t('前两天','Two days earlier'),t('前一天','Previous day'),t('当天','Same day'),t('次日','Next day'),t('两天后','Two days later')][r.days+2];
        title.textContent=r.date+' '+weeks[r.weekday]+' '+r.time+' · '+shift;
        const label=(select,offset)=>utc(offset)+(fixed.has(select.value)?'':' ('+select.selectedOptions[0].text+')');
        desc.textContent=label(from,r.fromOffset)+' → '+label(to,r.toOffset);
        output.append(title,desc);
      });
    }
    function example(month){
      from.value=month?'America/New_York':'UTC+00:00';
      to.value='UTC+08:00';
      date.value='2026-'+(month||'01')+'-14';time.value='14:00';render();
    }
    el.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>example(btn.dataset.month)));
    el.addEventListener('input',render);
    el.addEventListener('change',render);
    example('');
  }
  if(typeof module!=='undefined'&&module.exports) module.exports={convert};
  else root.EventTime={mount};
})(typeof window==='undefined'?null:window);
