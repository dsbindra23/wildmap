import test from 'node:test';
import assert from 'node:assert/strict';
import {searchRoutes, fareSummary} from '../packages/routes/index.mjs';
import {legs} from '../demo/legs.mjs';
const query = (options={}, data=legs)=>searchRoutes(data,{from:'SFO',to:'JFK',...options});
test('price ranking and summary',()=>{
 const r=query();
 assert.deepEqual(r.map(x=>x.price),[16300,18300,26900]);
 assert.deepEqual(fareSummary(r),{currency:'USD',lowest:16300,median:18300,highest:26900});
 assert.equal(fareSummary(r.slice(0,2)).median,17300);
});
test('elapsed minutes across time zones',()=>assert.equal(query({sort:'minutes'})[0].minutes,330));
test('inclusive connection limits',()=>assert.deepEqual(query({minWait:75,maxWait:75}).map(x=>x.via),['DEN',null]));
test('infeasible connection excluded',()=>assert.equal(query({minWait:76}).length,2));
test('overnight connection',()=>{
 const leg={...legs[6],depart:'2027-01-13T00:30-07:00',arrive:'2027-01-13T06:15-05:00'};
 const first={...legs[4],depart:'2027-01-12T20:00-08:00',arrive:'2027-01-12T23:30-07:00'};
 assert.equal(query({},[first,leg])[0].wait,60);
});
test('budget includes exact fare',()=>assert.equal(query({budget:16300}).length,1));
test('no affordable route',()=>assert.equal(fareSummary(query({budget:99})),null));
test('every sample pair has one direct and two connecting routes',()=>{
 for(const from of ['SFO','SEA']) for(const to of ['JFK','MIA']){
  assert.equal(query({from,to}).length,3);
  assert.equal(query({from,to,nonstop:true}).length,1);
 }
});
test('currencies never combined',()=>{
 const other={...legs[0],currency:'CAD'};
 assert.equal(query({},[other]).length,0);
 assert.throws(()=>fareSummary([legs[1],other]));
});
test('duplicate IDs rejected',()=>assert.throws(()=>query({},[...legs,legs[0]])));
for(const [key,value] of Object.entries({price:-1,depart:'2027-01-12T00:00',arrive:'2027-01-11T10:00Z',from:'sf'}))
 test('reject invalid '+key,()=>assert.throws(()=>query({},[{...legs[0],[key]:value}])));
test('reject impossible calendar days',()=>assert.throws(()=>query({},[{...legs[0],arrive:'2027-02-30T10:00Z'}])));
test('reject inverted wait window',()=>assert.throws(()=>query({minWait:241})));
