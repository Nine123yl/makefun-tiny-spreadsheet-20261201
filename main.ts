process.umask(18);
import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|([<>=]+|.))/y,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],AM={SUM:0,AVERAGE:0,MIN:0,MAX:0,COUNT:0,CONCAT:0,IF:23,INDEX:23,MATCH:23,VLOOKUP:34,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},EP=Date.UTC(1899,11,30),NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(src){
 const ts=[],R=[];let m;
 for(TOK.lastIndex=0;(m=TOK.exec(src));)ts.push(m);
 let i=0;
 const op=v=>ts[i]?.[5]===v;
 const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]?.[0]))a=`O('${ts[i++][5]}',${a},${n()})`;return a;};
 const prim=()=>{
  const t=ts[i++];
  if(!t)throw 0;
  if(t[1])return''+ +t[1];
  if(t[2])return JSON.stringify(t[2].slice(1,-1).replaceAll('""','"'));
  if(t[3]){const[a,b=a]=t[3].replace(/\$/g,'').split(':').map(at),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];R.push(q);return'['+q+']';}
  if(t[4]){const w=t[4].toUpperCase();
   if(op('(')){i++;const a=[];for(;!op(')');a.push(cp()))if(op(','))i++;i++;
    const m=AM[w];if(typeof m!=='number')return`E(4)`;
    if(m&&(a.length<(m/10|0)||a.length>m%10))return`E(2)`;
    return`F.${w}([${a}])`;}
   return w==='TRUE'?'true':w==='FALSE'?'false':`E(4)`;}
  const e=cp();i++;return`(${e})`;
 };
 const un=()=>op('-')?(i++,`O('*',${un()},-1)`):op('+')?(i++,`V(${un()})`):prim();
 const pc=()=>{let a=un();for(;op('%');i++)a=`O('/',${a},100)`;return a;};
 const pw=bin(pc,'^'),mu=bin(pw,'*/'),sm=bin(mu,'+-'),cc=bin(sm,'&'),cp=bin(cc,'=<>');
 return[cp(),R,ts[i]&&at()];
}
function W(text){
 const cells={},od=[];
 for(const l of text.split('\n'))if(l){
  const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r};
  if(s[0]==='='){try{[x.a,x.g]=P(s.slice(1));}catch{x.a=`E(2)`;x.g=[];}x.f=1;x.k=ref;od.push(x);}
  else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(+s==s?+s:s);
  cells[r*32+c]=x;
 }
 const fs=Object.values(cells).filter(x=>x.f);
 for(const f of fs){const s=new Set(),q=[f];for(let k=0;k<q.length;k++){const u=q[k];if(u===f&&k>0){f.y=1;break;}if(s.has(u))continue;s.add(u);for(const g of u.g)for(const h of fs)if(h.c>=g[0]&&h.c<=g[2]&&h.r>=g[1]&&h.r<=g[3])q.push(h);}}
 const get=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(x.y)return E(7);if(x.v===undefined){try{x.v=V(eval(x.a))??0;}catch{x.v=E(2);}}return x.v;},
 fin=x=>isFinite(x)?x:E(6),
 V=v=>Array.isArray(v)?v[0]-v[2]|v[1]-v[3]?E(2):get(v[0],v[1]):v,
 K=(v,m=0)=>{v=V(v);if(typeof v==='number')return[v,''+ +v.toPrecision(15),v!==0][m];if(v===null)return Z[m];if(v?.e)return v;if(typeof v==='boolean')return[v?1:0,v?'TRUE':'FALSE',v][m];const w=NR.exec(v),u=v.toUpperCase();return[w?+w[1]/(w[2]?100:1):E(2),v,u==='TRUE'?true:u==='FALSE'?false:E(2)][m];},
 Z=[0,'',false],
 T={number:0,string:1,boolean:2,object:2},
 od2=(a,b)=>{if(a===null)a=Z[T[typeof b]];if(b===null)b=Z[T[typeof a]];const r=T[typeof a],s=T[typeof b];if(r!==s)return r-s;if(r===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);},
 all=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o;},
 nums=a=>{const o=[];for(const x of a)for(const v of Array.isArray(x)?all(x):[K(x)]){if(v?.e)return v;typeof v==='number'&&o.push(v);}return o;},
 look=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||x?.e||typeof x!==typeof v)continue;const o=od2(x,v);if(t?o*t<=0:o===0){if(!t)return k;f=k;}else if(t)break;}return f;},
 wh=v=>v?.e?v:Math.trunc(v),
 G=x=>wh(K(x)),
 ae=(a,m)=>{const x=nums(a);if(x?.e)return x;const s=x.reduce((t,y)=>t+y,0);return[fin(s),x.length?fin(s/x.length):E(1),x.length?Math.min(...x):0,x.length?Math.max(...x):0][m];},
 side=(a,l)=>{const[t,n=1]=a,v=K(t,1);if(v?.e)return v;const q=G(n);if(q?.e)return q;if(q<0)return E(2);return l?v.slice(0,q):v.slice(v.length-q);},
 part=(a,k)=>{let n=K(a[0]);if(n?.e)return n;if((n=Math.floor(n))<61||n>2958465)return E(6);return+new Date(EP+n*864e5).toISOString().slice(0,10).split('-')[k];},
 LM=(a,m)=>{
  const v=V(a[0]);if(v?.e)return v;if(v===null)return E(5);
  const q=a[1];if(!Array.isArray(q))return E(2);
  if(m){const col=G(a[2]);if(col?.e)return col;const ap=a.length===4?K(a[3],2):true;if(ap?.e)return ap;if(col<1)return E(2);if(col>q[2]-q[0]+1)return E(3);const k=look(v,all([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(5):get(q[0]+col-1,q[1]+k);}
  let t=1;if(a.length===3){t=G(a[2]);if(t?.e)return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return E(5);const k=look(v,all(q),t);return k<0?E(5):k+1;
 },
 F={
  SUM:a=>ae(a,0),AVERAGE:a=>ae(a,1),MIN:a=>ae(a,2),MAX:a=>ae(a,3),
  COUNT:a=>{let n=0;for(const x of a)for(const v of Array.isArray(x)?all(x):x===null?[]:[K(x)])if(typeof v==='number')n++;return n;},
  IF:a=>{const c=K(a[0],2);if(c?.e)return c;return c?V(a[1]):a.length===3?V(a[2]):false;},
  VLOOKUP:a=>LM(a,1),MATCH:a=>LM(a,0),
  INDEX:a=>{
   const q=a[0];if(!Array.isArray(q))return E(2);
   let row=G(a[1]),col=1;if(row?.e)return row;
   if(a.length===3){col=G(a[2]);if(col?.e)return col;}
   else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
   if(row<1||col<1)return E(2);
   if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E(3);
   return get(q[0]+col-1,q[1]+row-1);
  },
  CONCAT:a=>{let s='';for(const x of a)for(const v of Array.isArray(x)?all(x):[x]){const t=K(v,1);if(t?.e)return t;s+=t;}return s;},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{const t=K(a[0],1);return t?.e?t:t.length;},
  DATE:a=>{
   const p=a.map(G),[y,m,d]=p;for(const v of p)if(v?.e)return v;
   if(y<1900||y>9999)return E(6);
   const s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);
   return s>=61&&s<=2958465?s:E(6);
  },
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)
 },
 O=(op,a,b)=>{
  if(op==='&'){const s=K(a,1),t=K(b,1);return s?.e?s:t?.e?t:s+t;}
  if(/[=<>]/.test(op[0])){a=V(a);b=V(b);if(a?.e)return a;if(b?.e)return b;const o=od2(a,b);return o===0?op[0]==='='||op[1]==='=':op[0]===(o<0?'<':'>')||op==='<>';}
  const x=K(a),y=K(b);if(x?.e)return x;if(y?.e)return y;
  if(op==='/')return y===0?E(1):fin(x/y);
  if(op==='^'){if(x===0)return y===0?E(6):y<0?E(1):0;return fin(Math.pow(x,y));}
  return fin(op==='+'?x+y:op==='-'?x-y:x*y);
 },
 fmt=v=>v?.e?'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[v.e-1]:(v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):String(v));
 return od.map(x=>x.k+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of B(I).sort())A(O+'/'+id,{recursive:true,mode:493}),D(O+'/'+id+'/values.txt',W(C(I+'/'+id+'/workbook.txt','utf8')),{mode:420});
