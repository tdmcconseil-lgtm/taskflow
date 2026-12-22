/* Sans faute, étape 2 : figures, quatre nouveaux domaines, statistiques et probabilités séparées. */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,GEN=QCM.GEN;
const {R,P,NZ,shuf,gcd,F,I,fadd,fsub,fmul,fdiv,fval,num,fl,fr,par,sg,mono,st,lin,poly,pt,vec,V,setF,pc,pcu,eur,Q,numQ,frQ,vQ,vcol,ivs}=H;
const rnd=H.rand;

/* ================= figures ================= */
const fnum=x=>String(Math.round(x*1000)/1000).replace('.',',').replace('-','\u2212');
const svg=(w,h,inner,alt)=>`<svg class="figsvg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${alt}">${inner}</svg>`;
function arrow(x1,y1,x2,y2,cls){cls=cls||'ar';const a=Math.atan2(y2-y1,x2-x1),h=9,p=d=>(x2-h*Math.cos(a+d)).toFixed(1)+','+(y2-h*Math.sin(a+d)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/><polygon points="${x2},${y2} ${p(.42)} ${p(-.42)}" class="${cls}h"/>`;}
function plot(o){
  const u=o.u||26,pad=24,xmin=o.xmin,xmax=o.xmax,ymin=o.ymin,ymax=o.ymax;
  const W=(xmax-xmin)*u+2*pad,Hh=(ymax-ymin)*u+2*pad,X=x=>pad+(x-xmin)*u,Y=y=>pad+(ymax-y)*u;
  let s='';
  for(let x=xmin;x<=xmax;x++)s+=`<line x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}" class="g"/>`;
  for(let y=ymin;y<=ymax;y++)s+=`<line x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}" class="g"/>`;
  s+=arrow(X(xmin),Y(0),X(xmax)+12,Y(0),'ax')+arrow(X(0),Y(ymin),X(0),Y(ymax)-12,'ax');
  const sx=(xmax-xmin)>12?2:1,sy=(ymax-ymin)>12?2:1;
  for(let x=xmin;x<=xmax;x++)if(x!==0&&x%sx===0)s+=`<text x="${X(x)}" y="${Y(0)+14}" class="tk" text-anchor="middle">${fnum(x)}</text>`;
  for(let y=ymin;y<=ymax;y++)if(y!==0&&y%sy===0)s+=`<text x="${X(0)-6}" y="${Y(y)+4}" class="tk" text-anchor="end">${fnum(y)}</text>`;
  s+=`<text x="${X(0)-6}" y="${Y(0)+14}" class="tk" text-anchor="end">0</text>`;
  (o.curves||[]).forEach((c,ci)=>{let d='',pen=false;const a=c.from===undefined?xmin:c.from,b=c.to===undefined?xmax:c.to,n=96;
    for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=c.f(x);if(!isFinite(y)||y<ymin-.4||y>ymax+.4){pen=false;continue;}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true;}
    s+=`<path d="${d}" class="cv${ci?' cv2':''}"/>`;});
  (o.points||[]).forEach(p=>{s+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4" class="pt"/>`;if(p.label)s+=`<text x="${X(p.x)+8}" y="${Y(p.y)-8}" class="lb">${p.label}</text>`;});
  (o.labels||[]).forEach(l=>{s+=`<text x="${X(l.x)}" y="${Y(l.y)}" class="lb${l.c2?' lb2':''}" font-style="italic">${l.t}</text>`;});
  return svg(W+14,Hh,s,o.alt||'Courbe tracée dans un repère');
}
function vartable(xs,vals,dirs){
  const W=340,Hh=120,x0=64,xw=(W-x0-36)/(xs.length-1),top=56,bot=104,pos=[];
  let s=`<rect x="1" y="1" width="${W-2}" height="${Hh-2}" class="shape"/><line x1="1" y1="34" x2="${W-1}" y2="34" class="shape"/><line x1="${x0-14}" y1="1" x2="${x0-14}" y2="${Hh-1}" class="shape"/>`;
  s+=`<text x="${(x0-14)/2}" y="23" class="lb" text-anchor="middle" font-style="italic">x</text><text x="${(x0-14)/2}" y="84" class="lb" text-anchor="middle" font-style="italic">f(x)</text>`;
  xs.forEach((x,i)=>{const X=x0+14+i*xw,hi=i===0?dirs[0]==='down':dirs[i-1]==='up',y=hi?top:bot;pos.push([X,y]);
    s+=`<text x="${X}" y="23" class="lb" text-anchor="middle">${fnum(x)}</text><text x="${X}" y="${y+4}" class="lb" text-anchor="middle">${fnum(vals[i])}</text>`;});
  for(let i=0;i<dirs.length;i++){const a=pos[i],b=pos[i+1];s+=arrow(a[0]+22,a[1]+(a[1]<b[1]?6:-6),b[0]-22,b[1]+(a[1]<b[1]?-6:6));}
  return svg(W,Hh,s,'Tableau de variations de f');
}
function gridBase(wu,hu){const u=26,pad=8,W=wu*u+2*pad,Hh=hu*u+2*pad,X=x=>pad+x*u,Y=y=>pad+(hu-y)*u;let s='';
  for(let x=0;x<=wu;x++)s+=`<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(hu)}" class="g"/>`;
  for(let y=0;y<=hu;y++)s+=`<line x1="${X(0)}" y1="${Y(y)}" x2="${X(wu)}" y2="${Y(y)}" class="g"/>`;
  return{W,H:Hh,X,Y,s};}
function vecFig(dx,dy){const wu=8,hu=6,g=gridBase(wu,hu);
  const sx=dx>=0?Math.floor((wu-dx)/2):Math.ceil((wu-dx)/2),sy=dy>=0?Math.floor((hu-dy)/2):Math.ceil((hu-dy)/2);
  let s=g.s+arrow(g.X(sx),g.Y(sy),g.X(sx+dx),g.Y(sy+dy),'vc');
  s+=`<text x="${(g.X(sx)+g.X(sx+dx))/2+10}" y="${(g.Y(sy)+g.Y(sy+dy))/2-8}" class="lb lb2" font-style="italic">u</text>`;
  return svg(g.W,g.H,s,'Vecteur u dessiné sur un quadrillage');}
function triRect(a,b,lv,lh,lhyp){ // angle droit en B ; AB vertical (a), BC horizontal (b)
  let sc=Math.min(120/a,190/b),hv=Math.max(64,a*sc),hh=Math.max(90,b*sc);hv=Math.min(hv,130);hh=Math.min(hh,200);
  const bx=56,by=24+hv+10,ax=bx,ay=by-hv,cx=bx+hh,cy=by;
  let s=`<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" class="shape"/><polyline points="${bx},${by-12} ${bx+12},${by-12} ${bx+12},${by}" class="shape"/>`;
  s+=`<text x="${ax-6}" y="${ay-4}" class="lb" text-anchor="end">A</text><text x="${bx-6}" y="${by+16}" class="lb" text-anchor="end">B</text><text x="${cx+6}" y="${cy+16}" class="lb">C</text>`;
  s+=`<text x="${bx-10}" y="${(ay+by)/2+4}" class="lb lb2" text-anchor="end">${lv}</text><text x="${(bx+cx)/2}" y="${by+18}" class="lb lb2" text-anchor="middle">${lh}</text><text x="${(ax+cx)/2+10}" y="${(ay+cy)/2-8}" class="lb lb2">${lhyp}</text>`;
  return svg(cx+44,by+28,s,'Triangle ABC rectangle en B');}
function thalesFig(){const A=[150,16],B=[36,176],C=[290,176],t=.56,M=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],N=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t];
  let s=`<polygon points="${A} ${B} ${C}" class="shape"/><line x1="${M[0]}" y1="${M[1]}" x2="${N[0]}" y2="${N[1]}" class="cv cv2"/>`;
  s+=`<text x="${A[0]}" y="${A[1]-4}" class="lb" text-anchor="middle">A</text><text x="${B[0]-8}" y="${B[1]+8}" class="lb" text-anchor="end">B</text><text x="${C[0]+8}" y="${C[1]+8}" class="lb">C</text><text x="${M[0]-10}" y="${M[1]+4}" class="lb" text-anchor="end">M</text><text x="${N[0]+10}" y="${N[1]+4}" class="lb">N</text>`;
  return svg(326,196,s,'Triangle ABC avec M sur [AB], N sur [AC] et (MN) parallèle à (BC)');}
function histFig(bounds,eff){const W=330,Hh=196,x0=40,x1=310,y0=160,y1=18,ymax=Math.max.apply(null,eff),uy=(y0-y1)/ymax,bw=(x1-x0)/eff.length,stp=ymax>8?2:1;
  let s='';for(let y=0;y<=ymax;y+=stp)s+=`<line x1="${x0}" y1="${y0-y*uy}" x2="${x1}" y2="${y0-y*uy}" class="g"/><text x="${x0-6}" y="${y0-y*uy+4}" class="tk" text-anchor="end">${y}</text>`;
  eff.forEach((e,i)=>{s+=`<rect x="${x0+i*bw}" y="${y0-e*uy}" width="${bw}" height="${e*uy}" class="fbar"/>`;});
  bounds.forEach((b,i)=>{s+=`<text x="${x0+i*bw}" y="${y0+16}" class="tk" text-anchor="middle">${fnum(b)}</text>`;});
  s+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="ax"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1-6}" class="ax"/><text x="${x0+4}" y="${y1-4}" class="tk">Effectif</text>`;
  return svg(W,Hh,s,'Histogramme : effectif de chaque classe');}
function boxFig(series,lo,hi){const W=340,x0=40,x1=322,sc=(x1-x0)/(hi-lo),X=v=>x0+(v-lo)*sc,Hh=44+series.length*50;let s='';const ya=Hh-26,stp=(hi-lo)>12?2:1;
  for(let v=lo;v<=hi;v++){s+=`<line x1="${X(v)}" y1="${ya}" x2="${X(v)}" y2="${ya+(v%stp===0?6:3)}" class="ax"/>`;if(v%stp===0)s+=`<text x="${X(v)}" y="${ya+19}" class="tk" text-anchor="middle">${fnum(v)}</text>`;}
  s+=`<line x1="${x0}" y1="${ya}" x2="${x1}" y2="${ya}" class="ax"/>`;
  series.forEach((b,i)=>{const y=20+i*50,h=26;
    s+=`<text x="14" y="${y+h/2+5}" class="lb" text-anchor="middle">${b.name}</text><line x1="${X(b.min)}" y1="${y+h/2}" x2="${X(b.q1)}" y2="${y+h/2}" class="shape"/><line x1="${X(b.q3)}" y1="${y+h/2}" x2="${X(b.max)}" y2="${y+h/2}" class="shape"/>`;
    s+=`<line x1="${X(b.min)}" y1="${y+5}" x2="${X(b.min)}" y2="${y+h-5}" class="shape"/><line x1="${X(b.max)}" y1="${y+5}" x2="${X(b.max)}" y2="${y+h-5}" class="shape"/><rect x="${X(b.q1)}" y="${y}" width="${X(b.q3)-X(b.q1)}" height="${h}" class="fbar"/><line x1="${X(b.med)}" y1="${y}" x2="${X(b.med)}" y2="${y+h}" class="cv cv2"/>`;});
  return svg(W,Hh,s,'Boîtes à moustaches de deux séries');}
function treeFig(p,q,r,n){ // n = [A, nonA, B, nonB] : chaque nom est [lettre, barre]
  const W=336,Hh=196,O=[18,98],L1=[[134,50],[134,146]],L2=[[262,22],[262,78],[262,118],[262,174]];let s='';
  const node=(x,y,nm)=>`<text x="${x+10}" y="${y+5}" class="lb">${nm[0]}</text>`+(nm[1]?`<line x1="${x+9}" y1="${y-9}" x2="${x+21}" y2="${y-9}" class="shape"/>`:'');
  const edge=(a,b,pv)=>`<line x1="${a[0]+(a===O?0:28)}" y1="${a[1]}" x2="${b[0]+4}" y2="${b[1]}" class="shape"/><text x="${(a[0]+(a===O?0:28)+b[0])/2}" y="${(a[1]+b[1])/2+(b[1]<a[1]?-7:17)}" class="tk tkp" text-anchor="middle">${fnum(pv)}</text>`;
  s+=edge(O,L1[0],p)+edge(O,L1[1],1-p)+node(L1[0][0],L1[0][1],n[0])+node(L1[1][0],L1[1][1],n[1]);
  s+=edge(L1[0],L2[0],q)+edge(L1[0],L2[1],1-q)+edge(L1[1],L2[2],r)+edge(L1[1],L2[3],1-r);
  s+=node(L2[0][0],L2[0][1],n[2])+node(L2[1][0],L2[1][1],n[3])+node(L2[2][0],L2[2][1],n[2])+node(L2[3][0],L2[3][1],n[3]);
  return svg(W,Hh,s,'Arbre pondéré à deux niveaux');}
function tableFig(rows,cols,d){const t0=d[0][0]+d[0][1],t1=d[1][0]+d[1][1];
  return `<table class="tbl"><thead><tr><th></th><th>${cols[0]}</th><th>${cols[1]}</th><th>Total</th></tr></thead><tbody><tr><th>${rows[0]}</th><td>${d[0][0]}</td><td>${d[0][1]}</td><td>${t0}</td></tr><tr><th>${rows[1]}</th><td>${d[1][0]}</td><td>${d[1][1]}</td><td>${t1}</td></tr><tr><th>Total</th><td>${d[0][0]+d[1][0]}</td><td>${d[0][1]+d[1][1]}</td><td>${t0+t1}</td></tr></tbody></table>`;}
const withFig=(o,fig)=>{o.fig=fig;return o;};
const withCode=(o,code)=>{o.code=code;return o;};
QCM.FIG={plot,vartable,vecFig,triRect,thalesFig,histFig,boxFig,treeFig,tableFig,arrow,svg,fnum,withFig,withCode};
const m=s=>'$'+s+'$';
const iv=(l,a,b,r)=>'$'+l+a+'\\,;'+b+r+'$';
const NB='\\mathbb';

/* ================= Nombres réels ================= */
GEN.reel=[
()=>{const a=R(-6,3),b=a+R(3,6),cl=rnd()<.5,cr=rnd()<.5,inside=[];for(let k=a+1;k<b;k++)inside.push(k);if(cl)inside.push(a);if(cr)inside.push(b);
  const out=[a-1,b+1,a-R(2,4),b+R(2,4)];if(!cr)out.unshift(b);if(!cl)out.unshift(a);const g=P(inside);
  return Q(`Lequel de ces nombres appartient à l'intervalle ${iv(cl?'[':']',a,b,cr?']':'[')} ?`,m(num(g)),out.map(x=>m(num(x))),`Un crochet tourné vers l'intérieur inclut la borne, un crochet tourné vers l'extérieur l'exclut. Ici ${cl?`$${a}$ est inclus`:`$${a}$ est exclu`} et ${cr?`$${b}$ est inclus`:`$${b}$ est exclu`}.`);},
()=>{const d=R(2,6),n=R(2,9),p=P([2,3,5,7]);
  return Q(`Lequel de ces nombres est un entier ?`,`$\\dfrac{${n*d}}{${d}}$`,[`$\\dfrac{${n*d+1}}{${d}}$`,`$${n}{,}7$`,`$\\sqrt{${p}}$`],`$\\dfrac{${n*d}}{${d}}=${n}$ : c'est un entier écrit sous forme de fraction. La nature d'un nombre ne dépend pas de son écriture.`);},
()=>{const sets=[NB+'{N}',NB+'{Z}',NB+'{D}',NB+'{Q}',NB+'{R}'],t=R(0,4);let x,why;
  if(t===0){const d=R(2,5),n=R(2,9);x=`\\dfrac{${n*d}}{${d}}`;why=`ce nombre vaut $${n}$ : c'est un entier naturel`;}
  else if(t===1){x=String(-R(2,30));why=`c'est un entier négatif : il est dans $${sets[1]}$ mais pas dans $${sets[0]}$`;}
  else if(t===2){const c=P([[7,4],[9,4],[3,8],[7,5],[11,4],[13,8]]);x=rnd()<.5?`\\dfrac{${c[0]}}{${c[1]}}`:num(c[0]/c[1]);why=`ce nombre vaut $${num(c[0]/c[1])}$ : il a un nombre fini de chiffres après la virgule, c'est un décimal non entier`;}
  else if(t===3){const c=P([[1,3],[2,3],[5,6],[2,7],[4,9],[5,3]]);x=`\\dfrac{${c[0]}}{${c[1]}}`;why=`c'est un quotient d'entiers dont l'écriture décimale ne s'arrête pas : un rationnel non décimal`;}
  else{x=P(['\\sqrt{2}','\\sqrt{3}','\\pi','\\sqrt{5}']);why=`ce nombre ne peut pas s'écrire comme quotient de deux entiers : il est irrationnel`;}
  return Q(`Le plus petit ensemble de nombres qui contient $${x}$ est :`,m(sets[t]),shuf(sets.filter((_,i)=>i!==t).map(m)),`On a $${sets[0]}\\subset${sets[1]}\\subset${sets[2]}\\subset${sets[3]}\\subset${sets[4]}$. Ici, ${why}.`);},
()=>{let a,b;do{a=R(-9,9);b=R(-9,9);}while(a>=b||a+b===0);
  if(rnd()<.5)return numQ(`$\\left|${a}-${par(b)}\\right|$ est égal à :`,b-a,[a-b,Math.abs(a)+Math.abs(b),a+b,Math.abs(a+b)],`$${a}-${par(b)}=${a-b}$, et la valeur absolue d'un nombre négatif est son opposé : $${b-a}$.`);
  return numQ(`Sur la droite graduée, la distance entre $${a}$ et $${b}$ est :`,b-a,[a+b,Math.abs(a)+Math.abs(b),Math.abs(a+b),a-b],`La distance entre deux nombres est la valeur absolue de leur différence : $\\left|${b}-${par(a)}\\right|=${b-a}$.`);},
()=>{let X,prec,g,pw;do{X=R(1001,9998);prec=R(1,2);pw=prec===1?100:10;g=Math.round(X/pw);}while(g%10===0||X%pw===0||X%10===0);
  const div=prec===1?10:100,tr=Math.floor(X/pw),other=prec===1?Math.round(X/10)/100:Math.round(X/100)/10;
  return numQ(`L'arrondi au ${prec===1?'dixième':'centième'} de $${num(X/1000)}$ est :`,g/div,[tr!==g?tr/div:(g+1)/div,other,(g+(tr!==g?-2:-1))/div],`On regarde le chiffre suivant : s'il vaut 5 ou plus, on arrondit au-dessus. Ici l'arrondi est $${num(g/div)}$.`,{step:1/div});},
()=>{const a=R(-9,9);
  if(rnd()<.5){const rel=P(['>','\\geq','<','\\leq']),all={'>':iv(']',a,'+\\infty','['),'\\geq':iv('[',a,'+\\infty','['),'<':iv(']','-\\infty',a,'['),'\\leq':iv(']','-\\infty',a,']')};
    return Q(`L'ensemble des réels $x$ tels que $x${rel}${a}$ est l'intervalle :`,all[rel],Object.keys(all).filter(k=>k!==rel).map(k=>all[k]),`${rel==='>'||rel==='\\geq'?'Les nombres plus grands que':'Les nombres plus petits que'} $${a}$ vont ${rel==='>'||rel==='\\geq'?`de $${a}$ à $+\\infty$`:`de $-\\infty$ à $${a}$`}. La borne $${a}$ est ${rel.length>1?'incluse : crochet fermé':'exclue : crochet ouvert'}.`);}
  const b=a+R(2,7),l=rnd()<.5,r=rnd()<.5;
  return Q(`L'ensemble des réels $x$ tels que $${a}${l?'\\leq':'<'} x${r?'\\leq':'<'}${b}$ est l'intervalle :`,iv(l?'[':']',a,b,r?']':'['),[iv(l?']':'[',a,b,r?'[':']'),iv(l?'[':']',a,b,r?'[':']'),iv(l?']':'[',a,b,r?']':'[')],`Une inégalité large ($\\leq$) inclut la borne : crochet tourné vers l'intérieur. Une inégalité stricte ($<$) l'exclut.`);},
()=>{const a=R(-6,0),c=a+R(1,3),b=c+R(1,3),d=b+R(1,4),lI=P(['[',']']),rI=P([']','[']),lJ=P(['[',']']),rJ=P([']','[']),fl2=x=>x==='['?']':'[';
  const inter=iv(lJ,c,b,rI),uni=iv(lI,a,d,rJ),I1=iv(lI,a,b,rI),J1=iv(lJ,c,d,rJ);
  if(rnd()<.5)return Q(`Avec $I=$ ${I1} et $J=$ ${J1}, l'intersection $I\\cap J$ est :`,inter,[iv(fl2(lJ),c,b,rI),uni,iv(lI,a,c,fl2(lJ)),iv(lJ,c,b,fl2(rI))],`$I\\cap J$ contient les nombres qui sont à la fois dans $I$ et dans $J$ : ceux compris entre $${c}$ et $${b}$, chaque borne gardant son crochet d'origine.`);
  return Q(`Avec $I=$ ${I1} et $J=$ ${J1}, la réunion $I\\cup J$ est :`,uni,[inter,iv(lI,a,d,fl2(rJ)),iv(fl2(lI),a,d,rJ),iv(lI,a,b,rI)],`$I\\cup J$ contient les nombres qui sont dans $I$ ou dans $J$ : comme les deux intervalles se chevauchent, on va de $${a}$ à $${d}$.`);},
()=>{const a=NZ(-6,6),r=R(1,5),strict=rnd()<.5,L=strict?']':'[',Rr=strict?'[':']';
  return Q(`L'ensemble des réels $x$ tels que $\\left|${lin(1,-a)}\\right|${strict?'<':'\\leq'}${r}$ est :`,iv(L,a-r,a+r,Rr),[iv(L,-a-r,-a+r,Rr),iv(Rr,a-r,a+r,L),'$]-\\infty\\,;'+(a-r)+Rr+'\\,\\cup\\,'+L+(a+r)+'\\,;+\\infty[$',iv(L,-r,r,Rr)],`$\\left|${lin(1,-a)}\\right|$ est la distance entre $x$ et $${a}$. Elle est inférieure à $${r}$ quand $x$ est entre $${a}-${r}=${a-r}$ et $${a}+${r}=${a+r}$.`);},
()=>{let a,b,c,r;do{a=R(-8,6);b=a+2*R(1,4);c=(a+b)/2;r=(b-a)/2;}while(c===0||Math.abs(c)===r);
  const ab=(cc,rr,rel)=>`$\\left|${lin(1,-cc)}\\right|${rel}${rr}$`;
  return Q(`L'intervalle $]${a}\\,;${b}[$ est l'ensemble des réels $x$ tels que :`,ab(c,r,'<'),[ab(r,Math.abs(c),'<'),ab(-c,r,'<'),ab(c,2*r,'<'),ab(c,r,'>')],`Le centre de l'intervalle est $\\dfrac{${a}+${par(b)}}{2}=${c}$ et son rayon est $\\dfrac{${b}-${par(a)}}{2}=${r}$. L'intervalle contient les $x$ situés à moins de $${r}$ de $${c}$.`);},
()=>{let k,mm,pp;do{k=R(2,6);mm=P([2,3,5,7]);pp=P([2,3,5,7]);}while(pp===mm||k===mm||k+1===mm);
  if(rnd()<.5)return Q(`Lequel de ces nombres est rationnel ?`,`$\\dfrac{\\sqrt{${k*k*mm}}}{\\sqrt{${mm}}}$`,[`$\\sqrt{${mm}}+${k}$`,`$\\sqrt{${mm}}\\times\\sqrt{${pp}}$`,`$\\pi-${k}$`],`$\\dfrac{\\sqrt{${k*k*mm}}}{\\sqrt{${mm}}}=\\sqrt{${k*k}}=${k}$ : c'est un entier, donc un rationnel. Les trois autres nombres sont irrationnels.`);
  return Q(`Lequel de ces nombres est irrationnel ?`,`$\\sqrt{${mm}}\\times\\sqrt{${pp}}$`,[`$\\dfrac{\\sqrt{${k*k*mm}}}{\\sqrt{${mm}}}$`,`$\\sqrt{${(k+1)*(k+1)}}$`,`$\\sqrt{${mm}}\\times\\sqrt{${mm}}$`],`$\\sqrt{${mm}}\\times\\sqrt{${pp}}=\\sqrt{${mm*pp}}$, et $${mm*pp}$ n'est pas un carré parfait. Les trois autres nombres valent $${k}$, $${k+1}$ et $${mm}$.`);}
];

/* ================= Géométrie ================= */
const TRI=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
GEN.geom=[
()=>{let a,b;do{a=R(3,12);b=R(2,9);}while(a<=b||a*b===2*(a+b));
  if(rnd()<.5)return numQ(`Un rectangle mesure $${a}$ cm sur $${b}$ cm. Son aire, en cm², vaut :`,a*b,[2*(a+b),a+b,2*a*b],`Aire d'un rectangle : longueur $\\times$ largeur, soit $${a}\\times${b}=${a*b}$ cm².`);
  return numQ(`Un rectangle mesure $${a}$ cm sur $${b}$ cm. Son périmètre, en cm, vaut :`,2*(a+b),[a*b,a+b,4*a],`Périmètre d'un rectangle : $2\\times(${a}+${b})=${2*(a+b)}$ cm.`);},
()=>{let b,h;do{b=R(3,12);h=R(2,10);}while((b*h)%2||b===h);
  return numQ(`Un triangle a une base de $${b}$ cm et une hauteur associée de $${h}$ cm. Son aire, en cm², vaut :`,b*h/2,[b*h,b+h,2*(b+h)],`Aire d'un triangle : $\\dfrac{\\text{base}\\times\\text{hauteur}}{2}=\\dfrac{${b}\\times${h}}{2}=${b*h/2}$ cm².`);},
()=>{const t=P(TRI),sw=rnd()<.5,a=sw?t[1]:t[0],b=sw?t[0]:t[1],c=t[2];
  if(rnd()<.55)return withFig(numQ(`Le triangle $ABC$ est rectangle en $B$. La longueur $AC$ vaut :`,c,[a+b,a*a+b*b,Math.abs(a-b)*2+1]),'');
  return null;},
()=>{let r;do{r=R(3,9);}while(r===2);const w=x=>'$'+mono(x,'\\pi')+'$';
  if(rnd()<.5)return Q(`Un disque a pour rayon $${r}$ cm. Son aire, en cm², vaut :`,w(r*r),[w(2*r),w(r),w(2*r*r)],`Aire d'un disque : $\\pi r^2=\\pi\\times${r}^2=${r*r}\\pi$ cm².`);
  return Q(`Un cercle a pour rayon $${r}$ cm. Son périmètre, en cm, vaut :`,w(2*r),[w(r*r),w(r),w(4*r)],`Périmètre d'un cercle : $2\\pi r=2\\pi\\times${r}=${2*r}\\pi$ cm.`);},
()=>{if(rnd()<.5){const a=R(2,8),b=R(2,6),c=R(2,5);
    return numQ(`Un pavé droit mesure $${a}$ cm, $${b}$ cm et $${c}$ cm. Son volume, en cm³, vaut :`,a*b*c,[a+b+c,2*(a*b+b*c+a*c),a*b+c],`Volume d'un pavé droit : $${a}\\times${b}\\times${c}=${a*b*c}$ cm³.`,{step:2});}
  let r,h;do{r=R(2,6);h=R(2,9);}while(r===h||h===2*r||r===2);const w=x=>'$'+mono(x,'\\pi')+'$';
  return Q(`Un cylindre a pour rayon $${r}$ cm et pour hauteur $${h}$ cm. Son volume, en cm³, vaut :`,w(r*r*h),[w(r*h),w(2*r*h),w(r*h*h),w(r*r+h)],`Volume d'un cylindre : aire de la base $\\times$ hauteur, soit $\\pi\\times${r}^2\\times${h}=${r*r*h}\\pi$ cm³.`);},
()=>{const c=P([[1,2],[1,3],[2,3],[3,4],[2,5],[3,5]]),p=c[0],q=c[1];let t,s;do{t=R(2,4);s=R(2,5);}while(s===t);
  const AM=p*t,AB=q*t,BC=q*s,g=p*s;
  return withFig(numQ(`$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. On donne $AM=${AM}$, $AB=${AB}$ et $BC=${BC}$. La longueur $MN$ vaut :`,g,[Math.round(BC*AB/AM*10)/10,BC-(AB-AM),Math.round(AM*AB/BC*10)/10,BC+AM-AB+1],`Théorème de Thalès : $\\dfrac{AM}{AB}=\\dfrac{MN}{BC}$, donc $MN=BC\\times\\dfrac{AM}{AB}=${BC}\\times\\dfrac{${AM}}{${AB}}=${g}$.`),thalesFig());},
()=>{const t=P(TRI),sw=rnd()<.5,a=sw?t[1]:t[0],b=sw?t[0]:t[1],c=t[2],k=P(['cos','sin','tan']);
  const g={cos:F(a,c),sin:F(b,c),tan:F(b,a)}[k],why={cos:'\\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}=\\dfrac{AB}{AC}',sin:'\\dfrac{\\text{côté opposé}}{\\text{hypoténuse}}=\\dfrac{BC}{AC}',tan:'\\dfrac{\\text{côté opposé}}{\\text{côté adjacent}}=\\dfrac{BC}{AB}'}[k];
  return withFig(frQ(`Dans le triangle $ABC$ rectangle en $B$, $\\${k}\\widehat{BAC}$ vaut :`,g,[F(a,c),F(b,c),F(b,a),F(a,b),F(c,a),F(c,b)].filter(x=>!(x.n===g.n&&x.d===g.d)),`$\\${k}\\widehat{BAC}=${why}=${fl(g)}$. Pour l'angle en $A$, le côté adjacent est $[AB]$ et le côté opposé est $[BC]$.`),triRect(a,b,String(a),String(b),String(c)));},
()=>{const h=2*R(3,10),w=x=>'$'+x+'$';
  if(rnd()<.5)return Q(`Le triangle $ABC$ est rectangle en $B$, avec $AC=${h}$ et $\\widehat{BAC}=60^\\circ$. On donne $\\cos 60^\\circ=0{,}5$. La longueur $AB$ vaut :`,w(h/2),[w(2*h),w(mono(h/2,'\\sqrt{3}')),w(h)],`$\\cos\\widehat{BAC}=\\dfrac{AB}{AC}$, donc $AB=AC\\times\\cos 60^\\circ=${h}\\times0{,}5=${h/2}$.`);
  const k=h/2;
  return Q(`Le triangle $ABC$ est rectangle en $B$, avec $AB=${k}$ et $\\widehat{BAC}=60^\\circ$. On donne $\\cos 60^\\circ=0{,}5$. La longueur $AC$ vaut :`,w(2*k),[w(num(k/2)),w(mono(k,'\\sqrt{3}')),w(k)],`$\\cos\\widehat{BAC}=\\dfrac{AB}{AC}$, donc $AC=\\dfrac{AB}{\\cos 60^\\circ}=\\dfrac{${k}}{0{,}5}=${2*k}$.`);},
()=>{const t=R(1,3),k=P([2,3,4,5]);
  if(t===1){const A=R(2,12);return numQ(`On multiplie par $${k}$ toutes les longueurs d'une figure d'aire $${A}$ cm². La nouvelle aire, en cm², vaut :`,A*k*k,[A*k,A*2*k,A+k*k],`Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$ : $${A}\\times${k}^2=${A*k*k}$ cm².`,{step:2});}
  if(t===2){const kk=P([2,3]),Vv=R(2,9);return numQ(`On multiplie par $${kk}$ toutes les longueurs d'un solide de volume $${Vv}$ cm³. Le nouveau volume, en cm³, vaut :`,Vv*kk*kk*kk,[Vv*kk,Vv*kk*kk,Vv*3*kk],`Dans un agrandissement de rapport $k$, les volumes sont multipliés par $k^3$ : $${Vv}\\times${kk}^3=${Vv*kk*kk*kk}$ cm³.`,{step:2});}
  return Q(`On divise par $${k}$ toutes les longueurs d'une figure. Son aire est alors divisée par :`,m(k*k),[m(k),m(2*k),m(k*k*k)],`Les aires sont multipliées par le carré du rapport : diviser les longueurs par $${k}$ divise l'aire par $${k}^2=${k*k}$.`);},
()=>{const t=R(1,4);
  if(t===1){const d=2*R(2,9);return numQ(`Un carré a une diagonale de $${d}$ cm. Son aire, en cm², vaut :`,d*d/2,[d*d,d*d/4,2*d],`Si $c$ est le côté, Pythagore donne $c^2+c^2=${d}^2$, donc $c^2=\\dfrac{${d*d}}{2}=${d*d/2}$. Or $c^2$ est justement l'aire du carré.`,{step:2});}
  if(t===2){let Pp,L;do{L=R(5,14);Pp=2*(L+R(2,L-1));}while(false);const l=Pp/2-L;return numQ(`Un rectangle a un périmètre de $${Pp}$ cm et une longueur de $${L}$ cm. Son aire, en cm², vaut :`,L*l,[L*(Pp-L),L*Pp/2,(Pp-L)*2],`Le demi-périmètre vaut $${Pp/2}$, donc la largeur vaut $${Pp/2}-${L}=${l}$ cm. L'aire est $${L}\\times${l}=${L*l}$ cm².`,{step:2});}
  if(t===3){const Vv=3*R(4,30);return numQ(`Un cylindre a un volume de $${Vv}$ cm³. Un cône de même base et de même hauteur a pour volume, en cm³ :`,Vv/3,[Vv/2,Vv*3,Vv-3],`Volume d'un cône : $\\dfrac13\\times$ aire de la base $\\times$ hauteur, soit le tiers du volume du cylindre : $${Vv}\\div3=${Vv/3}$ cm³.`);}
  const c=2*R(2,9),w=x=>'$'+mono(x,'\\pi')+'$';
  return Q(`Un disque est inscrit dans un carré de côté $${c}$ cm : il touche ses quatre côtés. Son aire, en cm², vaut :`,w(c*c/4),[w(c*c),w(c),w(c/2),w(c*c/2)],`Le diamètre du disque est le côté du carré, donc son rayon vaut $${c/2}$ cm. Aire : $\\pi\\times${c/2}^2=${c*c/4}\\pi$ cm².`);}
];
// niveau 3 : Pythagore, avec la figure et les deux variantes
GEN.geom[2]=()=>{const t=P(TRI),sw=rnd()<.5,a=sw?t[1]:t[0],b=sw?t[0]:t[1],c=t[2];
  if(rnd()<.55)return withFig(numQ(`Le triangle $ABC$ est rectangle en $B$. La longueur $AC$ vaut :`,c,[a+b,a*a+b*b,c+2],`Théorème de Pythagore : $AC^2=AB^2+BC^2=${a}^2+${b}^2=${c*c}$, donc $AC=\\sqrt{${c*c}}=${c}$.`),triRect(a,b,String(a),String(b),'?'));
  return withFig(numQ(`Le triangle $ABC$ est rectangle en $B$. La longueur $BC$ vaut :`,b,[c-a,c+a,c*c-a*a],`Théorème de Pythagore : $BC^2=AC^2-AB^2=${c}^2-${a}^2=${b*b}$, donc $BC=\\sqrt{${b*b}}=${b}$.`),triRect(a,b,String(a),'?',String(c)));};

/* ================= Logique et ensembles ================= */
const setL=a=>'$\\{'+a.join('\\,;')+'\\}$';
const IMPL=[
 ['un quadrilatère est un carré','c\'est un rectangle','un quadrilatère n\'est pas un carré','ce n\'est pas un rectangle'],
 ['$x>3$','$x>1$','$x\\leq3$','$x\\leq1$'],
 ['$n$ est un multiple de 6','$n$ est pair','$n$ n\'est pas un multiple de 6','$n$ est impair'],
 ['un triangle est équilatéral','il est isocèle','un triangle n\'est pas équilatéral','il n\'est pas isocèle'],
 ['$x=2$','$x^2=4$','$x\\neq2$','$x^2\\neq4$'],
 ['$n$ est un multiple de 4','$n$ est pair','$n$ n\'est pas un multiple de 4','$n$ est impair']];
GEN.log=[
()=>{const x=R(3,12),T=[],Ff=[];
  (x%2===0?T:Ff).push('$x$ est pair');(x%2!==0?T:Ff).push('$x$ est impair');(x%3===0?T:Ff).push('$x$ est un multiple de 3');
  T.push(`$x>${x-R(1,3)}$`);Ff.push(`$x>${x+R(1,3)}$`);T.push(`$x<${x+R(1,3)}$`);Ff.push(`$x<${x-R(1,3)}$`);
  const t=shuf(T),f=shuf(Ff);
  if(rnd()<.5)return Q(`On donne $x=${x}$. Laquelle de ces propositions est vraie ?`,`${f[0]} ou ${t[0]}`,[`${f[0]} et ${t[0]}`,`${f[0]} ou ${f[1]}`,`${t[0]} et ${f[1]}`],`Avec « ou », il suffit qu'une des deux affirmations soit vraie. Avec « et », il faut que les deux le soient. Ici ${t[0]} est vraie, ${f[0]} et ${f[1]} sont fausses.`);
  return Q(`On donne $x=${x}$. Laquelle de ces propositions est vraie ?`,`${t[0]} et ${t[1]}`,[`${t[0]} et ${f[0]}`,`${f[0]} ou ${f[1]}`,`${f[1]} et ${t[1]}`],`Avec « et », les deux affirmations doivent être vraies : c'est le cas de ${t[0]} et de ${t[1]}. Les autres propositions contiennent une affirmation fausse qui les rend fausses.`);},
()=>{let A,B,inter,uni,dif;do{A=shuf([1,2,3,4,5,6,7,8,9]).slice(0,4).sort((x,y)=>x-y);B=shuf([1,2,3,4,5,6,7,8,9]).slice(0,4).sort((x,y)=>x-y);inter=A.filter(x=>B.includes(x));uni=A.concat(B.filter(x=>!A.includes(x))).sort((x,y)=>x-y);dif=A.filter(x=>!B.includes(x));}while(inter.length<1||inter.length>3);
  if(rnd()<.5)return Q(`Avec $A=$ ${setL(A)} et $B=$ ${setL(B)}, l'ensemble $A\\cap B$ est :`,setL(inter),[setL(uni),setL(dif),setL(A),setL(B)],`$A\\cap B$ contient les éléments qui sont à la fois dans $A$ et dans $B$.`);
  return Q(`Avec $A=$ ${setL(A)} et $B=$ ${setL(B)}, l'ensemble $A\\cup B$ est :`,setL(uni),[setL(inter),setL(dif),setL(A),setL(B)],`$A\\cup B$ contient les éléments qui sont dans $A$ ou dans $B$, chacun écrit une seule fois.`);},
()=>{let N,a,b,c;do{N=R(24,35);a=R(8,18);b=R(6,15);c=R(2,Math.min(a,b)-2);}while(a+b-c>=N-1||a===b);const u=a+b-c;
  if(rnd()<.55)return numQ(`Dans une classe de ${N} élèves, ${a} font du football, ${b} font du tennis et ${c} pratiquent les deux. Combien pratiquent au moins un de ces deux sports ?`,u,[a+b,a+b+c,N-u],`On additionne les deux groupes, puis on retire ceux qui sont comptés deux fois : $${a}+${b}-${c}=${u}$.`);
  return numQ(`Dans une classe de ${N} élèves, ${a} font du football, ${b} font du tennis et ${c} pratiquent les deux. Combien ne pratiquent aucun de ces deux sports ?`,N-u,[N-a-b,u,N-a-b-c],`${u} élèves pratiquent au moins un sport ($${a}+${b}-${c}$). Il en reste $${N}-${u}=${N-u}$ qui n'en pratiquent aucun.`);},
()=>{const a=R(-9,9),rel=P(['>','<','\\geq','\\leq']),neg={'>':'\\leq','<':'\\geq','\\geq':'<','\\leq':'>'}[rel];
  return Q(`La négation de la proposition « $x${rel}${a}$ » est :`,`« $x${neg}${a}$ »`,['>','<','\\geq','\\leq'].filter(r=>r!==rel&&r!==neg).map(r=>`« $x${r}${a}$ »`).concat([`« $x\\neq${a}$ »`]),`Nier « $x${rel}${a}$ », c'est dire que $x$ est dans tous les autres cas, y compris ${rel.length>1?'ceux où l\'égalité n\'a pas lieu : l\'inégalité devient stricte':'le cas d\'égalité : l\'inégalité devient large'}.`);},
()=>{const p=P([
  ['Le carré d\'un nombre est toujours supérieur ou égal à ce nombre','$0{,}5$',['$2$','$-3$','$1$'],'$0{,}5^2=0{,}25$, qui est plus petit que $0{,}5$'],
  ['Si $x^2=9$, alors $x=3$','$x=-3$',['$x=3$','$x=9$','$x=0$'],'$(-3)^2=9$ et pourtant $-3\\neq3$'],
  ['La somme de deux nombres impairs est impaire','$3$ et $5$',['$2$ et $3$','$4$ et $6$','$1$ et $2$'],'$3+5=8$, qui est pair'],
  ['Si $a<b$, alors $a^2<b^2$','$a=-3$ et $b=2$',['$a=1$ et $b=2$','$a=2$ et $b=3$','$a=-1$ et $b=2$'],'$-3<2$, mais $(-3)^2=9$ n\'est pas inférieur à $2^2=4$'],
  ['Tout multiple de 3 est un multiple de 6','$9$',['$12$','$18$','$4$'],'$9$ est un multiple de 3 sans être un multiple de 6'],
  ['Pour tout réel $x$, $\\sqrt{x^2}=x$','$x=-2$',['$x=2$','$x=0$','$x=5$'],'$\\sqrt{(-2)^2}=\\sqrt4=2$, qui n\'est pas égal à $-2$'],
  ['Un nombre divisible par 2 et par 4 est divisible par 8','$12$',['$8$','$16$','$6$'],'$12$ est divisible par 2 et par 4, mais pas par 8'],
  ['L\'inverse d\'un nombre est toujours plus petit que ce nombre','$0{,}5$',['$2$','$4$','$10$'],'l\'inverse de $0{,}5$ est $2$, qui est plus grand que $0{,}5$']]);
  return Q(`Pour prouver que l'affirmation « ${p[0]} » est fausse, on peut utiliser le contre-exemple :`,p[1],p[2],`Un contre-exemple vérifie l'hypothèse sans vérifier la conclusion. Ici, ${p[3]}.`);},
()=>{const p=P(IMPL);
  return Q(`La réciproque de « Si ${p[0]}, alors ${p[1]} » est :`,`Si ${p[1]}, alors ${p[0]}`,[`Si ${p[3]}, alors ${p[2]}`,`Si ${p[2]}, alors ${p[3]}`,`Si ${p[0]}, alors ${p[3]}`],`La réciproque échange l'hypothèse et la conclusion : « Si $P$ alors $Q$ » devient « Si $Q$ alors $P$ ». Elle n'est pas toujours vraie.`);},
()=>{const p=P([
  ['$x>3$','$x>1$','$x=2$','$x=5$'],['$n$ est un multiple de 6','$n$ est pair','$n=4$','$n=12$'],['$x=2$','$x^2=4$','$x=-2$','$x=2$'],
  ['$n$ est un multiple de 4','$n$ est pair','$n=6$','$n=8$'],['$x\\geq5$','$x^2\\geq25$','$x=-6$','$x=6$']]);
  return Q(`L'implication « Si ${p[0]}, alors ${p[1]} » est vraie. Sa réciproque est :`,`fausse : ${p[2]} est un contre-exemple`,[`fausse : ${p[3]} est un contre-exemple`,'vraie aussi','vraie, car une implication et sa réciproque ont toujours la même valeur'],`La réciproque est « Si ${p[1]}, alors ${p[0]} ». Avec ${p[2]}, l'hypothèse ${p[1]} est vraie mais la conclusion ${p[0]} est fausse.`);},
()=>{const p=P(IMPL);
  return Q(`La contraposée de « Si ${p[0]}, alors ${p[1]} » est :`,`Si ${p[3]}, alors ${p[2]}`,[`Si ${p[1]}, alors ${p[0]}`,`Si ${p[2]}, alors ${p[3]}`,`Si ${p[0]}, alors ${p[3]}`],`La contraposée de « Si $P$ alors $Q$ » est « Si non $Q$ alors non $P$ ». Elle est toujours vraie en même temps que l'implication de départ.`);},
()=>{const t=R(1,3),k=R(2,9);
  if(t===1)return Q(`La proposition « $x^2=${k*k}$ » est équivalente à :`,`$x=${k}$ ou $x=-${k}$`,[`$x=${k}$`,`$x=${k}$ et $x=-${k}$`,`$x=${k*k}$`],`Deux nombres ont pour carré $${k*k}$ : $${k}$ et $-${k}$. On utilise « ou », car $x$ ne peut pas valoir les deux à la fois.`);
  if(t===2)return Q(`La proposition « $x(${lin(1,-k)})=0$ » est équivalente à :`,`$x=0$ ou $x=${k}$`,[`$x=0$ et $x=${k}$`,`$x=${k}$`,`$x=0$ ou $x=-${k}$`],`Un produit est nul si et seulement si l'un de ses facteurs est nul : $x=0$ ou $${lin(1,-k)}=0$.`);
  return Q(`La proposition « $\\left|x\\right|<${k}$ » est équivalente à :`,`$x>-${k}$ et $x<${k}$`,[`$x>-${k}$ ou $x<${k}$`,`$x<${k}$`,`$x<-${k}$ ou $x>${k}$`],`$\\left|x\\right|<${k}$ signifie que $x$ est à moins de $${k}$ de zéro : il doit être à la fois plus grand que $-${k}$ et plus petit que $${k}$.`);},
()=>{const M=['une disjonction de cas','un raisonnement par l\'absurde','un contre-exemple','la contraposée'],p=P([
  ['démontrer que $n(n+1)$ est pair pour tout entier $n$, en traitant d\'abord $n$ pair puis $n$ impair',0,'On sépare tous les entiers en deux familles, puis on prouve le résultat dans chacune.'],
  ['démontrer que $\\sqrt2$ est irrationnel, en supposant qu\'il s\'écrit comme une fraction et en aboutissant à une contradiction',1,'On suppose le contraire de ce qu\'on veut prouver, et on montre que c\'est impossible.'],
  ['prouver que l\'affirmation « tout multiple de 3 est impair » est fausse, en citant le nombre 6',2,'Un seul exemple qui contredit une affirmation générale suffit à prouver qu\'elle est fausse.'],
  ['démontrer « si $n^2$ est pair, alors $n$ est pair » en prouvant « si $n$ est impair, alors $n^2$ est impair »',3,'« Si non $Q$ alors non $P$ » est la contraposée de « Si $P$ alors $Q$ » : les deux sont vraies en même temps.'],
  ['démontrer que $\\left|x\\right|\\geq x$ pour tout réel $x$, en traitant d\'abord $x\\geq0$ puis $x<0$',0,'On sépare les réels en deux familles, puis on prouve le résultat dans chacune.'],
  ['démontrer que $\\dfrac13$ n\'est pas un nombre décimal, en supposant qu\'il l\'est et en aboutissant à une contradiction',1,'On suppose le contraire de ce qu\'on veut prouver, et on montre que c\'est impossible.']]);
  return Q(`Pour ${p[0]}, on utilise :`,M[p[1]],M.filter((_,i)=>i!==p[1]),p[2]);}
];

/* ================= Algorithmique ================= */
GEN.algo=[
()=>{const x=R(2,6),y=R(1,5),z=R(2,4);
  return withCode(numQ(`Après ces instructions, quelle est la valeur de \`a\` ?`,(x+y)*z,[x*z,x+y,x+y*z,x+y+z],`\`b\` vaut $${x}+${y}=${x+y}$, puis \`a\` est remplacé par $${x+y}\\times${z}=${(x+y)*z}$. Une affectation efface l'ancienne valeur.`),`a = ${x}\nb = a + ${y}\na = b * ${z}`);},
()=>{let a,b;do{a=R(2,9);b=R(2,9);}while(a===b);
  return withCode(Q(`Après ces instructions, que valent \`a\` et \`b\` ?`,`\`a\` vaut ${b} et \`b\` vaut ${b}`,[`\`a\` vaut ${b} et \`b\` vaut ${a}`,`\`a\` vaut ${a} et \`b\` vaut ${b}`,`\`a\` vaut ${a} et \`b\` vaut ${a}`],`La ligne \`a = b\` donne à \`a\` la valeur ${b} : l'ancienne valeur ${a} est perdue. La ligne \`b = a\` recopie donc ${b}. Pour échanger deux variables, il faut une troisième variable.`),`a = ${a}\nb = ${b}\na = b\nb = a`);},
()=>{const t=R(1,3);
  if(t===1){let a,b;do{a=R(11,40);b=R(3,9);}while(a%b===0||a%b===Math.floor(a/b));return numQ(`En Python, que vaut \`${a} % ${b}\` ?`,a%b,[Math.floor(a/b),a-b,b-a%b],`L'opérateur \`%\` donne le reste de la division euclidienne : $${a}=${b}\\times${Math.floor(a/b)}+${a%b}$.`);}
  if(t===2){let a,b;do{a=R(11,40);b=R(3,9);}while(a%b===0||a%b===Math.floor(a/b));return numQ(`En Python, que vaut \`${a} // ${b}\` ?`,Math.floor(a/b),[a%b,Math.floor(a/b)+1,a-b],`L'opérateur \`//\` donne le quotient entier de la division : $${a}=${b}\\times${Math.floor(a/b)}+${a%b}$.`);}
  let a,b;do{a=R(2,5);b=R(2,4);}while(a===b||Math.pow(a,b)===a*b);return numQ(`En Python, que vaut \`${a} ** ${b}\` ?`,Math.pow(a,b),[a*b,a+b,Math.pow(b,a)],`L'opérateur \`**\` calcule une puissance : $${a}^${b}=${Math.pow(a,b)}$.`);},
()=>{const t=R(3,9),x=t+NZ(-3,3),u=R(1,4),v=R(2,6),g=x>t?x-u:x+v;
  return withCode(numQ(`Après ces instructions, quelle est la valeur de \`y\` ?`,g,[x>t?x+v:x-u,x,t],`\`x\` vaut ${x} : la condition \`x > ${t}\` est ${x>t?'vraie, on exécute la première branche':'fausse, on exécute la branche \`else\`'}. Donc \`y\` vaut $${g}$.`),`x = ${x}\nif x > ${t}:\n    y = x - ${u}\nelse:\n    y = x + ${v}`);},
()=>{const t=R(1,3),n=R(3,6);
  if(t===1){const k=R(2,5);return withCode(numQ(`Après ces instructions, quelle est la valeur de \`s\` ?`,n*k,[(n-1)*k,(n+1)*k,n+k],`\`range(${n})\` fait tourner la boucle ${n} fois. À chaque tour, \`s\` augmente de ${k} : $${n}\\times${k}=${n*k}$.`),`s = 0\nfor i in range(${n}):\n    s = s + ${k}`);}
  if(t===2)return withCode(numQ(`Après ces instructions, quelle est la valeur de \`s\` ?`,n*(n-1)/2,[n*(n+1)/2,n,n*n],`\`range(${n})\` donne les valeurs de 0 à ${n-1}, et non de 1 à ${n}. La somme vaut $${Array.from({length:n},(_,i)=>i).join('+')}=${n*(n-1)/2}$.`),`s = 0\nfor i in range(${n}):\n    s = s + i`);
  return withCode(numQ(`Après ces instructions, quelle est la valeur de \`s\` ?`,n*(n+1)/2,[n*(n-1)/2,n+1,n*n],`\`range(1, ${n+1})\` donne les valeurs de 1 à ${n} : la borne de fin est exclue. La somme vaut $${Array.from({length:n},(_,i)=>i+1).join('+')}=${n*(n+1)/2}$.`),`s = 0\nfor i in range(1, ${n+1}):\n    s = s + i`);},
()=>{const a=R(2,5),b=NZ(-4,6);let u,v;do{u=R(1,5);v=R(0,4);}while(u===v);const g=a*u+b+a*v+b;
  return withCode(numQ(`Qu'affiche ce programme ?`,g,[a*(u+v)+b,a*u+b,(a*u+b)*(a*v+b),g+1],`\`f(${u})\` renvoie $${a}\\times${u}${sg(b)}=${a*u+b}$ et \`f(${v})\` renvoie $${a}\\times${v}${sg(b)}=${a*v+b}$. Le programme affiche leur somme : $${g}$.`),`def f(x):\n    return ${a} * x ${b<0?'-':'+'} ${Math.abs(b)}\n\nprint(f(${u}) + f(${v}))`);},
()=>{const a=R(1,4),b=a+R(3,6);
  if(rnd()<.5)return withCode(numQ(`Combien de fois la ligne \`n = n + 1\` est-elle exécutée ?`,b-a,[b-a+1,b,a],`\`range(${a}, ${b})\` donne les valeurs de ${a} à ${b-1} : la borne de fin est exclue. Cela fait $${b}-${a}=${b-a}$ tours.`),`n = 0\nfor i in range(${a}, ${b}):\n    n = n + 1`);
  const k=b-a;
  return withCode(numQ(`Après ces instructions, quelle est la valeur de \`p\` ?`,Math.pow(2,k),[Math.pow(2,k+1),2*k,Math.pow(2,k-1)],`La boucle tourne $${b}-${a}=${k}$ fois, et \`p\` double à chaque tour : $2^${k}=${Math.pow(2,k)}$.`),`p = 1\nfor i in range(${a}, ${b}):\n    p = p * 2`);},
()=>{const u0=R(1,5),mu=P([2,3]),L=R(20,200);let u=u0,n=0;while(u<L){u*=mu;n++;}
  if(rnd()<.5)return withCode(numQ(`Après ces instructions, quelle est la valeur de \`n\` ?`,n,[n-1,n+1,u],`La boucle continue tant que \`u\` est inférieur à ${L}. \`u\` prend les valeurs ${(()=>{const a=[];let w=u0;a.push(w);while(w<L){w*=mu;a.push(w);}return a.join(', ');})()} : il a fallu ${n} tours pour atteindre ou dépasser ${L}.`),`u = ${u0}\nn = 0\nwhile u < ${L}:\n    u = u * ${mu}\n    n = n + 1`);
  return withCode(numQ(`Après ces instructions, quelle est la valeur de \`u\` ?`,u,[u/mu,u*mu,L],`La boucle s'arrête dès que \`u\` n'est plus inférieur à ${L}. \`u\` prend les valeurs ${(()=>{const a=[];let w=u0;a.push(w);while(w<L){w*=mu;a.push(w);}return a.join(', ');})()} : la dernière est la première à atteindre ou dépasser ${L}.`),`u = ${u0}\nwhile u < ${L}:\n    u = u * ${mu}`);},
()=>{if(rnd()<.5){let a,b,c,d;do{a=R(1,9);b=R(1,9);c=R(1,9);d=R(1,9);}while(a>=b||c<=d);const g=(b-a)+(c-d);
    return withCode(numQ(`Qu'affiche ce programme ?`,g,[(a-b)+(c-d),(b-a)-(c-d),a+b+c+d],`\`g(${a}, ${b})\` : ${a} n'est pas plus grand que ${b}, la fonction renvoie $${b}-${a}=${b-a}$. \`g(${c}, ${d})\` renvoie $${c}-${d}=${c-d}$. Le total vaut $${g}$.`),`def g(a, b):\n    if a > b:\n        return a - b\n    return b - a\n\nprint(g(${a}, ${b}) + g(${c}, ${d}))`);}
  const k=R(3,15),f=n=>n%2===0?n/2:3*n+1,g=f(f(k));
  return withCode(numQ(`Qu'affiche ce programme ?`,g,[f(k),k%2===0?3*(k/2)+1+1:(3*k+1)*3+1,f(g)],`\`f(${k})\` renvoie $${f(k)}$, car ${k} est ${k%2===0?'pair':'impair'}. Puis \`f(${f(k)})\` renvoie $${g}$, car ${f(k)} est ${f(k)%2===0?'pair':'impair'}.`),`def f(n):\n    if n % 2 == 0:\n        return n // 2\n    return 3 * n + 1\n\nprint(f(f(${k})))`);},
()=>{const t=R(1,3);
  if(t===1){const k=R(3,9);return withCode(Q(`Cette fonction doit renvoyer \`True\` quand \`n\` est un multiple de ${k}. Quelle ligne faut-il écrire à la place des pointillés ?`,`\`return n % ${k} == 0\``,[`\`return n / ${k} == 0\``,`\`return n % ${k} == 1\``,`\`return n // ${k} == 0\``],`\`n\` est un multiple de ${k} quand le reste de sa division par ${k} est nul, et \`%\` donne ce reste.`),`def multiple(n):\n    ...`);}
  if(t===2)return withCode(Q(`Cette fonction doit renvoyer la moyenne de \`a\` et \`b\`. Quelle ligne faut-il écrire à la place des pointillés ?`,'`return (a + b) / 2`',['`return a + b / 2`','`return a / 2 + b`','`return (a + b) // 2`'],`Sans parenthèses, la division est prioritaire : \`a + b / 2\` calcule $a+\\dfrac b2$. Et \`//\` donnerait un quotient entier, faux quand la somme est impaire.`),`def moyenne(a, b):\n    ...`);
  return withCode(Q(`Cette fonction doit renvoyer le produit $1\\times2\\times\\cdots\\times n$. Quelle ligne faut-il écrire à la place des pointillés ?`,'`for i in range(1, n + 1):`',['`for i in range(n):`','`for i in range(1, n):`','`for i in range(n + 1):`'],`Il faut les valeurs de 1 à $n$. \`range(1, n + 1)\` exclut sa borne de fin, donc s'arrête à $n$. Les versions qui commencent à 0 annulent le produit.`),`def produit(n):\n    p = 1\n    ...\n        p = p * i\n    return p`);}
];

/* ================= Statistiques et Probabilités ================= */
const OLD=GEN.sta;
const boxGen=()=>{let a,b,k=0;const mk=()=>{const mn=R(0,6),q1=mn+R(1,4),med=q1+R(1,4),q3=med+R(1,4),mx=q3+R(1,5);return{min:mn,q1,med,q3,max:mx};};
  do{a=mk();b=mk();k++;}while((a.q3-a.q1===b.q3-b.q1||a.max>20||b.max>20)&&k<200);a.name='A';b.name='B';return[a,b];};
GEN.sta=[
OLD[0],
()=>{const N=P([20,25,40,50]),stp={20:5,25:4,40:5,50:2}[N],p=stp*R(1,Math.floor(45/stp)),k=N*p/100,v=R(5,18);
  return numQ(`Dans une série de ${N} valeurs, ${k} sont égales à ${v}. La fréquence de la valeur ${v} est :`,p,[k,100-p,N-k,v],`Fréquence $=\\dfrac{\\text{effectif}}{\\text{effectif total}}=\\dfrac{${k}}{${N}}=${num(p/100)}$, soit $${p}\\,\\%$.`,{fmt:pcu,step:5});},
OLD[2],
OLD[4],
()=>{const n=P([8,12]);let v=[],x=R(2,6);for(let i=0;i<n;i++){v.push(x);x+=R(1,4);}const q1=v[n/4-1],q3=v[3*n/4-1],med=(v[n/2-1]+v[n/2])/2,t=R(1,3),s=v.join('\\;;\\;');
  if(t===1)return numQ(`Voici une série de ${n} valeurs rangées dans l'ordre croissant : $${s}$. Son premier quartile $Q_1$ est :`,q1,[v[n/4],med,v[0],v[n/4-2]],`$Q_1$ est la plus petite valeur telle qu'au moins $25\\,\\%$ des données lui soient inférieures ou égales. $25\\,\\%$ de ${n} font ${n/4} : $Q_1$ est la ${n/4}e valeur, soit $${q1}$.`);
  if(t===2)return numQ(`Voici une série de ${n} valeurs rangées dans l'ordre croissant : $${s}$. Son troisième quartile $Q_3$ est :`,q3,[v[3*n/4],med,v[n-1],v[3*n/4-2]],`$Q_3$ est la plus petite valeur telle qu'au moins $75\\,\\%$ des données lui soient inférieures ou égales. $75\\,\\%$ de ${n} font ${3*n/4} : $Q_3$ est la ${3*n/4}e valeur, soit $${q3}$.`);
  return numQ(`Voici une série de ${n} valeurs rangées dans l'ordre croissant : $${s}$. Son écart interquartile est :`,q3-q1,[v[n-1]-v[0],q3-med,q3+q1,med-q1],`$Q_1$ est la ${n/4}e valeur ($${q1}$) et $Q_3$ la ${3*n/4}e ($${q3}$). L'écart interquartile vaut $Q_3-Q_1=${q3-q1}$.`);},
()=>{const c=P([[4,5],[9,10],[19,20]]),n=c[0];let mu,d,v;do{mu=R(8,14);d=NZ(-2,3);v=mu+(n+1)*d;}while(v<0||Math.abs((n+1)*d)>20);
  return numQ(`Une série de ${n} valeurs a pour moyenne ${mu}. On lui ajoute la valeur ${v}. La nouvelle moyenne est :`,mu+d,[(mu+v)/2,mu,v],`La somme des ${n} valeurs vaut $${n}\\times${mu}=${n*mu}$. Avec la nouvelle valeur : $${n*mu}+${v}=${n*mu+v}$, à diviser par ${n+1}, soit $${mu+d}$.`,{step:.5});},
()=>{const w=P([10,20,5]),bounds=[0,w,2*w,3*w,4*w];let e;do{e=[R(1,6),R(1,7),R(1,7),R(1,6)];}while((e[0]+e[1]+e[2]+e[3])!==P([10,20])||[e[0],e[0]+e[1],e[0]+e[1]+e[2]].includes((e[0]+e[1]+e[2]+e[3])/2));
  const N=e[0]+e[1]+e[2]+e[3],fig=histFig(bounds,e),cl=i=>'$['+bounds[i]+'\\,;'+bounds[i+1]+'[$';
  if(rnd()<.5){const g=(e[0]*.5+e[1]*1.5+e[2]*2.5+e[3]*3.5)*w/N;
    return withFig(numQ(`Cet histogramme représente une série regroupée en classes. En prenant le centre de chaque classe, sa moyenne vaut :`,g,[2*w,g-w/2,g+w/2],`On remplace chaque classe par son centre ($${num(w/2)}$, $${num(1.5*w)}$, $${num(2.5*w)}$, $${num(3.5*w)}$), puis on calcule la moyenne pondérée par les effectifs. L'effectif total est ${N}.`,{step:w/10}),fig);}
  let cum=0,k=0;for(let i=0;i<4;i++){cum+=e[i];if(cum>N/2){k=i;break;}}
  return withFig(Q(`Cet histogramme représente une série de ${N} valeurs regroupées en classes. Sa classe médiane est :`,cl(k),[0,1,2,3].filter(i=>i!==k).map(cl),`La médiane partage la série en deux moitiés de ${N/2} valeurs. En cumulant les effectifs (${e[0]}, puis ${e[0]+e[1]}, puis ${e[0]+e[1]+e[2]}), on dépasse ${N/2} dans la classe ${cl(k)}.`),fig);},
()=>{const mu=R(9,14),s1=R(10,24)/10;let s2;do{s2=R(25,50)/10;}while(s2-s1<.8);const sw=rnd()<.5,sa=sw?s2:s1,sb=sw?s1:s2,best=sa<sb?'A':'B',oth=best==='A'?'B':'A';
  return Q(`Deux classes ont la même moyenne, $${mu}$, à un contrôle. L'écart type vaut $${num(sa)}$ dans la classe A et $${num(sb)}$ dans la classe B. Quelle classe a les résultats les plus homogènes ?`,`La classe ${best}, car son écart type est le plus petit`,[`La classe ${oth}, car son écart type est le plus grand`,`La classe ${best}, car sa moyenne est la plus élevée`,'Aucune : avec la même moyenne, les résultats sont répartis de la même façon'],`L'écart type mesure la dispersion des valeurs autour de la moyenne. Plus il est petit, plus les résultats sont regroupés.`);},
OLD[8],
()=>{const b=boxGen(),A=b[0],B=b[1],ia=A.q3-A.q1,ib=B.q3-B.q1,ea=A.max-A.min,eb=B.max-B.min,hi=Math.max(A.max,B.max)+1,big=ia>ib?'A':'B',sm=big==='A'?'B':'A';
  return withFig(Q(`Quelle série a le plus grand écart interquartile, et combien vaut-il ?`,`La série ${big} : ${Math.max(ia,ib)}`,[`La série ${sm} : ${Math.min(ia,ib)}`,`La série A : ${ea}`,`La série B : ${eb}`],`L'écart interquartile est la longueur de la boîte, $Q_3-Q_1$ : $${A.q3}-${A.q1}=${ia}$ pour A et $${B.q3}-${B.q1}=${ib}$ pour B. La longueur totale, moustaches comprises, est l'étendue.`),boxFig(b,0,hi));}
];
GEN.pro=[
OLD[1],
()=>{const p=R(5,95),ev=P([['qu\'il pleuve demain','qu\'il ne pleuve pas demain'],['qu\'un joueur marque son penalty','qu\'il le rate'],['qu\'un train soit à l\'heure','qu\'il soit en retard'],['qu\'une pièce soit conforme','qu\'elle soit défectueuse']]);
  return numQ(`La probabilité ${ev[0]} est $${num(p/100)}$. La probabilité ${ev[1]} est :`,(100-p)/100,[p/100,(100+p)/100,p===50?.25:.5],`Un événement et son contraire ont des probabilités dont la somme vaut 1 : $1-${num(p/100)}=${num((100-p)/100)}$.`,{step:.1});},
OLD[3],
OLD[5],
OLD[6],
OLD[7],
()=>{let a,b,c,d;do{a=R(4,18);b=R(4,18);c=R(4,18);d=R(4,18);}while(a===b||a===c||a+b===a+c);
  const fig=tableFig(['Filles','Garçons'],['Sport','Pas de sport'],[[a,b],[c,d]]),N=a+b+c+d,intro='On choisit un élève au hasard. On note $F$ « l\'élève est une fille » et $S$ « l\'élève fait du sport ». ';
  if(rnd()<.5)return withFig(frQ(intro+`La probabilité $P_F(S)$ vaut :`,F(a,a+b),[F(a,a+c),F(a,N),F(a+b,N),F(a+c,N)],`$P_F(S)$ est la probabilité de faire du sport sachant que l'élève est une fille. On se limite aux ${a+b} filles, dont ${a} font du sport : $\\dfrac{${a}}{${a+b}}$.`),fig);
  return withFig(frQ(intro+`La probabilité $P_S(F)$ vaut :`,F(a,a+c),[F(a,a+b),F(a,N),F(a+c,N),F(a+b,N)],`$P_S(F)$ est la probabilité d'être une fille sachant que l'élève fait du sport. On se limite aux ${a+c} élèves qui font du sport, dont ${a} filles : $\\dfrac{${a}}{${a+c}}$.`),fig);},
()=>{let p,q,r;do{p=R(2,8);q=R(2,8);r=R(1,8);}while(q===r||p===q||p+q===10);const fig=treeFig(p/10,q/10,r/10,[['A',0],['A',1],['B',0],['B',1]]);
  if(rnd()<.55)return withFig(numQ(`D'après cet arbre pondéré, la probabilité $P(A\\cap B)$ vaut :`,p*q/100,[(p+q)/10,q/10,p*r/100,(10-p)*q/100],`On multiplie les probabilités le long du chemin qui passe par $A$ puis par $B$ : $${num(p/10)}\\times${num(q/10)}=${num(p*q/100)}$.`,{step:.1}),fig);
  return withFig(numQ(`D'après cet arbre pondéré, la probabilité $P(\\overline{A}\\cap B)$ vaut :`,(10-p)*r/100,[(10-p+r)/10,r/10,p*r/100,(10-p)*q/100],`On multiplie les probabilités le long du chemin qui passe par $\\overline{A}$ puis par $B$ : $${num((10-p)/10)}\\times${num(r/10)}=${num((10-p)*r/100)}$.`,{step:.1}),fig);},
OLD[9],
()=>{const mm=P([10,20,40,50]),a=mm*P([8,9])/10,b=R(3,12)*10+P([-1,0,3,7]),N=1000;
  return frQ(`Dans une population de $1\\,000$ personnes, ${mm} sont malades. Un test est positif pour ${a} des ${mm} malades, et pour ${b} des ${N-mm} personnes saines. La probabilité qu'une personne dont le test est positif soit malade est :`,F(a,a+b),[F(a,mm),F(a+b,N),F(a,N),F(b,a+b)],`Il y a $${a}+${b}=${a+b}$ tests positifs, dont ${a} concernent des malades : $\\dfrac{${a}}{${a+b}}$. Ne pas confondre avec $\\dfrac{${a}}{${mm}}$, la probabilité d'un test positif quand on est malade.`);}
];

QCM.DOMAINS.length=0;
[['num','Calcul et arithmétique'],['reel','Nombres réels'],['pow','Puissances et racines'],['alg','Calcul littéral'],['eq','Équations, inéquations'],
 ['pct','Proportions et évolutions'],['fun','Fonctions'],['var','Variations et extremums'],['geom','Géométrie'],['geo','Repérage et droites'],
 ['vec','Vecteurs'],['sta','Statistiques'],['pro','Probabilités'],['log','Logique et ensembles'],['algo','Algorithmique']].forEach(d=>QCM.DOMAINS.push({id:d[0],name:d[1]}));
})(typeof window!=='undefined'?window:globalThis);
