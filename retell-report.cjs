/**
 * Call Ledger · Retell report adapter | Node 20+
 * Free for internal and client reporting. No dependencies or network.
 * Run without arguments for a fictional self-test.
 */
'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');

function convert(page, location, field) {
  if (!page || !Array.isArray(page.items) || page.has_more !== false)
    throw Error('Supply one complete, final export with items[] and has_more false. A partial report could mislead.');
  if (!page.items.length || page.items.length > 20000)
    throw Error('Expected between 1 and 20,000 calls.');
  if (![location,field].every(x=>typeof x === 'string' && x.trim()===x && /^[\p{L}\p{N}_][\p{L}\p{N}_ .-]{0,79}$/u.test(x)))
    throw Error('Use simple non-sensitive location and selector names.');
  const rows = [['site','id','rev','job','outcome','reason']];
  const seen = new Set();
  for(const [i,call] of page.items.entries()){
    const id=call?.call_id;
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_][a-zA-Z0-9_-]{0,127}$/.test(id))
      throw Error('Invalid call ID at item '+(i+1));
    if (seen.has(id)) throw Error('Repeated ID at item '+(i+1)+'. Supply one final record per call or use revisioned CSV.');
    seen.add(id);
    const custom=call.call_analysis?.custom_analysis_data;
    const raw=custom && Object.hasOwn(custom,field) ? custom[field] : null;
    const valid=call.call_status==='ended' && ['Booked','Open','Excluded'].includes(raw);
    const why=valid?'':call.call_status!=='ended'?'Check call status':'Verify selector against calendar';
    rows.push([location,id,1,'',valid?raw:'Unknown',why]);
  }
  const csv=rows.map(row=>row.join(',')).join('\r\n')+'\r\n';
  if (Buffer.byteLength(csv)>5000000) throw Error('Result exceeds 5 MB. Split by reporting period.');
  return csv;
}
module.exports={convert};
function example(){
  const items=['Booked','Open','Excluded',null,'Pending','Booked'].map((v,i)=>({
    call_id:'demo_00'+i,call_status:i===5?'ongoing':'ended',
    call_analysis:{call_successful:true,custom_analysis_data:{booking_status:v}}
  }));
  const page={items,has_more:false};
  const run=p=>convert(p,'East','booking_status');
  const result=run(page);
  assert.deepEqual(result.trim().split('\r\n').slice(1).map(r=>r.split(',')[4]),['Booked','Open','Excluded','Unknown','Unknown','Unknown']);
  assert.throws(()=>run({...page,has_more:true}));
  assert.throws(()=>run({items}));
  assert.throws(()=>run({...page,items:[...items,items[0]]}));
  assert.throws(()=>run({...page,items:[{call_id:'=invalid'}]}));
  assert.equal(run({...page,items:items.map(r=>({...r,note:'omit this'}))}),result);
  process.stdout.write(result);
}
if(require.main===module){
  try{
    const args=process.argv.slice(2);
    if(!args.length)example();
    else{
      if(args.length!==4)throw Error('Expected input.json, location, outcome field and new output.csv.');
      const [file,site,field,out]=args;
      if(!/\.csv$/i.test(out))throw Error('Choose a new .csv file.');
      if(fs.statSync(file).size>50000000)throw Error('Use an export smaller than 50 MB.');
      const page=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
      fs.writeFileSync(out,convert(page,site,field),{flag:'wx',mode:0o600});
    }
  }catch(err){
    console.error(err instanceof SyntaxError?'Invalid JSON. Export a single complete response.':err.code?'File operation failed. Check paths and use a new output file.':err.message);
    process.exitCode=1;
  }
}
