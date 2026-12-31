// node scripts/narrative-report.js --count 10000 --seed 12345 [--baseline]
const fs=require('fs'),path=require('path'),arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:+process.argv[i+1]},base=process.argv.includes('--baseline');
for(const f of['game','story','choices',...(base?[]:['narrative'])])require('../'+f+'.js');
const N=arg('count',10000),seed=arg('seed',12345);let r=seed;const rnd=()=>G.R(box),box={get r(){return r},set r(v){r=v}};
const inc=(o,k)=>o[k]=(o[k]||0)+1,top=(o,n=10)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n),pct=x=>+(100*x).toFixed(2);
const ages=[],tpl={},dec={},names={},intro={},seqs={},tri=[];const cats={},who={},first={},last={},decade={},rt=new Set(),cseq=[];let early=0,recon=0,unres=0,repeats=0,sameCat=0,pairs=0,rel=0,anom=0;const t0=Date.now();
for(let i=0;i<N;i++){const s=G.full(G.code(String(rnd()*1e7|0).padStart(7,'0')));ages.push(s.age);inc(names,s.name);inc(first,s.name.split(' ')[0]);if(s.last)inc(last,s.last);(decade[s.born-s.born%10]??=new Set()).add(s.name);if(s.age<45)early++;if(s.intro!=null)inc(intro,s.intro);
const seq=[],seen=new Set(),gone={};let prev;
for(const e of s.log){const id=e.tpl||(e.m||e.a===0?null:e.t);if(e.a>s.age)anom++;
if(/[{}]|undefined/.test(e.t))unres++;if(e.cat)inc(cats,e.cat);if(e.cat==='reunion')recon++;
for(const k of e.who||[]){inc(who,k.replace(/_\d+$/,''));if(e.tpl)rt.add(e.tpl);if(s.people[k].met>e.a||gone[k]!=null&&e.a>gone[k])anom++;rel++}
if(e.t.includes('از دنیا رفت'))gone[e.who[0]]=e.a;
if(e.t.includes(' ← '))inc(dec,e.t.split(' ← ')[0]);
if(id&&!e.t.startsWith('📌')){inc(tpl,id);seq.push(id);if(seen.has(id))repeats++;seen.add(id);if(e.cat&&e.cat!=='old'){if(e.cat===prev)sameCat++;pairs++}prev=e.cat}}
inc(seqs,seq.join());if(i<2000)cseq.push(new Set(s.log.filter(e=>e.cat).map((e,j,a)=>[e.cat,a[j+1]?.cat,a[j+2]?.cat].join())));if(i<2000)tri.push(new Set(seq.slice(2).map((x,j)=>seq[j]+seq[j+1]+x)))}
const ms=Date.now()-t0;ages.sort((a,b)=>a-b);const q=p=>ages[Math.min(N-1,p*N|0)],mean=ages.reduce((a,b)=>a+b)/N;
let sim=0,m=0;for(let i=0;i+1<tri.length;i+=2){const a=tri[i],b=tri[i+1];if(!a.size||!b.size)continue;const c=[...a].filter(x=>b.has(x)).length;sim+=c/(a.size+b.size-c);m++}
let cs=0,cm=0;for(let i=0;i+1<cseq.length;i+=2){const a=cseq[i],b=cseq[i+1],c=[...a].filter(x=>b.has(x)).length;if(a.size&&b.size){cs+=c/(a.size+b.size-c);cm++}}
const total=Object.values(cats).reduce((a,b)=>a+b,0),bins=[[0,17],[18,29],[30,44],[45,59],[60,74],[75,89],[90,99],[100,200]].map(([a,z])=>[a+'-'+z,ages.filter(x=>x>=a&&x<=z).length]);
const R={generated:new Date().toISOString(),seed,count:N,mode:base?'baseline':'narrative',runtimeMs:ms,msPerLife:ms/N,
lifespan:{mean:+mean.toFixed(2),median:q(.5),min:ages[0],max:ages[N-1],sd:+Math.sqrt(ages.reduce((a,x)=>a+(x-mean)**2,0)/N).toFixed(2),percentiles:{p5:q(.05),p25:q(.25),p75:q(.75),p95:q(.95)},bins,note:'همهٔ عمرها از کد هفت‌رقمی تعیین می‌شوند (فقط انتخاب‌ها کمی تغییرشان می‌دهد)؛ آمار واقعی ایران نیست.'},
templates:{available:G.LIB?.length,used:Object.keys(tpl).length,libraryUsed:G.LIB?.filter(e=>tpl[e.id]).length,most:top(tpl),least:Object.entries(tpl).sort((a,b)=>a[1]-b[1]).slice(0,10),repeatsPerLife:+(repeats/N).toFixed(3),consecutiveSameCategoryPct:pairs?pct(sameCat/pairs):null},
sequences:{duplicates:N-Object.keys(seqs).length,meanTrigramJaccardPct:pct(sim/m),sampledPairs:m},
decisions:{unique:Object.keys(dec).length},names:{unique:Object.keys(names).length,topSharePct:pct(top(names,1)[0][1]/N)},introductions:Object.keys(intro).length,introAvailable:G.INTROS?.length,topIntros:top(intro,3),unresolved:unres,
categories:cats,travelPct:pct((cats.travel||0)/total),deaths:{earlyUnder45:early,adult18to59:ages.filter(x=>x>=18&&x<60).length,elderly60plus:ages.filter(x=>x>=60).length,longLived90plus:ages.filter(x=>x>=90).length,endings:'همهٔ پایان‌ها از کد می‌آیند؛ مرگ طبیعیِ جدا نداریم.'},
relationshipEventsByRole:who,relationshipTemplates:rt.size,reconnections:recon,firstNames:Object.keys(first).length,surnames:Object.keys(last).length,repeatedFullNames:Object.values(names).filter(x=>x>1).length,namesByBirthDecade:Object.fromEntries(Object.entries(decade).map(([k,v])=>[k,v.size])),categorySequenceJaccardPct:pct(cs/cm||0),comparison:'Jaccard سه‌تایی‌ها روی ۱۰۰۰ جفت از ۲۰۰۰ زندگی نخست',relationships:{mentions:rel},anomalies:anom};
const dir=path.join(__dirname,'../reports'),n='narrative-diversity'+(base?'-baseline':'');fs.writeFileSync(`${dir}/${n}.json`,JSON.stringify(R,null,1));
fs.writeFileSync(`${dir}/${n}.md`,`# گزارش تنوع\n\nبدون مرورگر، پس وزن‌دهیِ تاریخچهٔ بین زندگی‌ها غیرفعال است.\n\n`+Object.entries(R).map(([k,v])=>`## ${k}\n\n\`\`\`json\n${JSON.stringify(v)}\n\`\`\``).join('\n\n'));
console.log(JSON.stringify({...R,templates:{...R.templates,most:R.templates.most.slice(0,3),least:0}}))
