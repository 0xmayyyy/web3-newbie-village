/* Language-independent topic maps follow each chapter's section order. */
(function (root) {
  'use strict';
  const basic = [
    '', 'globe chain coin coin coin mesh globe code balance wallet trend',
    'rocket swap users lock bank',
    'swap trend coin pool book gas calc shield',
    'bridge shield user bank users coin swap wallet',
    'bank balance compass mesh check vault',
    'coin book candles note pulse',
    'balance trend vault alert calendar calc candles',
    'wallet key book bank lock device vault shield',
    'key search pen compass chain lock alert shield note device user',
    'in check mesh code gas search swap bridge',
    'pulse coin lock bank users user key check search note',
    'compass bank vault pool coin rocket image users pulse trend note mesh',
    'book users','trend search swap note key book lock',
    'in clock mesh note wallet gas lock key user alert check',
    'compass balance coin vault wallet rocket check candles clock shield calc note',
    'search user check bridge'
  ];
  const advanced = {
    '03':'book balance calc alert trend note', '04':'swap shield calendar book chain',
    '05':'trend bank globe coin clock', '06':'in swap coin pool',
    '07':'search lock pulse check', '08':'clock balance note'
  };
  // Stroke drawings on a 100-unit square. Rounded edges stay legible on small screens.
  const paths = {
    globe:'M50 12a38 38 0 1 0 .1 0M50 12Q14 50 50 88Q86 50 50 12M12 50H88M20 27Q50 43 80 27M20 73Q50 57 80 73',
    chain:'M46 30l11-11a17 17 0 1 1 24 24L65 59q-12 10-23 0M54 70L43 81a17 17 0 1 1-24-24l16-16q12-10 23 0M36 64l28-28',
    coin:'M50 10a40 40 0 1 0 .1 0M50 18a32 32 0 1 0 .1 0M50 27L68 50 50 73 32 50ZM32 50L50 56 68 50',
    mesh:'M50 19L20 42 32 78 68 78 80 42ZM20 42H80L32 78 50 19 68 78 20 42M50 13a6 6 0 1 0 .1 0M32 72a6 6 0 1 0 .1 0M68 72a6 6 0 1 0 .1 0',
    code:'M15 20H85V80H15ZM15 34H85M24 27h1m6 0h1M35 46L24 57 35 68M65 46L76 57 65 68M55 43L45 71',
    balance:'M50 14V80M30 83H70M17 33L83 23M24 32L10 60H38L24 32M76 25L62 53H90L76 25M10 60Q24 80 38 60M62 53Q76 73 90 53',
    wallet:'M80 33H22a7 7 0 1 1 0-14H70V33M15 26V74q0 8 8 8H80V65M80 33V46H62a10 10 0 0 0 0 20H86V46H80M63 56h2',
    trend:'M14 16V82H89M22 61L40 42 54 54 83 20M63 20H83V40M24 72L41 58 54 68 81 44',
    rocket:'M30 53Q43 18 83 15Q82 56 46 70ZM37 39L22 41 12 57 30 53M61 63L58 79 43 88 46 70M56 32a8 8 0 1 0 .1 0M24 65L13 76M35 76L24 87M31 69L15 85',
    swap:'M12 36H86L68 18M88 64H14L32 82M74 24L86 36 74 48M26 52L14 64 26 76',
    users:'M50 19a12 12 0 1 0 .1 0M29 78V67a21 19 0 0 1 42 0V78ZM25 28a10 10 0 1 0 .1 20M75 28a10 10 0 1 1-.1 20M22 54Q9 55 9 72H21M78 54Q91 55 91 72H79',
    lock:'M22 42H78V85H22ZM32 42V31a18 18 0 0 1 36 0V42M50 54a5 5 0 1 0 .1 0M50 64V73',
    bank:'M10 34L50 12 90 34ZM14 78H86M10 86H90M22 42V70M41 42V70M59 42V70M78 42V70',
    pool:'M10 57q10-9 20 0t20 0t20 0t20 0M10 72q10-9 20 0t20 0t20 0t20 0M28 44a23 23 0 1 1 44 0M50 20L61 33 50 46 39 33Z',
    book:'M50 27Q31 15 12 22V75Q31 68 50 80Q69 68 88 75V22Q69 15 50 27V80M23 36L39 39M23 49L39 52M61 39L77 36M61 52L77 49',
    gas:'M13 85H64M20 85V17H57V85M27 26H50V45H27ZM57 54Q66 52 66 61V69a8 8 0 0 0 16 0V36L70 21M82 44H75L70 36 76 29',
    calc:'M22 12H78V88H22ZM31 22H69V39H31ZM33 56H45M39 50V62M56 56H68M34 69L44 79M44 69L34 79M56 71H68M56 77H68',
    shield:'M50 10Q67 22 83 22V43Q83 74 50 90Q17 74 17 43V22Q33 22 50 10ZM34 48L46 60 67 37',
    bridge:'M9 64H91M24 83V24M76 83V24M9 44L24 30Q50 79 76 30L91 44M38 50V64M50 54V64M62 50V64',
    user:'M50 15a17 17 0 1 0 .1 0M17 83a33 27 0 1 1 66 0ZM39 56L50 69 61 56',
    compass:'M50 12a38 38 0 1 0 .1 0M50 8V19M50 81V92M8 50H19M81 50H92M69 29L58 58 29 71 42 42ZM42 42L58 58',
    check:'M59 14H21V86H76V31L59 14V31H76M34 55L44 65 65 43M35 77H63',
    vault:'M14 16H86V82H14ZM50 29a20 20 0 1 0 .1 0M50 42a7 7 0 1 0 .1 0M50 42V29M43 49H30M57 49H70M50 56V69M24 82V89M76 82V89',
    candles:'M26 20V37M18 37H34V68H18ZM26 68V79M50 44V11M42 44H58V57H42ZM50 57V75M74 23V33M66 33H82V74H66ZM74 74V87',
    note:'M20 14H80V86H20ZM13 30H26M13 50H26M13 70H26M36 35H65M36 49H64M36 63H53',
    pulse:'M8 50H28L39 20 55 80 67 39 74 50H92M20 32A36 36 0 0 1 82 31M20 68A36 36 0 0 0 82 69',
    alert:'M50 12L92 84H8ZM50 40V58M50 70v1',
    calendar:'M15 22H85V82H15ZM15 39H85M31 14V30M69 14V30M30 53H34M48 53H52M66 53H70M30 68H34M48 68H52',
    key:'M62 52a21 21 0 1 0-14-14L13 73V87H28V77H39V66H50ZM70 23a5 5 0 1 0 .1 0',
    device:'M27 11H73V89H27ZM27 72H73M46 80H54M40 22H60M39 47L47 55 62 38',
    search:'M43 14a29 29 0 1 0 .1 0M64 64L87 87M28 49L39 38 49 47 59 31',
    pen:'M16 84L21 63 69 15 85 31 37 79ZM21 63L37 79M60 24L76 40M51 84H84',
    in:'M50 12V58M31 40L50 59 69 40M28 48H16V82H84V48H72M28 71H72',
    image:'M13 17H87V83H13ZM13 67L38 42 59 63 70 52 87 69M65 27a7 7 0 1 0 .1 0',
    clock:'M50 12a38 38 0 1 0 .1 0M50 28V50L67 59M50 12V19M50 81V88M12 50H19M81 50H88'
  };
  function draw(id,index,isStar) {
    const seq = ((isStar ? advanced[id] : basic[+id]) || 'compass').split(' ');
    const topic = seq[index] || 'compass';
    const tint = ['#81cde8','#bea6ff','#83dec7','#efb781','#98acf9','#ef9fac','#82dccb'][(+id+index)%7];
    const sign = index%2 ? 1 : -1;
    const glyph=(name,x,y,size)=>`<path d="${paths[name]}" transform="translate(${x} ${y}) scale(${size/100})" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const sat=(n,x,y)=>`<g transform="translate(${x} ${y})"><circle r="22" fill="url(#lac)" stroke="${tint}" stroke-opacity=".65"/>${glyph(seq[(index+n)%seq.length],-14,-14,28)}</g>`;
    return `<svg class="lesson-plate" data-topic="${topic}" viewBox="0 0 340 208" fill="none" aria-hidden="true" style="color:${tint}">
      <defs>
        <linearGradient id="lac" x2=".9" y2="1"><stop stop-color="${tint}" stop-opacity=".62"/><stop offset=".36" stop-color="#29394e"/><stop offset="1" stop-color="#090f22"/></linearGradient>
        <radialGradient id="labloom"><stop stop-color="${tint}" stop-opacity=".3"/><stop offset="1" stop-color="${tint}" stop-opacity="0"/></radialGradient>
        <linearGradient id="laink" x2=".4" y2="1"><stop stop-color="#fff9db"/><stop offset="1" stop-color="${tint}"/></linearGradient>
      </defs>
      <ellipse cx="170" cy="104" rx="155" ry="103" fill="url(#labloom)"/>
      <g transform="rotate(${sign*18} 170 104)" stroke="currentColor"><ellipse cx="170" cy="104" rx="156" ry="54" opacity=".4"/><ellipse cx="170" cy="104" rx="136" ry="41" stroke-dasharray="2 7" opacity=".7"/></g>
      <g transform="translate(170 104) rotate(${sign*9})">
        <rect x="-58" y="-53" width="126" height="126" rx="32" fill="#11182c" stroke="currentColor" stroke-opacity=".35"/>
        <rect x="-64" y="-64" width="128" height="128" rx="32" fill="url(#lac)" stroke="url(#laink)" stroke-width="1.5"/>
        <rect x="-58" y="-58" width="116" height="116" rx="27" stroke="#fff" stroke-opacity=".13"/>
        <g color="#fae1ac">${glyph(topic,-48,-48,96)}</g></g>
      ${sat(1,48,104-sign*33)}${sat(2,292,104+sign*33)}
      <path d="M262 23l2 10 10 2-10 2-2 10-2-10-10-2 10-2ZM81 148l2 8 8 2-8 2-2 8-2-8-8-2 8-2Z" fill="#ffdf9f"/>
      <circle cx="79" cy="43" r="3" fill="currentColor"/><circle cx="245" cy="172" r="2" fill="#fff"/></svg>`;
  }
  root.LessonArt={draw};
})(window);
