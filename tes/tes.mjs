// node tes/tes.mjs : cek hitungan uang dan tanggal
import fs from 'fs'; import assert from 'assert';
const src = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').split('/*pure*/')[1].split('/*end*/')[0];
const { fmt, digits, short, daysIn, shift, weeksOf, bills } = new Function(src + 'return {fmt,digits,short,daysIn,shift,weeksOf,bills}')();
assert.equal(fmt(1234567), '1.234.567'); assert.equal(digits('0Rp 50.000x'), '50000');
assert.equal(short(999), '999'); assert.equal(short(75000), '75 rb'); assert.equal(short(999600), '1 jt'); assert.equal(short(1250000), '1,3 jt');
assert.equal(daysIn('2028-02'), 29); assert.equal(daysIn('2026-12'), 31);
assert.equal(shift('2026-12', 1), '2027-01'); assert.equal(shift('2027-01', -1), '2026-12');
const it = [{ amount: 100, date: '2026-12-07' }, { amount: 50, date: '2026-12-08' }, { amount: 30, date: '2026-12-31' }];
const w = weeksOf('2026-12', it, 3100, '2026-12-30');
assert.deepEqual(w.map(x => x.t), [100, 50, 0, 0, 30]); assert.equal(w[0].cap, 700); assert.equal(w[4].now, true); assert.equal(w[3].done, 1);
assert.equal(weeksOf('2026-02', [], 0, '2026-12-30').length, 4); assert.equal(weeksOf('2027-01', [], 0, '2026-12-30')[0].done, 0);
assert.deepEqual(bills(70000, 6).length, 2);
console.log('ok');
