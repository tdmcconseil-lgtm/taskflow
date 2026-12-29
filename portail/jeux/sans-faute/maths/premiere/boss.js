/* Sans faute, classe de Première. Fichier 4 : les dix boss (un par niveau).
   Trois formats, comme en Seconde : « Choisis le bon modèle », « Trouve l'erreur », « Problème en chaîne ». */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,B=QCM.BOSS;
const {R,P,NZ,F,I,num,fl,par,sg,mono,st,lin,poly,setF,pc,eur,Q,numQ,frQ}=H;
const {m,cube,line}=QCM.P1;
const rnd=H.rand;
const iv=(l,a,b,r)=>`$${l}${a}\\,;${b}${r}$`;
const un=(l,a,b,r)=>`${l}${a}\\,;${b}${r}`;
const n4=x=>String(Math.round(x*10000)/10000).replace('.','{,}');
const pt2=(x,y)=>`\\left(${num(x)}\\,;${num(y)}\\right)`;
const lineQ=err=>Q(`Dans cette copie, l'erreur se trouve :`,`à la ligne ${err}`,[1,2,3].filter(i=>i!==err).map(i=>`à la ligne ${i}`).concat(['à aucune ligne : le calcul est juste']),'');

// 1. Les deux livrets (suite arithmétique contre suite géométrique)
B.push(()=>{let C,p,d;do{C=1000*R(1,6);p=P([2,4,5,10]);d=10*R(1,6);}while(2*d-C*p*p/10000<=0||2*d-C*p*p/10000>60);const a=C*p/100+d,q=1+p/100,A2=C+2*a,B2=Math.round(C*q*q*100)/100,ec=Math.round((A2-B2)*100)/100;
  return{title:'Les deux livrets',format:'Choisis le bon modèle',intro:`Inès place $${num(C)}$ €. Le livret A lui ajoute ${a} € chaque année. Le livret B augmente la somme de $${p}\\,\\%$ chaque année. On note $n$ le nombre d'années.`,steps:[
    Q(`Avec le livret A, la somme au bout de $n$ années est :`,m(`${C}+${a}n`),[m(`${C}\\times${a}^n`),m(`${C+a}n`),m(`${C}\\times${num(q)}^n`)],`On ajoute toujours la même somme : c'est une suite arithmétique de raison $${a}$. Au bout de $n$ années : $${C}+${a}n$.`),
    Q(`Avec le livret B, la somme au bout de $n$ années est :`,m(`${C}\\times${num(q)}^n`),[m(`${C}+${p}n`),m(`${C}\\times${num(p/100)}^n`),m(`${C}+${num(q)}n`)],`Augmenter de $${p}\\,\\%$, c'est multiplier par $${num(q)}$. On multiplie toujours par le même nombre : c'est une suite géométrique de raison $${num(q)}$.`),
    numQ(`Au bout de 2 ans, le livret B contient :`,B2,[C+2*C*p/100,C*q,C*(1+2*p/100)+p,A2],`$${C}\\times${num(q)}^2=${C}\\times${n4(q*q)}=${num(B2)}$ €.`,{fmt:eur,step:10}),
    numQ(`Au bout de 2 ans, le livret A dépasse le livret B de :`,ec,[2*d,d,A2-C*q,ec+C*p/100],`Livret A : $${C}+2\\times${a}=${num(A2)}$ €. Livret B : $${num(B2)}$ €. L'écart est de $${num(ec)}$ €. Avec les années, la croissance géométrique finit pourtant par l'emporter.`,{fmt:eur,step:5})]};});

// 2. Le discriminant de Lina
B.push(()=>{const a=P([1,1,2]),r1=R(1,4),r2=r1+R(1,5),b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c,s=a*(r2-r1),err=R(1,3),eq=`${poly(a,b,c)}=0`;let lines,why;
  const L1=`txt:$\\Delta=b^2-4ac$ $=(${b})^2-4\\times${a}\\times${c}$ $=${b*b}-${4*a*c}=${D}$`;
  const L2=`txt:$x_1=\\dfrac{-b-\\sqrt{\\Delta}}{2a}$ et $x_2=\\dfrac{-b+\\sqrt{\\Delta}}{2a}$`;
  if(err===1){lines=[`txt:$\\Delta=b^2-4ac$ $=(${b})^2-4\\times${a}\\times${c}$ $=-${b*b}-${4*a*c}=${-b*b-4*a*c}$`,`\\Delta<0`,`txt:L'équation n'a pas de solution réelle.`];why=`Un carré est toujours positif : $(${b})^2=${b*b}$, et non $-${b*b}$. Les parenthèses comptent.`;}
  else if(err===2){lines=[L1,`txt:$x_1=\\dfrac{-b-\\sqrt{\\Delta}}{a}$ et $x_2=\\dfrac{-b+\\sqrt{\\Delta}}{a}$`,`txt:$x_1=\\dfrac{${-b}-${s}}{${a}}=${num((-b-s)/a)}$ et $x_2=\\dfrac{${-b}+${s}}{${a}}=${num((-b+s)/a)}$`];why=`Dans la formule, on divise par $2a$, et non par $a$.`;}
  else{lines=[L1,L2,`txt:$x_1=\\dfrac{${b}-${s}}{${2*a}}=${fl(F(b-s,2*a))}$ et $x_2=\\dfrac{${b}+${s}}{${2*a}}=${fl(F(b+s,2*a))}$`];why=`Ici $b=${b}$, donc $-b=${-b}$ : il fallait écrire $${-b}$ au numérateur, et non $${b}$.`;}
  const q1=lineQ(err);q1.e=why;
  return{title:'Le discriminant de Lina',format:'Trouve l\'erreur',intro:`Lina résout l'équation $${eq}$. Voici sa copie.`,lines,steps:[q1,
    numQ(`Le discriminant vaut en réalité :`,D,[-b*b-4*a*c,b*b+4*a*c,b*b-a*c,s],`$\\Delta=b^2-4ac=(${b})^2-4\\times${a}\\times${c}=${b*b}-${4*a*c}=${D}$.`),
    Q(`Les solutions de l'équation sont :`,setF([I(r1),I(r2)]),[setF([I(-r2),I(-r1)]),setF([I(2*r1),I(2*r2)]),setF([F(b-s,2*a),F(b+s,2*a)]),setF([I(r1)])],`$\\sqrt{\\Delta}=${s}$, donc $x_1=\\dfrac{${-b}-${s}}{${2*a}}=${r1}$ et $x_2=\\dfrac{${-b}+${s}}{${2*a}}=${r2}$.`)]};});

// 3. La tangente (dérivée, nombre dérivé, équation)
B.push(()=>{let a,b,c,x0,x1;do{a=P([1,1,2,-1]);x0=NZ(-3,3);x1=NZ(-3,4);b=NZ(-6,6);c=R(-5,5);}while(x1===x0||2*a*x0+b===0||2*a*x1+b===0);const d=2*a*x0+b,f0=a*x0*x0+b*x0+c,k=2*a*x1+b,q0=f0-d*x0;
  return{title:'La tangente',format:'Problème en chaîne',intro:`$f$ est la fonction définie sur $\\mathbb{R}$ par $f(x)=${poly(a,b,c)}$. On note $\\mathcal{C}$ sa courbe.`,steps:[
    Q(`Pour tout réel $x$, $f'(x)$ est égal à :`,m(lin(2*a,b)),[m(lin(a,b)),m(lin(2*a,b+c)),m(poly(2*a,b,0)),m(lin(2*a,c))],`La dérivée de $x^2$ est $2x$, celle de $${mono(b,'x')}$ est $${b}$, et celle d'une constante est $0$ : $f'(x)=${lin(2*a,b)}$.`),
    numQ(`Le nombre dérivé $f'(${x0})$ vaut :`,d,[f0,a*x0+b,-d,2*a*x0],`$f'(${x0})=${2*a}\\times${par(x0)}${sg(b)}=${d}$. C'est le coefficient directeur de la tangente au point d'abscisse $${x0}$.`),
    Q(`La tangente à $\\mathcal{C}$ au point d'abscisse $${x0}$ a pour équation :`,m('y='+lin(d,q0)),[m('y='+lin(d,f0)),m('y='+lin(f0,d)),m('y='+lin(d,-q0)),m('y='+lin(-d,q0))],`$y=f'(${x0})(x-${par(x0)})+f(${x0})$ avec $f(${x0})=${f0}$ : $y=${mono(d,`(x${sg(-x0)})`)}${f0===0?'':sg(f0)}=${lin(d,q0)}$.`),
    numQ(`La tangente à $\\mathcal{C}$ est parallèle à la droite d'équation $y=${lin(k,R(1,6))}$ au point d'abscisse :`,x1,[k,-x1,x0,2*a*k+b],`Deux droites parallèles ont le même coefficient directeur. On résout $f'(x)=${k}$ : $${lin(2*a,b)}=${k}$, soit $x=${x1}$.`)]};});

// 4. Les deux machines (probabilités totales, probabilité inverse)
B.push(()=>{let pa,da,db;do{pa=P([2,3,4,6,7,8]);da=P([1,2,4,5,10]);db=P([1,2,3,5,10]);}while(da===db);const A=pa/10,dA=da/100,dB=db/100,iA=pa*da,iB=(10-pa)*db,PD=(iA+iB)/1000,g=F(iA,iA+iB);
  return{title:'Les deux machines',format:'Choisis le bon modèle',intro:`Une usine a deux machines. La machine A fabrique $${pa*10}\\,\\%$ des pièces, la machine B le reste. $${da}\\,\\%$ des pièces de A ont un défaut, contre $${db}\\,\\%$ des pièces de B. On choisit une pièce au hasard. On note $A$ « la pièce vient de A » et $D$ « la pièce a un défaut ».`,steps:[
    Q(`La probabilité que la pièce ait un défaut se calcule par :`,m(`${num(A)}\\times${num(dA)}+${num(1-A)}\\times${num(dB)}`),[m(`${num(dA)}+${num(dB)}`),m(`${num(A)}\\times${num(dA)}`),m(`${num(dA)}\\times${num(dB)}`),m(`\\dfrac{${num(dA)}+${num(dB)}}{2}`)],`Formule des probabilités totales : la pièce a un défaut en venant de A, ou en venant de B. $P(D)=P(A)\\times P_A(D)+P(\\overline{A})\\times P_{\\overline{A}}(D)$.`),
    numQ(`Cette probabilité $P(D)$ vaut :`,PD,[(da+db)/100,iA/1000,(da+db)/200,iB/1000],`$${num(A)}\\times${num(dA)}+${num(1-A)}\\times${num(dB)}=${num(iA/1000)}+${num(iB/1000)}=${num(PD)}$.`,{step:.001}),
    Q(`La pièce choisie a un défaut. La probabilité qu'elle vienne de la machine A se note :`,'$P_D(A)$',['$P_A(D)$','$P(A\\cap D)$','$P(A)$'],`On sait que la pièce a un défaut : c'est une probabilité « sachant $D$ », notée $P_D(A)$. $P_A(D)$ est la probabilité d'un défaut quand la pièce vient de A, soit $${num(dA)}$.`),
    frQ(`Cette probabilité $P_D(A)$ vaut :`,g,[F(pa,10),F(da,da+db),F(iB,iA+iB),F(iA,1000),F(da,100)],`$P_D(A)=\\dfrac{P(A\\cap D)}{P(D)}=\\dfrac{${num(iA/1000)}}{${num(PD)}}=${fl(g)}$.`)]};});

// 5. La dérivée de Sacha (produit)
B.push(()=>{let a,b,c,d;do{a=R(1,3);b=NZ(-4,4);c=R(1,3);d=NZ(-5,5);}while(false);const err=R(1,3),u=lin(a,b),v=poly(c,0,d),good=poly(3*a*c,2*b*c,a*d),w1=poly(2*a*c,b*c,a*d),w2=mono(2*a*c,'x'),w3=poly(2*a*c,2*b*c,a*d);let lines,why;
  const L1=`txt:$u'(x)=${a}$ et $v'(x)=${mono(2*c,'x')}$`,L2=`txt:$f'(x)=u'v+uv'$ $=${mono(a,`(${v})`)}+(${u})\\times ${mono(2*c,'x')}$`;
  if(err===1){lines=[`txt:$u'(x)=${a}$ et $v'(x)=${mono(c,'x')}$`,`txt:$f'(x)=u'v+uv'$ $=${mono(a,`(${v})`)}+(${u})\\times ${mono(c,'x')}$`,`f'(x)=${w1}`];why=`La dérivée de $x^2$ est $2x$ : $v'(x)=${mono(2*c,'x')}$, et non $${mono(c,'x')}$.`;}
  else if(err===2){lines=[L1,`txt:$f'(x)=u'\\times v'$ $=${a}\\times ${mono(2*c,'x')}$`,`f'(x)=${w2}`];why=`La dérivée d'un produit n'est pas le produit des dérivées : $(uv)'=u'v+uv'$.`;}
  else{lines=[L1,L2,`f'(x)=${w3}`];why=`En développant : $${mono(a*c,'x^2')}${sg(a*d)}+${mono(2*a*c,'x^2')}${st(2*b*c,'x')}$. Les termes en $x^2$ s'ajoutent : $${a*c}+${2*a*c}=${3*a*c}$, et non $${2*a*c}$.`;}
  const q1=lineQ(err);q1.e=why;const t1=3*a*c+2*b*c+a*d;
  return{title:'La dérivée de Sacha',format:'Trouve l\'erreur',intro:`Sacha dérive $f(x)=(${u})(${v})$ en posant $u(x)=${u}$ et $v(x)=${v}$. Voici sa copie.`,lines,steps:[q1,
    Q(`La bonne dérivée est :`,m(`f'(x)=${good}`),[m(`f'(x)=${w1}`),m(`f'(x)=${w2}`),m(`f'(x)=${w3}`)],`$f'(x)=u'v+uv'=${mono(a,`(${v})`)}+(${u})\\times ${mono(2*c,'x')}=${mono(a*c,'x^2')}${sg(a*d)}+${mono(2*a*c,'x^2')}${st(2*b*c,'x')}=${good}$.`),
    numQ(`Le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $1$ vaut :`,t1,[(a+b)*(c+d),2*a*c,2*a*c+b*c+a*d,2*a*c+2*b*c+a*d],`C'est $f'(1)=${3*a*c}${sg(2*b*c)}${sg(a*d)}=${t1}$.`)]};});

// 6. Le bénéfice maximal (optimisation avec une fonction de degré 3)
B.push(()=>{const al=R(3,6),be=al-2*R(0,1)>0?al-2*R(0,1):al,p=3*(al-be)/2,q=3*al*be,r=P([10,20,30,40]),M=al+R(2,4),Bf=x=>-x*x*x+p*x*x+q*x-r,max=Bf(al),fx=cube(-1,p,q,-r),dx=poly(-3,2*p,q),ke=x=>'$'+num(x)+'$ milliers d\'euros';
  return{title:'Le bénéfice maximal',format:'Problème en chaîne',intro:`Une entreprise fabrique $x$ centaines d'objets par jour, avec $0\\leq x\\leq ${M}$. Son bénéfice, en milliers d'euros, est $B(x)=${fx}$.`,steps:[
    Q(`Pour tout $x$ de $[0\\,;${M}]$, $B'(x)$ est égal à :`,m(dx),[m(poly(-1,p,q)),m(poly(-3,p,q)),m(cube(-3,2*p,q,-r)),m(poly(-3,2*p,q-r))],`On dérive terme à terme : $(x^3)'=3x^2$, $(x^2)'=2x$, $(x)'=1$, et la constante disparaît. $B'(x)=${dx}$.`),
    numQ(`On admet que $B'(x)=-3(x-${al})(x+${be})$. Sur $[0\\,;${M}]$, $B'(x)$ s'annule pour $x$ égal à :`,al,[be,-be,-al,al+be,M].filter(x=>x!==al),`Un produit est égal à zéro quand l'un de ses facteurs l'est : $x=${al}$ ou $x=-${be}$. Seul $${al}$ appartient à $[0\\,;${M}]$.`),
    Q(`Sur $[0\\,;${M}]$, la fonction $B$ est :`,`croissante sur $[0\\,;${al}]$, puis décroissante sur $[${al}\\,;${M}]$`,[`décroissante sur $[0\\,;${al}]$, puis croissante sur $[${al}\\,;${M}]$`,`croissante sur $[0\\,;${M}]$`,`décroissante sur $[0\\,;${M}]$`],`Sur $[0\\,;${M}]$, $x+${be}$ est positif. $B'(x)$ a donc le signe de $-3(x-${al})$ : positif avant $${al}$, négatif après. $B$ est croissante puis décroissante.`),
    numQ(`Le bénéfice maximal vaut :`,max,[Bf(M),q-r,max+r,al,Bf(al-1)].filter(x=>x!==max),`Le maximum est atteint pour $x=${al}$ : $B(${al})=-${al}^3${p===0?'':`+${p}\\times${al}^2`}+${q}\\times${al}-${r}=${num(max)}$ milliers d'euros, pour ${al*100} objets fabriqués.`,{fmt:ke,step:5})]};});

// 7. La population (suite géométrique et modèle exponentiel)
B.push(()=>{let P0,t,q;do{P0=P([2000,4000,5000,8000,10000,20000,30000,40000,50000,100000]);t=P([10,20,5,2,4,25,30,-10,-20,-5,-2,-4,-25,-30]);q=1+t/100;}while(Math.abs(P0*q*q-Math.round(P0*q*q))>1e-6);const up=t>0,u2=Math.round(P0*q*q),hab=x=>'$'+num(x)+'$ habitants';
  return{title:'La population',format:'Choisis le bon modèle',intro:`Une ville compte $${num(P0)}$ habitants en 2026. Chaque année, sa population ${up?'augmente':'diminue'} de $${Math.abs(t)}\\,\\%$. On note $u_n$ le nombre d'habitants en $2026+n$.`,steps:[
    Q(`La suite $(u_n)$ est :`,`géométrique de raison $${num(q)}$`,[`arithmétique de raison $${t}$`,`géométrique de raison $${num(Math.abs(t)/100)}$`,`arithmétique de raison $${num(q)}$`,`géométrique de raison $${num(1-t/100)}$`],`${up?'Augmenter':'Diminuer'} de $${Math.abs(t)}\\,\\%$, c'est multiplier par $${num(q)}$. On passe d'un terme au suivant en multipliant toujours par $${num(q)}$ : la suite est géométrique.`),
    Q(`Pour tout entier $n$, $u_n$ est égal à :`,m(`${P0}\\times${num(q)}^n`),[m(`${P0}${sg(P0*t/100)}n`),m(`${P0}\\times${num(Math.abs(t)/100)}^n`),m(`${P0}+${num(q)}^n`),m(`${num(q)}\\times${P0}^n`)],`Pour une suite géométrique, $u_n=u_0\\times q^n$ : ici $u_n=${P0}\\times${num(q)}^n$.`),
    numQ(`En 2028, la ville comptera :`,u2,[P0+2*P0*t/100,P0*q,P0*(1+2*t/100)+t,Math.round(P0*q*q*q)],`$u_2=${P0}\\times${num(q)}^2=${P0}\\times${n4(q*q)}=${num(u2)}$.`,{fmt:hab,step:50}),
    Q(`On modélise aussi la population par $f(x)=${P0}\\,e^{kx}$, où $x$ est le temps en années. Ce modèle donne les mêmes valeurs que la suite pour les $x$ entiers lorsque $e^k$ vaut :`,m(num(q)),[m(num(Math.abs(t)/100)),m(String(t)),m(num(P0*q)),m(num(1-t/100))],`$f(n)=${P0}\\,(e^k)^n$ : c'est $${P0}\\times q^n$ avec $q=e^k$. Il faut donc $e^k=${num(q)}$. La fonction exponentielle prolonge la suite géométrique à tous les réels.`)]};});

// 8. L'inéquation de Mehdi (signe du trinôme)
B.push(()=>{let r1,r2;do{r1=NZ(-6,5);r2=r1+R(1,6);}while(r2===0||r1===-r2);const s=r1+r2,p=r1*r2,tr=poly(1,-s,p),err=R(1,3),fa=(x)=>`(x${sg(-x)})`;let lines,why;
  const good=`$${un(']','-\\infty',r1,'[')}\\,\\cup\\,${un(']',r2,'+\\infty','[')}$`,L1=`${tr}=${fa(r1)}${fa(r2)}`,rule=`txt:Le trinôme est positif à l'extérieur des racines.`,Sx=(a,b)=>`txt:$S=${a}$ $\\cup\\,${b}$`;
  if(err===1){lines=[`${tr}=${fa(-r1)}${fa(-r2)}`,rule,Sx(un(']','-\\infty',-r2,'['),un(']',-r1,'+\\infty','['))];why=`En développant $${fa(-r1)}${fa(-r2)}$, on trouve $${poly(1,s,p)}$ : le signe du terme en $x$ est faux. La bonne factorisation est $${fa(r1)}${fa(r2)}$.`;}
  else if(err===2){lines=[L1,`txt:Le trinôme est positif entre les racines.`,`S=${un(']',r1,r2,'[')}`];why=`Le coefficient de $x^2$ est positif : le trinôme est négatif entre les racines, et positif à l'extérieur.`;}
  else{lines=[L1,rule,Sx(un(']','-\\infty',r1,']'),un('[',r2,'+\\infty','['))];why=`L'inégalité est stricte : en $${r1}$ et en $${r2}$, le trinôme vaut $0$, qui n'est pas strictement positif. Les crochets doivent être ouverts.`;}
  const q1=lineQ(err);q1.e=why;
  return{title:'L\'inéquation de Mehdi',format:'Trouve l\'erreur',intro:`Mehdi résout l'inéquation $${tr}>0$. Voici sa copie.`,lines,steps:[q1,
    Q(`L'ensemble des solutions de $${tr}>0$ est :`,good,[iv(']',r1,r2,'['),`$${un(']','-\\infty',r1,']')}\\,\\cup\\,${un('[',r2,'+\\infty','[')}$`,`$${un(']','-\\infty',-r2,'[')}\\,\\cup\\,${un(']',-r1,'+\\infty','[')}$`,iv('[',r1,r2,']')],`Les racines sont $${r1}$ et $${r2}$. Le coefficient de $x^2$ est positif : le trinôme est strictement positif à l'extérieur des racines, bornes exclues.`),
    Q(`L'ensemble des solutions de $${tr}\\leq0$ est :`,iv('[',r1,r2,']'),[iv(']',r1,r2,'['),good,`$${un(']','-\\infty',r1,']')}\\,\\cup\\,${un('[',r2,'+\\infty','[')}$`,iv('[',-r2,-r1,']')],`Le trinôme est négatif entre les racines, et il vaut $0$ en $${r1}$ et en $${r2}$ : avec une inégalité large, les bornes sont incluses.`)]};});

// 9. Le triangle (produit scalaire, hauteur, cercle)
B.push(()=>{let A,u,v,dot;do{A=[R(-4,3),R(-4,3)];u=P([[6,8],[8,6],[-6,8],[8,-6],[-8,6],[6,-8]]);v=P([[3,4],[4,3],[5,12],[12,5],[0,5],[5,0],[-4,3],[-3,4],[4,-3],[3,-4]]);dot=u[0]*v[0]+u[1]*v[1];}while(dot===0||u[0]*v[1]-u[1]*v[0]===0);
  const Bp=[A[0]+u[0],A[1]+u[1]],C=[A[0]+v[0],A[1]+v[1]],nv=Math.hypot(v[0],v[1]),cs=F(dot,10*nv),s=u[0]>0?1:-1,a=s*u[0]/2,b=s*u[1]/2,c=-(a*C[0]+b*C[1]),I0=[A[0]+u[0]/2,A[1]+u[1]/2],cr=(x,r)=>`centre $${pt2(x[0],x[1])}$ et rayon $${r}$`;
  return{title:'Le triangle',format:'Problème en chaîne',intro:`Dans un repère orthonormé, on donne $A${pt2(A[0],A[1])}$, $B${pt2(Bp[0],Bp[1])}$ et $C${pt2(C[0],C[1])}$.`,steps:[
    numQ(`Le produit scalaire $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ vaut :`,dot,[u[0]*v[1]-u[1]*v[0],-dot,u[0]*v[0]-u[1]*v[1],u[0]+v[0]+u[1]+v[1]].filter(x=>x!==dot),`$\\overrightarrow{AB}\\begin{pmatrix}${u[0]}\\\\${u[1]}\\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix}${v[0]}\\\\${v[1]}\\end{pmatrix}$, donc $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=${u[0]}\\times${par(v[0])}+${par(u[1])}\\times${par(v[1])}=${dot}$.`),
    frQ(`On calcule $AB=10$ et $AC=${nv}$. Alors $\\cos\\widehat{BAC}$ vaut :`,cs,[F(-dot,10*nv),F(dot,10+nv),F(Math.abs(u[0]*v[1]-u[1]*v[0]),10*nv),F(dot,100),F(10*nv,Math.abs(dot)+10*nv)],`$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=AB\\times AC\\times\\cos\\widehat{BAC}$, donc $\\cos\\widehat{BAC}=\\dfrac{${dot}}{10\\times${nv}}=${fl(cs)}$. ${dot>0?'Le cosinus est positif : l\'angle est aigu.':'Le cosinus est négatif : l\'angle est obtus.'}`),
    Q(`La hauteur issue de $C$ est la droite passant par $C$ et perpendiculaire à $(AB)$. Elle a pour équation :`,m(line(a,b,c)),[m(line(a,b,-(a*A[0]+b*A[1]))),m(line(-b,a,-(-b*C[0]+a*C[1]))),m(line(a,b,-c)),m(line(a,-b,-(a*C[0]-b*C[1])))],`$\\overrightarrow{AB}\\begin{pmatrix}${u[0]}\\\\${u[1]}\\end{pmatrix}$ est un vecteur normal à la hauteur, tout comme $\\begin{pmatrix}${a}\\\\${b}\\end{pmatrix}$ : son équation s'écrit $${line(a,b,0).replace(/=0$/,'')}+c=0$. Elle passe par $C$ : $${a}\\times${par(C[0])}+${par(b)}\\times${par(C[1])}+c=0$, soit $c=${c}$.`),
    Q(`Le cercle de diamètre $[AB]$ a pour :`,cr(I0,5),[cr(I0,10),cr(A,10),cr([u[0]/2,u[1]/2],5),cr(Bp,5)],`Son centre est le milieu de $[AB]$, soit $${pt2(I0[0],I0[1])}$, et son rayon est la moitié de $AB=10$, soit $5$. Un point $M$ est sur ce cercle quand $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$.`)]};});

// 10. L'étude complète (produit avec l'exponentielle)
B.push(()=>{let a,k;do{a=R(1,5);k=NZ(-5,4);}while(k===-1);const b=a*k,x0=-(1+k),u=lin(a,b),d=lin(a,a+b),ex=n=>n===1?'e':`e^{${n}}`,mn=mono(-a,ex(x0));
  return{title:'L\'étude complète',format:'Problème en chaîne',intro:`$f$ est la fonction définie sur $\\mathbb{R}$ par $f(x)=(${u})e^x$.`,steps:[
    Q(`Pour tout réel $x$, $f'(x)$ est égal à :`,m(`(${d})e^x`),[m(mono(a,'e^x')),m(`(${u})e^x`),m(`(${lin(a,b-a)})e^x`),m(`(${u})e^{x-1}`)],`$(uv)'=u'v+uv'$ avec $u(x)=${u}$ et $v(x)=e^x$, qui est sa propre dérivée : $f'(x)=${mono(a,'e^x')}+(${u})e^x=(${d})e^x$.`),
    Q(`Le signe de $f'(x)$ est celui de :`,m(d),[m(u),m('e^x'),m(lin(-a,-(a+b))),m(lin(a,b-a))],`Pour tout réel $x$, $e^x$ est strictement positif. Le signe de $f'(x)$ est donc celui de l'autre facteur, $${d}$.`),
    numQ(`La fonction $f$ admet un minimum en $x$ égal à :`,x0,[-x0,-k,x0-1,x0+1,k].filter(x=>x!==x0),`$${d}$ s'annule en $x=${x0}$ ; il est négatif avant, positif après. $f$ est donc décroissante puis croissante : elle admet un minimum en $${x0}$.`),
    Q(`Ce minimum vaut :`,m(mn),[m(mono(a,ex(x0))),m('0'),m(mono(-a,ex(-x0))),m(mono(x0===1?-a-1:-a*x0,ex(x0)))],`$f(${x0})=(${a===1?x0:a+'\\times'+par(x0)}${sg(b)})\\,${ex(x0)}=${mn}$.`),
    Q(`La tangente à la courbe de $f$ au point d'abscisse $0$ a pour équation :`,m('y='+lin(a+b,b)),[m('y='+lin(b,a+b)),m('y='+lin(a,b)),m('y='+lin(a+b,0)),m('y='+lin(a+b,-b))],`$f(0)=${b}\\times e^0=${b}$ et $f'(0)=${par(a+b)}\\times e^0=${a+b}$. La tangente a pour équation $y=f'(0)\\,x+f(0)$, soit $y=${lin(a+b,b)}$.`)]};});
})(typeof window!=='undefined'?window:globalThis);
