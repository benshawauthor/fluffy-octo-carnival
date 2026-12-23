// The Blundell page reads its people, dates and descriptions from the Liverpool's Slave Traders page,
// and adds from data.js what only the book has: the Preesons, other relatives, partners, ships and Appendix E.
const BOOK=(()=>{
 const ID={bryan:'382559137012',eliv:'Elizabeth Livesley|1693–1725',ecunliffe:'Rev. Ellis Cunliffe|1650–1714',foster:'382592820654',mcunliffe:'Mary Cunliffe|1690–1730',hannah:'Hannah Blundell|1697–1731',william2:'382561372946',mhoughton:'Margaret Houghton|1717–1786',elizabeth:'382561372958',jonathan:'382561372947',bryan2:'382561372948',richard:'382561372960',wcrosbie:'William Crosbie|1688–1732',mbenn:'Margery Benn|1688–1763',wcrosbie2:'382583826440',james:'382583490545',jcrosbie:'382583826439',revshaw:'RS',shaw1:'Samuel Shaw|1692–1718',shaw2:'382558995556',chris:'382560163393',johnshaw:'382419384605',hshaw:'Hannah Shaw|1753–1817',roe:'382559002673',ewill2:'EW',samuella:'Samuela Williamson|1672–1704',ralph:'RW',atarleton:'AT',revjohn:'JW',fwill:'Frances Williamson|1750–1787',nbass:'NB0',wbass:'William Bassnett|1672–1731',epemb:'Elizabeth Pemberton|born 1670',jpemb:'382595072269',cbass:'CB',fbass1:'Frances Bassnett|1700–1783',cropper:'382563949399',nbass2:'382571547920',amay:'Ann May|dates not found',fbass2:'FB2',annb:'Ann Bassnett|1723–1779'};
 const G=MORE.gene,N=G.n,k=i=>ID[i]||i,curl=s=>s.replace(/(^|[\s(])"/g,'$1“').replace(/"/g,'”').replace(/'/g,'’'),
  SRC=[['Ben Shaw, The Slave Trader (Pen & Sword, 2026), Appendix C','../the-slave-trader.html']],
  FAM={P:'Preeson',C:'Crosbie',B:'Blundell',S:'Shaw',W:'Williamson',N:'Bassnett'},NAME={P:'Preesons',C:'Crosbies',B:'Blundells',S:'Shaws',W:'Williamsons',N:'Bassnetts'};
 // fuller wording where the book's short note relies on the appendix, and only the voyages inside Appendix E's dates for the younger William Crosbie
 const say={wcrosbie3:'Son of James Crosbie and Elizabeth Blundell, and a grandson of Bryan Blundell. He was Mayor of Liverpool in 1779. Appendix E of The Slave Trader records 12 slaving voyages for him between 1767 and 1780.',jcrosbie2:'Son of James Crosbie and Elizabeth Blundell, and a grandson of Bryan Blundell. Appendix E of The Slave Trader records one slaving voyage for him, the Angola in 1768.',henry:'Son of Jonathan Blundell, and a grandson of Bryan Blundell. Appendix E of The Slave Trader records one slaving voyage for him, in 1784. As Henry Blundell Hollinshead he was Mayor of Liverpool in 1807, the year the Abolition Act was passed.'};PEOPLE.forEach(p=>{if(say[p.id])p.note=say[p.id]});
 const all={...N},T66=new Set(DATA.people.map(p=>p.id));
 // people who are only in the book
 PEOPLE.forEach(p=>{const i=k(p.id),was=!!ID[p.id];
  if(!was){const b=+String(p.b).replace(/\D/g,'')||null,l=p.b&&p.d?p.b.replace('c.','c. ')+'–'+p.d:p.b?'born '+p.b.replace('c.','c. '):p.d?'died '+p.d:'dates not recorded';
   all[i]={n:p.n,l:l,b:b||p.by,d:+String(p.d).replace(/\D/g,'')||null,e:b?0:1}}
  if(p.mayor&&!was)MORE.office[i]=['Mayor of Liverpool, '+p.mayor];
  if(!T66.has(i)&&!KIN[i]&&p.note)KIN[i]={r:p.ins?'Married into the '+NAME[p.band]:p.roles.filter(r=>r!=='Mayor'&&r!=='Slave trader')[0]||'The '+NAME[p.band],t:[curl(p.note)],s:SRC};
 });
 GROUPS.forEach(g=>{all[g.id]={n:'Other '+FAM[g.band]+' children',l:g.m.length+' listed',b:g.by,d:null,e:1};KIN[g.id]={r:'Listed together in the book',t:['The book’s family tree lists these children together. Many died young.',g.m.map(m=>m.replace('– )','–?)')).join('; ')+'.'],s:SRC}});
 // the families shown: the six in the book, with the branches they married into from the new page
 const nb=Object.fromEntries(G.b.map(b=>[b[0],b])),PARS=Object.fromEntries(G.p),M=G.m.slice(),
  par={},wed=[];
 UNIONS.forEach((u,i)=>{const a=k(u.a),b=u.b&&k(u.b),kids=u.k.map(k).concat(GROUPS.filter(g=>g.u===i).map(g=>g.id));kids.forEach(c=>par[c]=[a,b].filter(Boolean));
  if(b){const m=M.find(x=>x.includes(a)&&x.includes(b));wed.push([a,b,m?m[2]:0])}});
 const blocks=[],inb=new Set(),add=(key,name,ids)=>{const r=[];ids.forEach(([i,s])=>{if(!inb.has(i)&&all[i]){inb.add(i);r.push([i,0,s])}});blocks.push([key,name,r])};
 const own=b=>PEOPLE.filter(p=>p.band===b&&!['ecunliffe','foster','mcunliffe','jpemb','cropper','roe','epemb'].includes(p.id)).sort((a,c)=>a.by-c.by).map(p=>[k(p.id),p.ins?'s':'p']).concat(GROUPS.filter(g=>g.band===b).map(g=>[g.id,'p']));
 const plus=key=>nb[key][2].map(x=>[x[0],x[2]]);
 add('Preeson','Preesons',own('P'));add('Crosbie','Crosbies',own('C'));add('Blundell','Blundells',own('B'));add('Shaw','Shaws',own('S'));add('Williamson','Williamsons',own('W'));add('Bassnett','Bassnetts',own('N').concat(plus('Bassnett')));
 add('Cunliffe','Cunliffes',plus('Cunliffe'));add('Cropper','Croppers',plus('Cropper'));add('Roe','Roes',plus('Roe'));add('Pemberton','Pembertons',plus('Pemberton'));
 // their husbands, wives and children on the new page
 for(const b of blocks)for(const [i] of b[2].slice())M.forEach(([a,c])=>{const o=a===i?c:c===i?a:null;if(o&&all[o]&&!inb.has(o)){inb.add(o);b[2].push([o,0,'s'])}});
 G.p.forEach(([c,ps])=>{if(inb.has(c)&&!par[c]){const q=ps.filter(p=>inb.has(p));if(q.length)par[c]=q}});
 M.forEach(m=>{if(inb.has(m[0])&&inb.has(m[1])&&!wed.some(w=>w.includes(m[0])&&w.includes(m[1])))wed.push(m)});
 // slave traders in the book who are not on the new page: only voyages not already credited there to an older man of the same name
 const V=DATA.voyages,fix=v=>v.r?'. Resistance recorded: '+v.r.toLowerCase():'',flip=n=>{const w=n.replace(/ \(Jr\)$/,'').split(' ');return w.pop()+', '+w.join(' ')};
 VOYAGES.forEach(v=>{const x=V[v.id],own=v.en.filter(e=>e[0]==='I').map(e=>flip(e[1])).join('; '),cap=v.en.filter(e=>e[0]==='C').map(e=>flip(e[1])).join('; ');
  if(!x)V[v.id]=[v.s,v.y,own,cap,v.e,v.d,v.f,v.t,(v.o||'')+fix(v)];else if(v.r)x[8]=(/completed as intended/i.test(x[8])?'Voyage completed':x[8]||'')+fix(v)});
 const older={wcrosbie3:'382583826440',jcrosbie2:'382583826439',henry:null,wwill:null},by=Object.fromEntries(DATA.people.map(p=>[p.id,p]));
 const extra=Object.entries(older).map(([i,o])=>{const p=PEOPLE.find(x=>x.id===i),v=VOYAGES.filter(x=>x.en.some(e=>e[2]===i)).map(x=>String(x.id)).filter(x=>(!o||!by[o].v.includes(x))&&(i!=='wcrosbie3'||V[x][1]>=1767)),ys=v.map(x=>V[x][1]).sort();
  MORE.bio[i]={t:[curl(p.note)],s:SRC};delete KIN[i];
  return{id:i,n:p.n,b:+p.b,d:+p.d,fam:FAM[p.band],v,emb:d3.sum(v,x=>V[x][4]||0),dis:d3.sum(v,x=>V[x][5]||0),y0:ys[0],y1:ys[ys.length-1],reg:null,src:'Book',label:p.n+' ('+p.b+'–'+p.d+')',home:null,also:[]}});
 const tree=DATA.people.filter(p=>inb.has(p.id)).concat(extra),mine=new Set(tree.flatMap(p=>p.v));
 const out=DATA.people.filter(p=>!inb.has(p.id)&&p.v.some(v=>mine.has(v)));
 DATA.people=tree.concat(out);const has=new Set(DATA.people.map(p=>p.id));
 const biz=[];DATA.people.forEach((a,i)=>DATA.people.slice(i+1).forEach(b=>{if(!inb.has(a.id)&&!inb.has(b.id))return;const s=new Set(a.v),n=b.v.filter(v=>s.has(v)).length;if(n)biz.push({a:a.id,b:b.id,n})}));DATA.business=biz;
 DATA.family=DATA.family.filter(f=>has.has(f.a)&&has.has(f.b)).concat(
  [['wcrosbie3','382583490545','father','son'],['wcrosbie3','382561372958','mother','son'],['jcrosbie2','382583490545','father','son'],['jcrosbie2','382561372958','mother','son'],['wcrosbie3','jcrosbie2','brother','brother'],['henry','382561372947','father','son'],['wcrosbie3','382559137012','grandfather','grandson'],['jcrosbie2','382559137012','grandfather','grandson'],['henry','382559137012','grandfather','grandson']].map(([a,b,ab,ba])=>({a,b,ab,ba,via:[],close:true})));
 MORE.fam2=MORE.fam2.filter(f=>has.has(f[0])&&has.has(f[1]));
 for(const s of['home','out','also','clue'])if(MORE[s])for(const i of Object.keys(MORE[s]))if(!has.has(i))delete MORE[s][i];
 MORE.region=MORE.region.map(g=>{const c=g.slice();c[3]=g[3].filter(x=>has.has(x[0]));return c}).filter(g=>g[3].length);
 const used=new Set([...inb,...has]);
 MORE.gene={n:Object.fromEntries([...used].map(i=>[i,all[i]])),b:blocks,m:wed.filter(w=>inb.has(w[0])&&inb.has(w[1])),p:Object.entries(par).filter(([c])=>inb.has(c)).map(([c,ps])=>[c,ps.filter(p=>inb.has(p))])};
 for(const i of Object.keys(KIN))if(!inb.has(i))delete KIN[i];
 const appe=Object.fromEntries(Object.entries(APPE).map(([i,a])=>[k(i),a]));
 // partners and ships from the book's voyage list
 const TR={},SH={};VOYAGES.forEach(v=>{(SH[v.s]=SH[v.s]||[]).push(v);new Set(v.en.filter(e=>!e[2]).map(e=>e[1])).forEach(n=>{const t=TR[n]=TR[n]||{v:[],cap:0,inv:0};t.v.push(v);v.en.forEach(e=>{if(!e[2]&&e[1]===n)t[e[0]==='C'?'cap':'inv']++})})});
 return{ID,k,inb,T66,appe,TR,SH,notes:{'Charles Pole':'Described in the book as Blundell’s brother-in-law. In 1754 he captained the Nancy, whose investors included Jonathan Blundell and Samuel Shaw.','Robert Armitage':'A prominent merchant and future Mayor of Liverpool. With Bryan Blundell and Owen Pritchard he owned the Martha, Blundell’s first slaving voyage, in 1722, and he was part owner of the Tarleton Gally.','John Williamson':'Named on the Ellin in 1750. Possibly one of the Williamsons in Tree 3, but the tree does not settle which.'}};
})();
