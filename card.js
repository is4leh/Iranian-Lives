// کارت زندگی: طراحی در مختصات ۸۶۴×۱۱۵۲ (۳:۴)، خروجی دو برابر
(()=>{
const C={paper:'#f8f2e6',ink:'#2b2521',red:'#a8432c',copper:'#bd7a62',gold:'#cf9f74'};
const line=(x,a,b,c,d,col=C.copper,w=1.4)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
const diamond=(x,cx,cy,r,col=C.copper,fill=true)=>{x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r,cy);x.closePath();x[fill?'fillStyle':'strokeStyle']=col;x.lineWidth=1.4;x[fill?'fill':'stroke']()};
const curve=(x,d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke(new Path2D(d))};
function corner(x,px,py,sx,sy){x.save();x.translate(px,py);x.scale(sx,sy);
const half=()=>{curve(x,'M0 0H112C96 4 92 18 104 22C116 24 118 10 108 10',C.copper,1.8);curve(x,'M10 10H64C60 30 80 40 90 28C96 18 82 14 80 24',C.gold,1.6);
curve(x,'M22 22C46 16 62 34 56 50C50 62 34 56 40 46C44 40 52 42 50 48',C.copper,1.6);curve(x,'M58 30C70 44 92 46 108 34C100 52 76 58 62 46',C.gold,1.3);curve(x,'M10 10C24 4 36 6 42 16',C.gold,1.2);diamond(x,44,12,6,C.red);diamond(x,126,0,3,C.gold)};
half();x.save();x.transform(0,1,1,0,0,0);half();x.restore();
curve(x,'M12 12Q40 18 46 46Q18 40 12 12Z',C.copper,1.5);x.fillStyle=C.red;x.fill(new Path2D('M17 17Q34 22 38 38Q22 34 17 17Z'));x.restore()}
function frame(x){for(const[i,col]of[[38,C.copper],[46,C.gold]]){line(x,i+150,i,414,i,col);line(x,450,i,864-i-150,i,col);line(x,i+150,1152-i,414,1152-i,col);line(x,450,1152-i,864-i-150,1152-i,col);
for(const X of[i,864-i]){line(x,X,i+150,X,555,col);line(x,X,597,X,1152-i-150,col)}}
for(const[cx,cy]of[[432,42],[432,1110],[42,576],[822,576]]){diamond(x,cx,cy,15,C.copper,false);diamond(x,cx,cy,8,C.gold)}
corner(x,42,42,1,1);corner(x,822,42,-1,1);corner(x,42,1110,1,-1);corner(x,822,1110,-1,-1)}
// قاب نوک‌تیز با آرایهٔ دو سو (عنوان و طول عمر)
function plaque(x,cy,w,h,col){const l=432-w/2,r=432+w/2,t=cy-h/2,b=cy+h/2;
for(const g of[0,5]){const d=`M${l+14+g} ${t+g}H${r-14-g}Q${r-14-g} ${cy-8} ${r-g} ${cy}Q${r-14-g} ${cy+8} ${r-14-g} ${b-g}H${l+14+g}Q${l+14+g} ${cy+8} ${l+g} ${cy}Q${l+14+g} ${cy-8} ${l+14+g} ${t+g}Z`;curve(x,d,g?C.gold:col,g?1:1.8)}
for(const s of[-1,1]){const e=432+s*(w/2+8);curve(x,`M${e} ${cy}c${s*4}-18 ${s*22}-14 ${s*18} 0c${s*4} 14 ${-s*14} 18 ${-s*18} 0`,col,1.5);diamond(x,e+s*27,cy,7,col);line(x,e+s*38,cy,e+s*68,cy,col)}}
function divider(x,cy,half,gap,col){for(const s of[-1,1]){line(x,432+s*gap,cy,432+s*half,cy,col);line(x,432+s*gap,cy,432+s*(gap+40),cy,col,3)}diamond(x,432,cy,9,col)}
const text=(x,t,px,py,size,col=C.ink,max,bold)=>{x.font=`${bold?700:400} ${size}px A,Tahoma`;while(max&&size>14&&x.measureText(t).width>max)x.font=`${bold?700:400} ${--size}px A,Tahoma`;x.fillStyle=col;x.fillText(t,px,py)};
function wrap(x,t,max){const out=[''];for(const w of t.split(' ')){const next=(out.at(-1)+' '+w).trim();if(x.measureText(next).width>max&&out.at(-1))out.push(w);else out[out.length-1]=next}return out}
// فقط رویدادهای واقعیِ همین زندگی
function memories(s){const list=s.log.map((e,i)=>{const[q,a]=e.t.split(' ← ');let score=0;
if(e.a===0||e.t.startsWith('📌')||(s.dead&&i===s.log.length-1))return null;
if(a)score=/مسیر|دبیرستان|ازدواج|فرزند|کوچ|خانه|بازنشست/.test(q)?6:4;else if(e.t.includes('از دنیا رفت'))score=5;else if(e.lv==='major'||e.m)score=3;else if(e.who?.length)score=1;
return score?{i,q,a,score}:null}).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i);
const out=[],seen=new Set();let decisions=0;for(const m of list){if(seen.has(m.q)||(m.a&&decisions===4))continue;seen.add(m.q);decisions+=!!m.a;out.push(m);if(out.length===5)break}
return out.sort((a,b)=>a.i-b.i)}
function rows(x,s){x.font='400 23px A,Tahoma';const items=memories(s).map(m=>{const head=m.a?m.q+' ← ':'',one=x.measureText(head+(m.a||m.q)).width<=630;
const lines=one?[m.a?[[head,C.ink],[m.a,C.red]]:[[m.q,C.red]]]:m.a?[...wrap(x,head.trim(),630).map(t=>[[t,C.ink]]),...wrap(x,m.a,630).map(t=>[[t,C.red]])]:wrap(x,m.q,630).map(t=>[[t,C.red]]);
return{...m,lines,h:30+lines.length*36}});
const height=()=>items.reduce((t,r)=>t+r.h+14,-14);while(height()>400)items.splice(items.reduce((w,r,i)=>r.score<items[w].score?i:w,0),1);
if(!items.length){for(const r of[46,30,16])diamond(x,432,790,r,C.gold,false);diamond(x,432,790,7,C.red);return}
let y=590+(400-height())/2;for(const r of items){x.save();x.shadowColor='#7a4a3022';x.shadowBlur=10;x.shadowOffsetY=6;x.fillStyle=r.a?'#fcf8f0':'#f9eee2';x.beginPath();x.roundRect(86,y,692,r.h,Math.min(34,r.h/2));x.fill();x.restore();
x.strokeStyle=C.copper;x.lineWidth=1.6;x.stroke();x.beginPath();x.roundRect(93,y+7,678,r.h-14,Math.min(27,r.h/2-7));x.strokeStyle=C.gold;x.lineWidth=.8;x.stroke();
if(!r.a)for(const X of[108,756])diamond(x,X,y+r.h/2,4,C.gold);
r.lines.forEach((parts,n)=>{x.font='400 23px A,Tahoma';let right=432+x.measureText(parts.map(p=>p[0]).join('')).width/2;x.textAlign='right';for(const[t,col]of parts){x.fillStyle=col;x.fillText(t,right,y+15+18+n*36);right-=x.measureText(t).width}x.textAlign='center'});y+=r.h+14}}
window.drawCard=s=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1728;c.height=2304;x.scale(2,2);
x.fillStyle=C.paper;x.fillRect(0,0,864,1152);let k=7;const rnd=()=>(k=k*48271%2147483647)/2147483647;
for(let i=0;i<14000;i++){x.fillStyle=rnd()<.5?'#a8763f12':'#ffffff60';x.fillRect(rnd()*864,rnd()*1152,1+rnd()*2,1)}
x.direction='rtl';x.textAlign='center';x.textBaseline='middle';frame(x);
plaque(x,112,200,58,C.copper);text(x,'روایت زندگی',432,112,30,'#7d2f1f',170);
x.font='700 96px A,Tahoma';let size=96;while(size>56&&x.measureText(s.name).width>660)x.font=`700 ${size-=4}px A,Tahoma`;
while(size>30&&wrap(x,s.name,660).length>2)x.font=`700 ${size-=2}px A,Tahoma`;const name=wrap(x,s.name,660);x.fillStyle=C.red;name.forEach((t,i)=>x.fillText(t,432,name.length>1?198+i*68:232,660));
const place=`${s.home||s.city}، ${s.prov}`;text(x,place,432,326,34,C.ink,480);const half=x.measureText(place).width/2;
for(const d of[-1,1]){diamond(x,432+d*(half+28),326,7,C.gold);line(x,432+d*(half+44),326,432+d*(half+108),326,C.gold)}
text(x,`${y(s.born)} تا ${y(s.born+s.age)}`,432,397,40);
plaque(x,484,150,56,C.gold);text(x,s.age?`${n(s.age)} سال`:'کمتر از یک سال',432,484,30,'#b9764a',122);
divider(x,551,184,18,C.copper);rows(x,s);
divider(x,1019,102,16,C.gold);x.direction='ltr';x.font='400 22px AL,Tahoma';x.fillStyle=C.ink;x.fillText('Is4leh',432,1056);return c};
window.card=async()=>{await Promise.all(['400 40px A','700 40px A','400 22px AL'].map(f=>document.fonts.load(f,'روایت Is4leh')));
drawCard(s).toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ravayat.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})};
})();
