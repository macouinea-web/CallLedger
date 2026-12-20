const assert = require('node:assert/strict');
const wf = require('./Weekly-report.json');
const expected = require('./expected.json');
const digest = require('node:crypto').createHash('sha256').update(JSON.stringify(wf.nodes.map(n=>n.parameters))).digest('hex');
assert.equal(digest, 'd860bdf472bc09942f5012dfd1f23589a463e932648abacaa2dcdbe1429e9d8a', 'Only run the original example');
const code = wf.nodes.slice(1).map(n=>new Function('$input',n.parameters.jsCode));
const batch = code[0]();
function run(rows) {
  const calls = code[1]({all:()=>rows});
  return code[2]({all:()=>calls}).map(r=>r.json);
}
assert.deepEqual(run(batch),expected);
let seed=17;
for (let k=0;k<200;k++) {
  const rows=batch.concat(batch);
  for (let i=rows.length-1;i>0;i--) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [rows[i],rows[j]]=[rows[j],rows[i]];
  }
  assert.deepEqual(run(rows),expected);
}
const conflict={json:{...batch[0].json,outcome:'Booked'}};
assert.equal(run([batch[0],conflict])[0].review,1);
assert.equal(run([batch[0],conflict,batch[4]])[0].booked,1);
assert.equal(run([batch[2]])[0].bookingPercent,null);
assert.throws(()=>run([{json:{}}]),/Invalid event/);
console.log('OK: reference report, 200 permutations with duplicates and 4 edge cases');

