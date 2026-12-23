const G=(await import('file:///'+process.argv[2].replace(/\\/g,'/'))).default; const cats=['add','sub','mul','div','mix','place','frac','dec','pct','shape','area','unit','time','money','logic'];
const num=s=>{ s=String(s).replace(/[^\d./餘 ]/g,'').trim(); if(/^\d+\/\d+$/.test(s)){const[a,b]=s.split('/');return a/b} return parseFloat(s) };
const N=s=>{ s=String(s).replace(/\s/g,''); const t=s.match(/^(\d+)點(\d+)分$/); return t? String(t[1]*60+ +t[2]) : s; };
function solve(q){ const t=q.q, m=(re)=>t.match(re);
 let r;
 if(r=m(/^(\d+)\/(\d+) ([＋－]) (\d+)\/(\d+)/)) return (r[3]==='＋'?+r[1]+ +r[4]:r[1]-r[4])/r[2];
 if(r=m(/^([\d.]+) ([＋－]) ([\d.]+) ＝/)) return Math.round((r[2]==='＋'?+r[1]+ +r[3]:r[1]-r[3])*1000)/1000;
 if(r=m(/^(\d+) × (\d+) ＝/)) return r[1]*r[2];
 if(r=m(/^(\d+) － (\d+) × (\d+) ＝/)) return r[1]-r[2]*r[3];
 if(r=m(/^(\d+) ÷ (\d+) ＝/)) return `${Math.floor(r[1]/r[2])}餘${r[1]%r[2]}`;
 if(r=m(/^□ ＋ (\d+) ＝ (\d+)/)) return r[2]-r[1];
 if(r=m(/^(\d+) 的 (\d+)\/(\d+) 是/)) return r[1]*r[2]/r[3];
 if(r=m(/^(\d+) 的 (\d+)% 是/)) return r[1]*r[2]/100;
 if(r=m(/^(\d+)：(\d+) ＝ (\d+)：□/)) return r[2]*r[3]/r[1];
 if(r=m(/(\d+) 度和 (\d+) 度/)) return 180-r[1]-r[2];
 if(r=m(/正方形邊長 (\d+)/)) return 4*r[1];
 if(r=m(/長方形長 (\d+) 公分、寬 (\d+) 公分，周長/)) return 2*(+r[1]+ +r[2]);
 if(r=m(/長方形長 (\d+) 公分、寬 (\d+) 公分，面積/)) return r[1]*r[2];
 if(r=m(/三角形底 (\d+) 公分、高 (\d+)/)) return r[1]*r[2]/2;
 if(r=m(/正方體邊長 (\d+)/)) return r[1]**3;
 if(r=m(/長方體長 (\d+)、寬 (\d+)、高 (\d+)/)) return r[1]*r[2]*r[3];
 if(r=m(/^(\d+) 的「(.)位」/)) { const S=r[1], p={千:3,百:2,十:1,個:0}[r[2]]; return +S[S.length-1-p]*10**p; }
 if(r=m(/^(\d) 個百、(\d) 個十、(\d) 個一/)) return r[1]*100+r[2]*10+ +r[3];
 if(r=m(/^(\d+) 公尺 (\d+) 公分/)) return r[1]*100+ +r[2];
 if(r=m(/一枝筆 (\d+) 元，買 (\d+) 枝，付 (\d+)/)) return r[3]-r[1]*r[2];
 if(r=m(/現在是 (\d+) 點 (\d+) 分，再過 (\d+) 分鐘/)) { const x=r[1]*60+ +r[2]+ +r[3]; return `${Math.floor(x/60)}點${String(x%60).padStart(2,'0')}分`; }
 if(/哪一個(分數|小數)最大/.test(t)) return Math.max(...q.options.map(num));
 if(r=m(/^(\d+) ＋ (\d+) ＝/)) return +r[1]+ +r[2];
 if(r=m(/^(\d+) － (\d+) ＝/)) return r[1]-r[2];
 if(r=m(/找規律：([\d、]+)、？/)) { const A=r[1].split('、').map(Number); const k=(A[2]-1)/A[1]; return A[3]*k+1; }
 if(r=m(/^(.+)有幾個(面|邊|頂點)/)) return ({正方體:{面:6,邊:12,頂點:8},長方體:{面:6,邊:12,頂點:8},三角柱:{面:5,邊:9,頂點:6},四角錐:{面:5,邊:8,頂點:5},正六邊形:{邊:6,頂點:6},正五邊形:{邊:5,頂點:5}})[r[1]][r[2]];
 return undefined; }
let tot=0,bad=0,unk={};
for(const gr of [2,6]) for(const c of cats){ const mc={}; cats.forEach(x=>{if(x!==c)mc[x]='off'}); globalThis.QE={settings:()=>({grade:gr,mathCat:mc}),mathOK:k=>mc[k]!=='off'};
 for(let i=0;i<1000;i++){ const q=G.make(1+i%5); tot++; const want=solve(q);
  if(want===undefined){unk[q.id]=q.q; continue;}
  const isStr=typeof want==='string'; const ok=isStr? N(q.answer)===N(want) : Math.abs(num(q.answer)-want)<1e-9;
  const dup=q.options.filter(o=>o!==q.answer && (isStr? N(o)===N(want) : Math.abs(num(o)-want)<1e-9));
  if(!ok||dup.length||q.options.length!==5||new Set(q.options).size!==5){ bad++; if(bad<20) console.log('BAD',q.id,q.q,'ans',q.answer,'want',want,'opts',q.options.join('/')); } } }
console.log('total',tot,'bad',bad,'unchecked',JSON.stringify(unk));
