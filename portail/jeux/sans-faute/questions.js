/* Sans faute : 100 modèles de questions (10 domaines x 10 niveaux), valeurs tirées au hasard. */
(function (root) {
'use strict';

function rngFrom(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
var rnd=Math.random;

/* ---------- outils ---------- */
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const P=a=>a[Math.floor(rnd()*a.length)];
const NZ=(a,b)=>{let x;do{x=R(a,b);}while(x===0);return x;};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t;}return a;};
const F=(n,d)=>{if(!d||!isFinite(n)||!isFinite(d))return null;if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;return{n:n/g,d:d/g};};
const I=n=>F(n,1);
const fadd=(x,y)=>F(x.n*y.d+y.n*x.d,x.d*y.d);
const fsub=(x,y)=>F(x.n*y.d-y.n*x.d,x.d*y.d);
const fmul=(x,y)=>F(x.n*y.n,x.d*y.d);
const fdiv=(x,y)=>F(x.n*y.d,x.d*y.n);
const fval=x=>x.n/x.d;
const grp=s=>s.replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
const num=x=>{let r=Math.round(x*1000)/1000;if(r===0)r=0;const neg=r<0;const p=String(Math.abs(r)).split('.');let s=p[0].length>4?grp(p[0]):p[0];if(p[1])s+='{,}'+p[1];return(neg?'-':'')+s;};
const fl=x=>x.d===1?num(x.n):(x.n<0?'-':'')+'\\dfrac{'+Math.abs(x.n)+'}{'+x.d+'}';
const fr=(a,b)=>'\\dfrac{'+a+'}{'+b+'}';
const par=x=>x<0?'('+num(x)+')':num(x);
const sg=x=>x<0?'-'+num(-x):'+'+num(x);
const mono=(a,v)=>a===0?'':a===1?v:a===-1?'-'+v:a+v;
const st=(a,v)=>(a>0?'+':'')+mono(a,v);
const lin=(a,b,v)=>{v=v||'x';if(a===0)return String(b);let s=mono(a,v);if(b>0)s+='+'+b;else if(b<0)s+=b;return s;};
const poly=(a,b,c)=>{let s='';if(a!==0)s+=mono(a,'x^2');if(b!==0)s+=(s&&b>0?'+':'')+mono(b,'x');if(c!==0)s+=(s&&c>0?'+':'')+c;return s||'0';};
const pt=(x,y)=>'$\\left('+x+'\\,;'+y+'\\right)$';
const ptF=(x,y)=>pt(fl(x),fl(y));
const vec=(x,y)=>'\\begin{pmatrix}'+x+'\\\\'+y+'\\end{pmatrix}';
const V=(a,b)=>'\\overrightarrow{'+a+b+'}';
const setF=a=>{const u=[];a.forEach(f=>{if(f&&!u.some(g=>g.n===f.n&&g.d===f.d))u.push(f);});u.sort((x,y)=>fval(x)-fval(y));return'$\\left\\{'+u.map(fl).join('\\,;')+'\\right\\}$';};
const pc=x=>'$'+(x>0?'+':'')+num(x)+'\\,\\%$';
const pcu=x=>'$'+num(x)+'\\,\\%$';
const eur=x=>'$'+num(x)+'$\u00a0€';
const rf=(mn,md)=>{let n,d;do{n=R(1,mn);d=R(2,md);}while(gcd(n,d)!==1);return F(n,d);};
const isPrime=k=>{if(k<2)return false;for(let i=2;i*i<=k;i++)if(k%i===0)return false;return true;};

function Q(q,good,bads,e,chk){return{q:q,good:good,bads:bads,e:e,chk:chk||''};}
function numQ(q,g,c,e,o){o=o||{};const st=o.step||1,f=o.fmt||(x=>'$'+num(x)+'$');
  const all=c.concat([g+st,g-st,g+2*st,g-2*st,g+10*st]).filter(x=>x!==null&&x!==undefined&&isFinite(x));
  return Q(q,f(g),all.map(f),e,o.chk);}
function frQ(q,g,c,e,chk){const all=c.concat([fadd(g,I(1)),fsub(g,I(1)),F(-g.n,g.d),g.n?F(g.d,g.n):null,fadd(g,F(1,2))]).filter(x=>x);
  return Q(q,'$'+fl(g)+'$',all.map(x=>'$'+fl(x)+'$'),e,chk);}
function vQ(q,g,c,e,f){const all=c.concat([[g[0]+1,g[1]],[g[0],g[1]-1],[g[0]-1,g[1]+1]]);
  return Q(q,f(g[0],g[1]),all.map(u=>f(u[0],u[1])),e);}
const vcol=(x,y)=>'$'+vec(x,y)+'$';
const ivs=(a,b)=>({inO:'$]'+a+'\\,;'+b+'[$',inC:'$['+a+'\\,;'+b+']$',outO:'$]-\\infty\\,;'+a+'[\\,\\cup\\,]'+b+'\\,;+\\infty[$',outC:'$]-\\infty\\,;'+a+']\\,\\cup\\,['+b+'\\,;+\\infty[$'});

var GEN={};

/* ================= 1. Calcul numérique ================= */
GEN.num=[
()=>{let a,b;do{a=-R(2,12);b=R(2,12);}while(a===-b);let x=a,y=b;if(rnd()<.5){x=b;y=a;}const e=x+'+'+par(y);
  return numQ(`$${e}$ est égal à :`,x+y,[x-y,-(x+y),Math.abs(x)+Math.abs(y)],`Les deux nombres sont de signes contraires : on soustrait leurs distances à zéro et on garde le signe du plus éloigné de zéro. $${e}=${num(x+y)}$.`,{chk:'eq'});},
()=>{let a=NZ(-9,9);if(Math.abs(a)===1)a*=R(2,9);const b=-R(2,9),e=a+'\\times('+b+')';
  return numQ(`$${e}$ est égal à :`,a*b,[-a*b,a+b,a*b+Math.abs(a)],`Règle des signes : ${a<0?'moins par moins donne plus':'plus par moins donne moins'}. $${e}=${num(a*b)}$.`,{chk:'eq'});},
()=>{const a=R(2,9),b=R(2,6),c=R(2,6);
  if(rnd()<.4)return numQ(`$${a}-${b}\\times${c}$ est égal à :`,a-b*c,[(a-b)*c,b*c-a,a-b-c],`La multiplication est prioritaire : $${a}-${b*c}=${a-b*c}$.`,{chk:'eq'});
  return numQ(`$${a}+${b}\\times${c}$ est égal à :`,a+b*c,[(a+b)*c,a*b+c,a+b+c],`La multiplication est prioritaire : $${a}+${b*c}=${a+b*c}$.`,{chk:'eq'});},
()=>{const p=P([[2,3],[2,4],[3,4],[2,5],[3,6],[4,6],[3,5],[2,6]]),b=p[0],d=p[1],a=R(1,b-1),c=R(1,d-1),g=fadd(F(a,b),F(c,d));
  return frQ(`$${fr(a,b)}+${fr(c,d)}$ est égal à :`,g,[F(a+c,b+d),F(a+c,b*d),F(a*c,b*d)],`On réduit au même dénominateur avant d'additionner, puis on simplifie : $${fl(g)}$. On n'additionne jamais les dénominateurs.`,'eq');},
()=>{let a,b,c,d;do{a=R(1,7);b=R(2,9);c=R(1,7);d=R(2,9);}while(a===b||c===d||gcd(a,b)!==1||gcd(c,d)!==1);const g=F(a*c,b*d);
  return frQ(`$${fr(a,b)}\\times${fr(c,d)}$ est égal à :`,g,[F(a*d,b*c),F(a+c,b+d),F(a*c,b+d)],`On multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\dfrac{${a*c}}{${b*d}}$${g.d===b*d?'':', soit $'+fl(g)+'$ après simplification'}.`,'eq');},
()=>{let a,b,c,d;do{a=R(1,7);b=R(2,9);c=R(1,7);d=R(2,9);}while(a===b||c===d||gcd(a,b)!==1||gcd(c,d)!==1);const g=F(a*d,b*c);
  return frQ(`$${fr(a,b)}\\div${fr(c,d)}$ est égal à :`,g,[F(a*c,b*d),F(b*c,a*d),F(a+d,b+c)],`Diviser par une fraction, c'est multiplier par son inverse : $${fr(a,b)}\\times${fr(d,c)}=${fl(g)}$.`,'eq');},
()=>{const A=rf(4,5),C=rf(4,5),E=rf(4,5),g=fadd(A,fmul(C,E));
  return frQ(`$${fl(A)}+${fl(C)}\\times${fl(E)}$ est égal à :`,g,[fmul(fadd(A,C),E),fadd(fmul(A,E),C),fadd(fadd(A,C),E)],`La multiplication est prioritaire : $${fl(C)}\\times${fl(E)}=${fl(fmul(C,E))}$, puis on ajoute $${fl(A)}$. Résultat : $${fl(g)}$.`,'eq');},
()=>{let A,C;const E=rf(4,5);do{A=rf(5,6);C=rf(5,6);}while(A.n*C.d===C.n*A.d);const d=fsub(A,C),g=fdiv(d,E);
  return frQ(`$\\left(${fl(A)}-${fl(C)}\\right)\\div${fl(E)}$ est égal à :`,g,[fmul(d,E),fsub(A,fdiv(C,E)),F(-g.n,g.d)],`La parenthèse d'abord : $${fl(A)}-${fl(C)}=${fl(d)}$. Puis on multiplie par l'inverse de $${fl(E)}$ : $${fl(g)}$.`,'eq');},
()=>{const a=R(1,3),b=R(1,4),c=R(2,5),g=F(a*(b*c+1)+c,b*c+1);
  return frQ(`$${a}+\\dfrac{1}{${b}+\\dfrac{1}{${c}}}$ est égal à :`,g,[F((a+1)*c,b*c+1),fadd(I(a),F(b*c+1,c)),F(a+c,b*c+1)],`On part du bas : $${b}+\\dfrac{1}{${c}}=\\dfrac{${b*c+1}}{${c}}$, dont l'inverse est $\\dfrac{${c}}{${b*c+1}}$. Il reste à ajouter $${a}$ : $${fl(g)}$.`,'eq');},
()=>{if(rnd()<.5){const n=R(5,12);
    return frQ(`$\\left(1-\\dfrac12\\right)\\left(1-\\dfrac13\\right)\\times\\cdots\\times\\left(1-\\dfrac{1}{${n}}\\right)$ est égal à :`,F(1,n),[F(n-1,n),F(1,n-1),F(1,2)],`Chaque facteur vaut $\\dfrac{k-1}{k}$ : $\\dfrac12\\times\\dfrac23\\times\\dfrac34\\times\\cdots$ Tout se simplifie en cascade et il reste $\\dfrac{1}{${n}}$.`);}
  const n=R(4,10);
  return frQ(`$\\dfrac{1}{1\\times2}+\\dfrac{1}{2\\times3}+\\cdots+\\dfrac{1}{${n}\\times${n+1}}$ est égal à :`,F(n,n+1),[F(1,n+1),F(n-1,n),F(n+1,n+2)],`$\\dfrac{1}{k(k+1)}=\\dfrac1k-\\dfrac{1}{k+1}$ : les termes s'annulent deux à deux et il reste $1-\\dfrac{1}{${n+1}}=\\dfrac{${n}}{${n+1}}$.`);}
];

/* ================= 2. Puissances et racines ================= */
GEN.pow=[
()=>{const t=R(1,3);
  if(t===1){const a=R(3,12);return numQ(`$${a}^2$ est égal à :`,a*a,[2*a,a+2,a*(a-1)],`$${a}^2=${a}\\times${a}=${a*a}$, et non $${a}\\times2$.`,{chk:'eq'});}
  if(t===2){const n=R(3,6);return numQ(`$2^${n}$ est égal à :`,Math.pow(2,n),[2*n,n*n,Math.pow(2,n-1)],`$2^${n}$ est le produit de ${n} facteurs égaux à 2, soit $${Math.pow(2,n)}$.`,{chk:'eq'});}
  const n=R(2,6);return numQ(`$10^${n}$ est égal à :`,Math.pow(10,n),[10*n,Math.pow(10,n-1),Math.pow(10,n+1)],`$10^${n}$ s'écrit avec un 1 suivi de ${n} zéros.`,{chk:'eq'});},
()=>{if(rnd()<.4){const a=R(2,9);return numQ(`$(-${a})^2$ est égal à :`,a*a,[-a*a,-2*a,2*a],`Un carré est toujours positif : $(-${a})\\times(-${a})=${a*a}$.`,{chk:'eq'});}
  const n=R(4,15);return numQ(`$\\sqrt{${n*n}}$ est égal à :`,n,[n*n/2,n+1,n-1],`$${n}^2=${n*n}$, donc $\\sqrt{${n*n}}=${n}$.`,{chk:'eq'});},
()=>{const a=P([2,3,5,10]);let p,q;do{p=R(2,6);q=R(2,6);}while(p===q||p*q===p+q||p*q===2*(p+q));
  return Q(`$${a}^{${p}}\\times${a}^{${q}}$ est égal à :`,`$${a}^{${p+q}}$`,[`$${a}^{${p*q}}$`,`$${a*a}^{${p+q}}$`,`$${a*a}^{${p*q}}$`],`Quand on multiplie deux puissances d'un même nombre, on ajoute les exposants : $${p}+${q}=${p+q}$.`,'eq');},
()=>{const a=P([2,3,5,7,10]);let p,q;do{p=R(2,4);q=R(3,5);}while(2*p*q===Math.pow(p,q));
  return Q(`$\\left(${a}^{${p}}\\right)^{${q}}$ est égal à :`,`$${a}^{${p*q}}$`,[`$${a}^{${p+q}}$`,`$${a}^{${Math.pow(p,q)}}$`,`$${a*a}^{${p*q}}$`],`Puissance d'une puissance : on multiplie les exposants, $${p}\\times${q}=${p*q}$.`,'eq');},
()=>{const d1=R(1,9),d2=R(1,9),e=P([-5,-4,-3,-2,3,4,5,6]);
  const s=e>0?grp(''+d1+d2+'0'.repeat(e-1)):'0{,}'+'0'.repeat(-e-1)+d1+d2,man=d1+'{,}'+d2;
  return Q(`L'écriture scientifique de $${s}$ est :`,`$${man}\\times10^{${e}}$`,[`$${man}\\times10^{${-e}}$`,`$${d1}${d2}\\times10^{${e-1}}$`,`$${man}\\times10^{${e+1}}$`],`Une écriture scientifique est de la forme $a\\times10^n$ avec $1\\leq a<10$. Ici $a=${man}$ et la virgule se déplace de ${Math.abs(e)} rangs, vers la ${e>0?'gauche':'droite'}.`);},
()=>{let k,mm;do{k=R(2,6);mm=P([2,3,5,6,7]);}while(k===mm);const n=k*k*mm;
  return Q(`$\\sqrt{${n}}$ est égal à :`,`$${k}\\sqrt{${mm}}$`,[`$${mm}\\sqrt{${k}}$`,`$${k*k}\\sqrt{${mm}}$`,`$${k}\\sqrt{${mm*k}}$`],`$${n}=${k*k}\\times${mm}$ et $\\sqrt{${k*k}}=${k}$, donc $\\sqrt{${n}}=${k}\\sqrt{${mm}}$.`,'eq');},
()=>{const a=P([2,3,5,10]);let p,q,r,g;do{p=R(2,7);q=-R(1,5);r=NZ(-4,6);g=p+q-r;}while(g===0||g===1);const E=x=>`$${a}^{${x}}$`;
  return Q(`$\\dfrac{${a}^{${p}}\\times${a}^{${q}}}{${a}^{${r}}}$ est égal à :`,E(g),[E(p+q+r),E(p*q-r),E(p-q-r),E(-g),E(g+1)],`Au numérateur, on ajoute les exposants : $${p}+(${q})=${p+q}$. Puis on soustrait celui du dénominateur : $${p+q}-${par(r)}=${g}$.`,'eq');},
()=>{const mm=P([2,3,5]);let k1,k2,a,b,s,c;do{k1=R(2,5);k2=R(2,5);a=R(1,3);b=R(1,4);s=P([1,-1]);c=a*k1+s*b*k2;}while(k1===k2||c===0);
  const n1=k1*k1*mm,n2=k2*k2*mm,rt='\\sqrt{'+mm+'}',w=x=>'$'+x+'$';
  const q=mono(a,'\\sqrt{'+n1+'}')+(s>0?'+':'-')+mono(b,'\\sqrt{'+n2+'}');
  const bads=[s>0?mono(a+b,'\\sqrt{'+(n1+n2)+'}'):'',mono(a*k1*k1+s*b*k2*k2,rt),mono(a*k1-s*b*k2,rt),mono(c+1,rt),mono(c-1,rt)].filter(x=>x).map(w);
  return Q(`$${q}$ est égal à :`,w(mono(c,rt)),bads,`On simplifie chaque racine : $\\sqrt{${n1}}=${k1}${rt}$ et $\\sqrt{${n2}}=${k2}${rt}$. On obtient $${a*k1}${rt}${s>0?'+':'-'}${b*k2}${rt}=${mono(c,rt)}$.`,'eq');},
()=>{const a=R(2,6),b=P([2,3,5,7]),s=P(['+','-']),r='\\sqrt{'+b+'}';
  return Q(`$\\left(${a}${s}${r}\\right)^2$ est égal à :`,`$${a*a+b}${s}${2*a}${r}$`,[`$${a*a+b}$`,`$${a*a+b}${s}${a}${r}$`,`$${a*a+b*b}${s}${2*a}${r}$`],`Identité remarquable : $${a}^2${s}2\\times${a}\\times${r}+\\left(${r}\\right)^2=${a*a}${s}${2*a}${r}+${b}$.`,'eq');},
()=>{let a,b,c;do{a=R(2,6);b=P([2,3,5,6,7]);c=a*a-b;}while(c<2);const s=P(['-','+']),o=s==='-'?'+':'-',r='\\sqrt{'+b+'}';
  return Q(`$\\dfrac{${c}}{${a}${s}${r}}$ est égal à :`,`$${a}${o}${r}$`,[`$${a}${s}${r}$`,`$\\dfrac{${a}${o}${r}}{${c}}$`,`$${c}\\left(${a}${o}${r}\\right)$`],`On multiplie en haut et en bas par la quantité conjuguée $${a}${o}${r}$ : le dénominateur devient $${a}^2-${b}=${c}$, qui se simplifie avec le numérateur.`,'eq');}
];

/* ================= 3. Calcul littéral ================= */
GEN.alg=[
()=>{let a,b,s,c;do{a=R(2,9);b=R(2,9);s=P([1,-1]);c=a+s*b;}while(c===0);const e=a+'x'+(s>0?'+':'-')+b+'x';
  return Q(`$${e}$ est égal à :`,`$${mono(c,'x')}$`,[`$${mono(c,'x^2')}$`,`$${mono(a*b,'x')}$`,`$${c}$`,`$${mono(c+1,'x')||'0'}$`],`On compte les $x$ : $${a}${s>0?'+':'-'}${b}=${c}$, donc $${e}=${mono(c,'x')}$.`,'eq');},
()=>{const a=R(2,6),b=NZ(-9,9),k=NZ(-4,5);
  return numQ(`Pour $x=${k}$, l'expression $${lin(a,b)}$ vaut :`,a*k+b,[a+k+b,a*k-b,k>0?10*a+k+b:a-k+b],`On remplace $x$ par $${k}$ : $${a}\\times${par(k)}${sg(b)}=${a*k+b}$.`);},
()=>{const a=R(2,9),b=NZ(-9,9);
  return Q(`$${a}(${lin(1,b)})$ est égal à :`,`$${lin(a,a*b)}$`,[`$${lin(a,b)}$`,`$${lin(1,a*b)}$`,`$${lin(a,a+b)}$`,`$${lin(a,-a*b)}$`],`On distribue $${a}$ aux deux termes : $${a}\\times x$ et $${a}\\times${par(b)}=${a*b}$.`,'eq');},
()=>{let a,b;do{a=NZ(-7,7);b=NZ(-7,7);}while(a+b===0||a*b===a+b);const w=(p,q,r)=>'$'+poly(p,q,r)+'$';
  return Q(`$(${lin(1,a)})(${lin(1,b)})$ est égal à :`,w(1,a+b,a*b),[w(1,0,a*b),w(1,a+b,a+b),w(1,a*b,a+b),w(1,a+b,-a*b)],`Double distributivité : $x^2${st(b,'x')}${st(a,'x')}${sg(a*b)}$, soit $${poly(1,a+b,a*b)}$.`,'eq');},
()=>{const b=R(2,9),s=P([1,-1]),w=(p,q,r)=>'$'+poly(p,q,r)+'$';
  return Q(`$(${lin(1,s*b)})^2$ est égal à :`,w(1,2*s*b,b*b),[w(1,0,b*b),w(1,s*b,b*b),s<0?w(1,-2*b,-b*b):w(1,2*b,2*b),w(1,2*s*b,b)],`Identité remarquable $(a${s>0?'+':'-'}b)^2=a^2${s>0?'+':'-'}2ab+b^2$ : le double produit vaut $2\\times x\\times${b}=${2*b}x$.`,'eq');},
()=>{const a=R(1,5),b=R(2,9);
  return Q(`Factoriser $${poly(a*a,0,-b*b)}$ donne :`,`$(${lin(a,-b)})(${lin(a,b)})$`,[`$(${lin(a,-b)})^2$`,`$(${lin(a,b)})^2$`,`$(${lin(a,-b*b)})(${lin(a,1)})$`],`C'est une différence de deux carrés : $${a===1?'x^2':'('+a+'x)^2'}-${b}^2$, de la forme $A^2-B^2=(A-B)(A+B)$.`,'eq');},
()=>{let a,c,b,d;do{a=R(2,4);c=R(2,4);b=NZ(-5,5);d=NZ(-5,5);}while(a*d+b*c===0);const w=(p,q,r)=>'$'+poly(p,q,r)+'$';
  return Q(`$(${lin(a,b)})(${lin(c,d)})$ est égal à :`,w(a*c,a*d+b*c,b*d),[w(a*c,0,b*d),w(a*c,a*d+b*c,b+d),w(a*c,a*c+b*d,b*d),w(a+c,a*d+b*c,b*d),w(a*c,a*d-b*c,b*d)],`Double distributivité : $${a*c}x^2${sg(a*d)}x${sg(b*c)}x${sg(b*d)}$, soit $${poly(a*c,a*d+b*c,b*d)}$.`,'eq');},
()=>{let a,b,c,d,e;do{a=NZ(-5,5);b=R(2,6);d=R(1,5);c=NZ(-6,6);e=NZ(-6,6);}while(b===d||c===e||c+e===0);const f='('+lin(1,a)+')';
  return Q(`Factoriser $${f}(${lin(b,c)})-${f}(${lin(d,e)})$ donne :`,`$${f}(${lin(b-d,c-e)})$`,[`$${f}(${lin(b-d,c+e)})$`,`$${f}(${lin(b+d,c+e)})$`,`$${f}^2(${lin(b-d,c-e)})$`],`Le facteur commun est $${f}$. Dans l'autre parenthèse : $(${lin(b,c)})-(${lin(d,e)})=${lin(b-d,c-e)}$. Le signe moins s'applique aux deux termes.`,'eq');},
()=>{let a,c,b,d;do{a=R(2,5);c=R(1,4);b=NZ(-6,6);d=NZ(-6,6);}while(a<=c||b===d||b===-d);
  return Q(`Factoriser $(${lin(a,b)})^2-(${lin(c,d)})^2$ donne :`,`$(${lin(a-c,b-d)})(${lin(a+c,b+d)})$`,[`$(${lin(a-c,b+d)})(${lin(a+c,b-d)})$`,`$(${lin(a-c,b-d)})^2$`,`$(${lin(a-c,b-d)})(${lin(a+c,b-d)})$`],`$A^2-B^2=(A-B)(A+B)$ avec $A=${lin(a,b)}$ et $B=${lin(c,d)}$. $A-B=${lin(a-c,b-d)}$ et $A+B=${lin(a+c,b+d)}$.`,'eq');},
()=>{if(rnd()<.6){let s,p;do{s=R(3,12)*P([1,-1]);p=NZ(-10,15);}while(s*s-4*p<0);
    return numQ(`Si $a+b=${s}$ et $ab=${p}$, alors $a^2+b^2$ vaut :`,s*s-2*p,[s*s,s*s+2*p,s*s-p],`$(a+b)^2=a^2+2ab+b^2$, donc $a^2+b^2=(a+b)^2-2ab=${s*s}-${par(2*p)}=${s*s-2*p}$.`);}
  const k=R(3,9);
  return numQ(`Si $x+\\dfrac1x=${k}$, alors $x^2+\\dfrac{1}{x^2}$ vaut :`,k*k-2,[k*k,k*k+2,2*k],`On élève au carré : $\\left(x+\\dfrac1x\\right)^2=x^2+2+\\dfrac{1}{x^2}$. Donc $x^2+\\dfrac{1}{x^2}=${k}^2-2=${k*k-2}$.`);}
];

/* ================= 4. Équations, inéquations ================= */
GEN.eq=[
()=>{const a=NZ(-9,9),b=R(-9,12);
  return numQ(`La solution de l'équation $${lin(1,a)}=${b}$ est :`,b-a,[b+a,a-b,-(b+a)],`On ${a>0?'retranche':'ajoute'} $${Math.abs(a)}$ des deux côtés : $x=${b}${sg(-a)}=${b-a}$.`,{chk:'sol'});},
()=>{const a=P([2,3,4,5,6,7,8,9,-2,-3,-4,-5]),x0=NZ(-9,9);
  return numQ(`La solution de l'équation $${a}x=${a*x0}$ est :`,x0,[a*x0-a,a*a*x0,-x0],`On divise les deux côtés par $${a}$ : $x=\\dfrac{${a*x0}}{${a}}=${x0}$.`,{chk:'sol'});},
()=>{const a=R(2,6),x0=NZ(-6,8),b=NZ(-9,9),c=a*x0+b;
  return frQ(`La solution de l'équation $${lin(a,b)}=${c}$ est :`,I(x0),[F(c+b,a),I((c-b)*a),I(c-b-a)],`$${a}x=${c}${sg(-b)}=${c-b}$, puis $x=\\dfrac{${c-b}}{${a}}=${x0}$.`,'sol');},
()=>{let a,c;do{a=R(2,8);c=R(1,7);}while(a===c);const x0=NZ(-6,6),b=NZ(-9,9),d=(a-c)*x0+b;
  return frQ(`La solution de l'équation $${lin(a,b)}=${lin(c,d)}$ est :`,I(x0),[F(d+b,a-c),F(d-b,a+c),I(-x0)],`On regroupe les $x$ à gauche et les nombres à droite : $${mono(a-c,'x')}=${d-b}$, donc $x=${x0}$.`,'sol');},
()=>{let a,c;do{a=R(2,5);c=NZ(-4,6);}while(a===c);const b=NZ(-5,5),d=NZ(-9,9),g=F(d-a*b,a-c);
  return frQ(`La solution de l'équation $${a}(${lin(1,b)})=${lin(c,d)}$ est :`,g,[F(d-b,a-c),F(d+a*b,a-c),F(d-a*b,a+c)],`On développe : $${lin(a,a*b)}=${lin(c,d)}$. Puis $${mono(a-c,'x')}=${d-a*b}$, donc $x=${fl(g)}$.`,'sol');},
()=>{const a=-R(2,6),k=NZ(-6,6),b=NZ(-9,9),c=a*k+b,rel=P(['<','>','\\leq','\\geq']),fp={'<':'>','>':'<','\\leq':'\\geq','\\geq':'\\leq'}[rel];
  return Q(`L'inéquation $${lin(a,b)}${rel}${c}$ a pour solutions les réels $x$ tels que :`,`$x${fp}${k}$`,[`$x${rel}${k}$`,`$x${fp}${-k}$`,`$x${rel}${-k}$`],`$${a}x${rel}${c-b}$. On divise par $${a}$, qui est négatif : le sens de l'inégalité change. D'où $x${fp}${k}$.`);},
()=>{let a,c,b,d,r1,r2;do{a=R(2,5);c=R(2,5);b=NZ(-9,9);d=NZ(-9,9);r1=F(-b,a);r2=F(-d,c);}while(r1.n*r2.d===r2.n*r1.d);
  return Q(`Les solutions de l'équation $(${lin(a,b)})(${lin(c,d)})=0$ sont :`,setF([r1,r2]),[setF([F(b,a),F(d,c)]),setF([F(-b,a),F(d,c)]),setF([I(-b),I(-d)]),setF([F(b,a),F(-d,c)])],`Un produit est nul si l'un de ses facteurs est nul : $${lin(a,b)}=0$ donne $x=${fl(r1)}$, et $${lin(c,d)}=0$ donne $x=${fl(r2)}$.`);},
()=>{const a=NZ(-7,7),b=R(2,9);
  return Q(`Les solutions de l'équation $(${lin(1,a)})^2=${b*b}$ sont :`,setF([I(-a-b),I(-a+b)]),[setF([I(-a+b)]),setF([I(a-b),I(a+b)]),setF([I(b*b-a)]),setF([I(-a-b*b),I(-a+b*b)])],`Deux nombres ont pour carré $${b*b}$ : $${b}$ et $-${b}$. Donc $${lin(1,a)}=${b}$ ou $${lin(1,a)}=-${b}$, soit $x=${-a+b}$ ou $x=${-a-b}$.`);},
()=>{let a,b;do{a=NZ(-8,7);b=NZ(-7,8);}while(a>=b);const rel=P(['<','\\leq','>','\\geq']),v=ivs(a,b),key={'<':'inO','\\leq':'inC','>':'outO','\\geq':'outC'}[rel];
  return Q(`L'ensemble des solutions de $(${lin(1,-a)})(${lin(1,-b)})${rel}0$ est :`,v[key],['inO','inC','outO','outC'].filter(k=>k!==key).map(k=>v[k]),`Le produit s'annule en $${a}$ et en $${b}$. Un tableau de signes montre qu'il est négatif entre ces deux valeurs et positif à l'extérieur. L'inégalité est ${rel.length>1?'large : les bornes sont incluses':'stricte : les bornes sont exclues'}.`);},
()=>{let a,b;do{a=NZ(-7,7);b=NZ(-7,7);}while(a===b);const ge=rnd()<.5,lo=Math.min(a,b),hi=Math.max(a,b);
  const mk=(inside,cl)=>inside?'$'+(cl(lo)?'[':']')+lo+'\\,;'+hi+(cl(hi)?']':'[')+'$':'$]-\\infty\\,;'+lo+(cl(lo)?']':'[')+'\\,\\cup\\,'+(cl(hi)?'[':']')+hi+'\\,;+\\infty[$';
  const ok=x=>x===a,sw=x=>x===b,all=()=>true;
  return Q(`L'ensemble des solutions de $\\dfrac{${lin(1,-a)}}{${lin(1,-b)}}${ge?'\\geq':'\\leq'}0$ est :`,mk(!ge,ok),ge?[mk(false,all),mk(true,ok),mk(false,sw)]:[mk(true,all),mk(false,ok),mk(true,sw)],`Le quotient s'annule en $${a}$ (valeur incluse) et n'existe pas en $${b}$ (valeur interdite, toujours exclue). Il est négatif entre ces deux valeurs et positif à l'extérieur.`);}
];

/* ================= 5. Pourcentages ================= */
GEN.pct=[
()=>{const p=P([10,20,25,50]),N=P([40,60,80,120,200,240,360,480,600]),g=N*p/100;
  return numQ(`$${p}\\,\\%$ de $${N}$, c'est :`,g,[N-p,g/10,g*2,g/2],`$${p}\\,\\%$, c'est ${({10:'un dixième',20:'un cinquième',25:'un quart',50:'la moitié'})[p]} : $${N}\\div${100/p}=${g}$.`);},
()=>{const T=P([20,25,40,50,200]),st={20:5,25:4,40:5,50:2,200:1}[T],p=st*R(1,Math.floor(95/st)),c=T*p/100;
  return numQ(`Dans un groupe de $${T}$ personnes, $${c}$ portent des lunettes. Cela représente :`,p,[c,100-p,T-c,p/2],`Proportion : $\\dfrac{${c}}{${T}}=${num(p/100)}$, soit $${p}\\,\\%$.`,{fmt:pcu});},
()=>{const p=P([5,8,10,12,15,20,25,30,40,50,75]),up=rnd()<.5;
  if(up)return numQ(`Augmenter une quantité de $${p}\\,\\%$ revient à la multiplier par :`,1+p/100,[p/100,p,p<10?1+p/10:1+p/1000],`Augmenter de $${p}\\,\\%$, c'est multiplier par $1+\\dfrac{${p}}{100}=${num(1+p/100)}$.`,{step:.1});
  return numQ(`Diminuer une quantité de $${p}\\,\\%$ revient à la multiplier par :`,1-p/100,[p/100,1+p/100,1-p/1000],`Diminuer de $${p}\\,\\%$, c'est multiplier par $1-\\dfrac{${p}}{100}=${num(1-p/100)}$.`,{step:.1});},
()=>{const N=P([40,60,80,120,160,200,240,300,400]),p=P([5,10,15,20,25,30,50]),up=rnd()<.5,s=up?1:-1,g=N*(100+s*p)/100;
  return numQ(`Un article coûte $${N}$\u00a0€. Son prix ${up?'augmente':'baisse'} de $${p}\\,\\%$. Le nouveau prix est :`,g,[N+s*p,N*p/100,N*(100-s*p)/100],`${up?'Hausse':'Baisse'} : $${N}\\times\\dfrac{${p}}{100}=${num(N*p/100)}$\u00a0€. Nouveau prix : $${N}${up?'+':'-'}${num(N*p/100)}=${num(g)}$\u00a0€.`,{fmt:eur,step:5});},
()=>{let a,p,b;do{a=P([40,50,80,120,150,200,250,400]);p=P([-50,-40,-25,-20,-10,10,20,25,30,50,60]);b=a*(100+p)/100;}while(b%1!==0);
  const alt=(b-a)/b*100;
  return numQ(`Une valeur passe de $${a}$ à $${b}$. Son taux d'évolution est :`,p,[b-a,b/a*100,alt%1===0?alt:null,-p],`Taux $=\\dfrac{\\text{arrivée}-\\text{départ}}{\\text{départ}}=\\dfrac{${b}-${a}}{${a}}=${num(p/100)}$, soit $${p>0?'+':''}${p}\\,\\%$. On divise toujours par la valeur de départ.`,{fmt:pc,step:5});},
()=>{const L=[-50,-40,-30,-20,-10,10,20,30,40,50],a=P(L),b=P(L),g=a+b+a*b/100,w=x=>(x>0?'augmente':'baisse')+' de $'+Math.abs(x)+'\\,\\%$';
  return numQ(`Un prix ${w(a)}, puis ${w(b)}. Au total, il a évolué de :`,g,[a+b,a+b-a*b/100,a*b/100],`On multiplie les coefficients : $${num(1+a/100)}\\times${num(1+b/100)}=${num((100+a)*(100+b)/10000)}$, soit $${g>0?'+':''}${num(g)}\\,\\%$. Les taux ne s'additionnent pas.`,{fmt:pc,step:1});},
()=>{const c=P([[25,-20],[100,-50],[60,-37.5],[300,-75],[150,-60],[-20,25],[-50,100],[-60,150],[-75,300]]),p=c[0],g=c[1];
  return numQ(`Après une ${p>0?'hausse':'baisse'} de $${Math.abs(p)}\\,\\%$, quelle évolution ramène à la valeur de départ ?`,g,[-p,g/2,g*2,-p/2],`La ${p>0?'hausse':'baisse'} multiplie par $${num(1+p/100)}$. Pour revenir, on multiplie par l'inverse : $\\dfrac{1}{${num(1+p/100)}}=${num(1+g/100)}$, soit $${g>0?'+':''}${num(g)}\\,\\%$.`,{fmt:pc,step:5});},
()=>{const A=P([40,60,80,120,160,200,240,400]),p=P([-50,-25,-20,-10,10,20,25,50]),B=A*(100+p)/100;
  return numQ(`Après une ${p>0?'hausse':'baisse'} de $${Math.abs(p)}\\,\\%$, un article coûte $${num(B)}$\u00a0€. Quel était son prix avant ?`,A,[B*(100-p)/100,B-p,B+p],`Le prix a été multiplié par $${num(1+p/100)}$. On divise pour revenir en arrière : $${num(B)}\\div${num(1+p/100)}=${A}$\u00a0€.`,{fmt:eur,step:5});},
()=>{const c=P([[10,2],[10,3],[20,2],[20,3],[50,2],[-10,2],[-20,2],[-50,2],[-10,3],[-20,3],[30,2],[-30,2],[40,2]]),p=c[0],n=c[1];
  const g=Math.round((Math.pow(100+p,n)/Math.pow(100,n-1)-100)*1000)/1000;
  return numQ(`Une population ${p>0?'augmente':'diminue'} de $${Math.abs(p)}\\,\\%$ par an pendant ${n} ans. Au total, elle a évolué de :`,g,[n*p,2*n*p-g,n===3?n*p+p*p/100:n*p+p*p/200],`Chaque année, on multiplie par $${num(1+p/100)}$. En ${n} ans : $${num(1+p/100)}^${n}=${num(1+g/100)}$, soit $${g>0?'+':''}${num(g)}\\,\\%$ et non $${n}\\times${par(p)}\\,\\%$.`,{fmt:pc,step:1});},
()=>{const t=P([10,20,30,40,50,60]),p=t*t/100;
  return numQ(`Un prix augmente de $t\\,\\%$ puis baisse de $t\\,\\%$. Au final, il a baissé de $${p}\\,\\%$. Que vaut $t$ ?`,t,[p,p/2,2*p,t/2,2*t],`$\\left(1+\\dfrac{t}{100}\\right)\\left(1-\\dfrac{t}{100}\\right)=1-\\dfrac{t^2}{10\\,000}$. La baisse vaut donc $\\dfrac{t^2}{100}\\,\\%$ : $t^2=${p*100}$ et $t=${t}$.`);}
];

/* ================= 6. Fonctions ================= */
GEN.fun=[
()=>{const a=R(2,5),b=NZ(-6,6),k=R(1,5);
  return numQ(`Soit $f(x)=${lin(a,b)}$. Alors $f(${k})$ vaut :`,a*k+b,[a+k+b,a*k-b,a*k],`On remplace $x$ par $${k}$ : $${a}\\times${k}${sg(b)}=${a*k+b}$.`);},
()=>{const c=NZ(-5,5),k=-R(2,6);
  return numQ(`Soit $f(x)=x^2${sg(c)}$. Alors $f(${k})$ vaut :`,k*k+c,[-k*k+c,2*k+c,k*k-c],`$(${k})^2=${k*k}$ : le carré d'un nombre négatif est positif. Donc $f(${k})=${k*k}${sg(c)}=${k*k+c}$.`);},
()=>{const a=R(2,5),x0=NZ(-5,6),b=NZ(-6,6),y=a*x0+b;
  return frQ(`Soit $f(x)=${lin(a,b)}$. L'antécédent de $${y}$ par $f$ est :`,I(x0),[I(a*y+b),F(y+b,a),I(y-b)],`Chercher l'antécédent, c'est résoudre $${lin(a,b)}=${y}$ : $${a}x=${y-b}$, donc $x=${x0}$.`);},
()=>{const x1=R(-3,2),dx=R(1,4),a=NZ(-4,5),b=R(-5,5),x2=x1+dx,y1=a*x1+b,y2=a*x2+b;
  return frQ(`$f$ est une fonction affine telle que $f(${x1})=${y1}$ et $f(${x2})=${y2}$. Son coefficient directeur est :`,I(a),[F(dx,y2-y1),I(y2-y1),I(-a),F(y2+y1,x2+x1)],`$a=\\dfrac{f(${x2})-f(${x1})}{${x2}-${par(x1)}}=\\dfrac{${y2-y1}}{${dx}}=${a}$.`);},
()=>{let x1,a,b;do{x1=NZ(-3,3);a=NZ(-4,5);b=NZ(-6,6);}while(a===b);const dx=R(1,3),x2=x1+dx,y1=a*x1+b,y2=a*x2+b,w=(p,q)=>'$f(x)='+lin(p,q)+'$';
  return Q(`$f$ est affine, avec $f(${x1})=${y1}$ et $f(${x2})=${y2}$. Alors :`,w(a,b),[w(a,y1),w(-a,b),w(b,a),w(a,-b),w(a,b+1)],`Coefficient directeur : $\\dfrac{${y2}-${par(y1)}}{${x2}-${par(x1)}}=${a}$. Puis $f(${x1})=${y1}$ donne $b=${y1}-${par(a)}\\times${par(x1)}=${b}$.`);},
()=>{const t=R(1,6);let u,v,A,gt,why;
  if(t===1){do{u=-R(11,69)/10;v=-R(11,69)/10;}while(u>=v);A=x=>'('+num(x)+')^2';gt=true;why='La fonction carré est décroissante sur $]-\\infty\\,;0]$ : elle inverse l\'ordre des nombres négatifs.';}
  else if(t===2){do{u=R(2,9);v=R(2,9);}while(u>=v);A=x=>'\\dfrac{1}{'+x+'}';gt=true;why='La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : elle inverse l\'ordre des nombres positifs.';}
  else if(t===3){do{u=-R(2,9);v=-R(2,9);}while(u>=v);A=x=>'\\dfrac{1}{'+x+'}';gt=true;why='La fonction inverse est décroissante sur $]-\\infty\\,;0[$ : elle inverse aussi l\'ordre des nombres négatifs.';}
  else if(t===4){do{u=R(11,69)/10;v=R(11,69)/10;}while(u>=v);A=x=>num(x)+'^2';gt=false;why='La fonction carré est croissante sur $[0\\,;+\\infty[$ : elle conserve l\'ordre des nombres positifs.';}
  else if(t===5){u=-R(11,49)/10;v=R(1,49)/10*P([1,-1]);if(u>=v){const w=u;u=v;v=w;}if(u===v)v=u+1;A=x=>'('+num(x)+')^3';gt=false;why='La fonction cube est croissante sur $\\mathbb{R}$ : elle conserve toujours l\'ordre.';}
  else{do{u=R(2,40);v=R(2,40);}while(u>=v);A=x=>'\\sqrt{'+x+'}';gt=false;why='La fonction racine carrée est croissante sur $[0\\,;+\\infty[$ : elle conserve l\'ordre.';}
  const sw=rnd()<.5,x=sw?v:u,y=sw?u:v,first=sw?!gt:gt;
  const ch=[`$${A(x)}>${A(y)}$`,`$${A(x)}<${A(y)}$`,`$${A(x)}=${A(y)}$`,'On ne peut pas le savoir sans calculatrice'],g=first?0:1;
  return Q(`Sans calculatrice, compare $${A(x)}$ et $${A(y)}$.`,ch[g],ch.filter((_,i)=>i!==g),why+` Comme $${num(u)}<${num(v)}$, on a ${ch[g]}.`);},
()=>{let h,k;do{h=NZ(-6,6);k=NZ(-9,9);}while(h===k||h===-k);const up=rnd()<.6,w=(val,at)=>'$'+val+'$, atteint en $x='+at+'$';
  const f=(up?'':'-')+'('+lin(1,-h)+')^2'+sg(k);
  return Q(`Le ${up?'minimum':'maximum'} de $f(x)=${f}$ est :`,w(k,h),[w(k,-h),w(h,k),w(-k,h),w(-k,-h)],`Un carré est toujours positif ou nul : $(${lin(1,-h)})^2\\geq0$, et il vaut 0 quand $x=${h}$. ${up?'Le plus petit':'Le plus grand'} résultat possible est donc $${k}$, obtenu pour $x=${h}$.`);},
()=>{let x0,y0,a,c;do{x0=NZ(-4,4);y0=NZ(-6,6);a=NZ(-3,4);c=NZ(-3,4);}while(a===c||x0===y0||y0===a*x0||y0===c*x0);const b=y0-a*x0,d=y0-c*x0,w=(x,y)=>pt(x,y);
  return Q(`Les courbes de $f(x)=${lin(a,b)}$ et $g(x)=${lin(c,d)}$ se coupent au point :`,w(x0,y0),[w(y0,x0),w(-x0,y0),w(x0,-y0),w(x0,a*x0-b)],`On résout $f(x)=g(x)$ : $${lin(a,b)}=${lin(c,d)}$ donne $x=${x0}$. Puis $f(${x0})=${y0}$.`);},
()=>{const a=P([1,2,3,-1,-2]),k=NZ(-6,6),c=NZ(-9,9);
  return Q(`Les antécédents de $${c}$ par $f(x)=${poly(a,-a*k,c)}$ sont :`,setF([I(0),I(k)]),[setF([I(k)]),setF([I(0),I(-k)]),setF([I(-k),I(k)]),setF([I(0),I(c)])],`$f(x)=${c}$ équivaut à $${poly(a,-a*k,0)}=0$. On factorise : $${mono(a,'x')}(${lin(1,-k)})=0$, donc $x=0$ ou $x=${k}$.`);},
()=>{let c,a,k,x0,b;do{c=NZ(-4,4);a=NZ(-3,4);k=NZ(-4,5);x0=NZ(-6,6);b=k*(x0-c)-a*x0;}while(k===a||x0===c||a*c+b===0||k===c);
  return frQ(`Soit $f(x)=\\dfrac{${lin(a,b)}}{${lin(1,-c)}}$. L'antécédent de $${k}$ par $f$ est :`,I(x0),[F(a*k+b,k-c),I(-x0),F(k*c-b,k-a),F(b-k*c,k+a)],`On résout $\\dfrac{${lin(a,b)}}{${lin(1,-c)}}=${k}$, soit $${lin(a,b)}=${mono(k,'('+lin(1,-c)+')')}$. On trouve $x=${x0}$, qui est bien différent de la valeur interdite $${c}$.`);}
];

/* ================= 7. Variations et signes ================= */
GEN.var=[
()=>{const a=NZ(-9,9),b=NZ(-9,9),f=rnd()<.5?lin(a,b):b+(a>0?'+':'')+mono(a,'x');
  const ch=['croissante sur $\\mathbb{R}$','décroissante sur $\\mathbb{R}$','constante sur $\\mathbb{R}$','croissante puis décroissante'],g=a>0?0:1;
  return Q(`La fonction affine $f(x)=${f}$ est :`,ch[g],ch.filter((_,i)=>i!==g),`Le coefficient de $x$ est $${a}$, ${a>0?'positif : la fonction est croissante':'négatif : la fonction est décroissante'}. Le nombre $${b}$ ne change rien au sens de variation.`);},
()=>{const a=-R(3,8),mx=R(-2,3),b=R(5,9);let M;do{M=NZ(-9,12);}while(M===a||M===mx||M===b);const up=rnd()<.5,w=up?'maximum':'minimum';
  const s=up?`croissante sur $[${a}\\,;${mx}]$ puis décroissante sur $[${mx}\\,;${b}]$`:`décroissante sur $[${a}\\,;${mx}]$ puis croissante sur $[${mx}\\,;${b}]$`;
  if(rnd()<.5)return numQ(`$f$ est ${s}, et $f(${mx})=${M}$. Le ${w} de $f$ sur $[${a}\\,;${b}]$ est :`,M,[mx,b,a],`Le ${w} est une valeur de $f$, pas une valeur de $x$. Il est atteint là où la variation change, en $x=${mx}$, et vaut $f(${mx})=${M}$.`);
  return numQ(`$f$ est ${s}, et $f(${mx})=${M}$. Le ${w} de $f$ est atteint pour $x$ égal à :`,mx,[M,a,b],`Le ${w} est atteint là où la variation change de sens, en $x=${mx}$. Le nombre $${M}$ est la valeur de ce ${w}.`);},
()=>{const a=R(2,6),k=NZ(-6,6),pos=rnd()<.5,g=pos?'>':'<',o=pos?'<':'>';
  return Q(`$${lin(a,-a*k)}$ est strictement ${pos?'positif':'négatif'} lorsque :`,`$x${g}${k}$`,[`$x${o}${k}$`,`$x${g}${-k}$`,`$x${o}${-k}$`],`$${lin(a,-a*k)}$ s'annule en $x=${k}$. Le coefficient $${a}$ est positif : l'expression est négative avant $${k}$ et positive après.`);},
()=>{const a=-R(2,6),k=NZ(-6,6),pos=rnd()<.5,g=pos?'<':'>',o=pos?'>':'<';
  return Q(`$${lin(a,-a*k)}$ est strictement ${pos?'positif':'négatif'} lorsque :`,`$x${g}${k}$`,[`$x${o}${k}$`,`$x${g}${-k}$`,`$x${o}${-k}$`],`$${lin(a,-a*k)}$ s'annule en $x=${k}$. Le coefficient $${a}$ est négatif : l'expression est positive avant $${k}$ et négative après.`);},
()=>{const a=-R(2,9),b=R(3,9);let u,v;do{u=R(a,b);v=R(a,b);}while(u>=v);const inc=rnd()<.5;
  const ch=[`$f(${u})>f(${v})$`,`$f(${u})<f(${v})$`,`$f(${u})=f(${v})$`,'On ne peut pas comparer'],g=inc?1:0;
  return Q(`$f$ est strictement ${inc?'croissante':'décroissante'} sur $[${a}\\,;${b}]$. Alors :`,ch[g],ch.filter((_,i)=>i!==g),`Une fonction ${inc?'croissante conserve':'décroissante inverse'} l'ordre. Comme $${u}<${v}$, on a ${ch[g]}.`);},
()=>{if(rnd()<.65){const a=NZ(-5,5),c=NZ(-9,9);
    const ch=[`décroissante puis croissante, de minimum $${c}$`,`croissante puis décroissante, de maximum $${c}$`,'croissante sur $\\mathbb{R}$','décroissante sur $\\mathbb{R}$'],g=a>0?0:1;
    return Q(`La fonction $f(x)=${poly(a,0,c)}$ est :`,ch[g],ch.filter((_,i)=>i!==g),`$x^2$ est décroissante puis croissante, avec un minimum en 0. ${a>0?'Multiplier par un nombre positif conserve ces variations':'Multiplier par un nombre négatif inverse ces variations'}, et ajouter $${c}$ décale seulement les valeurs.`);}
  const pool=[['La fonction carré est décroissante sur :','$]-\\infty\\,;0]$',['$[0\\,;+\\infty[$','$\\mathbb{R}$','aucun intervalle'],'La fonction carré est décroissante sur $]-\\infty\\,;0]$ puis croissante sur $[0\\,;+\\infty[$.'],
    ['Sur $]0\\,;+\\infty[$, la fonction inverse est :','décroissante',['croissante','constante','croissante puis décroissante'],'Plus un nombre positif est grand, plus son inverse est petit.'],
    ['Sur $]-\\infty\\,;0[$, la fonction inverse est :','décroissante',['croissante','constante','décroissante puis croissante'],'La fonction inverse est décroissante sur chacun des deux intervalles $]-\\infty\\,;0[$ et $]0\\,;+\\infty[$.'],
    ['Sur $\\mathbb{R}$, la fonction cube est :','croissante',['décroissante','décroissante puis croissante','croissante puis décroissante'],'Contrairement au carré, le cube conserve l\'ordre de tous les réels.'],
    ['Sur $[0\\,;+\\infty[$, la fonction racine carrée est :','croissante',['décroissante','constante','décroissante puis croissante'],'Plus un nombre positif est grand, plus sa racine carrée est grande.']];
  const p=P(pool);return Q(p[0],p[1],p[2],p[3]);},
()=>{const a=-R(4,8),mx=R(-1,2),b=R(5,9),dec=rnd()<.5,t=R(1,4);let u,v;
  if(t===1){do{u=R(a,mx);v=R(a,mx);}while(u>=v);}else if(t===2){do{u=R(mx,b);v=R(mx,b);}while(u>=v);}else{u=R(a,mx-1);v=R(mx+1,b);}
  const ch=[`$f(${u})>f(${v})$`,`$f(${u})<f(${v})$`,`$f(${u})=f(${v})$`,'On ne peut pas conclure'];
  const g=t>2?3:(((t===1)===dec)?0:1);
  const s=dec?`strictement décroissante sur $[${a}\\,;${mx}]$ et strictement croissante sur $[${mx}\\,;${b}]$`:`strictement croissante sur $[${a}\\,;${mx}]$ et strictement décroissante sur $[${mx}\\,;${b}]$`;
  return Q(`$f$ est ${s}. Que peut-on dire de $f(${u})$ et $f(${v})$ ?`,ch[g],ch.filter((_,i)=>i!==g),t>2?`$${u}$ et $${v}$ ne sont pas dans le même intervalle de variation : les variations seules ne permettent pas de comparer leurs images.`:`$${u}$ et $${v}$ sont tous deux dans $[${t===1?a:mx}\\,;${t===1?mx:b}]$, où $f$ est ${g===0?'décroissante : l\'ordre est inversé':'croissante : l\'ordre est conservé'}.`);},
()=>{if(rnd()<.7){let a,b;do{a=-R(1,6);b=R(1,7);}while(-a===b);const lo=Math.min(a*a,b*b),hi=Math.max(a*a,b*b),iv=(x,y)=>'$['+x+'\\,;'+y+']$';
    return Q(`Si $${a}\\leq x\\leq${b}$, alors $x^2$ appartient à :`,iv(0,hi),[iv(lo,hi),iv(-a*a,b*b),iv(0,lo),iv(a,b)],`L'intervalle contient 0, donc le plus petit carré possible est 0. Le plus grand est atteint à la borne la plus éloignée de 0 : $${hi}$.`);}
  let a,b;do{a=R(2,8);b=R(3,9);}while(a>=b);const iv=(x,y)=>'$\\left['+x+'\\,;'+y+'\\right]$';
  return Q(`Si $${a}\\leq x\\leq${b}$, alors $\\dfrac1x$ appartient à :`,iv(fr(1,b),fr(1,a)),[iv('-'+fr(1,a),'-'+fr(1,b)),iv(a,b),iv(-b,-a)],`La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : elle inverse l'ordre. La plus grande valeur de $x$ donne le plus petit inverse.`);},
()=>{let a,c,r1,r2;do{a=R(1,3);c=-R(1,3);r1=NZ(-6,6);r2=NZ(-6,6);}while(r1===r2);const b=-a*r1,d=-c*r2,lo=Math.min(r1,r2),hi=Math.max(r1,r2);
  const rel=P(['\\geq','>','\\leq','<']),v=ivs(lo,hi),key={'\\geq':'inC','>':'inO','\\leq':'outC','<':'outO'}[rel];
  return Q(`L'ensemble des solutions de $(${lin(a,b)})(${d}${mono(c,'x')})${rel}0$ est :`,v[key],['inO','inC','outO','outC'].filter(k=>k!==key).map(k=>v[k]),`Les facteurs s'annulent en $${r1}$ et en $${r2}$. Attention : dans $${d}${mono(c,'x')}$, le coefficient de $x$ est négatif. Le tableau de signes donne un produit positif entre $${lo}$ et $${hi}$, négatif à l'extérieur.`);},
()=>{let h,c;do{h=NZ(-5,5);c=NZ(-9,9);}while(c-h*h===c-h||c===0);const w=(val,at)=>'$'+val+'$, atteint en $x='+at+'$',mn=c-h*h;
  return Q(`Le minimum de $f(x)=${poly(1,-2*h,c)}$ est :`,w(mn,h),[w(c,0),w(mn,-h),w(c+h*h,h),w(c-h,h),w(c+h*h,-h)],`On reconnaît le début d'un carré : $${poly(1,-2*h,0)}=(${lin(1,-h)})^2-${h*h}$. Donc $f(x)=(${lin(1,-h)})^2${sg(mn)}$, de minimum $${mn}$ atteint en $x=${h}$.`);}
];

/* ================= 8. Repérage et droites ================= */
GEN.geo=[
()=>{const x1=R(-4,6),y1=R(-4,6),dx=2*R(1,4)*P([1,-1]),dy=2*R(1,4)*P([1,-1]),x2=x1+dx,y2=y1+dy;
  return vQ(`Le milieu du segment $[AB]$, avec $A(${x1}\\,;${y1})$ et $B(${x2}\\,;${y2})$, est le point :`,[(x1+x2)/2,(y1+y2)/2],[[x2-x1,y2-y1],[x1+x2,y1+y2],[(x2-x1)/2,(y2-y1)/2]],`On fait la moyenne des coordonnées : $\\dfrac{${x1}+${par(x2)}}{2}=${(x1+x2)/2}$ et $\\dfrac{${y1}+${par(y2)}}{2}=${(y1+y2)/2}$.`,pt);},
()=>{let a,b;do{a=NZ(-7,7);b=NZ(-7,7);}while(Math.abs(a)===Math.abs(b));const t=R(1,3);
  const k=[['à l\'origine du repère',[-a,-b],'Par rapport à l\'origine, les deux coordonnées changent de signe.'],['à l\'axe des abscisses',[a,-b],'Par rapport à l\'axe des abscisses, seule l\'ordonnée change de signe.'],['à l\'axe des ordonnées',[-a,b],'Par rapport à l\'axe des ordonnées, seule l\'abscisse change de signe.']][t-1];
  return vQ(`Le symétrique du point $A(${a}\\,;${b})$ par rapport ${k[0]} est le point :`,k[1],[[-a,-b],[a,-b],[-a,b],[b,a]],k[2],pt);},
()=>{const t=P([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]),dx=t[0]*P([1,-1]),dy=t[1]*P([1,-1]),x1=R(-5,5),y1=R(-5,5);
  return numQ(`La distance $AB$, avec $A(${x1}\\,;${y1})$ et $B(${x1+dx}\\,;${y1+dy})$, vaut :`,t[2],[t[0]+t[1],t[0]*t[0]+t[1]*t[1],Math.abs(t[0]-t[1])],`$AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}=\\sqrt{${t[0]}^2+${t[1]}^2}=\\sqrt{${t[2]*t[2]}}=${t[2]}$.`);},
()=>{const x1=R(-4,4),y1=R(-5,5),dx=NZ(-4,4),dy=NZ(-6,6),g=F(dy,dx);
  return frQ(`Le coefficient directeur de la droite $(AB)$, avec $A(${x1}\\,;${y1})$ et $B(${x1+dx}\\,;${y1+dy})$, est :`,g,[F(dx,dy),F(-dy,dx),I(dy),F(2*y1+dy,2*x1+dx)],`$\\dfrac{y_B-y_A}{x_B-x_A}=\\dfrac{${y1+dy}-${par(y1)}}{${x1+dx}-${par(x1)}}=${fl(g)}$. Les ordonnées sont au numérateur.`);},
()=>{const p=P([[1,2],[1,3],[2,3],[1,4],[2,5],[3,5],[1,5],[1,6],[2,7]]),sw=rnd()<.5,ax=sw?p[1]:p[0],ay=sw?p[0]:p[1],dx=ax*P([1,-1]),dy=ay*P([1,-1]),n=ax*ax+ay*ay,x1=R(-4,4),y1=R(-4,4);
  return Q(`La distance $AB$, avec $A(${x1}\\,;${y1})$ et $B(${x1+dx}\\,;${y1+dy})$, vaut :`,`$\\sqrt{${n}}$`,[`$${ax+ay}$`,`$${n}$`,`$\\sqrt{${Math.abs(ax*ax-ay*ay)}}$`,`$\\sqrt{${ax+ay}}$`],`$AB=\\sqrt{(${dx})^2+(${dy})^2}=\\sqrt{${ax*ax}+${ay*ay}}=\\sqrt{${n}}$. On n'oublie pas la racine, et on ajoute les carrés.`);},
()=>{let a,b,x0,y0;do{a=NZ(-4,4);b=NZ(-6,6);x0=NZ(-4,4);y0=R(-6,6);}while(y0===a*x0+b||y0-a*x0===y0);const w=(p,q)=>'$y='+lin(p,q)+'$';
  return Q(`La droite parallèle à la droite d'équation $y=${lin(a,b)}$ et passant par $P(${x0}\\,;${y0})$ a pour équation :`,w(a,y0-a*x0),[w(a,y0),w(a,y0+a*x0),w(-a,y0+a*x0),w(a,b)],`Deux droites parallèles ont le même coefficient directeur : $${a}$. On cherche $p$ tel que $${y0}=${a}\\times${par(x0)}+p$, soit $p=${y0-a*x0}$.`);},
()=>{let x0,y0,a,b,c,d;do{x0=NZ(-5,5);y0=NZ(-5,5);a=NZ(-3,3);b=NZ(-3,3);c=NZ(-3,3);d=NZ(-3,3);}while(a*d-b*c===0||x0===y0||x0===-y0);
  const e=a*x0+b*y0,f=c*x0+d*y0,row=(p,q,r)=>mono(p,'x')+(q>0?'+':'')+mono(q,'y')+'='+r;
  return vQ(`Le système $\\begin{cases}${row(a,b,e)}\\\\${row(c,d,f)}\\end{cases}$ a pour solution le couple $(x\\,;y)$ :`,[x0,y0],[[y0,x0],[-x0,y0],[x0,-y0],[-x0,-y0]],`On vérifie en remplaçant : $${a}\\times${par(x0)}${sg(b)}\\times${par(y0)}=${e}$ et $${c}\\times${par(x0)}${sg(d)}\\times${par(y0)}=${f}$. Pour le trouver, on procède par substitution ou par combinaison.`,pt);},
()=>{const x1=R(-4,4),y1=R(-5,5),q=P([1,2,3]),p=NZ(-4,4);let k1,k2;do{k1=NZ(-2,3);k2=NZ(-3,4);}while(k1===k2);
  const xb=x1+q*k1,yb=y1+p*k1,xc=x1+q*k2,g=y1+p*k2;
  return numQ(`Les points $A(${x1}\\,;${y1})$, $B(${xb}\\,;${yb})$ et $C(${xc}\\,;y)$ sont alignés. Que vaut $y$ ?`,g,[yb+(xc-xb),y1-p*k2,yb+p*k2],`Le coefficient directeur de $(AB)$ est $${fl(F(p,q))}$. De $A$ à $C$, l'abscisse varie de $${xc-x1}$, donc l'ordonnée varie de $${fl(F(p,q))}\\times${par(xc-x1)}=${p*k2}$ : $y=${y1}${sg(p*k2)}=${g}$.`);},
()=>{const d2=(U,W)=>(U[0]-W[0])*(U[0]-W[0])+(U[1]-W[1])*(U[1]-W[1]);
  const t=R(1,4),A=[R(-3,3),R(-3,3)];let B,C,ok=false,n=0;
  while(!ok&&n++<200){const p=NZ(-4,4),q=NZ(-4,4);
    if(t===1){const k=P([2,3,-2]);B=[A[0]+p,A[1]+q];C=[A[0]-k*q,A[1]+k*p];}
    else if(t===2){B=[A[0]+p,A[1]+q];C=rnd()<.5?[A[0]+p,A[1]-q]:[A[0]-p,A[1]+q];}
    else if(t===3){B=[A[0]+p,A[1]+q];C=[A[0]-q,A[1]+p];}
    else{B=[A[0]+p,A[1]+q];C=[A[0]+NZ(-5,5),A[1]+NZ(-5,5)];}
    const c=d2(A,B),b=d2(A,C),a=d2(B,C),rA=b+c===a,rAny=rA||a+c===b||a+b===c,iA=b===c,iAny=iA||a===b||a===c;
    const flat=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])===0;
    if(flat)continue;
    ok=t===1?(rA&&!iAny):t===2?(iA&&!rAny&&a!==b):t===3?(rA&&iA):(!rAny&&!iAny);}
  if(!ok)return null;
  const ch=['rectangle en $A$, non isocèle','isocèle en $A$, non rectangle','rectangle et isocèle en $A$','ni rectangle ni isocèle'],g=t-1;
  return Q(`Avec $A(${A[0]}\\,;${A[1]})$, $B(${B[0]}\\,;${B[1]})$ et $C(${C[0]}\\,;${C[1]})$, le triangle $ABC$ est :`,ch[g],ch.filter((_,i)=>i!==g),`On calcule les carrés des longueurs : $AB^2=${d2(A,B)}$, $AC^2=${d2(A,C)}$ et $BC^2=${d2(B,C)}$. ${t===1||t===3?'$AB^2+AC^2=BC^2$ : le triangle est rectangle en $A$ (réciproque de Pythagore).':'$AB^2+AC^2\\neq BC^2$ : pas d\'angle droit en $A$.'} ${t===2||t===3?'De plus $AB=AC$.':'Et $AB\\neq AC$.'}`);},
()=>{const S={25:[[3,4],[4,3],[5,0],[0,5]],65:[[1,8],[8,1],[4,7],[7,4]],50:[[1,7],[7,1],[5,5]],10:[[1,3],[3,1]],13:[[2,3],[3,2]],5:[[1,2],[2,1]],85:[[2,9],[9,2],[6,7],[7,6]]};
  const r2=P([25,65,50,10,13,5,85]),sgn=u=>[u[0]?u[0]*P([1,-1]):0,u[1]?u[1]*P([1,-1]):0];
  const v=sgn(P(S[r2]));let w;do{w=sgn(P(S[r2]));}while((w[0]===v[0]&&w[1]===v[1])||(w[0]===-v[0]&&w[1]===-v[1]));
  const c=[R(-3,3),R(-3,3)];
  const cand=[[w[0]+1,w[1]],[w[1],w[0]+1],[w[0],w[1]-1],[-w[0]+1,w[1]+1],[w[0]-1,-w[1]],[w[0]+1,w[1]+1]].filter(u=>u[0]*u[0]+u[1]*u[1]!==r2);
  const f=u=>pt(c[0]+u[0],c[1]+u[1]);
  return Q(`Lequel de ces points appartient au cercle de diamètre $[AB]$, avec $A(${c[0]+v[0]}\\,;${c[1]+v[1]})$ et $B(${c[0]-v[0]}\\,;${c[1]-v[1]})$ ?`,f(w),cand.map(f),`Le centre est le milieu de $[AB]$ : $\\Omega(${c[0]}\\,;${c[1]})$. Le rayon vérifie $\\Omega A^2=${r2}$. Un point $M$ est sur le cercle si $\\Omega M^2=${r2}$ : c'est le cas pour ${f(w)}, car $${par(w[0])}^2+${par(w[1])}^2=${r2}$.`);}
];

/* ================= 9. Vecteurs ================= */
GEN.vec=[
()=>{let xa,ya,xb,yb;do{xa=R(0,9);ya=R(0,9);xb=R(0,9);yb=R(0,9);}while(xa===xb||ya===yb||xb-xa===yb-ya);
  return vQ(`Avec $A(${xa}\\,;${ya})$ et $B(${xb}\\,;${yb})$, le vecteur $${V('A','B')}$ a pour coordonnées :`,[xb-xa,yb-ya],[[xa-xb,ya-yb],[xa+xb,ya+yb],[yb-ya,xb-xa]],`On fait « arrivée moins départ » : $x_B-x_A=${xb}-${xa}=${xb-xa}$ et $y_B-y_A=${yb}-${ya}=${yb-ya}$.`,vcol);},
()=>{const ux=NZ(-6,6),uy=NZ(-6,6),vx=NZ(-6,6),vy=NZ(-6,6);
  return vQ(`Avec $\\vec u${vec(ux,uy)}$ et $\\vec v${vec(vx,vy)}$, le vecteur $\\vec u+\\vec v$ a pour coordonnées :`,[ux+vx,uy+vy],[[ux-vx,uy-vy],[ux*vx,uy*vy],[ux+vy,uy+vx]],`On additionne les abscisses entre elles et les ordonnées entre elles : $${ux}+${par(vx)}=${ux+vx}$ et $${uy}+${par(vy)}=${uy+vy}$.`,vcol);},
()=>{const k=P([2,3,4,-2,-3]),ux=NZ(-6,6),uy=NZ(-6,6);
  return vQ(`Avec $\\vec u${vec(ux,uy)}$, le vecteur $${k}\\vec u$ a pour coordonnées :`,[k*ux,k*uy],[[k+ux,k+uy],[k*ux,uy],[-k*ux,-k*uy]],`On multiplie chaque coordonnée par $${k}$ : $${k}\\times${par(ux)}=${k*ux}$ et $${k}\\times${par(uy)}=${k*uy}$.`,vcol);},
()=>{const a=R(2,3),b=R(2,4),ux=NZ(-5,5),uy=NZ(-5,5),vx=NZ(-5,5),vy=NZ(-5,5);
  return vQ(`Avec $\\vec u${vec(ux,uy)}$ et $\\vec v${vec(vx,vy)}$, le vecteur $${a}\\vec u-${b}\\vec v$ a pour coordonnées :`,[a*ux-b*vx,a*uy-b*vy],[[a*ux+b*vx,a*uy+b*vy],[a*ux-b*vx,a*uy+b*vy],[ux-vx,uy-vy]],`Abscisse : $${a}\\times${par(ux)}-${b}\\times${par(vx)}=${a*ux-b*vx}$. Ordonnée : $${a}\\times${par(uy)}-${b}\\times${par(vy)}=${a*uy-b*vy}$.`,vcol);},
()=>{const L=shuf('ABCDEFMNP'.split('')),A=L[0],B=L[1],C=L[2],t=R(1,4),w=x=>'$'+x+'$';
  if(t===1)return Q(`$${V(A,B)}+${V(B,C)}$ est égal à :`,w(V(A,C)),[w(V(C,A)),w(V(B,A)),w(V(C,B))],`Relation de Chasles : l'arrivée du premier vecteur est le départ du second, donc on va de $${A}$ à $${C}$.`);
  if(t===2)return Q(`$${V(A,B)}-${V(A,C)}$ est égal à :`,w(V(C,B)),[w(V(B,C)),w(V(B,A)),w(V(C,A))],`$-${V(A,C)}=${V(C,A)}$. Donc on calcule $${V(C,A)}+${V(A,B)}=${V(C,B)}$ par la relation de Chasles.`);
  if(t===3)return Q(`$${V(A,B)}+${V(C,A)}$ est égal à :`,w(V(C,B)),[w(V(B,C)),w(V(A,C)),w(V(C,A))],`On change l'ordre : $${V(C,A)}+${V(A,B)}=${V(C,B)}$ par la relation de Chasles.`);
  return Q(`$${V(A,B)}+${V(B,C)}+${V(C,A)}$ est égal à :`,w('\\vec 0'),[w(V(A,C)),w(V(C,A)),w('2\\,'+V(A,B))],`Par Chasles, $${V(A,B)}+${V(B,C)}=${V(A,C)}$, puis $${V(A,C)}+${V(C,A)}=\\vec 0$ : on revient au point de départ.`);},
()=>{let a,k,b;do{a=NZ(-4,4);k=P([2,3,-2,-3,-1]);b=NZ(-5,5);}while(a===b);const c=k*a,g=k*b;
  return numQ(`$\\vec u${vec(a,b)}$ et $\\vec v${vec(c,'y')}$ sont colinéaires. Que vaut $y$ ?`,g,[-g,b+c-a,c],`$\\vec v=k\\,\\vec u$ : les abscisses donnent $k=\\dfrac{${c}}{${a}}=${k}$, donc $y=${k}\\times${par(b)}=${g}$.`);},
()=>{let A,B,C;do{A=[R(-5,6),R(-5,6)];B=[R(-5,6),R(-5,6)];C=[R(-5,6),R(-5,6)];}while((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])===0);
  return vQ(`$ABCD$ est un parallélogramme, avec $A(${A[0]}\\,;${A[1]})$, $B(${B[0]}\\,;${B[1]})$ et $C(${C[0]}\\,;${C[1]})$. Le point $D$ a pour coordonnées :`,[A[0]+C[0]-B[0],A[1]+C[1]-B[1]],[[A[0]+B[0]-C[0],A[1]+B[1]-C[1]],[B[0]+C[0]-A[0],B[1]+C[1]-A[1]],[C[0]-A[0],C[1]-A[1]]],`$ABCD$ est un parallélogramme si $${V('A','D')}=${V('B','C')}$. Or $${V('B','C')}${vec(C[0]-B[0],C[1]-B[1])}$, donc $D$ s'obtient en ajoutant ce vecteur à $A$.`,pt);},
()=>{let a,b,c,p;do{a=NZ(-6,6);b=NZ(-6,6);c=NZ(-5,5);p=NZ(-5,5);}while(Math.abs(c)===1||Math.abs(b)===Math.abs(c));const g=F(a*b-p*c,c);
  return frQ(`$\\vec u${vec('m'+sg(p),a)}$ et $\\vec v${vec(b,c)}$ sont colinéaires. Que vaut $m$ ?`,g,[F(a*b+p*c,c),F(a*c-p*b,b),F(-a*b-p*c,c),F(a*b,c)],`Colinéarité : $(m${sg(p)})\\times${par(c)}-${par(a)}\\times${par(b)}=0$. Donc $m${sg(p)}=${fl(F(a*b,c))}$ et $m=${fl(g)}$.`);},
()=>{const A=[R(-4,4),R(-4,4)],d=[NZ(-3,3),NZ(-3,3)],k=R(2,4),B=[A[0]+(1+k)*d[0],A[1]+(1+k)*d[1]];
  const M=[I(A[0]+k*d[0]),I(A[1]+k*d[1])];
  const bads=[[I(A[0]+d[0]),I(A[1]+d[1])],[F(A[0]+B[0],2),F(A[1]+B[1],2)],[I(A[0]-k*d[0]),I(A[1]-k*d[1])],[I(B[0]+d[0]),I(B[1]+d[1])]];
  return Q(`On donne $A(${A[0]}\\,;${A[1]})$ et $B(${B[0]}\\,;${B[1]})$. Le point $M$ tel que $${V('M','A')}+${k}\\,${V('M','B')}=\\vec 0$ a pour coordonnées :`,ptF(M[0],M[1]),bads.map(u=>ptF(u[0],u[1])),`Avec Chasles, $${V('M','B')}=${V('M','A')}+${V('A','B')}$, d'où $${V('A','M')}=\\dfrac{${k}}{${k+1}}${V('A','B')}$. $M$ est sur $[AB]$, ${k} fois plus près de $B$ que de $A$.`);},
()=>{let u,v,a,b;do{u=[NZ(-3,3),NZ(-3,3)];v=[NZ(-3,3),NZ(-3,3)];a=NZ(-3,3);b=NZ(-3,3);}while(u[0]*v[1]-u[1]*v[0]===0||a===b||a===-b);
  const w=[a*u[0]+b*v[0],a*u[1]+b*v[1]],f=(x,y)=>'$x='+x+'$ et $y='+y+'$';
  return Q(`On donne $\\vec u${vec(u[0],u[1])}$, $\\vec v${vec(v[0],v[1])}$ et $\\vec w${vec(w[0],w[1])}$. On a $\\vec w=x\\,\\vec u+y\\,\\vec v$ avec :`,f(a,b),[f(b,a),f(-a,b),f(a,-b),f(-a,-b)],`On résout le système $${mono(u[0],'x')}${st(v[0],'y')}=${w[0]}$ et $${mono(u[1],'x')}${st(v[1],'y')}=${w[1]}$. On vérifie : $${a}\\times${par(u[0])}${sg(b)}\\times${par(v[0])}=${w[0]}$ et $${a}\\times${par(u[1])}${sg(b)}\\times${par(v[1])}=${w[1]}$.`);}
];

/* ================= 10. Statistiques et probabilités ================= */
GEN.sta=[
()=>{const n=P([3,4,4,5]);let vals,mu,last;do{mu=R(8,15);vals=[];let s=0;for(let i=0;i<n-1;i++){const x=mu+R(-5,5);vals.push(x);s+=x;}last=n*mu-s;vals.push(last);}while(last<1||last>20||vals.every(x=>x===mu));
  vals=shuf(vals);const so=vals.slice().sort((x,y)=>x-y),med=n%2?so[(n-1)/2]:(so[n/2-1]+so[n/2])/2;
  return numQ(`La moyenne de la série $${vals.join('\\;;\\;')}$ est :`,mu,[med,so[n-1]-so[0],mu+1,mu-1],`Somme des valeurs : $${n*mu}$. On divise par le nombre de valeurs : $${n*mu}\\div${n}=${mu}$.`);},
()=>{let r,b;do{r=R(1,7);b=R(1,7);}while(r===b);
  return frQ(`Une urne contient ${r} boule${r>1?'s':''} rouge${r>1?'s':''} et ${b} boule${b>1?'s':''} bleue${b>1?'s':''}. On tire une boule au hasard. La probabilité qu'elle soit rouge est :`,F(r,r+b),[F(r,b),F(b,r+b),F(1,r),F(1,2)],`Probabilité $=\\dfrac{\\text{cas favorables}}{\\text{cas possibles}}=\\dfrac{${r}}{${r+b}}$. On divise par le nombre total de boules, pas par le nombre de boules bleues.`);},
()=>{let v,s;do{v=shuf([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]).slice(0,5);s=v.slice().sort((x,y)=>x-y);}while(v[2]===s[2]);
  return numQ(`La médiane de la série $${v.join('\\;;\\;')}$ est :`,s[2],[v[2],(v[0]+v[1]+v[2]+v[3]+v[4])/5,s[0],s[4]],`On range d'abord dans l'ordre croissant : $${s.join('\\;;\\;')}$. La médiane est la valeur du milieu, la troisième : $${s[2]}$.`);},
()=>{const n=P([6,6,6,8,10,12,20]),T=R(2,n-2);
  const ev=P([['un nombre pair',k=>k%2===0,''],['un multiple de 3',k=>k%3===0,''],['un nombre premier',isPrime,' Attention : 1 n\'est pas un nombre premier.'],['un nombre strictement supérieur à '+T,k=>k>T,''],['un diviseur de '+n,k=>n%k===0,''],['un carré parfait',k=>Math.sqrt(k)%1===0,''],['un nombre inférieur ou égal à '+T,k=>k<=T,'']]);
  const fav=[];for(let k=1;k<=n;k++)if(ev[1](k))fav.push(k);const c=fav.length;if(c<1||c>=n)return null;
  return frQ(`On lance un dé équilibré à ${n} faces, numérotées de 1 à ${n}. La probabilité d'obtenir ${ev[0]} est :`,F(c,n),[F(c+1,n),c>1?F(c-1,n):null,F(n-c,n),F(c,n-c),F(1,n)],`Les issues favorables sont $${fav.join('\\;;\\;')}$ : il y en a ${c} sur ${n}.${ev[2]}`);},
()=>{let v,e,sum;do{v=shuf([5,6,7,8,9,10,11,12,13,14,15,16,17,18]).slice(0,3).sort((x,y)=>x-y);const e1=R(1,6),e2=R(1,8-e1);e=[e1,e2,10-e1-e2];sum=v[0]*e[0]+v[1]*e[1]+v[2]*e[2];}while(e[0]===e[1]&&e[1]===e[2]);
  const g=sum/10,unw=Math.round((v[0]+v[1]+v[2])/3*10)/10,mx=Math.max(e[0],e[1],e[2]),mode=v[e.indexOf(mx)];
  return numQ(`Une série contient ${e[0]} fois la valeur ${v[0]}, ${e[1]} fois la valeur ${v[1]} et ${e[2]} fois la valeur ${v[2]}. Sa moyenne est :`,g,[unw,mode,g+.5,g-.5],`Moyenne pondérée : $\\dfrac{${e[0]}\\times${v[0]}+${e[1]}\\times${v[1]}+${e[2]}\\times${v[2]}}{10}=\\dfrac{${sum}}{10}=${num(g)}$. On tient compte des effectifs.`);},
()=>{let a,b,i;do{a=R(3,7);b=R(2,6);i=R(1,Math.min(a,b)-1);}while(a+b-i>=10||a===b);const u=a+b-i,d=x=>num(x/10);
  if(rnd()<.6)return numQ(`On sait que $P(A)=${d(a)}$, $P(B)=${d(b)}$ et $P(A\\cap B)=${d(i)}$. Alors $P(A\\cup B)$ vaut :`,u/10,[(a+b)/10,a*b/100,(a+b+i)/10,(a+b-2*i)/10],`$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=${d(a)}+${d(b)}-${d(i)}=${d(u)}$. On retire l'intersection, comptée deux fois.`,{step:.1});
  return numQ(`On sait que $P(A)=${d(a)}$, $P(B)=${d(b)}$ et $P(A\\cup B)=${d(u)}$. Alors $P(A\\cap B)$ vaut :`,i/10,[(u-a)/10,a*b/100,(a+b)/10],`$P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=${d(a)}+${d(b)}-${d(u)}=${d(i)}$.`,{step:.1});},
()=>{const s=R(2,12),c=6-Math.abs(7-s);
  return frQ(`On lance deux dés équilibrés à 6 faces. La probabilité que la somme des deux résultats soit ${s} est :`,F(c,36),[F(1,11),F(c+1,36),F(s,36),c>1?F(c-1,36):F(1,6),F(1,12)],`Il y a $6\\times6=36$ issues équiprobables, dont ${c} donne${c>1?'nt':''} une somme égale à ${s}. Les 11 sommes possibles ne sont pas équiprobables.`);},
()=>{let G,B,g,b;do{G=R(12,20);B=R(10,20);g=R(3,G-2);b=R(3,B-2);}while(g===b||G===B);
  return frQ(`Dans une classe, il y a ${G} filles dont ${g} sont demi-pensionnaires, et ${B} garçons dont ${b} sont demi-pensionnaires. On choisit au hasard un élève parmi les demi-pensionnaires. La probabilité que ce soit une fille est :`,F(g,g+b),[F(g,G+B),F(g,G),F(g+b,G+B),F(G,G+B)],`On choisit parmi les demi-pensionnaires seulement : ils sont $${g}+${b}=${g+b}$, dont ${g} filles. La probabilité est $\\dfrac{${g}}{${g+b}}${gcd(g,g+b)>1?'='+fl(F(g,g+b)):''}$.`);},
()=>{const mu=R(8,14),s=R(2,4),a=P([2,3,-2,-3]),b=NZ(-5,5),w=(x,y)=>'moyenne $'+x+'$ et écart-type $'+y+'$';
  return Q(`Une série a pour moyenne $${mu}$ et pour écart-type $${s}$. On multiplie toutes ses valeurs par $${a}$, puis on ${b>0?'ajoute':'retranche'} $${Math.abs(b)}$. La nouvelle série a :`,w(a*mu+b,Math.abs(a)*s),[w(a*mu+b,a*s+b),w(a*mu+b,s),w(a*mu+b,a*s),w(a*mu,Math.abs(a)*s),w(a*mu+b,a*a*s)],`La moyenne suit la même transformation : $${a}\\times${mu}${sg(b)}=${a*mu+b}$. L'écart-type mesure la dispersion : il est multiplié par $${Math.abs(a)}$ (jamais négatif) et ne change pas quand on ajoute un nombre.`);},
()=>{let r,b;do{r=R(2,5);b=R(2,5);}while(r===b);const n=r+b;
  if(rnd()<.5){const g=F(r*(r-1)+b*(b-1),n*(n-1));
    return frQ(`Une urne contient ${r} boules rouges et ${b} boules bleues. On tire successivement deux boules, sans remise. La probabilité d'obtenir deux boules de la même couleur est :`,g,[F(r*r+b*b,n*n),F(r*(r-1),n*(n-1)),F(1,2),fsub(I(1),g)],`Avec un arbre : deux rouges $\\dfrac{${r}}{${n}}\\times\\dfrac{${r-1}}{${n-1}}$, deux bleues $\\dfrac{${b}}{${n}}\\times\\dfrac{${b-1}}{${n-1}}$. On additionne : $${fl(g)}$. Sans remise, il reste ${n-1} boules au second tirage.`);}
  const g=F(2*r*b,n*(n-1));
  return frQ(`Une urne contient ${r} boules rouges et ${b} boules bleues. On tire successivement deux boules, sans remise. La probabilité d'obtenir deux boules de couleurs différentes est :`,g,[F(r*b,n*(n-1)),F(2*r*b,n*n),F(r*b,n*n),fsub(I(1),g)],`Deux chemins dans l'arbre : rouge puis bleue $\\dfrac{${r}}{${n}}\\times\\dfrac{${b}}{${n-1}}$, ou bleue puis rouge $\\dfrac{${b}}{${n}}\\times\\dfrac{${r}}{${n-1}}$. Au total : $${fl(g)}$.`);}
];

var DOMAINS=[
  {id:'num',name:'Calcul numérique'},{id:'pow',name:'Puissances et racines'},{id:'alg',name:'Calcul littéral'},
  {id:'eq',name:'Équations, inéquations'},{id:'pct',name:'Pourcentages'},{id:'fun',name:'Fonctions'},
  {id:'var',name:'Variations et signes'},{id:'geo',name:'Repérage et droites'},{id:'vec',name:'Vecteurs'},
  {id:'sta',name:'Stats et probabilités'}];

function finalize(q){
  if(!q)return null;
  var ch=[q.good];
  for(var i=0;i<q.bads.length&&ch.length<4;i++){var b=q.bads[i];if(b&&ch.indexOf(b)<0)ch.push(b);}
  if(ch.length<4)return null;
  var order=shuf(ch);
  return{q:q.q,choices:order,answer:order.indexOf(q.good),expl:q.e,chk:q.chk,fig:q.fig||'',code:q.code||''};
}
function make(d,l,seed){
  for(var k=0;k<60;k++){
    var s=(seed+k*7919)>>>0,q=null,out=null;
    rnd=rngFrom(s);
    try{q=GEN[d][l-1]();out=finalize(q);}catch(err){out=null;}
    if(!out)continue;
    rnd=Math.random;
    out.d=d;out.l=l;out.seed=s;
    return out;
  }
  rnd=Math.random;
  return null;
}
/* Problèmes « boss » : une liste d'étapes liées, tirées avec la même graine. */
var BOSS=[];
function makeBoss(l,seed){
  for(var k=0;k<60;k++){
    var s=(seed+k*7919)>>>0,b=null,steps=[],ok=true;
    rnd=rngFrom(s);
    try{b=BOSS[l-1]();for(var i=0;i<b.steps.length;i++){var f=finalize(b.steps[i]);if(!f){ok=false;break;}steps.push(f);}}catch(err){ok=false;}
    if(!ok||!b)continue;
    rnd=Math.random;
    return{l:l,seed:s,title:b.title,format:b.format,intro:b.intro,lines:b.lines||[],steps:steps};
  }
  rnd=Math.random;
  return null;
}
var api={DOMAINS:DOMAINS,make:make,makeBoss:makeBoss,BOSS:BOSS,GEN:GEN,_:{rand:function(){return rnd();},seed:function(x){rnd=rngFrom(x);},finalize:finalize,R:R,P:P,NZ:NZ,shuf:shuf,gcd:gcd,F:F,I:I,fadd:fadd,fsub:fsub,fmul:fmul,fdiv:fdiv,fval:fval,num:num,fl:fl,fr:fr,par:par,sg:sg,mono:mono,st:st,lin:lin,poly:poly,pt:pt,ptF:ptF,vec:vec,V:V,setF:setF,pc:pc,pcu:pcu,eur:eur,Q:Q,numQ:numQ,frQ:frQ,vQ:vQ,vcol:vcol,ivs:ivs,isPrime:isPrime}};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.QCM=api;
})(typeof window!=='undefined'?window:globalThis);
