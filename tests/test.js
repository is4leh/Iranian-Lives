const test=require('node:test'),a=require('node:assert');require('../game.js');
const run=seed=>{const s=G.birth(seed);while(!s.dead){if(s.pending)G.choose(s,G.R(s)*G.question(s)[1].length|0);G.step(s);for(const k of['h','j','k','rel'])a(s[k]>=0&&s[k]<=100);a(s.cash>=0&&s.debt>=0)}return s};
test('31 provinces',()=>a.equal(G.P.length,31));
test('seeded',()=>a.deepEqual(run(7),run(7)));
test('5000 lives',()=>{let t=0;for(let i=0;i<5000;i++){const s=run(i);a(s.age<=105);t+=s.age}console.log('mean age',t/5000)});
require('../story.js');
test('codes: reproducible, every year, ends on time',()=>{a.equal(G.code('12'),null);a.deepEqual(G.code('۵۳۱۹۰۴۷'),G.code('5319047'));const t=Date.now();
for(let i=0;i<1000;i++){const s=G.full(G.code(String(i*9973).padStart(7,'0')));a.equal(s.age,s.end[0]);a.equal(new Set(s.log.map(e=>e.a)).size,s.age+1)}console.log('ms per life',(Date.now()-t)/1000)});
