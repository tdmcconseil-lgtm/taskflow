/* Sans faute, classe de Première. Fichier 2 : variations et optimisation, exponentielle, trigonométrie,
   produit scalaire, géométrie repérée. */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,GEN=QCM.GEN;
const {R,P,NZ,shuf,gcd,F,I,fadd,fsub,fmul,fdiv,fval,num,fl,fr,par,sg,mono,st,lin,poly,pt,vec,setF,Q,numQ,frQ,vcol}=H;
const {m,cube}=QCM.P1;
const rnd=H.rand;
const deg=x=>'$'+num(x)+'^\\circ$';
const sset=a=>'$\\left\\{'+a.join('\\,;')+'\\right\\}$';
QCM.P1.deg=deg;QCM.P1.sset=sset;

/* ================= 6. Variations et optimisation ================= */
GEN.vao=[
()=>{const a=R(-5,3),b=a+R(2,6),k=R(0,2),I0=`$[${a}\\,;${b}]$`,o=['$f$ est strictement croissante','$f$ est strictement décroissante','$f$ est constante','$f$ est strictement positive','$f$ est strictement négative'];
  const txt=[`$f'(x)>0$`,`$f'(x)<0$`,`$f'(x)=0$`][k],bad=k===0?[o[1],o[2],o[3]]:k===1?[o[0],o[2],o[4]]:[o[0],o[1],o[3]];
  return Q(`$f$ est dérivable sur ${I0} et, pour tout $x$ de cet intervalle, ${txt}. Alors, sur ${I0} :`,o[k],bad,`C'est le signe de la dérivée qui donne le sens de variation : dérivée strictement positive, fonction strictement croissante ; dérivée strictement négative, fonction strictement décroissante ; dérivée toujours égale à zéro, fonction constante. Le signe de $f'$ ne dit rien du signe de $f$.`);},
()=>{const a=NZ(-7,7),k=P([2,3,4,-2,-3,-4]),up=k>0,o=[`décroissante sur $]-\\infty\\,;${a}]$ puis croissante sur $[${a}\\,;+\\infty[$`,`croissante sur $]-\\infty\\,;${a}]$ puis décroissante sur $[${a}\\,;+\\infty[$`,'croissante sur $\\mathbb{R}$','décroissante sur $\\mathbb{R}$'];
  return Q(`$f$ est dérivable sur $\\mathbb{R}$ et $f'(x)=${k}(x${sg(-a)})$. Alors $f$ est :`,o[up?0:1],[o[up?1:0],o[2],o[3]],`$f'(x)$ s'annule en $${a}$. Comme $${k}$ est ${up?'positif':'négatif'}, $f'(x)$ est ${up?'négatif':'positif'} avant $${a}$ et ${up?'positif':'négatif'} après : $f$ est ${o[up?0:1]}.`);},
()=>{let a,x0,c;do{a=P([1,2,3,-1,-2]);x0=NZ(-6,6);c=R(-8,8);}while(c===x0||c===-x0);const b=-2*a*x0;
  return numQ(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=${poly(a,b,c)}$. Elle atteint son ${a>0?'minimum':'maximum'} en $x$ égal à :`,x0,[-x0,2*x0,b,c].filter(x=>x!==x0),`$f'(x)=${lin(2*a,b)}$ s'annule pour $x=${x0}$ et change de signe : c'est là que $f$ atteint son ${a>0?'minimum':'maximum'}. On retrouve $-\\dfrac{b}{2a}$.`);},
()=>{const a=R(2,9),b=NZ(-7,7),k=R(0,6),f=[['x^2'+sg(a),0],[mono(a,'x^3')+st(b,'x'),1],['x^2'+st(b,'x'),2],['\\dfrac{'+a+'}{x}',1],['|x|'+sg(-a),0],['x^3'+sg(a),2],['x^4-'+mono(a,'x^2'),0]][k];
  const o=['paire','impaire','ni paire ni impaire','à la fois paire et impaire'];
  return Q(`La fonction $f$ définie par $f(x)=${f[0]}$ est :`,o[f[1]],o.filter((x,i)=>i!==f[1]),f[1]===0?`Pour tout $x$, $f(-x)=f(x)$ : la fonction est paire et sa courbe est symétrique par rapport à l'axe des ordonnées.`:f[1]===1?`Pour tout $x$ de l'ensemble de définition, $f(-x)=-f(x)$ : la fonction est impaire et sa courbe est symétrique par rapport à l'origine.`:`On compare $f(1)$ et $f(-1)$ : ils ne sont ni égaux ni opposés. La fonction n'est donc ni paire ni impaire.`);},
()=>{let r1,r2,d;do{r1=R(-5,3);r2=r1+2*R(1,3);d=R(-5,5);}while(r1===-r2||r1*r2===0);const b=-3*(r1+r2)/2,c=3*r1*r2;
  return Q(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=${cube(1,b,c,d)}$. Sa dérivée $f'$ s'annule pour $x$ égal à :`,setF([I(r1),I(r2)]),[setF([I(-r1),I(-r2)]),setF([I(r1)]),setF([I(r1+r2),I(r1*r2)]),setF([I(r1),I(-r2)])],`$f'(x)=${poly(3,2*b,c)}=3(x${sg(-r1)})(x${sg(-r2)})$. Elle s'annule en $${r1}$ et en $${r2}$ : en ces points, la tangente à la courbe est horizontale.`);},
()=>{let r1,r2,d;do{r1=R(-5,3);r2=r1+2*R(1,3);d=R(-5,5);}while(r1*r2===0);const b=-3*(r1+r2)/2,c=3*r1*r2;
  return Q(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=${cube(1,b,c,d)}$, et $f'(x)=3(x${sg(-r1)})(x${sg(-r2)})$. La fonction $f$ est décroissante sur :`,`$[${r1}\\,;${r2}]$`,[`$]-\\infty\\,;${r1}]$`,`$[${r2}\\,;+\\infty[$`,'$\\mathbb{R}$'],`$f'(x)$ est un trinôme de coefficient dominant positif : il est négatif entre ses racines $${r1}$ et $${r2}$. Sur $[${r1}\\,;${r2}]$, la dérivée est négative ou égale à zéro, donc $f$ est décroissante.`);},
()=>{let r1,r2,d;do{r1=R(-3,1);r2=r1+2*R(1,2);d=R(-4,6);}while(r1*r2===0);const b=-3*(r1+r2)/2,c=3*r1*r2,f=x=>x*x*x+b*x*x+c*x+d,g=f(r1);
  return numQ(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=${cube(1,b,c,d)}$, et $f'(x)=3(x${sg(-r1)})(x${sg(-r2)})$. Le maximum local de $f$ vaut :`,g,[f(r2),r1,d,r2].filter(x=>x!==g),`$f'$ est positive avant $${r1}$, négative entre $${r1}$ et $${r2}$, positive après : $f$ monte, descend, puis remonte. Le maximum local est atteint en $x=${r1}$ et vaut $f(${r1})=${num(g)}$.`);},
()=>{const k=R(2,12);
  return numQ(`Le coût moyen de fabrication, en euros par objet, est $C(x)=x+\\dfrac{${k*k}}{x}$ pour $x$ centaines d'objets ($x>0$). Ce coût moyen est minimal pour $x$ égal à :`,k,[k*k,2*k,k*k/2,1].filter(x=>x!==k),`$C'(x)=1-\\dfrac{${k*k}}{x^2}=\\dfrac{x^2-${k*k}}{x^2}$, qui est négatif pour $x<${k}$ et positif pour $x>${k}$. Le coût moyen décroît puis croît : il est minimal en $x=${k}$ et vaut alors $${2*k}$.`);},
()=>{const a=6*R(1,8);
  return numQ(`Dans une feuille carrée de côté $${a}$\u00a0cm, on découpe à chaque coin un carré de côté $x$\u00a0cm, puis on plie pour former une boîte sans couvercle de volume $V(x)=x(${a}-2x)^2$, avec $0<x<${a/2}$. Le volume est maximal pour $x$ égal à :`,a/6,[a/2,a/4,a/3,a/12],`$V'(x)=(${a}-2x)^2-4x(${a}-2x)=(${a}-2x)(${a}-6x)$. Sur $]0\\,;${a/2}[$, $V'$ est positive avant $x=${a/6}$ et négative après : le volume est maximal pour $x=${a/6}$.`);},
()=>{if(rnd()<.5){const a=NZ(-5,5),o=['toujours au-dessus de cette tangente, ou sur elle','toujours en dessous de cette tangente, ou sur elle',`au-dessus de la tangente avant $${a}$ et en dessous après`,`en dessous de la tangente avant $${a}$ et au-dessus après`];
    return Q(`$f$ est la fonction carré, $f(x)=x^2$. On considère la tangente à sa courbe au point d'abscisse $${a}$, d'équation $y=${lin(2*a,-a*a)}$. La courbe de $f$ est :`,o[0],[o[1],o[2],o[3]],`On étudie le signe de la différence : $x^2-(${lin(2*a,-a*a)})=${poly(1,-2*a,a*a)}=(x${sg(-a)})^2$. Un carré est toujours positif ou égal à zéro : la courbe est au-dessus de sa tangente, avec un seul point commun.`);}
  const p=R(1,4);
  return Q(`$f(x)=x^3$ et $g(x)=${lin(3*p*p,-2*p*p*p)}$. On admet que $f(x)-g(x)=(x-${p})^2(x+${2*p})$. La courbe de $f$ est au-dessus de celle de $g$, ou sur elle, exactement pour $x$ appartenant à :`,`$[${-2*p}\\,;+\\infty[$`,[`$]-\\infty\\,;${-2*p}]$`,`$[${p}\\,;+\\infty[$`,'$\\mathbb{R}$',`$[${-2*p}\\,;${p}]$`],`$(x-${p})^2$ est toujours positif ou égal à zéro : le signe de $f(x)-g(x)$ est celui de $x+${2*p}$. Donc $f(x)\\geq g(x)$ exactement quand $x\\geq ${-2*p}$.`);}
];

/* ================= 7. Fonction exponentielle ================= */
const ex=s=>'e^{'+s+'}';
GEN.exp=[
()=>{const k=R(2,9),t=R(0,3);
  if(t===0)return Q(`$${k}e^0$ est égal à :`,m(String(k)),['$0$',m(k+'e'),'$1$'],`$e^0=1$, donc $${k}e^0=${k}$.`);
  if(t===1)return Q(`$e^0+${k}$ est égal à :`,m(String(k+1)),[m(String(k)),m('e+'+k),m(k+'e')],`$e^0=1$, donc $e^0+${k}=${k+1}$.`);
  if(t===2)return Q(`$e^1$ est égal à :`,'$e$',['$1$','$0$','$e^0$'],`Le nombre $e$ est par définition $e^1$, l'image de $1$ par la fonction exponentielle. $e\\approx 2{,}718$.`);
  return Q(`$e^0\\times e^${k}$ est égal à :`,m('e^'+k),['$0$','$1$',m('e^{'+k+'}+1')],`$e^0=1$, et multiplier par $1$ ne change rien : $e^0\\times e^${k}=e^${k}$.`);},
()=>{let a,b;do{a=NZ(-6,6);b=NZ(-6,6);}while(a+b===0||a+b===1||a*b===a+b||a-b===a+b||a-b===0);
  return Q(`$${ex(a)}\\times ${ex(b)}$ est égal à :`,m(ex(a+b)),[m(ex(a*b)),m(ex(a-b)),m('2'+ex(a+b))],`On additionne les exposants : $e^{a}\\times e^{b}=e^{a+b}$. Ici $${ex(a)}\\times ${ex(b)}=${ex(a+'+'+par(b))}=${ex(a+b)}$.`);},
()=>{if(rnd()<.5){let a,b;do{a=NZ(-6,7);b=NZ(-6,7);}while(a===b||a-b===1||a+b===a-b||a+b===0);
    return Q(`$\\dfrac{${ex(a)}}{${ex(b)}}$ est égal à :`,m(ex(a-b)),[m(ex(a+b)),m(ex(b-a)),m(ex(fl(F(a,b))))].filter(x=>x!==m(ex(a-b))),`On soustrait les exposants : $\\dfrac{e^{a}}{e^{b}}=e^{a-b}$. Ici $${ex(a+'-'+par(b))}=${ex(a-b)}$.`);}
  let a,n;do{a=NZ(-5,5);n=R(2,4);}while(a*n===a+n||Math.pow(a,n)===a*n);
  return Q(`$\\left(${ex(a)}\\right)^{${n}}$ est égal à :`,m(ex(a*n)),[m(ex(a+n)),m(ex(Math.pow(a,n))),m(n+ex(a))],`On multiplie les exposants : $(e^{a})^{n}=e^{an}$. Ici $${ex(a+'\\times'+n)}=${ex(a*n)}$.`);},
()=>{const k=R(2,9),t=R(0,3);
  if(t===0)return Q(`L'équation $e^x=-${k}$ :`,`n'a aucune solution`,[`a pour solution $x=-${k}$`,`a pour solution $x=0$`,`a deux solutions`],`Pour tout réel $x$, $e^x$ est strictement positif. Il ne peut donc jamais être égal à $-${k}$.`);
  if(t===1)return Q(`Pour tout réel $x$, le nombre $e^{${mono(-k,'x')}}$ est :`,'strictement positif',['strictement négatif','du signe de $x$','du signe contraire de celui de $x$'],`Une exponentielle est toujours strictement positive, quel que soit son exposant.`);
  if(t===2)return Q(`Pour tout réel $x$, $e^{-x}$ est égal à :`,'$\\dfrac{1}{e^x}$',['$-e^x$','$\\dfrac{1}{e^{-x}}$','$e^x-1$'],`$e^x\\times e^{-x}=e^0=1$ : $e^{-x}$ est l'inverse de $e^x$.`);
  return Q(`L'équation $e^x=1$ a pour solution :`,'$x=0$',['$x=1$','$x=e$','aucun réel'],`$e^0=1$, et la fonction exponentielle est strictement croissante : elle ne prend la valeur $1$ qu'une seule fois, en $x=0$.`);},
()=>{let a,b,c,d;do{a=NZ(-4,5);b=NZ(-6,6);c=NZ(-4,5);d=NZ(-6,6);}while(a+c===0||a*c===a+c||a-c===0||b+d===0||b*d===b+d);const g=m(ex(lin(a+c,b+d)));
  return Q(`Pour tout réel $x$, $${ex(lin(a,b))}\\times ${ex(lin(c,d))}$ est égal à :`,g,[m(ex(lin(a*c,b*d))),m(ex(lin(a+c,b*d))),m(ex(lin(a-c,b-d))),m(ex(lin(a*c,b+d)))].filter(x=>x!==g),`On additionne les exposants : $(${lin(a,b)})+(${lin(c,d)})=${lin(a+c,b+d)}$. Le produit vaut $${ex(lin(a+c,b+d))}$.`);},
()=>{const a=P([2,3,4,5,-2,-3,-4,-5]),k=P([1,1,2,3,5]),E=ex(mono(a,'x')),g=m(k*a+E);
  return Q(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=${mono(k,E)}$. Alors $f'(x)$ est égal à :`,g,[m(mono(k,E)),m(mono(k*a,'x')+E),m(k*a+'e^x'),m(mono(k,ex(mono(a-1,'x')))),m(mono(k+a,E))].filter(x=>x!==g),`La dérivée de $t\\mapsto e^{at}$ est $t\\mapsto ae^{at}$. Ici $a=${a}$ : ${k===1?'':'on garde le coefficient $'+k+'$ et '}$f'(x)=${k===1?'':k+'\\times'+par(a)+E+'='}${k*a}${E}$.`);},
()=>{let a,b,c;do{a=NZ(-5,5);b=NZ(-7,7);c=NZ(-7,7);}while(c===b||Math.abs(a)===1);const one=rnd()<.4,g=one?F(-b,a):F(c-b,a);
  return frQ(one?`L'équation $${ex(lin(a,b))}=1$ a pour solution :`:`L'équation $${ex(lin(a,b))}=${ex(c)}$ a pour solution :`,g,one?[F(b,a),F(1-b,a),I(-b)]:[F(c+b,a),F(b-c,a),I(c-b)],one?`$1=e^0$ et deux exponentielles sont égales quand leurs exposants sont égaux : $${lin(a,b)}=0$, soit $x=${fl(g)}$.`:`Deux exponentielles sont égales quand leurs exposants sont égaux : $${lin(a,b)}=${c}$, soit $x=${fl(g)}$.`);},
()=>{let a,b;do{a=NZ(-5,5);b=NZ(-7,7);}while(a+b===0||a===b);const g=m(`(${lin(a,a+b)})e^x`);
  return Q(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=(${lin(a,b)})e^x$. Alors $f'(x)$ est égal à :`,g,[m(mono(a,'e^x')),m(`(${lin(a,b)})e^x`),m(`(${lin(a,b-a)})e^x`),m(`(${lin(a,b)})e^{x-1}`)],`$(uv)'=u'v+uv'$ avec $u=${lin(a,b)}$, $u'=${a}$, $v=e^x$, $v'=e^x$ : $f'(x)=${mono(a,'e^x')}+(${lin(a,b)})e^x=(${lin(a,a+b)})e^x$.`);},
()=>{const a=NZ(-6,7);
  return numQ(`$f$ est définie sur $\\mathbb{R}$ par $f(x)=(x${sg(-a)})e^x$. Elle admet un minimum en $x$ égal à :`,a-1,[a,a+1,-a,0,1-a].filter(x=>x!==a-1),`$f'(x)=e^x+(x${sg(-a)})e^x=(${lin(1,1-a)})e^x$. Comme $e^x>0$, $f'(x)$ a le signe de $${lin(1,1-a)}$ : négatif avant $${a-1}$, positif après. Le minimum est atteint en $x=${a-1}$.`);},
()=>{if(rnd()<.5){const k=R(1,7);
    return Q(`Pour tout réel $x$, $\\left(e^x+${mono(k,'e^{-x}')}\\right)^2-\\left(e^x-${mono(k,'e^{-x}')}\\right)^2$ est égal à :`,m(String(4*k)),[m(String(2*k)),'$0$',m(4*k+'e^{2x}'),m(2*k*k+'e^{-2x}')],`On développe : les termes $e^{2x}$ et $${k*k===1?'':k*k}e^{-2x}$ s'éliminent, il reste $2\\times${k}e^xe^{-x}+2\\times${k}e^xe^{-x}=${4*k}e^0=${4*k}$.`);}
  const a=P([2,3,-2,-3,4,-1]),o=[`géométrique de raison $${ex(a)}$`,`arithmétique de raison $${a}$`,`géométrique de raison $${a}$`,`arithmétique de raison $${ex(a)}$`];
  return Q(`La suite $(u_n)$ est définie pour tout entier $n$ par $u_n=${ex(mono(a,'n'))}$. Cette suite est :`,o[0],[o[1],o[2],o[3]],`$u_{n+1}=${ex(mono(a,'(n+1)'))}=${ex(mono(a,'n'))}\\times ${ex(a)}=u_n\\times ${ex(a)}$. On passe d'un terme au suivant en multipliant par $${ex(a)}$ : la suite est géométrique.`);}
];

/* ================= 8. Trigonométrie ================= */
const piF=(n,d)=>{const f=F(n,d),a=Math.abs(f.n),s=f.n<0?'-':'';if(f.n===0)return'0';if(f.d===1)return s+(a===1?'':a)+'\\pi';return s+'\\dfrac{'+(a===1?'':a)+'\\pi}{'+f.d+'}';};
const VAL={0:'0',1:'\\dfrac{1}{2}',2:'\\dfrac{\\sqrt{2}}{2}',3:'\\dfrac{\\sqrt{3}}{2}',4:'1'};
// angle = k * 15 degrés ; cosinus et sinus exacts pour les multiples de 30 et de 45 degrés
const trig=k=>{k=((k%24)+24)%24;const d=k*15,ref=d<=90?d:d<=180?180-d:d<=270?d-180:360-d,ci={0:4,30:3,45:2,60:1,90:0}[ref],si={0:0,30:1,45:2,60:3,90:4}[ref];
  const cs=(d>90&&d<270)?-1:1,ss=d>180?-1:1,w=(i,s)=>i===0?'0':(s<0?'-':'')+VAL[i];return{c:w(ci,cs),s:w(si,ss),ci,si,cs:ci===0?0:cs,ss:si===0?0:ss};};
const ang=k=>piF(k,12); // k*15 degrés = k*pi/12
QCM.P1.piF=piF;
GEN.tri=[
()=>{const t=P([[30,1,6],[45,1,4],[60,1,3],[90,1,2],[180,1,1],[360,2,1]]),all=['\\dfrac{\\pi}{6}','\\dfrac{\\pi}{4}','\\dfrac{\\pi}{3}','\\dfrac{\\pi}{2}','\\pi','2\\pi','\\dfrac{\\pi}{'+t[0]+'}'],g=piF(t[1],t[2]);
  return Q(`Un angle de $${t[0]}^\\circ$ mesure, en radians :`,m(g),shuf(all.filter(x=>x!==g)).slice(0,3).map(m),`$180^\\circ$ correspondent à $\\pi$ radians. Donc $${t[0]}^\\circ=${t[0]}\\times\\dfrac{\\pi}{180}=${g}$.`);},
()=>{const k=P([0,2,3,4,6]),cosine=rnd()<.5,t=trig(k),g=cosine?t.c:t.s,all=['0','\\dfrac{1}{2}','\\dfrac{\\sqrt{2}}{2}','\\dfrac{\\sqrt{3}}{2}','1'];
  return Q(`$\\${cosine?'cos':'sin'}\\left(${ang(k)}\\right)$ est égal à :`.replace('\\left(0\\right)','(0)'),m(g),shuf(all.filter(x=>x!==g)).slice(0,3).map(m),`Valeurs à connaître pour $0$, $\\dfrac{\\pi}{6}$, $\\dfrac{\\pi}{4}$, $\\dfrac{\\pi}{3}$, $\\dfrac{\\pi}{2}$ : les cosinus valent $1$, $\\dfrac{\\sqrt{3}}{2}$, $\\dfrac{\\sqrt{2}}{2}$, $\\dfrac{1}{2}$, $0$ et les sinus les mêmes valeurs dans l'ordre inverse.`);},
()=>{const t=P([[0,'0',1,0],[6,'\\dfrac{\\pi}{2}',0,1],[12,'\\pi',-1,0],[18,'\\dfrac{3\\pi}{2}',0,-1],[24,'2\\pi',1,0],[-6,'-\\dfrac{\\pi}{2}',0,-1],[-12,'-\\pi',-1,0]]),g=pt(t[2],t[3]);
  return Q(`Sur le cercle trigonométrique, le point image du réel $${t[1]}$ a pour coordonnées :`,g,[pt(1,0),pt(0,1),pt(-1,0),pt(0,-1)].filter(x=>x!==g),`On part du point $(1\\,;0)$ et on parcourt le cercle : un quart de tour correspond à $\\dfrac{\\pi}{2}$, un demi-tour à $\\pi$, un tour complet à $2\\pi$, dans le sens direct si le réel est positif. Le point obtenu est ${g}.`);},
()=>{const k=P([8,9,10,14,15,16,18,20,21,22,5,7]),g=k*15;
  return Q(`Un angle de $${ang(k)}$ radians mesure, en degrés :`,deg(g),[deg(360-g),deg(g>180?g-180:180-g),deg(g+30),deg(g-30),deg(g/2)].filter(x=>x!==deg(g)),`$\\pi$ radians correspondent à $180^\\circ$ : on remplace $\\pi$ par $180^\\circ$. $${ang(k)}=${g}^\\circ$.`);},
()=>{const r=R(2,9),t=P([[1,2],[1,3],[2,3],[1,4],[3,4],[1,6],[5,6],[1,1]]),g=piF(r*t[0],t[1]);
  return Q(`Sur un cercle de rayon $${r}$\u00a0cm, un arc intercepté par un angle au centre de $${piF(t[0],t[1])}$ radians a pour longueur, en cm :`,m(g),[m(piF(2*r*t[0],t[1])),m(piF(t[0],t[1])),m(piF(r*r*t[0],2*t[1])),m(piF(r*t[0],2*t[1]))].filter(x=>x!==m(g)),`La longueur d'un arc est le produit du rayon par l'angle en radians : $${r}\\times${piF(t[0],t[1])}=${g}$.`);},
()=>{const k=P([8,9,10,14,15,16,20,21,22,-4,-3,-8,-9,-10]),t=trig(k),o=(c,s)=>`$\\cos t${c>0?'>':'<'}0$ et $\\sin t${s>0?'>':'<'}0$`;
  return Q(`Soit $t=${ang(k)}$. Les signes de $\\cos t$ et de $\\sin t$ sont :`,o(t.cs,t.ss),[o(-t.cs,t.ss),o(t.cs,-t.ss),o(-t.cs,-t.ss)],`On place le point image de $t$ sur le cercle trigonométrique : son abscisse est $\\cos t$, son ordonnée est $\\sin t$. Ici l'abscisse est ${t.cs>0?'positive':'négative'} et l'ordonnée ${t.ss>0?'positive':'négative'}.`);},
()=>{const k=P([8,9,10,14,15,16,20,21,22]),cosine=rnd()<.5,t=trig(k),g=cosine?t.c:t.s,o=cosine?t.s:t.c,neg=x=>x.charAt(0)==='-'?x.slice(1):'-'+x;
  return Q(`$\\${cosine?'cos':'sin'}\\left(${ang(k)}\\right)$ est égal à :`,m(g),[m(neg(g)),m(o),m(neg(o)),'$0$'].filter(x=>x!==m(g)),`Le point image de $${ang(k)}$ se déduit par symétrie d'un point du premier quart de cercle : mêmes valeurs au signe près. Ici ${cosine?'l\'abscisse':'l\'ordonnée'} vaut $${g}$.`);},
()=>{const k0=P([2,3,4,8,9,10,14,15,16,20,21,22]),turn=P([1,2,-1]),k=k0+24*turn,cosine=rnd()<.5,t=trig(k0),g=cosine?t.c:t.s,o=cosine?t.s:t.c,neg=x=>x.charAt(0)==='-'?x.slice(1):'-'+x;
  return Q(`$\\${cosine?'cos':'sin'}\\left(${ang(k)}\\right)$ est égal à :`,m(g),[m(neg(g)),m(o),m(neg(o)),'$0$'].filter(x=>x!==m(g)),`Ajouter ou retrancher $2\\pi$ fait faire un tour complet : on retombe sur le même point du cercle. $${ang(k)}=${ang(k0)}${turn>0?'+':'-'}${Math.abs(turn)===1?'':Math.abs(turn)+'\\times'}2\\pi$, donc le résultat est celui de $${ang(k0)}$ : $${g}$.`);},
()=>{const T=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[4,3,5],[12,5,13]]),q=R(1,3),known=rnd()<.5; // quadrant 1 à 3 après le premier : 2e, 3e, 4e
  const cs=q===3?1:-1,ss=q===1?1:-1,iv=['','$\\left]\\dfrac{\\pi}{2}\\,;\\pi\\right[$','$\\left]\\pi\\,;\\dfrac{3\\pi}{2}\\right[$','$\\left]\\dfrac{3\\pi}{2}\\,;2\\pi\\right[$'][q];
  const kn=known?F(cs*T[0],T[2]):F(ss*T[0],T[2]),g=known?F(ss*T[1],T[2]):F(cs*T[1],T[2]);
  return frQ(`$x$ est un réel de l'intervalle ${iv} tel que $\\${known?'cos':'sin'} x=${fl(kn)}$. Alors $\\${known?'sin':'cos'} x$ vaut :`,g,[F(-g.n,g.d),F(T[2]-T[0],T[2]),F(T[0],T[2]),F(-T[0],T[2])],`$\\cos^2x+\\sin^2x=1$, donc $\\${known?'sin':'cos'}^2x=1-\\dfrac{${T[0]*T[0]}}{${T[2]*T[2]}}=\\dfrac{${T[1]*T[1]}}{${T[2]*T[2]}}$. Sur cet intervalle, ${known?'le sinus':'le cosinus'} est ${g.n>0?'positif':'négatif'} : $\\${known?'sin':'cos'} x=${fl(g)}$.`);},
()=>{const E=[['cos','\\dfrac{1}{2}',[-4,4],[4,8],[4]],['cos','-\\dfrac{1}{2}',[-8,8],[8,16],[8]],['sin','\\dfrac{1}{2}',[2,10],[-2,2],[2]],['sin','-\\dfrac{1}{2}',[-10,-2],[-2,2],[-2]],['cos','\\dfrac{\\sqrt{2}}{2}',[-3,3],[3,9],[3]],['cos','-\\dfrac{\\sqrt{2}}{2}',[-9,9],[9,15],[9]],['sin','\\dfrac{\\sqrt{2}}{2}',[3,9],[-3,3],[3]],['sin','-\\dfrac{\\sqrt{2}}{2}',[-9,-3],[-3,3],[-3]],['cos','\\dfrac{\\sqrt{3}}{2}',[-2,2],[2,10],[2]],['sin','\\dfrac{\\sqrt{3}}{2}',[4,8],[-4,4],[4]],['cos','-\\dfrac{\\sqrt{3}}{2}',[-10,10],[10,14],[10]],['sin','-\\dfrac{\\sqrt{3}}{2}',[-8,-4],[-4,4],[-4]]],e=P(E),S=a=>sset(a.map(ang));
  return Q(`Dans l'intervalle $]-\\pi\\,;\\pi]$, les solutions de l'équation $\\${e[0]} x=${e[1]}$ sont :`,S(e[2]),[S(e[3]),S(e[4]),S((e[0]==='cos'?e[2].map(x=>x>0?12-x:-12-x):[e[2][0],e[2][0]>0?e[2][0]-12:e[2][0]+12]).sort((a,b)=>a-b))],`On cherche sur le cercle trigonométrique les points ${e[0]==='cos'?'d\'abscisse':'d\'ordonnée'} $${e[1]}$ : il y en a deux, ${e[0]==='cos'?'symétriques par rapport à l\'axe des abscisses':'symétriques par rapport à l\'axe des ordonnées'}. Dans $]-\\pi\\,;\\pi]$, ils correspondent à $${ang(e[2][0])}$ et $${ang(e[2][1])}$.`);}
];

/* ================= 9. Produit scalaire ================= */
const U='\\vec{u}',W='\\vec{v}',dot=(a,b)=>a+'\\cdot'+b,nrm=a=>'\\lVert'+a+'\\rVert';
GEN.ps=[
()=>{let a,b,c,d;do{a=NZ(-6,6);b=NZ(-6,6);c=NZ(-6,6);d=NZ(-6,6);}while(a*d+b*c===a*c+b*d);const g=a*c+b*d;
  return numQ(`Dans un repère orthonormé, $${U}${vec(a,b)}$ et $${W}${vec(c,d)}$. Le produit scalaire $${dot(U,W)}$ vaut :`,g,[a*d+b*c,a*c-b*d,(a+c)*(b+d),a+b+c+d].filter(x=>x!==g),`$${dot(U,W)}=xx'+yy'=${a}\\times${par(c)}+${par(b)}\\times${par(d)}=${num(g)}$.`);},
()=>{const T=P([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]),sw=rnd()<.5,x=(sw?T[1]:T[0])*P([1,-1]),y=(sw?T[0]:T[1])*P([1,-1]);
  return numQ(`Dans un repère orthonormé, $${U}${vec(x,y)}$. La norme $${nrm(U)}$ vaut :`,T[2],[T[0]+T[1],T[0]*T[0]+T[1]*T[1],Math.abs(T[1]-T[0]),T[2]*2].filter(v=>v!==T[2]),`$${nrm(U)}=\\sqrt{x^2+y^2}=\\sqrt{${x*x}+${y*y}}=\\sqrt{${x*x+y*y}}=${T[2]}$.`);},
()=>{let a,b,k;do{a=NZ(-6,6);b=NZ(-6,6);k=P([1,1,-1,2]);}while(Math.abs(a)===Math.abs(b));const g=vcol(-b*k,a*k);
  return Q(`Dans un repère orthonormé, $${U}${vec(a,b)}$. Lequel de ces vecteurs est orthogonal à $${U}$ ?`,g,[vcol(b*k,a*k),vcol(-a*k,-b*k),vcol(a*k,-b*k)],`Deux vecteurs sont orthogonaux quand leur produit scalaire vaut zéro. Avec ${g} : $${a}\\times${par(-b*k)}+${par(b)}\\times${par(a*k)}=0$.`);},
()=>{const t=P([[60,'\\dfrac{1}{2}',.5],[120,'-\\dfrac{1}{2}',-.5],[0,'1',1],[180,'-1',-1],[90,'0',0]]),a=R(2,7),b=2*R(1,5),g=a*b*t[2];
  return numQ(`$${nrm(U)}=${a}$, $${nrm(W)}=${b}$ et l'angle entre $${U}$ et $${W}$ mesure $${t[0]}^\\circ$. Le produit scalaire $${dot(U,W)}$ vaut :`,g,[a*b,-g,a*b/2,a+b,-a*b].filter(x=>x!==g),`$${dot(U,W)}=${nrm(U)}\\times${nrm(W)}\\times\\cos(${t[0]}^\\circ)=${a}\\times${b}\\times${t[1].charAt(0)==='-'?'\\left('+t[1]+'\\right)':t[1]}=${num(g)}$.`);},
()=>{const p=R(3,9),q=R(2,8),same=rnd()<.5,g=same?p*q:-p*q;
  return numQ(`$A$, $B$, $C$ sont trois points, $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. On donne $AB=${p}$ et $AH=${q}$, et ${same?'$H$ appartient à la demi-droite $[AB)$':'$A$ est situé entre $H$ et $B$'}. Alors $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ vaut :`,g,[-g,p+q,p*p,q*q].filter(x=>x!==g),`$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=\\overrightarrow{AB}\\cdot\\overrightarrow{AH}$. Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AH}$ sont colinéaires et ${same?'de même sens : le produit vaut $AB\\times AH$':'de sens contraires : le produit vaut $-AB\\times AH$'}, soit $${g}$.`);},
()=>{let a,b,c;do{a=NZ(-6,6);b=NZ(-6,6);c=NZ(-6,6);}while(Math.abs(a)===1&&Math.abs(b)===1);const g=F(-b*c,a);
  return frQ(`Dans un repère orthonormé, $${U}${vec(a,b)}$ et $${W}${vec('k',c)}$. Les vecteurs $${U}$ et $${W}$ sont orthogonaux pour $k$ égal à :`,g,[F(b*c,a),F(-a*c,b),F(a*c,b),I(-b*c)],`Orthogonaux signifie $${dot(U,W)}=0$ : $${mono(a,'k')}${sg(b*c)}=0$, soit $k=${fl(g)}$.`);},
()=>{const t=R(0,4);
  if(t<2){const a=R(2,6),b=2*R(1,5),half=t===0?1:-1,g=half>0?60:120;
    return Q(`$${nrm(U)}=${a}$, $${nrm(W)}=${b}$ et $${dot(U,W)}=${half*a*b/2}$. L'angle entre $${U}$ et $${W}$ mesure :`,deg(g),[deg(180-g),deg(30),deg(90),deg(45)],`$\\cos\\theta=\\dfrac{${dot(U,W)}}{${nrm(U)}\\times${nrm(W)}}=\\dfrac{${half*a*b/2}}{${a*b}}=${half>0?'':'-'}\\dfrac{1}{2}$, donc $\\theta=${g}^\\circ$.`);}
  const k=R(1,6),mm=R(1,5),v=t===2?[mm,mm,45]:t===3?[-mm,mm,135]:[0,mm,90];
  return Q(`Dans un repère orthonormé, $${U}${vec(k,0)}$ et $${W}${vec(v[0],v[1])}$. L'angle entre $${U}$ et $${W}$ mesure :`,deg(v[2]),[deg(45),deg(135),deg(90),deg(60),deg(30)].filter(x=>x!==deg(v[2])),`$${dot(U,W)}=${k*v[0]}$, $${nrm(U)}=${k}$, $${nrm(W)}=${v[0]===0?mm:(mm===1?'':mm)+'\\sqrt{2}'}$. Donc $\\cos\\theta=${v[2]===45?'\\dfrac{\\sqrt{2}}{2}':v[2]===135?'-\\dfrac{\\sqrt{2}}{2}':'0'}$ et $\\theta=${v[2]}^\\circ$.`);},
()=>{let a,b,p;do{a=R(2,7);b=R(2,7);p=NZ(-10,10);}while(Math.abs(p)>a*b||a*a+2*p+b*b===0);const s2=a*a+2*p+b*b;
  if(rnd()<.5)return numQ(`$${nrm(U)}=${a}$, $${nrm(W)}=${b}$ et $${dot(U,W)}=${p}$. Alors $${nrm(U+'+'+W)}^2$ vaut :`,s2,[a*a+b*b,a*a+p+b*b,(a+b)*(a+b),a*a-2*p+b*b].filter(x=>x!==s2),`$${nrm(U+'+'+W)}^2=${nrm(U)}^2+2\\,${dot(U,W)}+${nrm(W)}^2=${a*a}+2\\times${par(p)}+${b*b}=${s2}$.`);
  return numQ(`$${nrm(U)}=${a}$, $${nrm(W)}=${b}$ et $${nrm(U+'+'+W)}^2=${s2}$. Alors $${dot(U,W)}$ vaut :`,p,[2*p,s2-a*a-b*b,-p,s2-a-b].filter(x=>x!==p),`$${nrm(U+'+'+W)}^2=${nrm(U)}^2+2\\,${dot(U,W)}+${nrm(W)}^2$, donc $${dot(U,W)}=\\dfrac{${s2}-${a*a}-${b*b}}{2}=${p}$.`);},
()=>{const T=P([[3,8,60,7],[5,8,60,7],[8,15,60,13],[7,15,60,13],[3,5,120,7],[7,8,120,13],[5,16,120,19],[16,21,60,19],[5,21,60,19],[6,16,60,14],[6,10,120,14],[9,24,60,21]]),b=T[0],c=T[1],A=T[2],sgn=A===60?-1:1;
  return Q(`Dans le triangle $ABC$, $AB=${c}$, $AC=${b}$ et l'angle $\\widehat{BAC}$ mesure $${A}^\\circ$. La longueur $BC$ vaut :`,m(String(T[3])),[m(`\\sqrt{${b*b+c*c}}`),m(`\\sqrt{${b*b+c*c-sgn*b*c}}`),m(String(b+c))],`Formule d'Al-Kashi : $BC^2=AB^2+AC^2-2\\times AB\\times AC\\times\\cos\\widehat{BAC}=${c*c}+${b*b}-2\\times${c}\\times${b}\\times${A===60?'\\dfrac{1}{2}':'\\left(-\\dfrac{1}{2}\\right)'}=${T[3]*T[3]}$. Donc $BC=${T[3]}$.`);},
()=>{const D=P([[6,8,5],[8,6,5],[10,0,5],[0,10,5],[12,16,10],[16,12,10],[0,6,3],[8,0,4],[24,10,13],[10,24,13]]),x1=R(-5,3),y1=R(-5,3),x2=x1+D[0]*P([1,-1]),y2=y1+D[1]*P([1,-1]),cx=(x1+x2)/2,cy=(y1+y2)/2,r=D[2];
  return Q(`Dans un repère orthonormé, $A${'\\left('+x1+'\\,;'+y1+'\\right)'}$ et $B${'\\left('+x2+'\\,;'+y2+'\\right)'}$. L'ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ est :`,`le cercle de centre $I\\left(${cx}\\,;${cy}\\right)$ et de rayon $${r}$`,[`le cercle de centre $I\\left(${cx}\\,;${cy}\\right)$ et de rayon $${2*r}$`,`la médiatrice du segment $[AB]$`,`le cercle de centre $A$ et de rayon $${2*r}$`],`$\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ signifie que le triangle $AMB$ est rectangle en $M$ (ou que $M$ est en $A$ ou en $B$) : $M$ décrit le cercle de diamètre $[AB]$. Son centre est le milieu de $[AB]$, $I\\left(${cx}\\,;${cy}\\right)$, et son rayon est $\\dfrac{AB}{2}=\\dfrac{${2*r}}{2}=${r}$.`);}
];

/* ================= 10. Géométrie repérée ================= */
const line=(a,b,c)=>{let s=mono(a,'x');s+=b===0?'':(s&&b>0?'+':'')+mono(b,'y');if(c!==0)s+=sg(c);return s+'=0';};
const circ=(a,b,k)=>`(x${a===0?'':sg(-a)})^2+(y${b===0?'':sg(-b)})^2=${k}`.replace('(x)^2','x^2').replace('(y)^2','y^2');
QCM.P1.line=line;QCM.P1.circ=circ;
GEN.gr=[
()=>{let a,b,c;do{a=R(1,7);b=NZ(-7,7);c=NZ(-9,9);}while(Math.abs(a)===Math.abs(b)||c===b||c===a);const g=vcol(a,b);
  return Q(`Dans un repère orthonormé, la droite d'équation $${line(a,b,c)}$ admet pour vecteur normal :`,g,[vcol(-b,a),vcol(b,a),vcol(a,c)],`Pour la droite d'équation $ax+by+c=0$, le vecteur de coordonnées $(a\\,;b)$ est normal à la droite. Ici : ${g}. Le vecteur $(-b\\,;a)$ est, lui, un vecteur directeur.`);},
()=>{const r=R(2,10);
  return numQ(`Dans un repère orthonormé, le cercle d'équation $x^2+y^2=${r*r}$ a pour rayon :`,r,[r*r,r*r/2,2*r,r*r*2].filter(x=>x!==r),`$x^2+y^2=r^2$ est l'équation du cercle de centre l'origine et de rayon $r$. Ici $r^2=${r*r}$, donc $r=${r}$.`);},
()=>{const a=NZ(-7,7),b=NZ(-7,7),r=R(2,9),g=m(circ(a,b,r*r));
  return Q(`Dans un repère orthonormé, le cercle de centre $\\Omega\\left(${a}\\,;${b}\\right)$ et de rayon $${r}$ a pour équation :`,g,[m(circ(a,b,r)),m(circ(-a,-b,r*r)),m(circ(a,-b,r*r)),m(circ(-a,-b,r))],`Un point $M(x\\,;y)$ est sur le cercle quand $\\Omega M^2=r^2$ : $(x-a)^2+(y-b)^2=r^2$, soit $${circ(a,b,r*r)}$. Attention aux signes et au carré du rayon.`);},
()=>{let a,b,x0,y0,c;do{a=R(1,5);b=NZ(-5,5);x0=R(-5,5);y0=R(-5,5);c=-(a*x0+b*y0);}while(c===0||b*x0-a*y0===0||Math.abs(a)===Math.abs(b));const g=m(line(a,b,c));
  return Q(`Dans un repère orthonormé, la droite passant par $A\\left(${x0}\\,;${y0}\\right)$ et de vecteur normal ${vcol(a,b).replace('$','$\\vec{n}')} a pour équation :`,g,[m(line(a,b,-c)),m(line(Math.abs(b),b>0?-a:a,(b>0?-1:1)*(b*x0-a*y0))),m(line(a,b,0)),m(line(Math.abs(b),b>0?a:-a,(b>0?-1:1)*(b*x0+a*y0)))].filter(x=>x!==g),`Le vecteur normal donne $a$ et $b$ : l'équation est $${mono(a,'x')}${st(b,'y')}+c=0$. On trouve $c$ avec le point $A$ : $${a}\\times${par(x0)}+${par(b)}\\times${par(y0)}+c=0$, soit $c=${c}$.`);},
()=>{const a=NZ(-7,7),b=NZ(-7,7),r=R(2,9),o=(x,y,k)=>`centre $\\left(${x}\\,;${y}\\right)$ et rayon $${k}$`;
  return Q(`Dans un repère orthonormé, le cercle d'équation $${circ(a,b,r*r)}$ a pour :`,o(a,b,r),[o(-a,-b,r),o(a,b,r*r),o(-a,-b,r*r)],`On compare à $(x-a)^2+(y-b)^2=r^2$ : on lit $a=${a}$ et $b=${b}$ (un signe $+$ dans la parenthèse correspond à une coordonnée négative), donc le centre est $\\left(${a}\\,;${b}\\right)$. Le second membre est $r^2=${r*r}$, donc $r=${r}$.`);},
()=>{let a,b,c,x0,y0,c2;do{a=NZ(-5,5);b=R(1,5);c=NZ(-9,9);x0=R(-5,5);y0=R(-5,5);c2=-(b*x0-a*y0);}while(c2===0||Math.abs(a)===Math.abs(b)||a*x0+b*y0===0||b*x0+a*y0===0);const g=m(line(b,-a,c2));
  return Q(`Dans un repère orthonormé, $d$ est la droite d'équation $${line(a,b,c)}$. La droite perpendiculaire à $d$ passant par $A\\left(${x0}\\,;${y0}\\right)$ a pour équation :`,g,[m(line(Math.abs(a),a>0?b:-b,(a>0?-1:1)*(a*x0+b*y0))),m(line(b,a,-(b*x0+a*y0))),m(line(b,-a,-c2)),m(line(b,-a,c))].filter(x=>x!==g),`Le vecteur $(${a}\\,;${b})$ est normal à $d$ : il dirige la perpendiculaire cherchée, dont un vecteur normal est donc $(${b}\\,;${-a})$. Son équation est $${mono(b,'x')}${st(-a,'y')}+c=0$, et le point $A$ donne $c=${c2}$.`);},
()=>{let a,b,r,c;do{a=NZ(-6,6);b=NZ(-6,6);r=R(2,8);c=a*a+b*b-r*r;}while(c===0);const o=(x,y,k)=>`centre $\\left(${x}\\,;${y}\\right)$ et rayon $${k}$`;
  return Q(`Dans un repère orthonormé, l'équation $x^2+y^2${st(-2*a,'x')}${st(-2*b,'y')}${sg(c)}=0$ est celle du cercle de :`,o(a,b,r),[o(-a,-b,r),o(a,b,r*r),o(-2*a,-2*b,r),o(2*a,2*b,r)],`On complète les carrés : $x^2${st(-2*a,'x')}=(x${sg(-a)})^2-${a*a}$ et $y^2${st(-2*b,'y')}=(y${sg(-b)})^2-${b*b}$. L'équation devient $${circ(a,b,a*a+b*b-c)}$ : centre $\\left(${a}\\,;${b}\\right)$, rayon $${r}$.`);},
()=>{let a,b,hx,hy,t,c;do{a=R(1,3);b=NZ(-3,3);hx=R(-4,4);hy=R(-4,4);t=P([1,-1,2,-2]);c=-(a*hx+b*hy);}while(false);const ax=hx+t*a,ay=hy+t*b,g=pt(hx,hy);
  return Q(`Dans un repère orthonormé, $d$ est la droite d'équation $${line(a,b,c)}$ et $A$ est le point $\\left(${ax}\\,;${ay}\\right)$. Le projeté orthogonal de $A$ sur $d$ a pour coordonnées :`,g,[pt(hx-t*a,hy-t*b),pt(hx+b,hy-a),pt(hx-b,hy+a),pt(ax,hy)].filter(x=>x!==g),`Le projeté $H$ est le point de $d$ tel que $\\overrightarrow{AH}$ soit colinéaire au vecteur normal $(${a}\\,;${b})$. Le point ${g} convient : il vérifie l'équation de $d$, et $\\overrightarrow{AH}${vec(hx-ax,hy-ay)}$ est égal à $${mono(-t,'\\vec{n}')}$ avec $\\vec{n}${vec(a,b)}$.`);},
()=>{const T=P([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10]]),a=R(-4,4),b=R(-4,4),k=a+T[0]*P([1,-1]),g=setF([I(b-T[1]),I(b+T[1])]);
  return Q(`Dans un repère orthonormé, le cercle d'équation $${circ(a,b,T[2]*T[2])}$ coupe la droite d'équation $x=${k}$ en deux points. Leurs ordonnées sont :`,g,[setF([I(-T[1]),I(T[1])]),setF([I(b-T[0]),I(b+T[0])]),setF([I(b-T[2]),I(b+T[2])]),setF([I(b+T[1])])].filter(x=>x!==g),`On remplace $x$ par $${k}$ dans l'équation : $${T[0]*T[0]}+${b===0?'y^2':'(y'+sg(-b)+')^2'}=${T[2]*T[2]}$, soit $${b===0?'y^2':'(y'+sg(-b)+')^2'}=${T[1]*T[1]}$. Donc $y=${b+T[1]}$ ou $y=${b-T[1]}$.`);},
()=>{const T=P([[3,4],[4,3],[5,12],[12,5],[1,2],[2,1],[1,3],[3,1],[2,3]]),dx=T[0],dy=T[1]*P([1,-1]),a=R(-4,4),b=R(-4,4),tx=a+dx,ty=b+dy,c=-(dx*tx+dy*ty),g=m(line(dx,dy,c));
  return Q(`Dans un repère orthonormé, $\\mathcal{C}$ est le cercle de centre $\\Omega\\left(${a}\\,;${b}\\right)$ passant par $T\\left(${tx}\\,;${ty}\\right)$. La tangente à $\\mathcal{C}$ en $T$ a pour équation :`,g,[m(line(dx,dy,-(dx*a+dy*b))),m(line(Math.abs(dy),dy>0?-dx:dx,(dy>0?1:-1)*(dx*ty-dy*tx))),m(line(dx,dy,-c)),m(line(Math.abs(dy),dy>0?dx:-dx,(dy>0?-1:1)*(dy*tx+dx*ty)))].filter(x=>x!==g),`La tangente en $T$ est perpendiculaire au rayon $[\\Omega T]$ : $\\overrightarrow{\\Omega T}${vec(dx,dy)}$ est un vecteur normal. L'équation est $${mono(dx,'x')}${st(dy,'y')}+c=0$, et le point $T$ donne $c=${c}$.`);}
];
})(typeof window!=='undefined'?window:globalThis);
