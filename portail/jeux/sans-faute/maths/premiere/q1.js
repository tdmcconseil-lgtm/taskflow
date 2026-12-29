/* Sans faute, classe de Première (spécialité) : 15 domaines x 10 niveaux.
   Programme de spécialité de première générale, arrêté du 26 février 2026 (BO n° 14 du 2 avril 2026).
   Ce fichier se charge après questions.js et questions2.js, dont il reprend les outils (tirages, écriture
   des nombres, figures) ; il remplace les domaines de Seconde par ceux de Première.
   Fichier 1 : mise en place, puis algèbre et dérivation (suites, second degré, nombre dérivé, dérivées). */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,GEN=QCM.GEN;
const {R,P,NZ,shuf,gcd,F,I,fadd,fsub,fmul,fdiv,fval,num,fl,fr,par,sg,mono,st,lin,poly,setF,Q,numQ,frQ}=H;
const {withCode}=QCM.FIG;

/* ---------- la classe ---------- */
QCM.RAPPEL_DOMAINS=QCM.DOMAINS.slice(); // les domaines de Seconde, pour les fiches de rappel
Object.keys(GEN).forEach(k=>{delete GEN[k];});
QCM.BOSS.length=0;
QCM.CLASSE={id:'premiere',nom:'Première spécialité',titre:'Maths de première, spécialité',key:'sansfaute.1re.v1',page:'sans-faute-1re'};
QCM.DOMAINS=[
 {id:'sui',name:'Suites : générer et calculer'},{id:'sag',name:'Suites arithmétiques et géométriques'},{id:'deg',name:'Second degré'},
 {id:'nd',name:'Nombre dérivé et tangente'},{id:'der',name:'Calcul de dérivées'},{id:'vao',name:'Variations et optimisation'},
 {id:'exp',name:'Fonction exponentielle'},{id:'tri',name:'Trigonométrie'},{id:'ps',name:'Produit scalaire'},
 {id:'gr',name:'Géométrie repérée'},{id:'pc',name:'Probabilités conditionnelles'},{id:'va',name:'Variables aléatoires'},
 {id:'lst',name:'Algorithmique et listes'},{id:'rai',name:'Logique et raisonnement'},{id:'aut',name:'Automatismes'}];
QCM.BOSS_COURS=[['sag','sui'],['deg'],['nd','der'],['pc'],['der'],['vao','der'],['sag','exp'],['deg'],['ps','gr'],['exp','vao']];

/* ---------- outils propres à la Première ---------- */
const m=s=>'$'+s+'$';
const polyn=(a,b,c)=>poly(a,b,c).replace(/x/g,'n');
const cube=(a,b,c,d)=>{let s=mono(a,'x^3');const t=poly(b,c,d);if(t!=='0')s+=(/^-/.test(t)?'':'+')+t;return s;};
const sgF=x=>(x.n<0?'-':'+')+fl(F(Math.abs(x.n),x.d));
const ap=x=>Math.abs(x*100-Math.round(x*100))<1e-9?'='+num(x):'\\approx '+num(Math.round(x*100)/100);
const xp=k=>k===1?'x':'x^'+k;
const P1={m,polyn,cube,sgF,ap,xp};
QCM.P1=P1;

/* ================= 1. Suites : générer et calculer ================= */
GEN.sui=[
()=>{const a=P([-4,-3,-2,2,3,4,5,6]),b=NZ(-9,9),k=R(2,9),g=a*k+b;
  return numQ(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=${lin(a,b,'n')}$. Alors $u_{${k}}$ vaut :`,g,[a+k+b,a*(k+1)+b,a*k-b,a*k],`On remplace $n$ par $${k}$ : $u_{${k}}=${a}\\times${k}${sg(b)}=${num(g)}$.`);},
()=>{const c=NZ(-9,9),k=R(2,7),g=k*k+c;
  return numQ(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=n^2${sg(c)}$. Alors $u_{${k}}$ vaut :`,g,[2*k+c,k+c,k*k-c,(k+1)*(k+1)+c],`On remplace $n$ par $${k}$ : $u_{${k}}=${k}^2${sg(c)}=${k*k}${sg(c)}=${num(g)}$.`);},
()=>{const a=R(-6,9),r=NZ(-6,7),g=a+3*r;
  return numQ(`La suite $(u_n)$ est définie par $u_0=${a}$ et, pour tout entier $n$, $u_{n+1}=u_n${sg(r)}$. Alors $u_3$ vaut :`,g,[a+2*r,a+4*r,3*a+r,a+r],`On avance d'un terme à la fois : $u_1=${num(a+r)}$, $u_2=${num(a+2*r)}$, $u_3=${num(g)}$.`);},
()=>{const q=P([2,3,-2]),b=NZ(-5,5),a=R(1,4),u1=q*a+b,u2=q*u1+b,u3=q*u2+b;
  return numQ(`La suite $(u_n)$ est définie par $u_0=${a}$ et, pour tout entier $n$, $u_{n+1}=${q}u_n${sg(b)}$. Alors $u_3$ vaut :`,u3,[u2,q*q*q*a+b,q*u3+b,q*(u2+b)],`On calcule de proche en proche : $u_1=${q}\\times${a}${sg(b)}=${num(u1)}$, $u_2=${q}\\times${par(u1)}${sg(b)}=${num(u2)}$, $u_3=${q}\\times${par(u2)}${sg(b)}=${num(u3)}$.`);},
()=>{if(H.rand()<.5){const a=R(2,7),b=NZ(-8,8);
    return Q(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=${lin(a,b,'n')}$. Alors $u_{n+1}$ est égal à :`,m(lin(a,a+b,'n')),[m(lin(a,b+1,'n')),m(lin(a+1,b+1,'n')),m(lin(a+1,b,'n')),m(lin(a,b-a,'n'))],`On remplace $n$ par $n+1$ dans toute l'expression : $u_{n+1}=${a}(n+1)${sg(b)}=${lin(a,a+b,'n')}$. Ce n'est pas $u_n+1$.`);}
  const c=NZ(-7,7);
  return Q(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=n^2${sg(c)}$. Alors $u_{n+1}$ est égal à :`,m(polyn(1,2,1+c)),[m(polyn(1,0,c+1)),m(polyn(1,2,c)),m(polyn(1,1,1+c)),m(polyn(1,1,c))].filter(x=>x!==m(polyn(1,2,1+c))),`On remplace $n$ par $n+1$ : $u_{n+1}=(n+1)^2${sg(c)}=n^2+2n+1${sg(c)}=${polyn(1,2,1+c)}$. Ce n'est pas $u_n+1$.`);},
()=>{let a,b,c;do{a=R(1,6);b=R(1,3);c=NZ(-3,4);}while(b+c===0||2*b+c===0);const u1=a+c,u2=u1+b+c,u3=u2+2*b+c;
  return numQ(`La suite $(u_n)$ est définie par $u_0=${a}$ et, pour tout entier $n$, $u_{n+1}=u_n+${lin(b,c,'n')}$. Alors $u_3$ vaut :`,u3,[a+3*c,a+(b+c)+(2*b+c)+(3*b+c),u2,a+3*(b+c)],`La quantité ajoutée dépend du rang. Pour $n=0$ : $u_1=${a}${sg(c)}=${num(u1)}$. Pour $n=1$ : $u_2=${num(u1)}${sg(b+c)}=${num(u2)}$. Pour $n=2$ : $u_3=${num(u2)}${sg(2*b+c)}=${num(u3)}$.`);},
()=>{const a=R(1,5),q=P([2,3]),b=NZ(-4,4),n=P([3,4]);let u=a;const seq=[a];for(let i=0;i<n;i++){u=q*u+b;seq.push(u);}
  return withCode(numQ(`Ce programme calcule un terme d'une suite. Quelle est la valeur de \`u\` à la fin ?`,u,[seq[n-1],q*u+b,a*Math.pow(q,n),a*Math.pow(q,n)+b],`La boucle \`for k in range(${n})\` s'exécute ${n} fois. Valeurs successives de \`u\` : ${seq.map(x=>'$'+num(x)+'$').join(', ')}. La dernière est $${num(u)}$.`),`u = ${a}\nfor k in range(${n}):\n    u = ${q} * u ${b<0?'-':'+'} ${Math.abs(b)}`);},
()=>{let a,b;do{a=R(0,4);b=R(1,5);}while(a===b);const s=[a,b];for(let i=2;i<=6;i++)s.push(s[i-1]+s[i-2]);
  return numQ(`La suite $(u_n)$ est définie par $u_0=${a}$, $u_1=${b}$ et, pour tout entier $n$, $u_{n+2}=u_{n+1}+u_n$. Alors $u_6$ vaut :`,s[6],[s[5],s[6]+s[5],a+6*b,s[4]+s[6]],`Chaque terme est la somme des deux précédents : ${s.map((x,i)=>'$u_{'+i+'}='+x+'$').join(', ')}.`);},
()=>{const k=P([3,5,7,9,11,13,15,17,19]),c=R(-9,9),n0=(k-1)/2,tail=c===0?'':sg(c);
  return numQ(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=n^2-${k}n${tail}$. À partir de quel rang cette suite est-elle croissante ?`,n0,[k,(k+1)/2,k-1,0],`On étudie le signe de $u_{n+1}-u_n=(n+1)^2-${k}(n+1)-n^2+${k}n=2n+1-${k}=2n-${k-1}$${c===0?'':' (la constante $'+c+'$ disparaît dans la différence)'}. Cette différence est positive ou égale à zéro dès que $n\\geq ${n0}$ : la suite est croissante à partir du rang $${n0}$.`);},
()=>{const t=P([[5,10],[2,10],[8,10],[5,10],[75,100],[25,100]]),L=R(2,12),bn=L*(t[1]-t[0]),b=bn/t[1];let u0;do{u0=R(0,20);}while(u0===L||u0===0||u0===b);
  const a=t[0]/t[1],u1=a*u0+b,u2=a*u1+b;
  return Q(`La suite $(u_n)$ est définie par $u_0=${u0}$ et, pour tout entier $n$, $u_{n+1}=${num(a)}u_n+${num(b)}$. En calculant les premiers termes, on conjecture que la suite a pour limite :`,m(num(L)),[m(num(b)),'$0$','$+\\infty$',m(num(u0))],`$u_1${ap(u1)}$, $u_2${ap(u2)}$… les termes se rapprochent de $${L}$. On le retrouve en cherchant le nombre $\\ell$ qui ne bouge plus : $\\ell=${num(a)}\\ell+${num(b)}$ donne $\\ell=${L}$.`);}
];

/* ================= 2. Suites arithmétiques et géométriques ================= */
GEN.sag=[
()=>{const a=R(-5,12),r=NZ(-5,6),k=R(4,10),g=a+k*r;
  return numQ(`$(u_n)$ est la suite arithmétique de premier terme $u_0=${a}$ et de raison $${r}$. Alors $u_{${k}}$ vaut :`,g,[a+(k-1)*r,a+(k+1)*r,a*k+r,(a+r)*k],`Pour une suite arithmétique, $u_n=u_0+nr$ : $u_{${k}}=${a}+${k}\\times${par(r)}=${num(g)}$.`);},
()=>{const a=R(1,6),q=P([2,3,10]),g=a*q*q*q;
  return numQ(`$(u_n)$ est la suite géométrique de premier terme $u_0=${a}$ et de raison $${q}$. Alors $u_3$ vaut :`,g,[a*q*q,a+3*q,3*a*q,a*q*q*q*q],`Pour une suite géométrique, $u_n=u_0\\times q^n$ : $u_3=${a}\\times${q}^3=${a}\\times${q*q*q}=${num(g)}$.`);},
()=>{if(H.rand()<.5){let a,r;do{a=R(1,9);r=NZ(-5,6);}while(a===r||Math.abs(r)===1);const t=[a,a+r,a+2*r,a+3*r];
    return Q(`Les premiers termes d'une suite sont ${t.map(x=>m(num(x))).join(', ')}… Cette suite semble :`,`arithmétique de raison $${r}$`,[`géométrique de raison $${r}$`,`arithmétique de raison $${a}$`,`ni arithmétique ni géométrique`],`On passe d'un terme au suivant en ajoutant toujours $${r}$ : la suite est arithmétique de raison $${r}$.`);}
  let a,q;do{a=R(1,5);q=P([2,3,-2,5]);}while(a===q);const t=[a,a*q,a*q*q,a*q*q*q];
  return Q(`Les premiers termes d'une suite sont ${t.map(x=>m(num(x))).join(', ')}… Cette suite semble :`,`géométrique de raison $${q}$`,[`arithmétique de raison $${a*q-a}$`,`géométrique de raison $${a}$`,`ni arithmétique ni géométrique`],`On passe d'un terme au suivant en multipliant toujours par $${q}$ : la suite est géométrique de raison $${q}$.`);},
()=>{const r=NZ(-5,6),p=R(1,4),d=R(3,5),q=p+d,up=R(-8,12),uq=up+d*r;
  return numQ(`$(u_n)$ est une suite arithmétique telle que $u_{${p}}=${up}$ et $u_{${q}}=${uq}$. Sa raison vaut :`,r,[uq-up,-r,(uq-up)/(d+1),(uq+up)/d].filter(x=>x!==r),`Entre le rang $${p}$ et le rang $${q}$, on ajoute ${d} fois la raison : $u_{${q}}-u_{${p}}=${d}r$, donc $r=\\dfrac{${uq}-${par(up)}}{${d}}=${r}$.`);},
()=>{let a,q;do{a=R(2,9);q=R(2,5);}while(a===q);
  if(H.rand()<.5)return Q(`$(u_n)$ est la suite géométrique de premier terme $u_0=${a}$ et de raison $${q}$. Pour tout entier $n$, $u_n$ est égal à :`,m(`${a}\\times${q}^n`),[m(`${a}+${q}n`),m(`${q}\\times${a}^n`),m(`${a}\\times${q}^{n+1}`),m(`${a*q}^n`)],`Pour une suite géométrique qui commence au rang $0$ : $u_n=u_0\\times q^n=${a}\\times${q}^n$.`);
  return Q(`$(u_n)$ est la suite géométrique de premier terme $u_1=${a}$ et de raison $${q}$. Pour tout entier $n\\geq 1$, $u_n$ est égal à :`,m(`${a}\\times${q}^{n-1}`),[m(`${a}\\times${q}^n`),m(`${a}+${q}(n-1)`),m(`${q}\\times${a}^{n-1}`),m(`${a}\\times${q}^{n+1}`)],`La suite commence au rang $1$ : pour aller de $u_1$ à $u_n$, on multiplie $n-1$ fois par la raison. $u_n=u_1\\times q^{n-1}=${a}\\times${q}^{n-1}$.`);},
()=>{if(H.rand()<.5){const C=P([500,800,1000,1200,2000,5000]),t=P([2,3,4,5]),k=1+t/100;
    return Q(`Un capital de ${m(num(C))}\u00a0€ est placé à intérêts composés au taux annuel de $${t}\\,\\%$. Le capital, en euros, au bout de $n$ années est :`,m(`${num(C)}\\times${num(k)}^n`),[m(`${num(C)}+${num(C*t/100)}n`),m(`${num(C)}\\times${num(t/100)}^n`),m(`${num(C)}\\times${num(k)}\\times n`),m(`${num(C)}+${num(k)}^n`)],`Augmenter de $${t}\\,\\%$, c'est multiplier par $${num(k)}$. On multiplie par $${num(k)}$ chaque année : la suite est géométrique, $u_n=${num(C)}\\times${num(k)}^n$.`);}
  const C=P([50,80,120,200,350]),d=P([15,20,25,30,40]);
  return Q(`Léa possède ${m(String(C))}\u00a0€ sur un livret et y dépose ${m(String(d))}\u00a0€ à la fin de chaque mois, sans intérêts. La somme, en euros, au bout de $n$ mois est :`,m(`${C}+${d}n`),[m(`${C}\\times${d}^n`),m(`${C}\\times${num(1+d/100)}^n`),m(`${d}+${C}n`),m(`${C+d}n`)],`On ajoute la même somme chaque mois : la suite est arithmétique de raison $${d}$, $u_n=${C}+${d}n$.`);},
()=>{const n=P([10,12,15,20,24,30,40,50,60,80,100,200]),g=n*(n+1)/2;
  return numQ(`La somme $1+2+3+\\dots+${n}$ vaut :`,g,[n*n,n*(n-1)/2,n*(n+1),n*n/2],`$1+2+\\dots+n=\\dfrac{n(n+1)}{2}$. Ici : $\\dfrac{${n}\\times${n+1}}{2}=${num(g)}$.`);},
()=>{const a=R(1,9),r=R(2,6),n=P([9,10,11,14,19,20]),un=a+n*r,g=(n+1)*(a+un)/2;
  return numQ(`$(u_n)$ est la suite arithmétique de premier terme $u_0=${a}$ et de raison $${r}$. La somme $u_0+u_1+\\dots+u_{${n}}$ vaut :`,g,[n*(a+un)/2,(n+1)*(a+un),(n+1)*un/2,(n+1)*a+n*r],`Il y a $${n+1}$ termes, de $u_0=${a}$ à $u_{${n}}=${un}$. Somme $=$ nombre de termes $\\times\\dfrac{\\text{premier}+\\text{dernier}}{2}=${n+1}\\times\\dfrac{${a}+${un}}{2}=${num(g)}$.`);},
()=>{const q=P([2,2,2,3,3,4,5,10]),n=q===2?R(4,10):q===3?R(3,6):q===10?R(3,5):R(3,4),N=Math.pow(q,n+1),g=(N-1)/(q-1);
  return numQ(`La somme $1+${q}+${q}^2+\\dots+${q}^{${n}}$ vaut :`,g,[N-1,(N/q-1)/(q-1),N,g+1,N+1].filter(x=>x!==g),`$1+q+\\dots+q^n=\\dfrac{q^{n+1}-1}{q-1}$. Avec $q=${q}$ et $n=${n}$ : $\\dfrac{${q}^{${n+1}}-1}{${q}-1}=${q===2?'':'\\dfrac{'+num(N-1)+'}{'+(q-1)+'}='}${num(g)}$. Attention : la somme compte $${n+1}$ termes, et l'exposant de la formule est $n+1$.`);},
()=>{if(H.rand()<.5){const n=R(3,6),p=Math.pow(2,n),g=F(2*p-1,p);
    return frQ(`La somme $1+\\dfrac{1}{2}+\\dfrac{1}{4}+\\dots+\\dfrac{1}{${p}}$ vaut :`,g,[F(p-1,p),I(2),F(2*p-1,2*p),F(2*p+1,p)],`C'est la somme des premiers termes d'une suite géométrique de raison $\\dfrac{1}{2}$ : $\\dfrac{1-\\left(\\frac{1}{2}\\right)^{${n+1}}}{1-\\frac{1}{2}}=2-\\dfrac{1}{${p}}=${fl(g)}$.`);}
  const a=R(2,6),S=P([500,1000,2000,5000,10000]);let n=0,u=a;while(u<=S){u*=2;n++;}
  return numQ(`Une population de bactéries compte ${m(String(a))} milliers d'individus et double toutes les heures. Au bout de combien d'heures entières dépasse-t-elle pour la première fois ${m(num(S))} milliers ?`,n,[n-1,n+1,Math.round(S/(2*a)),n+2],`Au bout de $n$ heures, la population vaut $${a}\\times 2^n$ milliers. $${a}\\times 2^{${n-1}}=${num(a*Math.pow(2,n-1))}$ ne dépasse pas $${num(S)}$, alors que $${a}\\times 2^{${n}}=${num(a*Math.pow(2,n))}$ le dépasse : il faut $${n}$ heures.`);}
];

/* ================= 3. Second degré ================= */
GEN.deg=[
()=>{let x1,x2;do{x1=NZ(-8,8);x2=NZ(-8,8);}while(x1===x2||x1===-x2);const a=P([1,2,3,-1,5]);
  return Q(`Les solutions de l'équation $${mono(a,'')}(x${sg(-x1)})(x${sg(-x2)})=0$ sont :`.replace('$1(','$('),setF([I(x1),I(x2)]),[setF([I(-x1),I(-x2)]),setF([I(x1),I(-x2)]),setF([I(-x1),I(x2)])],`Un produit est égal à zéro quand l'un de ses facteurs est égal à zéro : $x${sg(-x1)}=0$ ou $x${sg(-x2)}=0$, soit $x=${x1}$ ou $x=${x2}$.`,'sol');},
()=>{const a=NZ(-6,6),k=R(2,7);
  return Q(`Les solutions de l'équation $(x${sg(-a)})^2=${k*k}$ sont :`,setF([I(a-k),I(a+k)]),[setF([I(a+k)]),setF([I(-a-k),I(-a+k)]),setF([I(a-k*k),I(a+k*k)]),setF([I(k-a)])],`Un carré vaut $${k*k}$ quand le nombre vaut $${k}$ ou $-${k}$ : $x${sg(-a)}=${k}$ ou $x${sg(-a)}=-${k}$, soit $x=${a+k}$ ou $x=${a-k}$.`);},
()=>{const a=P([1,2,3,-1,-2,4]),b=NZ(-7,7),c=NZ(-6,6),g=b*b-4*a*c;
  return numQ(`Le discriminant de $${poly(a,b,c)}$ vaut :`,g,[b*b+4*a*c,b-4*a*c,b*b-a*c,-b*b-4*a*c],`$\\Delta=b^2-4ac$ avec $a=${a}$, $b=${b}$, $c=${c}$ : $\\Delta=${par(b)}^2-4\\times${par(a)}\\times${par(c)}=${b*b}${sg(-4*a*c)}=${num(g)}$.`);},
()=>{const kind=R(0,2);let a,b,c,D;
  do{a=P([1,2,3,-1,-2]);if(kind===1){const r=NZ(-4,4);b=-2*a*r;c=a*r*r;}else{b=NZ(-7,7);c=NZ(-7,7);}D=b*b-4*a*c;}while((kind===0&&D>=0)||(kind===2&&D<=0)||(kind===1&&D!==0));
  const opts=['aucune solution réelle','une seule solution réelle','deux solutions réelles distinctes','une infinité de solutions'];
  return Q(`L'équation $${poly(a,b,c)}=0$ admet :`,opts[kind],opts.filter((x,i)=>i!==kind),`$\\Delta=${par(b)}^2-4\\times${par(a)}\\times${par(c)}=${num(D)}$. ${D<0?'Le discriminant est strictement négatif : aucune solution réelle.':D===0?'Le discriminant est égal à zéro : une seule solution, $x=-\\dfrac{b}{2a}$.':'Le discriminant est strictement positif : deux solutions distinctes.'}`);},
()=>{let x1,x2;do{x1=NZ(-7,7);x2=NZ(-7,7);}while(x1===x2||x1===-x2);const S=x1+x2,Pd=x1*x2,D=S*S-4*Pd;
  return Q(`Les solutions de l'équation $${poly(1,-S,Pd)}=0$ sont :`,setF([I(x1),I(x2)]),[setF([I(-x1),I(-x2)]),setF([I(S),I(Pd)]),setF([I(x1),I(-x2)]),setF([I(-x1),I(x2)])],`$\\Delta=${num(D)}=${Math.round(Math.sqrt(D))}^2$, donc $x=\\dfrac{${S}\\pm${Math.round(Math.sqrt(D))}}{2}$ : les solutions sont $${Math.min(x1,x2)}$ et $${Math.max(x1,x2)}$. Vérification rapide : leur somme vaut $${S}$ et leur produit $${Pd}$.`,'sol');},
()=>{let a,x1,x2;do{a=P([1,2,3,-1,-2,4]);x1=NZ(-6,6);x2=NZ(-6,6);}while(x1===x2||x1+x2===0);const b=-a*(x1+x2),c=a*x1*x2,sum=H.rand()<.5;
  return frQ(`L'équation $${poly(a,b,c)}=0$ a deux solutions. ${sum?'Leur somme':'Leur produit'} vaut :`,sum?F(-b,a):F(c,a),sum?[F(b,a),F(c,a),F(-c,a),I(-b)]:[F(-c,a),F(-b,a),F(b,a),I(c)],`Pour $ax^2+bx+c=0$ avec deux solutions : leur somme vaut $-\\dfrac{b}{a}$ et leur produit $\\dfrac{c}{a}$. Ici ${sum?'la somme':'le produit'} vaut $${fl(sum?F(-b,a):F(c,a))}$ (les solutions sont $${Math.min(x1,x2)}$ et $${Math.max(x1,x2)}$).`);},
()=>{let p,c;do{p=NZ(-6,6);c=R(-9,20);}while(c===p*p||c===0);const k=c-p*p,g=m(`(x${sg(p)})^2${sg(k)}`);
  return Q(`La forme canonique de $${poly(1,2*p,c)}$ est :`,g,[m(`(x${sg(p)})^2${sg(c)}`),m(`(x${sg(2*p)})^2${c-4*p*p===0?'':sg(c-4*p*p)}`),m(`(x${sg(-p)})^2${sg(k)}`),m(`(x${sg(p)})^2${sg(c+p*p)}`)],`On complète le carré : $x^2${sg(2*p)}x=(x${sg(p)})^2-${p*p}$. Donc $${poly(1,2*p,c)}=(x${sg(p)})^2-${p*p}${sg(c)}=(x${sg(p)})^2${sg(k)}$.`,'eq');},
()=>{let x1,x2;do{x1=R(-7,5);x2=R(x1+1,8);}while(x1===-x2);const S=x1+x2,Pd=x1*x2,op=P(['<','\\leq','>','\\geq']),v={inO:m(`]${x1}\\,;${x2}[`),inC:m(`[${x1}\\,;${x2}]`),outO:m(`]-\\infty\\,;${x1}[\\,\\cup\\,]${x2}\\,;+\\infty[`),outC:m(`]-\\infty\\,;${x1}]\\,\\cup\\,[${x2}\\,;+\\infty[`)},key={'<':'inO','\\leq':'inC','>':'outO','\\geq':'outC'}[op];
  return Q(`L'ensemble des solutions de l'inéquation $${poly(1,-S,Pd)}${op}0$ est :`,v[key],['inO','inC','outO','outC'].filter(k=>k!==key).map(k=>v[k]),`Les racines sont $${x1}$ et $${x2}$. Le coefficient de $x^2$ est positif : le trinôme est négatif entre les racines et positif à l'extérieur. ${op==='<'||op==='>'?'L\'inégalité est stricte : les racines sont exclues.':'L\'inégalité est large : les racines sont incluses.'}`);},
()=>{let a,x1,x2;do{a=P([2,3,-2,-3,4,5]);x1=NZ(-6,6);x2=NZ(-6,6);}while(x1===x2||x1===-x2);const b=-a*(x1+x2),c=a*x1*x2,g=m(`${a}(x${sg(-x1)})(x${sg(-x2)})`);
  return Q(`La forme factorisée de $${poly(a,b,c)}$ est :`,g,[m(`(x${sg(-x1)})(x${sg(-x2)})`),m(`${a}(x${sg(x1)})(x${sg(x2)})`),m(`${a}(x${sg(-x1)})(x${sg(x2)})`),m(`${a}(x${sg(x1)})(x${sg(-x2)})`)],`Les racines sont $${Math.min(x1,x2)}$ et $${Math.max(x1,x2)}$. La forme factorisée est $a(x-x_1)(x-x_2)$, sans oublier le coefficient $a=${a}$ : $${a}(x${sg(-x1)})(x${sg(-x2)})$.`,'eq');},
()=>{const k=R(2,9),none=H.rand()<.6;
  if(none){const v={inO:m(`]${-2*k}\\,;${2*k}[`),inC:m(`[${-2*k}\\,;${2*k}]`),outO:m(`]-\\infty\\,;${-2*k}[\\,\\cup\\,]${2*k}\\,;+\\infty[`),outC:m(`]-\\infty\\,;${-2*k}]\\,\\cup\\,[${2*k}\\,;+\\infty[`)};
    return Q(`$m$ est un réel. L'équation $x^2+mx+${k*k}=0$ n'a aucune solution réelle si et seulement si $m$ appartient à :`,v.inO,[v.inC,v.outO,v.outC],`$\\Delta=m^2-4\\times${k*k}=m^2-${4*k*k}$. Il n'y a aucune solution quand $\\Delta<0$, c'est-à-dire $m^2<${4*k*k}$, soit $-${2*k}<m<${2*k}$.`);}
  return Q(`$m$ est un réel. L'équation $x^2+mx+${k*k}=0$ a exactement une solution réelle pour :`,m(`m=${-2*k}`)+' ou '+m(`m=${2*k}`),[m(`m=${2*k}`)+' seulement',m(`m=${-k}`)+' ou '+m(`m=${k}`),m(`m=${-4*k*k}`)+' ou '+m(`m=${4*k*k}`)],`Il y a exactement une solution quand $\\Delta=0$ : $m^2-${4*k*k}=0$, soit $m=${2*k}$ ou $m=-${2*k}$.`);}
];

/* ================= 4. Nombre dérivé et tangente ================= */
GEN.nd=[
()=>{let a,b,A,B;do{a=R(-3,4);b=a+R(1,5);A=R(-6,9);B=R(-6,9);}while(A===B);const g=F(B-A,b-a);
  return frQ(`$f$ est une fonction telle que $f(${a})=${A}$ et $f(${b})=${B}$. Le taux de variation de $f$ entre $${a}$ et $${b}$ vaut :`,g,[F(b-a,B-A),I(B-A),F(B+A,b-a),F(A-B,b-a)],`Taux de variation $=\\dfrac{f(${b})-f(${a})}{${b}-${par(a)}}=\\dfrac{${B}-${par(A)}}{${b-a}}=${fl(g)}$.`);},
()=>{let a,mm,p;do{a=NZ(-5,5);mm=NZ(-6,6);p=NZ(-9,9);}while(mm===p||mm===a||p===a||mm*a+p===mm||Math.abs(mm)===1);
  return numQ(`La tangente à la courbe de $f$ au point d'abscisse $${a}$ a pour équation $y=${lin(mm,p)}$. Alors $f'(${a})$ vaut :`,mm,[p,a,mm*a+p,-mm],`Le nombre dérivé $f'(${a})$ est le coefficient directeur de la tangente au point d'abscisse $${a}$ : c'est $${mm}$.`);},
()=>{let a,b;do{a=R(-4,5);b=R(-4,6);}while(a>=b||a+b===b-a||a+b===0);
  return numQ(`$f$ est la fonction carré, $f(x)=x^2$. Son taux de variation entre $${a}$ et $${b}$ vaut :`,a+b,[b-a,b*b-a*a,2*a,2*b].filter(x=>x!==a+b),`$\\dfrac{f(${b})-f(${a})}{${b}-${par(a)}}=\\dfrac{${b*b}-${a*a}}{${b-a}}=${a+b}$. Pour la fonction carré, ce taux vaut toujours $a+b$.`);},
()=>{const up=H.rand()<.5,x0=P([-2,-1,1,2]),c=(up?R(-3,-1):R(1,3))-(Math.abs(x0)===1?(up?.5:-.5):0),f=x=>(up?1:-1)*x*x/2+c,s=(up?1:-1)*x0,y0=f(x0),t=x=>y0+s*(x-x0);
  return QCM.FIG.withFig(numQ(`La droite tracée est la tangente à la courbe de $f$ au point $A$ d'abscisse $${x0}$. Par lecture graphique, $f'(${x0})$ vaut :`,s,[-s,y0,x0===s?2*s:x0,s/2].filter(x=>x!==s),`$f'(${x0})$ est le coefficient directeur de la tangente en $A$. En partant de $A$ et en avançant de $1$ unité vers la droite, on ${s>0?'monte':'descend'} de $${Math.abs(s)}$ sur la tangente : $f'(${x0})=${s}$.`,{step:.5}),QCM.FIG.plot({xmin:-4,xmax:4,ymin:-5,ymax:5,curves:[{f},{f:t}],points:[{x:x0,y:y0,label:'A'}],alt:'Courbe de f et sa tangente au point A'}));},
()=>{const k=R(0,2),a=k===2?P([2,3,4,5,-2,-3]):NZ(-5,6);
  if(k===0)return numQ(`$f$ est la fonction carré, $f(x)=x^2$. Alors $f'(${a})$ vaut :`,2*a,[a*a,a,2*a*a,-2*a],`La dérivée de $x^2$ est $2x$. Donc $f'(${a})=2\\times${par(a)}=${2*a}$.`);
  if(k===1)return numQ(`$f$ est la fonction cube, $f(x)=x^3$. Alors $f'(${a})$ vaut :`,3*a*a,[a*a*a,3*a,2*a,3*a*a*a].filter(x=>x!==3*a*a),`La dérivée de $x^3$ est $3x^2$. Donc $f'(${a})=3\\times${par(a)}^2=${3*a*a}$.`);
  return frQ(`$f$ est la fonction inverse, $f(x)=\\dfrac{1}{x}$. Alors $f'(${a})$ vaut :`,F(-1,a*a),[F(1,a*a),F(1,a),F(-1,a),I(-a*a)],`La dérivée de $\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$. Donc $f'(${a})=-\\dfrac{1}{${par(a)}^2}=-\\dfrac{1}{${a*a}}$.`);},
()=>{let a,A,mm;do{a=NZ(-4,4);A=NZ(-7,7);mm=NZ(-5,5);}while(Math.abs(mm)===1||A-mm*a===0||A===mm);const g=m('y='+lin(mm,A-mm*a));
  return Q(`$f$ est dérivable en $${a}$, avec $f(${a})=${A}$ et $f'(${a})=${mm}$. La tangente à la courbe de $f$ au point d'abscisse $${a}$ a pour équation :`,g,[m('y='+lin(mm,A)),m('y='+lin(mm,A+mm*a)),m('y='+lin(A,mm)),m('y='+lin(mm,-mm*a))].filter(x=>x!==g),`$y=f'(a)(x-a)+f(a)$, soit $y=${mm}(x${sg(-a)})${sg(A)}=${lin(mm,A-mm*a)}$.`);},
()=>{let a,b,c;do{a=NZ(-4,4);b=NZ(-5,5);c=R(-6,6);}while(2*a+b===0||c-a*a===0||b===0);const mm=2*a+b,fa=a*a+b*a+c,g=m('y='+lin(mm,c-a*a));
  return Q(`$f$ est définie par $f(x)=${poly(1,b,c)}$. La tangente à sa courbe au point d'abscisse $${a}$ a pour équation :`,g,[m('y='+lin(mm,c+a*a)),m('y='+lin(mm,fa)),m('y='+lin(2*a,c-a*a)),m('y='+lin(mm,-(c-a*a)))].filter(x=>x!==g),`$f'(x)=${lin(2,b)}$, donc $f'(${a})=${mm}$, et $f(${a})=${fa}$. La tangente : $y=${mono(mm,'(x'+sg(-a)+')')}${fa===0?'':sg(fa)}=${lin(mm,c-a*a)}$.`);},
()=>{const a=R(1,5),A=R(2,12),mm=NZ(-6,6),h=P([.1,.2,-.1,.3]),g=Math.round((A+mm*h)*10)/10;
  return numQ(`$f$ est dérivable en $${a}$, avec $f(${a})=${A}$ et $f'(${a})=${mm}$. Une valeur approchée de $f(${num(a+h)})$ est :`,g,[A+mm,Math.round((A+h)*10)/10,Math.round((A-mm*h)*10)/10,Math.round(mm*h*10)/10],`Près de $${a}$, $f(a+h)\\approx f(a)+f'(a)\\times h$. Avec $h=${num(h)}$ : $${A}${sg(mm)}\\times${par(h)}=${num(g)}$.`,{step:.1});},
()=>{let a,b;do{a=NZ(-4,5);b=NZ(-5,5);}while(2*a+b===0||a+b===0);const g=m(lin(1,2*a+b,'h'));
  return Q(`$f$ est définie par $f(x)=x^2${st(b,'x')}$ et $h$ est un réel non nul. Le taux de variation de $f$ entre $${a}$ et $${a}+h$ est égal à :`.replace(`$${a}+h$`,m(a+'+h')),g,[m(String(2*a+b)),m(lin(2,2*a+b,'h')),m(lin(1,2*a,'h')),m(lin(1,a+b,'h')),m(lin(1,2*a-b,'h'))].filter(x=>x!==g),`$f(${a}+h)-f(${a})=(${a}+h)^2${st(b,'('+a+'+h)')}-${par(a*a+b*a)}=${2*a+b===1?'':2*a+b===-1?'-':2*a+b}h+h^2$. On divise par $h$ : le taux vaut $${lin(1,2*a+b,'h')}$. Quand $h$ tend vers $0$, on retrouve $f'(${a})=${2*a+b}$.`);},
()=>{if(H.rand()<.5){const a=P([2,3,4,5]),g=m(`y=-\\dfrac{1}{${a*a}}x+${fl(F(2,a))}`);
    return Q(`$f$ est la fonction inverse, $f(x)=\\dfrac{1}{x}$. La tangente à sa courbe au point d'abscisse $${a}$ a pour équation :`,g,[m(`y=-\\dfrac{1}{${a*a}}x+${fl(F(1,a))}`),m(`y=\\dfrac{1}{${a*a}}x+${fl(F(2,a))}`),m(`y=-\\dfrac{1}{${a}}x+${fl(F(2,a))}`)],`$f'(${a})=-\\dfrac{1}{${a*a}}$ et $f(${a})=\\dfrac{1}{${a}}$. Donc $y=-\\dfrac{1}{${a*a}}(x-${a})+\\dfrac{1}{${a}}=-\\dfrac{1}{${a*a}}x+\\dfrac{1}{${a}}+\\dfrac{1}{${a}}$, soit $y=-\\dfrac{1}{${a*a}}x+${fl(F(2,a))}$.`);}
  let b,mm,x0;do{b=NZ(-6,6);x0=NZ(-4,4);mm=2*x0+b;}while(mm===0||mm===b||mm===x0);const c=R(-5,5),p=NZ(-7,7);
  return numQ(`$f$ est définie par $f(x)=${poly(1,b,c)}$. En quel point la tangente à sa courbe est-elle parallèle à la droite d'équation $y=${lin(mm,p)}$ ? Au point d'abscisse :`,x0,[mm,-x0,(mm+b)/2,mm-b].filter(x=>x!==x0),`Deux droites parallèles ont le même coefficient directeur : on cherche $x$ tel que $f'(x)=${mm}$. Or $f'(x)=${lin(2,b)}$, donc $${lin(2,b)}=${mm}$, soit $x=${x0}$.`);}
];

/* ================= 5. Calcul de dérivées ================= */
const dq=(f,good,bads,e)=>Q(`$f$ est définie par $f(x)=${f}$. Alors $f'(x)$ est égal à :`,m(good),bads.map(m).filter(x=>x!==m(good)),e);
GEN.der=[
()=>{let a,b;do{a=NZ(-9,9);b=NZ(-9,9);}while(a===b||Math.abs(a)===1);
  return dq(lin(a,b),String(a),[mono(a,'x'),String(b),'0',lin(a,b)],`La dérivée de $ax+b$ est $a$ : la dérivée d'une constante vaut zéro et celle de $x$ vaut $1$. Ici $f'(x)=${a}$.`);},
()=>{const a=P([2,3,4,5,-2,-3,6]),n=P([2,3]);
  return n===2?dq(mono(a,'x^2'),mono(2*a,'x'),[mono(a,'x'),mono(2*a,'x^2'),String(2*a),mono(a,'x^2')],`La dérivée de $x^2$ est $2x$ ; on garde le coefficient : $f'(x)=${a}\\times 2x=${mono(2*a,'x')}$.`)
   :dq(mono(a,'x^3'),mono(3*a,'x^2'),[mono(a,'x^2'),mono(3*a,'x^3'),mono(3*a,'x'),mono(2*a,'x^2')],`La dérivée de $x^3$ est $3x^2$ ; on garde le coefficient : $f'(x)=${a}\\times 3x^2=${mono(3*a,'x^2')}$.`);},
()=>{let a,b,c;do{a=P([1,2,3,4,-1,-2,5]);b=NZ(-9,9);c=NZ(-9,9);}while(b===c||b+c===0);
  return dq(poly(a,b,c),lin(2*a,b),[lin(2*a,b+c),lin(a,b),lin(2*a,c),poly(2*a,b,0)],`On dérive terme à terme : $${mono(a,'x^2')}$ donne $${mono(2*a,'x')}$, $${mono(b,'x')}$ donne $${b}$, et la constante donne zéro. $f'(x)=${lin(2*a,b)}$.`);},
()=>{let a,b,c,d;do{a=P([1,2,-1,-2,4]);b=NZ(-6,6);c=NZ(-9,9);d=NZ(-9,9);}while(c===d||3*a===a||2*b===b);
  return dq(cube(a,b,c,d),poly(3*a,2*b,c),[poly(3*a,2*b,c+d),poly(a,b,c),poly(3*a,b,c),poly(3*a,2*b,0)],`On dérive terme à terme : $${mono(a,'x^3')}$ donne $${mono(3*a,'x^2')}$, $${mono(b,'x^2')}$ donne $${mono(2*b,'x')}$, $${mono(c,'x')}$ donne $${c}$, la constante donne zéro. $f'(x)=${poly(3*a,2*b,c)}$.`);},
()=>{const a=P([2,3,4,5,-2,-3,-4]),k=R(1,9);
  return dq(`${mono(a,'x')}+\\dfrac{${k}}{x}`,`${a}-\\dfrac{${k}}{x^2}`,[`${a}+\\dfrac{${k}}{x^2}`,`${a}-\\dfrac{${k}}{x}`,`-\\dfrac{${k}}{x^2}`,`${a}+\\dfrac{${k}}{x}`],`La dérivée de $\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$, donc celle de $\\dfrac{${k}}{x}$ est $-\\dfrac{${k}}{x^2}$. Avec le terme $${mono(a,'x')}$ : $f'(x)=${a}-\\dfrac{${k}}{x^2}$.`);},
()=>{const c=R(1,6),b=NZ(-9,9);
  return dq(`${2*c}\\sqrt{x}${st(b,'x')}`,`\\dfrac{${c}}{\\sqrt{x}}${sg(b)}`,[`\\dfrac{${2*c}}{\\sqrt{x}}${sg(b)}`,`\\dfrac{${c}}{2\\sqrt{x}}${sg(b)}`,`${mono(c,'\\sqrt{x}')}${sg(b)}`,`\\dfrac{${c}}{\\sqrt{x}}`],`La dérivée de $\\sqrt{x}$ est $\\dfrac{1}{2\\sqrt{x}}$, donc celle de $${2*c}\\sqrt{x}$ est $\\dfrac{${2*c}}{2\\sqrt{x}}=\\dfrac{${c}}{\\sqrt{x}}$. Avec le terme $${mono(b,'x')}$ : $f'(x)=\\dfrac{${c}}{\\sqrt{x}}${sg(b)}$.`);},
()=>{let a,b,c,d;do{a=R(1,5);b=NZ(-6,6);c=R(1,5);d=NZ(-6,6);}while(a*d+b*c===0||a*d-b*c===0||a*d+b*c===a*c||(a===1&&c===1));const g=lin(2*a*c,a*d+b*c);
  return dq(`(${lin(a,b)})(${lin(c,d)})`,g,[String(a*c),lin(a*c,a*d+b*c),lin(2*a*c,a*d-b*c),lin(2*a*c,b*d)],`$(uv)'=u'v+uv'$ avec $u=${lin(a,b)}$ et $v=${lin(c,d)}$ : $f'(x)=${mono(a,'('+lin(c,d)+')')}${st(c,'('+lin(a,b)+')')}=${g}$. La dérivée d'un produit n'est pas le produit des dérivées.`);},
()=>{if(H.rand()<.5){const a=R(2,6),b=NZ(-7,7),D=`(${lin(a,b)})^2`;
    return dq(`\\dfrac{1}{${lin(a,b)}}`,`-\\dfrac{${a}}{${D}}`,[`\\dfrac{${a}}{${D}}`,`-\\dfrac{1}{${D}}`,`\\dfrac{1}{${a}}`,`-\\dfrac{${a}}{${lin(a,b)}}`],`$\\left(\\dfrac{1}{v}\\right)'=-\\dfrac{v'}{v^2}$ avec $v=${lin(a,b)}$ et $v'=${a}$ : $f'(x)=-\\dfrac{${a}}{${D}}$.`);}
  const k=R(1,6),n=P([2,3,4]);
  return dq(`\\dfrac{${k}}{x^${n}}`,`-\\dfrac{${k*n}}{x^${n+1}}`,[`\\dfrac{${k*n}}{x^${n+1}}`,`-\\dfrac{${k*n}}{${xp(n-1)}}`,`\\dfrac{${k}}{${n}${xp(n-1)}}`,`-\\dfrac{${k}}{x^${n+1}}`],`$\\dfrac{${k}}{x^${n}}=${k===1?'':k}x^{-${n}}$ et la dérivée de $x^n$ est $nx^{n-1}$, même pour $n$ négatif : $f'(x)=${k===1?'':k+'\\times'}(-${n})x^{-${n+1}}=-\\dfrac{${k*n}}{x^${n+1}}$.`);},
()=>{let a,b,c,d,D;do{a=NZ(-5,5);b=NZ(-6,6);c=R(1,4);d=NZ(-6,6);D=a*d-b*c;}while(D===0||a*d+b*c===0);const den=`(${lin(c,d)})^2`,fq=x=>x<0?`-\\dfrac{${-x}}{${den}}`:`\\dfrac{${x}}{${den}}`;
  return dq(`\\dfrac{${lin(a,b)}}{${lin(c,d)}}`,fq(D),[fq(-D),fq(a*d+b*c),fl(F(a,c)),(D<0?'-':'')+`\\dfrac{${Math.abs(D)}}{${lin(c,d)}}`],`$\\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'v-uv'}{v^2}$ avec $u=${lin(a,b)}$, $v=${lin(c,d)}$ : le numérateur vaut $${mono(a,'('+lin(c,d)+')')}${st(-c,'('+lin(a,b)+')')}=${D}$. Donc $f'(x)=${fq(D)}$.`);},
()=>{let a,b;do{a=NZ(-9,9);b=NZ(-5,5);}while(false);const den=`(${lin(1,b)})^2`,fq=n=>`\\dfrac{${n}}{${den}}`;
  return dq(`\\dfrac{${poly(1,0,a)}}{${lin(1,b)}}`,fq(poly(1,2*b,-a)),[fq(poly(3,2*b,a)),fq(poly(1,2*b,a)),'2x',fq(poly(1,-2*b,-a))],`$\\left(\\dfrac{u}{v}\\right)'=\\dfrac{u'v-uv'}{v^2}$ avec $u=${poly(1,0,a)}$, $u'=2x$, $v=${lin(1,b)}$, $v'=1$. Le numérateur vaut $2x(${lin(1,b)})-(${poly(1,0,a)})=${poly(1,2*b,-a)}$.`);}
];
})(typeof window!=='undefined'?window:globalThis);
