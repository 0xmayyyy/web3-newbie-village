const test = require('node:test');
const assert = require('node:assert/strict');
const {convert} = require('../js/event-time.js');
const ny = 'America/New_York';
const kl = 'Asia/Kuala_Lumpur';
test('New York afternoons cross midnight in Kuala Lumpur in winter and summer', () => {
  const [jan] = convert('2026-01-14','14:00',ny,kl);
  assert.deepEqual([jan.date,jan.time,jan.days,jan.weekday],['2026-01-15','03:00',1,4]);
  assert.equal(convert('2026-07-14','14:00',ny,kl)[0].time,'02:00');
  assert.equal(convert('2026-01-01','01:00',kl,ny)[0].date,'2025-12-31');
});
test('skipped and repeated US local hours are explicit', () => {
  assert.deepEqual(convert('2026-03-08','02:30',ny,kl),[]);
  assert.deepEqual(convert('2026-11-01','01:30',ny,kl).map(x=>x.time),['13:30','14:30']);
});
test('same zone, invalid dates and leap day', () => {
  assert.equal(convert('2026-02-29','11:10',ny,kl), null);
  assert.equal(convert('2028-02-29','00:00',kl,kl)[0].time,'00:00');
  assert.equal(convert('2028-02-29','23:55','UTC',kl)[0].date,'2028-03-01');
});
test('fixed UTC offsets ignore daylight saving and support fractional hours', () => {
  for (const month of ['01','07']) {
    const [fixed] = convert('2026-'+month+'-14','14:00','UTC-05:00','UTC+08:00');
    assert.equal(fixed.time,'03:00');
    assert.equal(fixed.days,1);
  }
  assert.equal(convert('2026-01-14','14:00','UTC+00:00','UTC+08:00')[0].time,'22:00');
  assert.equal(convert('2026-01-14','14:00','UTC+05:45','UTC+05:30')[0].time,'13:45');
  assert.equal(convert('2026-11-01','01:30','UTC-04:00',kl).length,1);
});
test('maximum UTC difference can cross two calendar dates in either direction', () => {
  const [forward] = convert('2026-12-31','23:15','UTC-12:00','UTC+14:00');
  assert.deepEqual([forward.date,forward.time,forward.days],['2027-01-02','01:15',2]);
  const [back] = convert(forward.date,forward.time,'UTC+14:00','UTC-12:00');
  assert.deepEqual([back.date,back.time,back.days],['2026-12-31','23:15',-2]);
});
