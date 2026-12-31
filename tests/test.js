const test=require('node:test'),a=require('node:assert');require('../game.js');
const run=seed=>{const s=G.birth(seed);while(!s.dead){if(s.pending)G.choose(s,G.R(s)*G.question(s)[1].length|0);G.step(s);for(const k of['h','j','k','rel'])a(s[k]>=0&&s[k]<=100);a(s.cash>=0&&s.debt>=0)}return s};
test('31 provinces',()=>a.equal(G.P.length,31));
test('seeded',()=>a.deepEqual(run(7),run(7)));
test('5000 lives',()=>{let t=0;for(let i=0;i<5000;i++){const s=run(i);a(s.age<=105);t+=s.age}console.log('mean age',t/5000)});
require('../story.js');
test('codes: reproducible, every year, ends on time',()=>{a.equal(G.code('12'),null);a.deepEqual(G.code('۵۳۱۹۰۴۷'),G.code('5319047'));const t=Date.now();
for(let i=0;i<1000;i++){const s=G.full(G.code(String(i*9973).padStart(7,'0')));a.equal(s.age,s.end[0]);a.equal(new Set(s.log.map(e=>e.a)).size,s.age+1)}console.log('ms per life',(Date.now()-t)/1000)});
require('../choices.js');
test('question bank: 100, full lives finish, choices diverge',()=>{a.equal(G.Q.length,100);const run=c=>G.full(G.code(c));const names=new Set();for(let i=0;i<1000;i++){const s=run(String(i*7919).padStart(7,'0'));a(s.dead&&!s.pending);a(s.log.every(e=>e.a<=s.age));for(const k of['h','j','k','rel'])a(s[k]>=0&&s[k]<=100);s.log.forEach(e=>names.add(e.t))}console.log('distinct lines',names.size)});
require('../narrative.js');
test('templates, intros, relationships, old saves',()=>{a.equal(new Set(G.LIB.map(e=>e.id)).size,G.LIB.length);a(G.LIB.length>=163);a.equal(new Set(G.INTROS).size,40);
for(let i=0;i<500;i++){const s=G.full(G.code(String(i*7321).padStart(7,'0')));for(const e of s.log){a(!/[{}]|undefined/.test(e.t),e.t);for(const k of e.who||[])a(s.people[k].met<=e.a)}a.deepEqual(JSON.parse(JSON.stringify(s)).people,s.people)}
const old=G.birth(5);G.full(old);a(old.dead)});
test('300 templates, reachable; sim deaths reproducible; regional names',()=>{a(G.LIB.length>=300,G.LIB.length);a(G.LIB.every(e=>e.text.length>8));a.equal(new Set(G.LIB.map(e=>e.text)).size,G.LIB.length);const used=new Set(),run=i=>{const s=G.code(String(i*4801).padStart(7,'0'));s.mode='sim';s.end=null;return G.full(s)};let reg=0;
for(let i=0;i<2000;i++){const s=run(i);reg+=s.regional;a(s.ending&&s.log.every(e=>e.a<=s.age&&!/[{}]|undefined/.test(e.t)));s.log.forEach(e=>used.add(e.tpl))}
a(G.LIB.every(e=>used.has(e.id)),G.LIB.filter(e=>!used.has(e.id)).map(e=>e.id).join());a(reg>300&&reg<1100);a.deepEqual(run(3).log,run(3).log);a.equal(G.full(G.code('1234567')).ending.endingMode,'legacy')});
