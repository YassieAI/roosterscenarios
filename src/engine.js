const ACT=['John','Samuel','Kevin','Amarali','Miloe','Femke','Bert'];
const NIGHT_OK=new Set(['John','Samuel','Kevin','Amarali','Miloe','Femke','X','Jan']);
let OMODE='dag',BMODE='pr',HMODE='pr',RMODE='proef',DOOR=false;
const RES=c=>c==='O'||c==='V2'||c==='L2';
const TRAP=['NNNRRRR','OOONNRR','VVOKORR','OKKRRNN','RRVVVRC','OOOOOCR'],TRES='OOOOORR',BERTW='KOOOKRR';
const DEC={N:'N',V:'V',L:'L',K:'L+C',M:'V+C',C:'C',O:'O',R:'R',P:'V2',Q:'L2'};
const NTRAP=['VVNNNRR','QPVQRNN','NNRVKRR','QQPQVCR','PKQPQRC','QPKQPRR'],NT7='PQPQPRR',NBERT='KQPKQRR';
const HOL={84:'2e Paasdag',113:'Koningsdag',122:'Hemelvaartsdag',133:'2e Pinksterdag'};
const WORKC=new Set(['N','V','L','L+C','V+C','C','O','V2','L2','PJ']);
const LATE=new Set(['L+C','V+C','C']);
const isWe=i=>i%7>=5||(i in HOL);
function roster(nd,extra){
  const ro={};
  for(const n of ACT){ro[n]=[];for(let i=0;i<nd;i++)ro[n].push(DEC[BASE[n][i%182]]);}
  if(extra==='A')extra={n:1,from:0};
  const NW_=RMODE==='nieuw';
  if(NW_||DOOR||(extra&&(extra.jan||extra.x24))){extra=extra||{};
    const order=['John','Samuel','Kevin','Amarali','Miloe','Femke'];
    const J0=extra.jan==='all'?0:extra.jan,janOn=w=>extra.jan&&w*7>=J0, xOn=w=>extra.x24&&extra.n&&w*7>=extra.from;
    if(extra.jan)ro.Jan=Array(nd).fill('A');
    if(extra.x24&&extra.n)ro.X=Array(nd).fill('A');
    for(let w=0;w*7<nd;w++){const mem=[...order,...(janOn(w)?['Jan']:[]),...(xOn(w)?['X']:[])];if(mem.length===6&&!NW_&&!DOOR)continue;
      const L=mem.length;
      mem.forEach((p,k)=>{const t=(k+w)%L,pat=NW_?(t<6?NTRAP[t]:NT7):(t<6?TRAP[t]:TRES);for(let d=0;d<7&&w*7+d<nd;d++)ro[p][w*7+d]=DEC[pat[d]];});
      for(let d=0;d<7&&w*7+d<nd;d++)ro.Bert[w*7+d]=DEC[(NW_?NBERT:BERTW)[d]];}
    if(extra.x24&&extra.n)extra={...extra,n:extra.n-1,skipX:true};
  }
  if(extra&&extra.ys){const y=[];for(let i=0;i<nd;i++)y.push(i<extra.ys?(i%7<5?'O':'R'):'A');ro.Yasmine=y;}
  if(extra&&extra.n){for(let k=0;k<extra.n;k++){const x=[];for(let i=0;i<nd;i++)x.push(i<extra.from?'A':(i%7<5?'O':'R'));const kk=k+(extra.skipX?1:0);ro[kk?'X'+(kk+1):'X']=x;}}
  if(OMODE==='flex'||RMODE==='nieuw')for(const n of Object.keys(ro))if(n.startsWith('X')||(RMODE==='nieuw'&&n==='Yasmine'))ro[n]=ro[n].map((c,i)=>c==='O'&&!isWe(i)?(i%2?'L2':'V2'):c);
  if(BMODE!=='pr'&&ro.Bert)bertPlan(ro,nd);
  if(HMODE==='40')topUp(ro,nd);
  return ro;
}
const HRS=new Set(['N','V','L','L+C','V+C','O','V2','L2','PJ']);
function topUp(ro,nd){const sv=OMODE;OMODE='dag';
  for(const n of Object.keys(ro)){const r=ro[n];
    for(let w=0;w*7<nd;w++){const a=w*7,b=Math.min(nd,a+7);if(r.slice(a,b).includes('A'))continue;
      let c=0;for(let i=a;i<b;i++)if(HRS.has(r[i])&&!(r[i]==='O'&&isWe(i)))c++;
      for(let i=a;i<b&&c<5;i++){if(isWe(i)||r[i]!=='R')continue;r[i]='O';if(restOk(r,i)&&consecOk(r,i)&&(i+1>=nd||restOk(r,i+1)))c++;else r[i]='R';}}
    // inhalen: gemiddeld 5 diensten (40 uur) per kwartaal; hooguit 7 diensten in een week
    for(const [qa,qb] of [[0,91],[91,182],[182,nd]]){const wks=[];let need=0;
      for(let w=qa/7;w*7<Math.min(qb,nd);w++){const a=w*7,b=Math.min(nd,a+7);if(r.slice(a,b).includes('A'))continue;let c=0;for(let i=a;i<b;i++)if(HRS.has(r[i])&&!(r[i]==='O'&&isWe(i)))c++;need+=5-c;wks.push([w,c]);}
      for(const [w,c0] of wks){let c=c0;if(need<=0)break;for(let i=w*7;i<w*7+7&&i<nd&&need>0&&c<7;i++){if(isWe(i)||r[i]!=='R')continue;r[i]='O';if(restOk(r,i)&&consecOk(r,i)&&(i+1>=nd||restOk(r,i+1))){c++;need--;}else r[i]='R';}}}}
  OMODE=sv;}
function bertPlan(ro,nd){const B=ro.Bert;
  for(let i=0;i<nd;i++){if(i%7>=5||B[i]!=='O')continue;const p=i>0?B[i-1]:'R';B[i]=(p==='L+C'||p==='C'||p==='L2')?'L2':'V2';}
  if(BMODE!=='v2')return;
  for(let w=0;w*7+6<nd;w+=2){let d=w*7+5;if(B[d-1]==='L+C')d=w*7+6;
    const who=Object.keys(ro).find(n=>n!=='Bert'&&ro[n][d]==='C');if(who)ro[who][d]='R';
    B[d]='C';if(d%7===6&&d+1<nd&&B[d+1]==='V2')B[d+1]='L2';}
}
function blocks(code,i,prev){
  const b=i*24,W=isWe(i);
  switch(code){
    case 'N':return[[b+23,b+31]];case 'V':return[[b+7,b+15.5]];case 'L':return[[b+10.5,b+19]];
    case 'L+C':return[[b+10.5,b+23]];case 'V+C':return[[b+7,b+15.5],[b+19,b+23]];
    case 'C':return W?[[b+7,b+23]]:[[b+19,b+23]];
    case 'PJ':return W?[]:[[b+8,b+16.5]];
    case 'V2':return W?[]:[[b+7,b+15.5]];case 'L2':return W?[]:[[b+10.5,b+19]];
    case 'O':if(W||OMODE==='flex')return[];return[[b+(LATE.has(prev)?10:8),b+16.5]];
  }return[];
}
function slots(code,i){
  if(i in HOL&&['V','L','L+C','V+C','C'].includes(code))return['W'];
  const W=isWe(i),s=[];
  if(code==='N')s.push('N');
  if(code==='V'||code==='V+C')s.push('V');
  if(code==='L'||code==='L+C')s.push('L');
  if(code==='C'||code==='L+C'||code==='V+C')s.push(W?'W':'C');
  return s;
}
function ivs(r,i){if(i<0||i>=r.length)return[];return blocks(r[i],i,i>0?r[i-1]:'R');}
function restOk(r,i){
  const seq=[];
  for(const j of[i-1,i,i+1]){const bl=ivs(r,j);if(bl.length)seq.push([Math.min(...bl.map(x=>x[0])),Math.max(...bl.map(x=>x[1]))]);}
  seq.sort((a,b)=>a[0]-b[0]);
  for(let k=1;k<seq.length;k++)if(seq[k][0]-seq[k-1][1]<11)return false;
  return true;
}
const wk=(r,j)=>WORKC.has(r[j])&&!(r[j]==='O'&&isWe(j));
function consecOk(r,i,mx=7){let c=1,j=i-1;while(j>=0&&wk(r,j)){c++;j--;}j=i+1;while(j<r.length&&wk(r,j)){c++;j++;}return c<=mx;}
function nightsOk(r,i,mx=5){let c=1,j=i-1;while(j>=0&&r[j]==='N'){c++;j--;}j=i+1;while(j<r.length&&r[j]==='N'){c++;j++;}return c<=mx;}
const FILL={N:'N',V:'V',L:'L+C',C:'C',W:'C'};
// realistisch inplannen: niet van een dagdienst direct de nacht in, en 46 uur rust na 3 of meer nachten
const nBlock=(r,j)=>{let c=0;while(j>=0&&r[j]==='N'){c++;j--;}return c;};
function realOk(r,i,code){
  if(code==='N'){const p=i>0?r[i-1]:'R';if(p!=='R'&&p!=='A'&&p!=='N'&&p!=='PJ'&&!(p==='O'&&isWe(i-1)))return false;}
  if(i>=2&&r[i-1]!=='N'&&r[i-2]==='N'&&nBlock(r,i-2)>=3)return false;
  if(code==='N'){let e=i;while(e+1<r.length&&r[e+1]==='N')e++;let st=i;while(st-1>=0&&r[st-1]==='N')st--;
    if(e-st+1>=3&&e+2<r.length&&WORKC.has(r[e+2])&&r[e+2]!=='N'&&!(r[e+2]==='O'&&isWe(e+2)))return false;}
  return weekRestOk(r,i);}
function wIv(r,d){if(d<0||d>=r.length||r[d]==='C')return[];const b=ivs(r,d);if(r[d]==='L+C'||r[d]==='V+C')return b.map(x=>[x[0],Math.min(x[1],d*24+19)]);return b;}
function weekRestOk(r,i){{const a=i-i%7;if(a+7>r.length)return true;const s0=a*24,e0=s0+168;const ws=[];for(let d=a-1;d<=a+7;d++)ws.push(...wIv(r,d));ws.sort((x,y)=>x[0]-y[0]);
    let mx=0,l=s0;for(const w of ws){if(w[1]<=s0||w[0]>=e0)continue;mx=Math.max(mx,w[0]-l);l=Math.max(l,w[1]);}mx=Math.max(mx,e0-l);if(mx>=36)return true;
    const s1=(a%14===0?a:a-7)*24,e1=s1+336;const w2=[];for(let d=Math.max(0,s1/24-1);d<=Math.min(r.length-1,a+14);d++)w2.push(...wIv(r,d));w2.sort((x,y)=>x[0]-y[0]);
    let tot=0,l2=s1;for(const w of w2){if(w[1]<=s1||w[0]>=e1)continue;const g=w[0]-l2;if(g>=32)tot+=g;l2=Math.max(l2,w[1]);}if(e1-l2>=32)tot+=e1-l2;if(tot<72)return false;}
  return true;}
function simulate(base,absent,o){
  const ro={};for(const n in base)ro[n]=base[n].slice();
  for(const n in absent)if(ro[n])for(const i of absent[n])if(i<ro[n].length)ro[n][i]='A';
  const names=Object.keys(ro),nd=ro[names[0]].length,res=[],load={},xw={};
  for(const n of names)load[n]=0;
  for(let i=0;i<nd;i++){
    const W=isWe(i),have={N:0,V:0,L:0,C:0,W:0};
    for(const n of names)for(const s of slots(ro[n][i],i))have[s]++;
    const req=W?{N:o.N,W:o.W}:{N:o.N,V:o.V,L:o.L,C:o.C};
    const def={};for(const s in req)def[s]=Math.max(0,req[s]-have[s]);
    const tasks=[];
    if(!W)while(def.L>0&&def.C>0){tasks.push(['L','L+C']);def.L--;def.C--;}
    for(const s of Object.keys(req))for(let k=0;k<def[s];k++)tasks.push([s,FILL[s]]);
    const filled=[],unf=[];
    for(const [s,code] of tasks){
      let best=null;
      const dcount=W?0:names.filter(n=>RES(ro[n][i])).length;
      for(const n of names){
        const r=ro[n],cur=r[i];
        if(!RES(cur)&&cur!=='R')continue;
        if(cur==='R'&&(xw[n+'|'+Math.floor(i/7)]||0)>=o.maxExtra)continue;
        if(code==='N'&&!NIGHT_OK.has(n)&&!n.startsWith('X')&&n!=='Yasmine')continue;
        let ch=false;const nx=r[i+1];
        if(code==='N'&&i+1<nd&&RES(nx)&&!isWe(i+1)){r[i+1]='R';ch=true;}else if((code==='L+C'||code==='C')&&nx==='V2'){r[i+1]='L2';ch=true;}
        r[i]=code;
        const ok=restOk(r,i)&&consecOk(r,i)&&(code!=='N'||nightsOk(r,i))&&realOk(r,i,code);
        r[i]=cur;if(ch)r[i+1]=nx;
        if(!ok)continue;
        const src=RES(cur)?'O':'R';
        const pr=W?(src==='O'?0:1):(src==='O'&&dcount-1>=o.dNorm?0:(src==='R'?1:2));
        if(!best||pr<best.pr||(pr===best.pr&&load[n]<best.ld))best={pr,ld:load[n],n,src};
      }
      if(best){const r=ro[best.n];r[i]=code;
        if(code==='N'&&i+1<nd&&RES(r[i+1])&&!isWe(i+1))r[i+1]='R';else if((code==='L+C'||code==='C')&&r[i+1]==='V2')r[i+1]='L2';
        load[best.n]++;if(best.src==='R'){const k=best.n+'|'+Math.floor(i/7);xw[k]=(xw[k]||0)+1;}
        filled.push([s,best.n,best.src]);}
      else unf.push(s);
    }
    const D=W?[]:names.filter(n=>RES(ro[n][i]));
    const De=D.filter(n=>!(i>0&&LATE.has(ro[n][i-1])));
    const fromR=filled.filter(f=>f[2]==='R').length;
    let col;
    if(unf.length||(!W&&D.length<o.dHard))col='rood';
    else if(fromR||(!W&&(D.length<o.dNorm||De.length<o.dNorm)))col='oranje';
    else col='groen';
    res.push({i,col,unf,filled,D:D.length,De:De.length,avail:names.filter(n=>ro[n][i]!=='A').length});
  }
  return{res,ro};
}
function summ(res,a=0,b=res.length){
  const s={rood:0,oranje:0,groen:0,open:{},uitR:0,uitO:0,per:{}};
  for(const r of res.slice(a,b)){s[r.col]++;for(const u of r.unf)s.open[u]=(s.open[u]||0)+1;
    for(const f of r.filled){if(f[2]==='R'){s.uitR++;s.per[f[1]]=(s.per[f[1]]||0)+1;}else s.uitO++;}}
  return s;
}
if(typeof module!=='undefined')module.exports={roster,simulate,summ,ACT,HOL};
