/* Source IDs stay stable for links, saved lessons and progress. Each visible
   chapter has its own place on the learning path, even for a split source. */
(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CourseOrder = factory();
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  const planets = [
    {id:'entry', chapters:[{id:'01'},{id:'02'},{id:'13'}]},
    {id:'safety', chapters:[
      {id:'09', label:'atlas.safety.keys', sections:[0,1,2,3,4,5]},
      {id:'09', label:'atlas.safety.scams', route:'09-2', sections:[6,7,8,9,10]},
      {id:'17'},{id:'15'}
    ]},
    {id:'trade', chapters:[{id:'03'},{id:'04'},{id:'05'},{id:'06'},{id:'07'}]},
    {id:'wallet', chapters:[{id:'08'},{id:'10'}]},
    {id:'world', chapters:[{id:'12',label:'atlas.world.ch12',sections:[0,1,2,3,4,6,7]}]},
    {id:'chance', chapters:[{id:'11'},{id:'12',label:'atlas.chance.ch12',sections:[5,8,9,10,11]}]}
  ];
  const format = value => String(value).padStart(2,'0');
  const chapters = [];
  planets.forEach((planet,index) => planet.chapters.forEach(item => {
    item.number = format(chapters.length+1);
    item.planet = index;
    item.route = item.route || item.id;
    chapters.push(item);
  }));
  function lookup(id,section) {
    return chapters.find(item=>item.id===id &&
      (!item.sections || section == null || section < 0 || item.sections.includes(section)));
  }
  function number(id,section) {
    const item=lookup(id,section);
    return item ? item.number : '';
  }
  function lesson(id,section) {
    const item=lookup(id,section);
    if (!item) return '';
    const i=item.sections ? item.sections.indexOf(section) : section;
    return item.number+'-'+format(i+1);
  }
  function advanced(id) { return format(chapters.length + Number(id)); }
  function advancedLesson(id,index) { return advanced(id)+'-'+format(index+1); }
  return {planets,lookup,number,lesson,advanced,advancedLesson};
});
