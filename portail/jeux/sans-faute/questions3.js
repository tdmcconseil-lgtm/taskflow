/* Sans faute, étape 2 : variantes ajoutées aux domaines existants, et les dix boss. */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,GEN=QCM.GEN,FG=QCM.FIG;
const {R,P,NZ,shuf,gcd,F,I,fadd,fsub,fmul,fdiv,fval,num,fl,fr,par,sg,mono,st,lin,poly,pt,vec,V,setF,pc,pcu,eur,Q,numQ,frQ,vQ,vcol,ivs}=H;
const rnd=H.rand,withFig=FG.withFig,m=s=>'$'+s+'$';
QCM.VARS=[];
const addVar=(d,l,fn,p)=>{const old=GEN[d][l-1];QCM.VARS.push({d:d,l:l,fn:fn});GEN[d][l-1]=()=>rnd()<p?fn():old();};
const iv=(l,a,b,r)=>'$'+l+a+'\\,;'+b+r+'$';

/* ---------- Calcul et arithmétique ---------- */
addVar('num',1,()=>{const k=P([3,4,6,7,9]),t=R(3,12);let u,v,w;do{u=R(2,13);v=R(2,13);w=R(2,13);}while(new Set([k*u+1,k*v-1,k*w+2]).size<3);
  return Q(`Lequel de ces nombres est un multiple de $${k}$ ?`,m(k*t),[m(k*u+1),m(k*v-1),m(k*w+2)],`$${k*t}=${k}\\times${t}$ : c'est un multiple de $${k}$. Les trois autres ne sont pas dans la table de $${k}$.`);},.35);
addVar('num',3,()=>{const N=P([24,36,48,60,72,84,90]),ds=[],nd=[];for(let d=3;d<=N/3;d++)(N%d===0?ds:nd).push(d);const g=P(ds),b=shuf(nd.filter(x=>x<=25)).slice(0,3);
  return Q(`Lequel de ces nombres est un diviseur de $${N}$ ?`,m(g),b.map(m),`$${N}=${g}\\times${N/g}$ : la division de $${N}$ par $${g}$ tombe juste. Ce n'est pas le cas pour les trois autres.`);},.35);
addVar('num',4,()=>{let a,b;do{a=R(1,8);b=R(2,9);}while(a>=b||gcd(a,b)!==1);const g=R(2,6);
  return frQ(`La forme irréductible de $\\dfrac{${a*g}}{${b*g}}$ est :`,F(a,b),[F(a+1,b),F(a,b+1),F(b,a)],`On divise le numérateur et le dénominateur par leur plus grand diviseur commun, $${g}$ : $\\dfrac{${a*g}}{${b*g}}=${fl(F(a,b))}$.`,'eq');},.35);
addVar('num',7,()=>{const p=P([
  ['Si $n$ est un entier impair, alors $n^2+1$ est :','toujours pair',['toujours impair','toujours un multiple de 4','pair ou impair selon les cas'],'Le carré d\'un nombre impair est impair, et un impair plus 1 donne un pair. Par exemple $3^2+1=10$, qui n\'est pas un multiple de 4.'],
  ['Si $n$ est un entier, alors $n(n+1)$ est :','toujours pair',['toujours impair','pair seulement si $n$ est pair','toujours un multiple de 3'],'Parmi deux entiers consécutifs, l\'un des deux est pair : leur produit est donc pair.'],
  ['La somme de trois entiers consécutifs est toujours un multiple de :','$3$',['$2$','$4$','$6$'],'$(n-1)+n+(n+1)=3n$ : c\'est toujours un multiple de 3.'],
  ['Le produit de deux entiers impairs est :','toujours impair',['toujours pair','pair ou impair selon les cas','toujours un multiple de 3'],'$(2a+1)(2b+1)=4ab+2a+2b+1$, qui est un nombre pair plus 1.'],
  ['Si $a$ et $b$ sont deux multiples de 6, alors $a+b$ est :','toujours un multiple de 6',['toujours un multiple de 12','toujours un multiple de 36','toujours impair'],'$6k+6k\'=6(k+k\')$ : la somme de deux multiples de 6 est un multiple de 6.'],
  ['La somme de deux entiers impairs est :','toujours paire',['toujours impaire','paire ou impaire selon les cas','toujours un multiple de 4'],'$(2a+1)+(2b+1)=2(a+b+1)$ : c\'est un nombre pair. Par exemple $1+5=6$, qui n\'est pas un multiple de 4.']]);
  return Q(p[0],p[1],p[2],p[3]);},.3);

/* ---------- Calcul littéral ---------- */
addVar('alg',5,()=>{const p=P([
  ['U=RI','I','I=\\dfrac{U}{R}',['I=UR','I=\\dfrac{R}{U}','I=U-R'],'On divise les deux membres par $R$.'],
  ['d=vt','t','t=\\dfrac{d}{v}',['t=dv','t=\\dfrac{v}{d}','t=d-v'],'On divise les deux membres par $v$.'],
  ['P=2(L+l)','L','L=\\dfrac{P}{2}-l',['L=\\dfrac{P-l}{2}','L=2P-l','L=P-2l'],'On divise par 2, ce qui donne $\\dfrac P2=L+l$, puis on retranche $l$.'],
  ['V=abc','c','c=\\dfrac{V}{ab}',['c=Vab','c=\\dfrac{ab}{V}','c=V-ab'],'On divise les deux membres par $ab$.'],
  ['y=ax+b','x','x=\\dfrac{y-b}{a}',['x=\\dfrac{y}{a}-b','x=\\dfrac{y+b}{a}','x=a(y-b)'],'On retranche d\'abord $b$, puis on divise par $a$.'],
  ['S=\\pi r^2','r','r=\\sqrt{\\dfrac{S}{\\pi}}',['r=\\dfrac{S}{\\pi}','r=\\dfrac{\\sqrt{S}}{\\pi}','r=\\dfrac{S}{2\\pi}'],'On divise par $\\pi$, ce qui donne $r^2=\\dfrac S\\pi$, puis on prend la racine carrée, $r$ étant positif.']]);
  return Q(`À partir de la formule $${p[0]}$, on exprime $${p[1]}$ en fonction des autres grandeurs :`,m(p[2]),p[3].map(m),p[4]);},.3);
addVar('alg',8,()=>{const a=R(1,6),plus=rnd()<.5,ch=['$A>B$','$A<B$','$A=B$','Cela dépend de la valeur de $x$'],g=plus?0:1;
  return Q(`Pour $x>0$, on compare $A=(${lin(1,plus?a:-a)})^2$ et $B=x^2+${a*a}$. Alors :`,ch[g],ch.filter((_,i)=>i!==g),`On étudie le signe de la différence : $A-B=${plus?'':'-'}${2*a}x$. Comme $x>0$, cette différence est ${plus?'positive':'négative'}, donc ${ch[g]}.`);},.3);
addVar('alg',9,()=>{const a=R(1,6);
  return Q(`Pour $x>0$, $\\dfrac{1}{x}+\\dfrac{1}{x+${a}}$ est égal à :`,`$\\dfrac{2x+${a}}{x(x+${a})}$`,[`$\\dfrac{2}{2x+${a}}$`,`$\\dfrac{1}{x(x+${a})}$`,`$\\dfrac{2}{x(x+${a})}$`],`On réduit au même dénominateur $x(x+${a})$ : $\\dfrac{x+${a}}{x(x+${a})}+\\dfrac{x}{x(x+${a})}=\\dfrac{2x+${a}}{x(x+${a})}$.`,'eq');},.3);

/* ---------- Équations, inéquations ---------- */
addVar('eq',4,()=>{let a,b;do{a=R(2,30)*P([1,-1]);b=NZ(-9,9);}while(Math.abs(b)===1);const g=F(a,b);
  return frQ(`La solution de l'équation $\\dfrac{${a}}{x}=${b}$ est :`,g,[F(b,a),I(a*b),I(a-b)],`Pour $x\\neq0$, on multiplie par $x$ : $${a}=${b}x$, donc $x=\\dfrac{${a}}{${b}}=${fl(g)}$.`,'sol');},.3);
addVar('eq',9,()=>{let f,p,q,d,n0;do{f=R(3,12)*5;p=R(2,6);q=p+R(2,5);d=q-p;n0=Math.floor(f/d)+1;}while(n0<4);
  return numQ(`Formule A : ${f} € d'abonnement, puis ${p} € par séance. Formule B : ${q} € par séance, sans abonnement. La formule A devient strictement moins chère à partir de combien de séances ?`,n0,[n0-1,n0+1,Math.round(f/q)],`On cherche $n$ tel que $${f}+${p}n<${q}n$, soit $${f}<${d}n$, donc $n>${fl(F(f,d))}$. Le premier entier qui convient est $${n0}$.`);},.3);

/* ---------- Proportions ---------- */
addVar('pct',5,()=>{const a=P([20,25,30,40,50,60,75,80]),b=P([10,20,30,40,50,60]),g=a*b/100;
  return numQ(`Dans un lycée, $${a}\\,\\%$ des élèves sont demi-pensionnaires, et $${b}\\,\\%$ des demi-pensionnaires sont en seconde. Les demi-pensionnaires de seconde représentent quelle part des élèves du lycée ?`,g,[a+b,Math.abs(a-b),a*b/10,b],`On prend un pourcentage d'un pourcentage : $${num(a/100)}\\times${num(b/100)}=${num(g/100)}$, soit $${num(g)}\\,\\%$.`,{fmt:pcu,step:5});},.3);

/* ---------- Fonctions ---------- */
addVar('fun',2,()=>{if(rnd()<.5){const a=P([1,2,-1,-2]),b=R(-2,2);let x0;do{x0=NZ(-3,3);}while(Math.abs(a*x0+b)>5);const f=x=>a*x+b;
    return withFig(numQ(`La courbe de la fonction $f$ est tracée ci-dessous. Par lecture graphique, $f(${x0})$ vaut :`,f(x0),[f(-x0),x0,f(x0)+a,f(x0)-a],`On se place à l'abscisse $${x0}$ sur l'axe horizontal, on rejoint la courbe, puis on lit l'ordonnée : $${f(x0)}$.`),FG.plot({xmin:-4,xmax:4,ymin:-5,ymax:5,curves:[{f}]}));}
  const c=-R(1,4),x0=P([-2,-1,1,2]),f=x=>x*x+c;
  return withFig(numQ(`La courbe de la fonction $f$ est tracée ci-dessous. Par lecture graphique, $f(${x0})$ vaut :`,f(x0),[-x0*x0+c,x0,2*x0+c,c],`On se place à l'abscisse $${x0}$ sur l'axe horizontal, on rejoint la courbe, puis on lit l'ordonnée : $${f(x0)}$.`),FG.plot({xmin:-4,xmax:4,ymin:-5,ymax:5,curves:[{f}]}));},.4);
addVar('fun',4,()=>{const a=NZ(-7,7),k=R(1,9);
  if(rnd()<.5)return Q(`L'ensemble de définition de la fonction $f(x)=\\dfrac{${k}}{${lin(1,-a)}}$ est :`,`tous les réels sauf $${a}$`,[`tous les réels sauf $${-a}$`,'tous les réels',`$[${a}\\,;+\\infty[$`],`On ne peut pas diviser par zéro : il faut $${lin(1,-a)}\\neq0$, c'est-à-dire $x\\neq${a}$.`);
  return Q(`L'ensemble de définition de la fonction $f(x)=\\sqrt{${lin(1,-a)}}$ est :`,`$[${a}\\,;+\\infty[$`,[`$]${a}\\,;+\\infty[$`,`$]-\\infty\\,;${a}]$`,`$[${-a}\\,;+\\infty[$`],`Une racine carrée n'existe que pour un nombre positif ou nul : il faut $${lin(1,-a)}\\geq0$, c'est-à-dire $x\\geq${a}$.`);},.35);
addVar('fun',5,()=>{const a=NZ(-6,6),r=R(1,7);
  return Q(`Les solutions de l'équation $\\left|${lin(1,-a)}\\right|=${r}$ sont :`,setF([I(a-r),I(a+r)]),[setF([I(a+r)]),setF([I(-a-r),I(-a+r)]),setF([I(-r),I(r)]),setF([I(a-r)])],`$\\left|${lin(1,-a)}\\right|$ est la distance entre $x$ et $${a}$. Elle vaut $${r}$ pour deux nombres : $${a}-${r}=${a-r}$ et $${a}+${r}=${a+r}$.`);},.35);
addVar('fun',6,()=>{const h=R(-1,1),mn=-R(1,4),d=R(1,2),k=mn+d*d,f=x=>(x-h)*(x-h)+mn;
  return withFig(Q(`La courbe de la fonction $f$ est tracée ci-dessous. Les solutions de l'équation $f(x)=${k}$ sont :`,setF([I(h-d),I(h+d)]),[setF([I(h+d)]),setF([I(k)]),setF([I(h-d-1),I(h+d+1)]),setF([I(mn),I(k)]),setF([I(h-d)])],`On cherche les points de la courbe dont l'ordonnée vaut $${k}$, puis on lit leurs abscisses : $${h-d}$ et $${h+d}$. Les solutions se lisent sur l'axe horizontal.`),FG.plot({xmin:-4,xmax:4,ymin:-5,ymax:6,curves:[{f}]}));},.4);
addVar('fun',8,()=>{const a=P([-1,0,1]),b=R(-1,2),x1=R(-2,0),x2=x1+R(2,3),g=x=>a*x+b,f=x=>(x-x1)*(x-x2)+g(x),lt=rnd()<.5,v=ivs(x1,x2),key=lt?'inO':'outO';
  return withFig(Q(`La parabole représente la fonction $f$ et la droite représente la fonction $g$. L'ensemble des solutions de $f(x)${lt?'<':'>'}g(x)$ est :`,v[key],['inO','inC','outO','outC'].filter(k=>k!==key).map(k=>v[k]),`Les deux courbes se coupent aux abscisses $${x1}$ et $${x2}$. Entre ces deux valeurs, la parabole est en dessous de la droite : $f(x)<g(x)$.${lt?'':' À l\'extérieur, elle est au-dessus : $f(x)>g(x)$.'} L'inégalité est stricte, donc les bornes sont exclues.`),FG.plot({xmin:-4,xmax:5,ymin:-5,ymax:7,curves:[{f},{f:g}],points:[{x:x1,y:g(x1)},{x:x2,y:g(x2)}]}));},.4);

/* ---------- Variations ---------- */
addVar('var',2,()=>{const a=-R(3,8),mx=R(-2,3),b=R(5,9),up=rnd()<.5;let fm,fa,fb;do{fm=R(-6,9);fa=fm+(up?-1:1)*R(2,7);fb=fm+(up?-1:1)*R(2,7);}while(fa===fb||[a,mx,b,fa,fb].includes(fm)||[a,mx,b].includes(fa)||[a,mx,b].includes(fb));
  const askMax=rnd()<.5,g=askMax?(up?fm:Math.max(fa,fb)):(up?Math.min(fa,fb):fm);
  return withFig(numQ(`D'après ce tableau de variations, le ${askMax?'maximum':'minimum'} de $f$ sur $[${a}\\,;${b}]$ est :`,g,[fm,fa,fb,mx,a,b].filter(x=>x!==g),`Un ${askMax?'maximum':'minimum'} est une valeur de $f$, lue sur la deuxième ligne du tableau. ${(askMax&&!up)||(!askMax&&up)?'Ici il est atteint à une extrémité de l\'intervalle : on compare les deux valeurs aux bornes.':'Ici il est atteint là où les variations changent de sens.'} Il vaut $${g}$.`),FG.vartable([a,mx,b],[fa,fm,fb],up?['up','down']:['down','up']));},.45);
addVar('var',5,()=>{const h=R(-1,1),cup=rnd()<.5,k=cup?-R(3,4):R(3,4),f=x=>(cup?1:-1)*(x-h)*(x-h)/2+k,a=h-3,b=h+3,dec=rnd()<.5;
  const good=(dec===cup)?iv('[',a,h,']'):iv('[',h,b,']'),other=(dec===cup)?iv('[',h,b,']'):iv('[',a,h,']'),lo=Math.min(k,f(a)),hi=Math.max(k,f(a));
  return withFig(Q(`La fonction $f$ est définie sur $[${a}\\,;${b}]$ et sa courbe est tracée ci-dessous. Sur quel intervalle est-elle ${dec?'décroissante':'croissante'} ?`,good,[other,iv('[',a,b,']'),iv('[',num(lo),num(hi),']')],`On lit les variations de gauche à droite : la courbe ${cup?'descend jusqu\'à':'monte jusqu\'à'} l'abscisse $${h}$, puis ${cup?'remonte':'redescend'}. L'intervalle se lit sur l'axe horizontal, pas sur l'axe vertical.`),FG.plot({xmin:-5,xmax:5,ymin:-5,ymax:5,curves:[{f,from:a,to:b}],points:[{x:a,y:f(a)},{x:b,y:f(b)}]}));},.4);
addVar('var',9,()=>{const Pp=4*R(3,12),c=Pp/4;
  return numQ(`Parmi tous les rectangles de périmètre $${Pp}$ cm, celui qui a la plus grande aire a pour aire, en cm² :`,c*c,[(Pp/2)*(Pp/2),Pp*Pp/8,c*c-1,Pp],`Si $x$ est un côté, l'autre vaut $${Pp/2}-x$ et l'aire $x(${Pp/2}-x)$. Elle est maximale quand les deux côtés sont égaux : c'est le carré de côté $${c}$ cm, d'aire $${c*c}$ cm².`,{step:2});},.3);

/* ---------- Repérage et droites ---------- */
addVar('geo',4,()=>{const a=P([1,2,-1,-2,.5,-.5]),b=R(-2,2),xs=Math.abs(a)===2?1:2,f=x=>a*x+b,g=F(Math.round(2*a),2);
  return withFig(frQ(`La droite passe par les points $A$ et $B$. Son coefficient directeur est :`,g,[F(g.d,g.n),F(-g.n,g.d),I(b),I(Math.round(f(xs)-f(-xs)))],`De $A$ à $B$, on avance de $${2*xs}$ en abscisse et l'ordonnée varie de $${num(f(xs)-f(-xs))}$ : le coefficient directeur vaut $\\dfrac{${num(f(xs)-f(-xs))}}{${2*xs}}=${fl(g)}$.`),FG.plot({xmin:-5,xmax:5,ymin:-5,ymax:5,curves:[{f}],points:[{x:-xs,y:f(-xs),label:'A'},{x:xs,y:f(xs),label:'B'}]}));},.4);
const cart=(a,b,c)=>mono(a,'x')+st(b,'y')+(c?sg(c):'')+'=0';
addVar('geo',8,()=>{let a,b,c;do{a=NZ(-5,5);b=NZ(-5,5);c=R(-9,9);}while(Math.abs(a)===Math.abs(b));
  return Q(`Un vecteur directeur de la droite d'équation $${cart(a,b,c)}$ est :`,vcol(-b,a),[vcol(a,b),vcol(b,a),vcol(-a,b)],`La droite d'équation $ax+by+c=0$ a pour vecteur directeur $\\vec u${vec('-b','a')}$. Ici $a=${a}$ et $b=${b}$.`);},.35);
addVar('geo',9,()=>{let x0,y0,p,q,c;do{x0=R(-4,4);y0=R(-4,4);p=NZ(-4,4);q=NZ(-4,4);c=-q*x0+p*y0;}while(c===0||Math.abs(p)===Math.abs(q));
  return Q(`La droite passant par $A(${x0}\\,;${y0})$ et de vecteur directeur $\\vec u${vec(p,q)}$ a pour équation cartésienne :`,m(cart(q,-p,c)),[m(cart(p,q,-(p*x0+q*y0))),m(cart(q,p,-(q*x0+p*y0))),m(cart(q,-p,-c))],`Un point $M(x\\,;y)$ est sur la droite quand $\\overrightarrow{AM}$ et $\\vec u$ sont colinéaires : $${q}(x-${par(x0)})-${par(p)}(y-${par(y0)})=0$, soit $${cart(q,-p,c)}$.`);},.35);

/* ---------- Vecteurs ---------- */
addVar('vec',2,()=>{let dx,dy;do{dx=NZ(-4,4);dy=NZ(-3,3);}while(Math.abs(dx)===Math.abs(dy));
  return withFig(Q(`Sur ce quadrillage, où chaque carreau mesure une unité, le vecteur $\\vec u$ a pour coordonnées :`,vcol(dx,dy),[vcol(dy,dx),vcol(-dx,-dy),vcol(dx,-dy),vcol(-dx,dy)],`On part de l'origine de la flèche : on se déplace de $${dx}$ horizontalement (positif vers la droite) et de $${dy}$ verticalement (positif vers le haut).`),FG.vecFig(dx,dy));},.4);
addVar('vec',6,()=>{let x,y,x2,y2;do{x=NZ(-5,5);y=NZ(-5,5);x2=NZ(-5,5);y2=NZ(-5,5);}while(x*y2-x2*y===x*x2+y*y2||x*y2===0||x2*y===0);const d=x*y2-x2*y;
  return numQ(`Avec $\\vec u${vec(x,y)}$ et $\\vec v${vec(x2,y2)}$, le déterminant de $\\vec u$ et $\\vec v$ vaut :`,d,[x*x2+y*y2,x*y2+x2*y,-d],`$\\det(\\vec u,\\vec v)=xy'-x'y=${x}\\times${par(y2)}-${par(x2)}\\times${par(y)}=${d}$. ${d===0?'Il est nul : les vecteurs sont colinéaires.':'Il n\'est pas nul : les vecteurs ne sont pas colinéaires.'}`);},.35);

/* ================= Les dix boss ================= */
const B=QCM.BOSS,lineQ=(err,n)=>Q(`Dans cette copie, l'erreur se trouve :`,`à la ligne ${err}`,[1,2,3].filter(i=>i!==err).map(i=>`à la ligne ${i}`).concat(['à aucune ligne : le calcul est juste']),'');
// 1. La carte de cinéma
B.push(()=>{let p,r,c,d,seuil;do{p=R(7,10);r=p-R(2,4);c=P([15,20,24,30]);d=p-r;seuil=Math.floor(c/d)+1;}while(seuil<4);const nq=seuil-1;
  return{title:'La carte de cinéma',format:'Choisis le bon modèle',intro:`Une place de cinéma coûte ${p} €. Une carte d'abonnement coûte ${c} € et fait passer chaque place à ${r} €. Léa va voir $n$ films dans l'année.`,steps:[
    Q(`Avec la carte, Léa paie au total :`,m(`${c}+${r}n`),[m(`${c+r}n`),m(`${c}n+${r}`),m(`${p}n-${c}`)],`Elle paie la carte une seule fois (${c} €), puis ${r} € par film : $${c}+${r}n$.`),
    numQ(`Pour ${nq} films, la carte lui revient au total à :`,c+r*nq,[p*nq,r*nq,c+p*nq],`$${c}+${r}\\times${nq}=${c+r*nq}$ €, contre $${p}\\times${nq}=${p*nq}$ € sans la carte.`,{fmt:eur}),
    numQ(`La carte devient strictement plus avantageuse à partir de :`,seuil,[seuil-1,seuil+1,seuil-2],`Il faut $${c}+${r}n<${p}n$, soit $${c}<${d}n$, donc $n>${num(c/d)}$. Le premier entier qui convient est ${seuil}.`,{fmt:x=>x+' films'})]};});
// 2. Le calcul de Tom
B.push(()=>{let a,b;do{a=R(3,9);b=R(2,5);}while(a===b);const k=R(2,5),c=R(1,4),d=c+k,err=R(1,3),good=a+b*k;let lines,why,wrong;
  if(err===1){lines=[`A=${a}-${b}\\times${k}`,`A=${a}-${b*k}`,`A=${a-b*k}`];wrong=a-b*k;why=`$${c}-${d}=-${k}$, et non $${k}$.`;}
  else if(err===2){lines=[`A=${a}-${b}\\times(-${k})`,`A=${a-b}\\times(-${k})`,`A=${-(a-b)*k}`];wrong=-(a-b)*k;why=`La multiplication est prioritaire : il ne fallait pas calculer $${a}-${b}$ en premier.`;}
  else{lines=[`A=${a}-${b}\\times(-${k})`,`A=${a}-(-${b*k})`,`A=${a-b*k}`];wrong=a-b*k;why=`Soustraire $-${b*k}$ revient à ajouter $${b*k}$.`;}
  const q1=lineQ(err);q1.e=why;
  return{title:'Le calcul de Tom',format:'Trouve l\'erreur',intro:`Tom calcule $A=${a}-${b}\\times(${c}-${d})$. Voici sa copie.`,lines,steps:[q1,
    numQ(`La bonne valeur de $A$ est :`,good,[wrong,a-b*k,-(a-b)*k,-good],`$A=${a}-${b}\\times(-${k})=${a}+${b*k}=${good}$.`)]};});
// 3. Le terrain de sport
B.push(()=>{const t=P([[40,30,50],[80,60,100],[120,50,130],[150,80,170],[120,90,150],[60,45,75],[100,75,125],[160,120,200],[60,25,65],[240,100,260],[75,40,85],[200,150,250],[84,35,91],[96,72,120],[72,30,78]]),L=t[0],l=t[1],d=t[2],mt=x=>'$'+num(x)+'$ m',m2=x=>'$'+num(x)+'$ m²';
  return{title:'Le terrain de sport',format:'Problème en chaîne',intro:`Un terrain rectangulaire mesure ${L} m sur ${l} m.`,steps:[
    numQ(`Son périmètre vaut :`,2*(L+l),[L+l,L*l,2*L+l],`$2\\times(${L}+${l})=${2*(L+l)}$ m.`,{fmt:mt,step:10}),
    numQ(`Son aire vaut :`,L*l,[2*(L+l),L*l/2,2*L*l],`$${L}\\times${l}=${num(L*l)}$ m².`,{fmt:m2,step:100}),
    numQ(`Sa diagonale mesure :`,d,[L+l,(L+l)/2,d*d],`Théorème de Pythagore : $\\sqrt{${L}^2+${l}^2}=\\sqrt{${num(d*d)}}=${d}$ m.`,{fmt:mt,step:10}),
    numQ(`Longer deux côtés au lieu de couper par la diagonale allonge le trajet de :`,L+l-d,[d,L+l,L-l],`Deux côtés font $${L}+${l}=${L+l}$ m, la diagonale ${d} m : l'écart est de $${L+l-d}$ m.`,{fmt:mt,step:10})]};});
// 4. Les soldes
B.push(()=>{const Pp=P([40,60,80,120,160,200]),t=P([10,20,25,50]),down=rnd()<.5,cd=1-t/100,cu=1+t/100,c1=down?cd:cu,c2=down?cu:cd,fin=Pp*cd*cu,gl=-t*t/100;
  return{title:'Les soldes',format:'Choisis le bon modèle',intro:`Un blouson coûte ${Pp} €. Son prix ${down?'baisse':'augmente'} de $${t}\\,\\%$, puis le nouveau prix ${down?'augmente':'baisse'} de $${t}\\,\\%$.`,steps:[
    Q(`Le prix final se calcule par :`,m(`${Pp}\\times${num(c1)}\\times${num(c2)}`),[m(`${Pp}\\times(1${down?'-':'+'}${num(t/100)}${down?'+':'-'}${num(t/100)})`),m(`${Pp}\\times${num(t/100)}\\times${num(c2)}`),m(`${Pp}${down?'-':'+'}${t}${down?'+':'-'}${t}`)],`Une ${down?'baisse':'hausse'} de $${t}\\,\\%$ multiplie par $${num(c1)}$, une ${down?'hausse':'baisse'} de $${t}\\,\\%$ par $${num(c2)}$. On multiplie les coefficients.`),
    numQ(`Le prix final est :`,fin,[Pp,Pp*c1,Pp*(1+t*t/10000)],`$${Pp}\\times${num(c1)}=${num(Pp*c1)}$, puis $${num(Pp*c1)}\\times${num(c2)}=${num(fin)}$ €.`,{fmt:eur,step:5}),
    numQ(`Au total, le prix a évolué de :`,gl,[0,-gl,-t/2,-t],`Le coefficient global vaut $${String(Math.round(cd*cu*10000)/10000).replace('.','{,}')}$, soit $${num(gl)}\\,\\%$ : la seconde évolution s'applique à un prix déjà modifié.`,{fmt:pc,step:1})]};});
// 5. L'inéquation de Jade
B.push(()=>{let a,b,c,d,k;do{a=R(1,9);d=R(1,9);b=R(1,5);c=R(1,5);k=(a+d)/(b+c);}while(k%1!==0||b===c);const err=c>b&&rnd()<.5?1:3;let lines,why;
  if(err===3){lines=[`${mono(-b,'x')}${st(-c,'x')}\\leq -${d}-${a}`,`${mono(-(b+c),'x')}\\leq -${a+d}`,`x\\leq ${k}`];why=`On divise par $-${b+c}$, qui est négatif : le sens de l'inégalité doit changer.`;}
  else{lines=[`${mono(-b,'x')}${st(c,'x')}\\leq -${d}-${a}`,`${mono(c-b,'x')}\\leq -${a+d}`,`x\\leq ${fl(F(-(a+d),c-b))}`];why=`En passant $${mono(c,'x')}$ de l'autre côté, il devient $${mono(-c,'x')}$, et non $+${mono(c,'x')}$.`;}
  const q1=lineQ(err);q1.e=why;
  return{title:'L\'inéquation de Jade',format:'Trouve l\'erreur',intro:`Jade résout l'inéquation $${a}${st(-b,'x')}\\leq ${mono(c,'x')}-${d}$. Voici sa copie.`,lines,steps:[q1,
    Q(`L'ensemble des solutions est :`,iv('[',k,'+\\infty','['),[iv(']','-\\infty',k,']'),iv(']','-\\infty',-k,']'),iv('[',-k,'+\\infty','[')],`$${mono(-(b+c),'x')}\\leq -${a+d}$ donne $x\\geq${k}$ après division par un nombre négatif. Les solutions sont les réels supérieurs ou égaux à $${k}$.`)]};});
// 6. L'enclos
B.push(()=>{const C=4*R(4,15),h=C/4,M=C*C/8,w=(a,x)=>`$${num(a)}$ m², pour $x=${x}$`;
  return{title:'L\'enclos',format:'Problème en chaîne',intro:`Avec ${C} m de clôture, on construit un enclos rectangulaire adossé à un mur : seuls trois côtés sont clôturés. On note $x$ la largeur, en mètres.`,steps:[
    Q(`La longueur de l'enclos vaut :`,m(`${C}-2x`),[m(`${C}-x`),m(`${C/2}-x`),m(`${C}+2x`)],`Les trois côtés clôturés mesurent $x$, $x$ et la longueur : celle-ci vaut $${C}-2x$.`),
    Q(`Son aire $A(x)$ vaut :`,m(`-2x^2+${C}x`),[m(`${C}x-x^2`),m(`2x^2-${C}x`),m(`${2*C}-2x`)],`$A(x)=x(${C}-2x)=-2x^2+${C}x$.`),
    Q(`$x$ peut prendre les valeurs de l'intervalle :`,iv(']',0,C/2,'['),[iv(']',0,C,'['),iv(']',0,C/4,'['),iv('[',0,C/2,']')],`Il faut $x>0$ et une longueur positive : $${C}-2x>0$, soit $x<${C/2}$.`),
    Q(`On admet que $A(x)=${M}-2(x-${h})^2$. L'aire maximale est :`,w(M,h),[w(2*M,2*h),w(M,2*h),w(M/2,h)],`Un carré est positif ou nul, donc $A(x)$ ne dépasse jamais $${M}$. Cette valeur est atteinte quand $x=${h}$.`)]};});
// 7. Le test de dépistage
B.push(()=>{const mm=P([10,20,40,50]),a=mm*P([8,9])/10,b=R(3,12)*10+P([-1,3,7,9]),N=1000,pr=Math.round(100*a/(a+b)),pf=x=>'environ $'+num(x)+'\\,\\%$';
  return{title:'Le test de dépistage',format:'Choisis le bon modèle',intro:`Dans une population de $1\\,000$ personnes, ${mm} sont malades. Un test est positif pour ${a} des ${mm} malades, et pour ${b} des ${N-mm} personnes saines. On note $M$ « la personne est malade » et $T$ « le test est positif ». Une personne reçoit un test positif.`,steps:[
    Q(`La probabilité qu'elle soit malade se calcule par :`,`$\\dfrac{${a}}{${a+b}}$`,[`$\\dfrac{${a}}{${mm}}$`,`$\\dfrac{${a+b}}{1\\,000}$`,`$\\dfrac{${a}}{1\\,000}$`],`Parmi les $${a}+${b}=${a+b}$ personnes dont le test est positif, ${a} sont malades.`),
    numQ(`Cette probabilité vaut :`,pr,[Math.round(100*a/mm),Math.round((a+b)/10),Math.round(a)/10],`$\\dfrac{${a}}{${a+b}}\\approx${num(Math.round(1000*a/(a+b))/1000)}$, soit environ $${pr}\\,\\%$.`,{fmt:pf,step:5}),
    Q(`Cette probabilité se note :`,'$P_T(M)$',['$P_M(T)$','$P(M\\cap T)$','$P(T)$'],`$P_T(M)$ se lit « probabilité de $M$ sachant $T$ » : on sait que le test est positif. $P_M(T)$ serait la probabilité d'un test positif quand on est malade, soit $\\dfrac{${a}}{${mm}}$.`)]};});
// 8. La factorisation de Noé
B.push(()=>{let a,c,b,d;do{a=R(2,5);c=R(1,4);b=NZ(-6,6);d=NZ(-6,6);}while(a<=c||b===d||b===-d||(b-d)*(a+c)===(b+d)*(a-c));const err=R(1,2),A='('+lin(a,b)+')',Bb='('+lin(c,d)+')';let lines,why;
  if(err===2){lines=[`B=\\left[${A}-${Bb}\\right]\\left[${A}+${Bb}\\right]`,`B=(${lin(a,b)}${st(-c,'x')}${sg(d)})(${lin(a,b)}${st(c,'x')}${sg(d)})`,`B=(${lin(a-c,b+d)})(${lin(a+c,b+d)})`];why=`Le signe moins s'applique à toute la parenthèse : $-${Bb}=${mono(-c,'x')}${sg(-d)}$.`;}
  else{lines=[`B=\\left[${A}-${Bb}\\right]^2`,`B=(${lin(a,b)}${st(-c,'x')}${sg(-d)})^2`,`B=(${lin(a-c,b-d)})^2`];why=`$A^2-B^2$ est égal à $(A-B)(A+B)$, et non à $(A-B)^2$.`;}
  const q1=lineQ(err);q1.e=why;const r1=F(-(b-d),a-c),r2=F(-(b+d),a+c);
  return{title:'La factorisation de Noé',format:'Trouve l\'erreur',intro:`Noé factorise $B=${A}^2-${Bb}^2$. Voici sa copie.`,lines,steps:[q1,
    Q(`La bonne factorisation est :`,`$(${lin(a-c,b-d)})(${lin(a+c,b+d)})$`,[`$(${lin(a-c,b+d)})(${lin(a+c,b+d)})$`,`$(${lin(a-c,b-d)})^2$`,`$(${lin(a-c,b+d)})(${lin(a+c,b-d)})$`],`$A^2-B^2=(A-B)(A+B)$ avec $A-B=${lin(a-c,b-d)}$ et $A+B=${lin(a+c,b+d)}$.`,'eqB'),
    Q(`Les solutions de l'équation $B=0$ sont :`,setF([r1,r2]),[setF([F(b-d,a-c),F(b+d,a+c)]),setF([F(-(b+d),a-c),r2]),setF([r1]),setF([I(-(b-d)),I(-(b+d))])],`Un produit est nul si l'un de ses facteurs est nul : $${lin(a-c,b-d)}=0$ donne $x=${fl(r1)}$, et $${lin(a+c,b+d)}=0$ donne $x=${fl(r2)}$.`)]};});
// 9. Le quadrilatère
B.push(()=>{let p,q;do{p=NZ(-3,3);q=NZ(-3,3);}while(Math.abs(p)===Math.abs(q));const rect=rnd()<.5,A=[R(-4,2),R(-3,3)],k=P([2,-2]),AD=rect?[-k*q,k*p]:[q,p];
  const Bp=[A[0]+p,A[1]+q],D=[A[0]+AD[0],A[1]+AD[1]],C=[Bp[0]+AD[0],Bp[1]+AD[1]],s=p*p+q*q,ad2=AD[0]*AD[0]+AD[1]*AD[1],bd2=(D[0]-Bp[0])*(D[0]-Bp[0])+(D[1]-Bp[1])*(D[1]-Bp[1]),pc2=x=>`$(${x[0]}\\,;${x[1]})$`;
  const nat=['un losange','un rectangle','un carré','un parallélogramme sans angle droit ni côtés consécutifs égaux'],g=rect?1:0;
  return{title:'Le quadrilatère',format:'Problème en chaîne',intro:`Dans un repère orthonormé, on donne $A${pc2(A).slice(1,-1)}$, $B${pc2(Bp).slice(1,-1)}$, $C${pc2(C).slice(1,-1)}$ et $D${pc2(D).slice(1,-1)}$.`,steps:[
    vQ(`Le vecteur $${V('A','B')}$ a pour coordonnées :`,[p,q],[[-p,-q],[q,p],[A[0]+Bp[0],A[1]+Bp[1]]],`$x_B-x_A=${Bp[0]}-${par(A[0])}=${p}$ et $y_B-y_A=${Bp[1]}-${par(A[1])}=${q}$.`,vcol),
    Q(`Le vecteur $${V('D','C')}$ a les mêmes coordonnées que $${V('A','B')}$. $ABCD$ est donc :`,'un parallélogramme',['un trapèze qui n\'est pas un parallélogramme','un cerf-volant','un quadrilatère quelconque'],`$${V('A','B')}=${V('D','C')}$ caractérise un parallélogramme.`),
    rect?numQ(`On calcule $AB^2=${s}$ et $AD^2=${ad2}$. $BD^2$ vaut :`,bd2,[ad2-s,ad2,2*ad2],`$BD^2=(x_D-x_B)^2+(y_D-y_B)^2=${par(D[0]-Bp[0])}^2+${par(D[1]-Bp[1])}^2=${bd2}$.`,{step:2})
        :numQ(`On calcule $AB^2=${s}$. $AD^2$ vaut :`,ad2,[2*s,bd2,s+1],`$AD^2=(x_D-x_A)^2+(y_D-y_A)^2=${par(AD[0])}^2+${par(AD[1])}^2=${ad2}$.`,{step:2}),
    Q(rect?`On constate que $AB^2+AD^2=BD^2$. $ABCD$ est :`:`On constate que $AB=AD$, et que $BD^2=${bd2}$ n'est pas égal à $AB^2+AD^2$. $ABCD$ est :`,nat[g],nat.filter((_,i)=>i!==g),rect?`$AB^2+AD^2=BD^2$ : l'angle en $A$ est droit. Un parallélogramme qui a un angle droit est un rectangle. Comme $AB\\neq AD$, ce n'est pas un carré.`:`Un parallélogramme qui a deux côtés consécutifs égaux est un losange. L'angle en $A$ n'est pas droit, donc ce n'est pas un carré.`)]};});
// 10. L'atelier
B.push(()=>{const r1=R(1,6),r2=r1+2*R(1,4),p=r1+r2,cst=r1*r2,h=p/2,M=(r2-r1)*(r2-r1)/4,Dm=r2+2,w=(a,n)=>`$${a}$ €, pour ${n} objet${n>1?'s':''}`;
  return{title:'L\'atelier',format:'Problème en chaîne',intro:`Un artisan fabrique $x$ objets par jour, avec $x$ compris entre 0 et ${Dm}. Il les vend ${p} € pièce. Ses coûts s'élèvent à $x^2+${cst}$ euros.`,steps:[
    Q(`Son bénéfice $B(x)$ vaut :`,m(poly(-1,p,-cst)),[m(poly(1,p,cst)),m(poly(-1,p,cst)),m(poly(1,-p,cst))],`Bénéfice = recette − coûts : $${p}x-(x^2+${cst})=${poly(-1,p,-cst)}$.`),
    Q(`$B(x)$ est égal à :`,`$(${lin(1,-r1)})(${r2}-x)$`,[`$(${lin(1,-r1)})(${lin(1,-r2)})$`,`$(${lin(1,r1)})(${r2}-x)$`,`$(${r1}-x)(${r2}-x)$`],`En développant : $(${lin(1,-r1)})(${r2}-x)=${r2}x-x^2-${cst}+${r1}x=${poly(-1,p,-cst)}$.`,'eqP'),
    Q(`L'artisan gagne de l'argent lorsque $x$ appartient à :`,iv(']',r1,r2,'['),[iv('[',0,r1,'['),iv(']',r2,Dm,']'),'$[0\\,;'+r1+'[\\,\\cup\\,]'+r2+'\\,;'+Dm+']$'],`Le produit $(${lin(1,-r1)})(${r2}-x)$ est strictement positif quand ses deux facteurs le sont : pour $x$ entre $${r1}$ et $${r2}$.`),
    Q(`On admet que $B(x)=${M}-(x-${h})^2$. Le bénéfice maximal est :`,w(M,h),[w(M,r2),w(h*h,h),w(p,1)],`Un carré est positif ou nul, donc $B(x)$ ne dépasse jamais $${M}$. Cette valeur est atteinte pour $x=${h}$.`)]};});
})(typeof window!=='undefined'?window:globalThis);
