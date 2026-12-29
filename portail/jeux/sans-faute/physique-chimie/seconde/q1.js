/* Sans faute, physique-chimie, classe de Seconde : 15 domaines x 10 niveaux.
   Programme de physique-chimie de seconde générale et technologique (BO spécial n° 1 du 22 janvier 2019).
   Ce fichier se charge après questions.js et questions2.js, dont il reprend les outils (tirages, écriture
   des nombres, figures) ; il remplace les domaines de maths par ceux de physique-chimie.
   Tout se fait sans calculatrice : nombres ronds, puissances de dix, ordres de grandeur.
   Fichier 1 : mise en place, puis constitution de la matière (mélanges, solutions, atome, cortège, quantité). */
(function(root){
'use strict';
const QCM=root.QCM,H=QCM._,GEN=QCM.GEN;
const {R,P,shuf,num,Q,numQ}=H;
const rnd=H.rand;

/* ---------- la classe ---------- */
Object.keys(GEN).forEach(k=>{delete GEN[k];});
QCM.BOSS.length=0;
QCM.CLASSE={id:'pc-seconde',nom:'Physique-chimie, Seconde',key:'sansfaute.pc2.v1',page:'sans-faute-pc2',rangs:['Apprenti','Observateur','Expérimentateur','Laborantin','Technicien','Chercheur','Virtuose','Maître','Grand maître','Légende']};
QCM.DOMAINS=[
 {id:'mel',name:'Corps purs et mélanges'},{id:'sol',name:'Solutions aqueuses'},{id:'ato',name:'Atome et noyau'},
 {id:'cor',name:'Électrons et tableau périodique'},{id:'qte',name:'Molécules et quantité de matière'},{id:'chi',name:'Transformations chimiques'},
 {id:'nuc',name:'Transformations physiques et nucléaires'},{id:'mvt',name:'Décrire un mouvement'},{id:'frc',name:'Forces et interactions'},
 {id:'ine',name:'Principe d\'inertie'},{id:'son',name:'Sons'},{id:'lum',name:'Lumière et spectres'},
 {id:'len',name:'Lentilles et vision'},{id:'cir',name:'Circuits électriques'},{id:'mes',name:'Mesures et ordres de grandeur'}];
QCM.BOSS_COURS=[['mel'],['sol'],['ato','cor'],['mvt'],['chi','qte'],['frc','ine'],['son'],['cir'],['lum','len'],['chi','sol']];

/* ---------- outils d'écriture ---------- */
// unité : 'g/L', 'kg/m^3', 'm/s^2' -> \text{g}/\text{L}…
const unit=s=>s.replace(/([A-Za-zµΩ°%]+)(\^(-?\d+))?/g,(m,a,b,c)=>'\\text{'+a+'}'+(c?'^{'+c+'}':'')).replace(/\\text\{Ω\}/g,'\\Omega').replace(/\\text\{µ/g,'\\mu\\text{');
const val=(x,u)=>num(x)+'\\ '+unit(u);             // 2,5 g/L (sans les $)
const U=u=>x=>'$'+val(x,u)+'$';                     // pour numQ : {fmt:U('g/L')}
const sci=(m,e)=>(m===1?'':num(m)+'\\times')+'10^{'+e+'}';
const sciu=(m,e,u)=>sci(m,e)+'\\ '+unit(u);
// formule chimique : 'C2H6O', 'Ca^2+', 'Cl^-' -> \text{C}_2\text{H}_6\text{O}, \text{Ca}^{2+}…
const ch=s=>s.replace(/([A-Z][a-z]?)(\d*)/g,(m,a,n)=>'\\text{'+a+'}'+(n?'_{'+n+'}':'')).replace(/\^(\d*[+-])/,'^{$1}');
const C=s=>'$'+ch(s)+'$';
const iso=(A,Z,X)=>'{}^{'+A+'}_{'+Z+'}\\text{'+X+'}';
const de=n=>(/^[aeiouyhéèAEIOUH]/.test(n)?'d\'':'de ')+n;                 // d'argon, de sodium
// équation de réaction : 'CH4 + 2 O2 -> CO2 + 2 H2O' ; '?' marque un nombre à trouver
const eq=s=>s.split(' ').map(t=>t==='+'?'+':t==='->'?'\\rightarrow ':t==='?'?'\\,{?}\\,':/^\d+$/.test(t)?t+'\\,':ch(t.replace(/\((s|l|g|aq)\)/,'(\\text{$1})'))).join('');
const pool=a=>{const t=P(a);return Q(t[0],t[1],shuf(t[2]),t[3]);};
const m=s=>'$'+s+'$';
const r3=x=>Math.round(x*1000)/1000;
const rond=x=>Math.abs(x*100-Math.round(x*100))<1e-9; // au plus deux décimales : un leurre doit rester un nombre « propre »
QCM.PC={unit,val,U,sci,sciu,ch,C,iso,pool,m,r3,rond,de,eq};

/* Éléments des trois premières périodes : symbole, nom, Z, configuration. */
const EL=[['H','hydrogène',1],['He','hélium',2],['Li','lithium',3],['Be','béryllium',4],['B','bore',5],['C','carbone',6],['N','azote',7],['O','oxygène',8],['F','fluor',9],['Ne','néon',10],['Na','sodium',11],['Mg','magnésium',12],['Al','aluminium',13],['Si','silicium',14],['P','phosphore',15],['S','soufre',16],['Cl','chlore',17],['Ar','argon',18]];
const conf=Z=>{const sub=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6]];let r=Z;const out=[];for(const s of sub){if(r<=0)break;const k=Math.min(r,s[1]);out.push(s[0]+'^{'+k+'}');r-=k;}return out.join('\\,');};
const valence=Z=>Z<=2?Z:Z<=10?Z-2:Z-10;
const period=Z=>Z<=2?1:Z<=10?2:3;
QCM.PC.EL=EL;QCM.PC.conf=conf;QCM.PC.valence=valence;

/* ====================== 1. Corps purs et mélanges ====================== */
GEN.mel=[
()=>pool([
 ['Lequel de ces échantillons est un corps pur ?','de l\'eau distillée',['de l\'eau de mer','de l\'air','du jus d\'orange'],'Un corps pur est constitué d\'une seule espèce chimique. L\'eau distillée ne contient que de l\'eau ; les trois autres sont des mélanges.'],
 ['Lequel de ces échantillons est un mélange ?','de l\'air',['du dioxygène','du fer','de l\'eau distillée'],'L\'air est un mélange de plusieurs gaz, surtout du diazote et du dioxygène. Les trois autres ne contiennent qu\'une seule espèce chimique.'],
 ['Lequel de ces échantillons est un corps pur ?','du cuivre',['de l\'eau minérale','de l\'acier','du lait'],'Le cuivre n\'est constitué que d\'une seule espèce chimique. L\'eau minérale, l\'acier et le lait en contiennent plusieurs.'],
 ['Une eau minérale contient de l\'eau et des ions dissous. C\'est :','un mélange',['un corps pur','un atome','une espèce chimique unique'],'Elle contient plusieurs espèces chimiques (l\'eau et différents ions) : c\'est un mélange.'],
 ['Lequel de ces échantillons est un mélange ?','de l\'eau sucrée',['du sucre','de l\'eau distillée','du diazote'],'L\'eau sucrée contient deux espèces chimiques, l\'eau et le sucre.']]),
()=>pool([
 ['On agite de l\'eau et de l\'huile, puis on laisse reposer. On obtient :','un mélange hétérogène',['un mélange homogène','un corps pur','une solution'],'L\'eau et l\'huile ne sont pas miscibles : on distingue deux phases à l\'œil nu. Le mélange est hétérogène.'],
 ['On dissout complètement du sucre dans de l\'eau. On obtient :','un mélange homogène',['un mélange hétérogène','un corps pur','deux phases'],'On ne distingue plus qu\'une seule phase à l\'œil nu : le mélange est homogène.'],
 ['Un mélange est dit homogène lorsque :','on n\'y distingue qu\'une seule phase à l\'œil nu',['il ne contient qu\'une seule espèce chimique','on y distingue plusieurs phases','il est toujours liquide'],'Homogène : une seule phase visible. Cela ne veut pas dire une seule espèce chimique.'],
 ['Lequel de ces mélanges est hétérogène ?','du jus d\'orange avec sa pulpe',['de l\'air sec','de l\'eau salée limpide','du vinaigre'],'On distingue la pulpe dans le liquide : il y a plusieurs phases.'],
 ['Deux liquides qui se mélangent en une seule phase sont dits :','miscibles',['non miscibles','saturés','hétérogènes'],'L\'eau et l\'éthanol sont miscibles ; l\'eau et l\'huile ne le sont pas.']]),
()=>pool([
 ['Quel test met en évidence la présence d\'eau ?','le sulfate de cuivre anhydre devient bleu',['l\'eau de chaux se trouble','une bûchette incandescente se rallume','une détonation se produit près d\'une flamme'],'Le sulfate de cuivre anhydre, blanc, bleuit au contact de l\'eau.'],
 ['Quel test met en évidence le dioxyde de carbone ?','l\'eau de chaux se trouble',['le sulfate de cuivre anhydre devient bleu','une bûchette incandescente se rallume','une détonation se produit près d\'une flamme'],'En présence de dioxyde de carbone, l\'eau de chaux, limpide, se trouble.'],
 ['Quel test met en évidence le dioxygène ?','une bûchette incandescente se rallume',['l\'eau de chaux se trouble','le sulfate de cuivre anhydre devient bleu','une détonation se produit près d\'une flamme'],'Le dioxygène ravive une bûchette qui ne présente plus qu\'un point rouge.'],
 ['Quel test met en évidence le dihydrogène ?','une détonation se produit près d\'une flamme',['l\'eau de chaux se trouble','une bûchette incandescente se rallume','le sulfate de cuivre anhydre devient bleu'],'Le dihydrogène brûle avec une petite détonation à l\'approche d\'une flamme.'],
 ['Un gaz trouble l\'eau de chaux. Ce gaz est :','du dioxyde de carbone',['du dioxygène','du dihydrogène','du diazote'],'Le trouble de l\'eau de chaux est le test du dioxyde de carbone.'],
 ['Un gaz rallume une bûchette incandescente. Ce gaz est :','du dioxygène',['du dioxyde de carbone','du dihydrogène','de la vapeur d\'eau'],'C\'est le test du dioxygène.']]),
()=>{const rho=P([.8,.9,1.2,1.5,2,2.5,.7]),V=P([10,20,50,100,200]),ma=r3(rho*V);
  return numQ(`Un échantillon de liquide a une masse de $${val(ma,'g')}$ et un volume de $${val(V,'mL')}$. Sa masse volumique vaut :`,rho,[r3(V/ma),r3(ma*V/1000),r3(rho*10),r3(rho/10),r3(rho*2)].filter(rond),`$\\rho=\\dfrac{m}{V}=\\dfrac{${num(ma)}}{${V}}=${val(rho,'g/mL')}$. On divise la masse par le volume.`,{fmt:U('g/mL'),step:.1});},
()=>{const rho=P([.8,.9,1.2,1.5,2.5,.7,7.8,2.7]),V=P([10,20,50,100,200]),ma=r3(rho*V);
  if(rnd()<.5)return numQ(`Un liquide a une masse volumique de $${val(rho,'g/mL')}$. La masse de $${val(V,'mL')}$ de ce liquide vaut :`,ma,[r3(V/rho),r3(ma/10),r3(ma*10),V,r3(ma*2)].filter(x=>rond(x)&&x!==ma),`$m=\\rho\\times V=${num(rho)}\\times${V}=${val(ma,'g')}$.`,{fmt:U('g'),step:1});
  return numQ(`Un liquide a une masse volumique de $${val(rho,'g/mL')}$. Le volume occupé par $${val(ma,'g')}$ de ce liquide vaut :`,V,[r3(ma*rho),V*10,V/10,ma].filter(x=>x!==V&&rond(x)),`$V=\\dfrac{m}{\\rho}=\\dfrac{${num(ma)}}{${num(rho)}}=${val(V,'mL')}$.`,{fmt:U('mL'),step:5});},
()=>{const t=P([['de l\'huile',.92],['du cyclohexane',.78],['de l\'éther',.71],['du dichlorométhane',1.33],['du chloroforme',1.48],['de l\'heptane',.68]]),up=t[1]<1;
  return Q(`On verse dans de l'eau ${t[0]}, liquide non miscible à l'eau de masse volumique $${val(t[1],'g/mL')}$. Après repos, ce liquide se trouve :`,up?'au-dessus de l\'eau':'au-dessous de l\'eau',[up?'au-dessous de l\'eau':'au-dessus de l\'eau','mélangé à l\'eau en une seule phase','au milieu de l\'eau'],`La masse volumique de l'eau est $${val(1,'g/mL')}$. Le liquide le ${up?'moins':'plus'} dense se place ${up?'au-dessus':'au-dessous'} : ici $${num(t[1])}${up?'<':'>'}1$.`);},
()=>{const V=P([5,10,20,50,100,500,1000]);
  if(rnd()<.5)return numQ(`L'air contient environ $20\\,\\%$ de dioxygène en volume. Dans $${val(V,'L')}$ d'air, le volume de dioxygène est d'environ :`,V/5,[V*4/5,V/2,V/20,V*20],`$20\\,\\%$, c'est un cinquième : $\\dfrac{${V}}{5}=${val(V/5,'L')}$.`,{fmt:U('L'),step:1});
  return numQ(`L'air contient environ $80\\,\\%$ de diazote en volume. Dans $${val(V,'L')}$ d'air, le volume de diazote est d'environ :`,V*4/5,[V/5,V/2,V*8,V/8],`$80\\,\\%$, c'est quatre cinquièmes : $0{,}8\\times${V}=${val(V*4/5,'L')}$.`,{fmt:U('L'),step:1});},
()=>{const t=P([[20,60],[10,40],[30,70],[25,75],[40,160],[15,45],[60,40],[50,150],[30,20]]),a=t[0],b=t[1],p=100*a/(a+b);
  return numQ(`Un alliage est obtenu en mélangeant $${val(a,'g')}$ de cuivre et $${val(b,'g')}$ de zinc. Le pourcentage massique de cuivre dans cet alliage est :`,p,[r3(100*a/b),100-p,a,r3(100*b/(a+b))+5].filter(x=>x!==p),`La masse totale est $${a}+${b}=${val(a+b,'g')}$. Le pourcentage massique de cuivre vaut $\\dfrac{${a}}{${a+b}}=${num(p)}\\,\\%$. On divise par la masse totale, pas par la masse de l'autre constituant.`,{fmt:x=>'$'+num(x)+'\\,\\%$',step:5});},
()=>{const t=P([[0,[100,200]],[2,[50,100]],[1,[20,50]]]),V=P(t[1]),sp=[['l\'éthanol',.79,'de l\'éthanol'],['l\'eau',1,'de l\'eau'],['le glycérol',1.26,'du glycérol']],g=sp[t[0]],ma=r3(g[1]*V);
  return Q(`Masses volumiques : éthanol $${val(.79,'g/mL')}$, eau $${val(1,'g/mL')}$, glycérol $${val(1.26,'g/mL')}$. Un liquide incolore a une masse de $${val(ma,'g')}$ pour un volume de $${val(V,'mL')}$. Ce liquide est :`,g[0],sp.filter(x=>x!==g).map(x=>x[0]).concat(['un mélange des trois']),`Sa masse volumique vaut $\\dfrac{${num(ma)}}{${V}}=${val(g[1],'g/mL')}$ : c'est celle ${g[2]}. La masse volumique permet d'identifier une espèce chimique.`);},
()=>{if(rnd()<.5){const rho=P([2.7,7.8,8.9,1.2,.8,11.3,19.3]);
    return numQ(`Une masse volumique de $${val(rho,'g/cm^3')}$ correspond à :`,rho*1000,[rho*100,rho,rho/1000,rho*10],`Dans $1\\ \\text{m}^3$, il y a $10^6\\ \\text{cm}^3$, et $10^6\\ \\text{g}=10^3\\ \\text{kg}$. On multiplie donc par $1\\,000$ : $${val(rho*1000,'kg/m^3')}$.`,{fmt:U('kg/m^3'),step:100});}
  const a=P([2,2,10]),rho=P([2.5,2,8,9,.5,1.5,7]),V=a*a*a,ma=r3(rho*V);
  return numQ(`Un cube de $${val(a,'cm')}$ d'arête a une masse de $${val(ma,'g')}$. La masse volumique du matériau vaut :`,rho,[r3(ma/a),r3(ma/(a*a)),r3(ma/(3*a)),r3(rho*a)].filter(x=>x!==rho&&rond(x)),`Le volume du cube est $${a}^3=${val(V,'cm^3')}$. Donc $\\rho=\\dfrac{${num(ma)}}{${V}}=${val(rho,'g/cm^3')}$.`,{fmt:U('g/cm^3'),step:.5});}
];

/* ====================== 2. Solutions aqueuses ====================== */
GEN.sol=[
()=>pool([
 ['On dissout du sel dans de l\'eau. Le sel est :','le soluté',['le solvant','la solution','le précipité'],'Le soluté est l\'espèce dissoute ; le solvant est le liquide dans lequel on dissout. Le mélange obtenu est la solution.'],
 ['On dissout du sucre dans de l\'eau. L\'eau est :','le solvant',['le soluté','la solution','le filtrat'],'Le solvant est l\'espèce majoritaire, dans laquelle le soluté est dissous.'],
 ['Une solution aqueuse est une solution dont le solvant est :','l\'eau',['l\'éthanol','l\'air','le sel'],'« Aqueuse » vient du latin aqua, l\'eau.'],
 ['Une solution est dite saturée lorsque :','on ne peut plus y dissoudre de soluté',['elle ne contient pas de soluté','elle est très diluée','le solvant s\'est évaporé'],'Au-delà de la concentration maximale, le soluté ajouté ne se dissout plus et reste visible.'],
 ['Diluer une solution, c\'est :','lui ajouter du solvant',['lui ajouter du soluté','la chauffer','la filtrer'],'En ajoutant du solvant, on diminue la concentration sans changer la masse de soluté.']]),
()=>{const V=P([.5,.25,.2,.1,2,4]),c=P([10,20,40,50,8,30]),ma=r3(c*V);
  return numQ(`On dissout $${val(ma,'g')}$ de sucre dans de l'eau pour obtenir $${val(V,'L')}$ de solution. La concentration en masse vaut :`,c,[r3(ma*V),r3(V/ma*100),r3(c/10),ma].filter(x=>x!==c),`$c=\\dfrac{m}{V}=\\dfrac{${num(ma)}}{${num(V)}}=${val(c,'g/L')}$. Diviser par $${num(V)}$, c'est multiplier par $${num(1/V)}$.`,{fmt:U('g/L'),step:2});},
()=>{const V=P([.5,.25,.2,.1,2,1.5]),c=P([10,20,40,50,8,30,60]),ma=r3(c*V);
  return numQ(`Une solution a une concentration en masse de $${val(c,'g/L')}$. La masse de soluté contenue dans $${val(V,'L')}$ de cette solution vaut :`,ma,[r3(c/V),c,r3(ma*10),r3(ma/10)].filter(x=>x!==ma),`$m=c\\times V=${c}\\times${num(V)}=${val(ma,'g')}$.`,{fmt:U('g'),step:1});},
()=>{const t=P([[250,4],[500,2],[200,5],[100,10],[50,20]]),V=t[0],c=P([8,10,20,40,12]),ma=r3(c/t[1]);
  return numQ(`On dissout $${val(ma,'g')}$ de sel dans de l'eau pour obtenir $${val(V,'mL')}$ de solution. La concentration en masse vaut :`,c,[r3(ma/V),r3(ma*V/1000),r3(c/10),r3(ma*V)].filter(x=>x!==c),`Il faut d'abord convertir : $${val(V,'mL')}=${val(V/1000,'L')}$. Puis $c=\\dfrac{${num(ma)}}{${num(V/1000)}}=${val(c,'g/L')}$.`,{fmt:U('g/L'),step:2});},
()=>{const F=P([2,5,10,20,100]),cf=P([1,2,4,5,.5]),cm=r3(cf*F);
  return numQ(`On dilue $${F}$ fois une solution de concentration en masse $${val(cm,'g/L')}$. La concentration de la solution obtenue vaut :`,cf,[r3(cm*F),r3(cm-F),cm,r3(cf*10)].filter(x=>x!==cf&&x>0),`Diluer $${F}$ fois, c'est diviser la concentration par $${F}$ : $\\dfrac{${num(cm)}}{${F}}=${val(cf,'g/L')}$.`,{fmt:U('g/L'),step:.5});},
()=>{const t=P([[40,8,100],[50,5,100],[20,4,250],[100,10,50],[60,12,100],[80,8,250],[25,5,200],[30,3,500]]),cm=t[0],cf=t[1],Vf=t[2],Vm=cf*Vf/cm;
  return numQ(`À partir d'une solution mère de concentration $${val(cm,'g/L')}$, on veut préparer $${val(Vf,'mL')}$ de solution fille à $${val(cf,'g/L')}$. Le volume de solution mère à prélever est :`,Vm,[Vf-Vm,r3(Vf/cf),Vm*2,r3(Vm/2)].filter(x=>x!==Vm&&x>0&&rond(x)),`La masse de soluté se conserve : $c_m\\times V_m=c_f\\times V_f$, donc $V_m=\\dfrac{${cf}\\times${Vf}}{${cm}}=${val(Vm,'mL')}$. La solution est diluée $${cm/cf}$ fois : on prélève $${cm/cf}$ fois moins que le volume final.`,{fmt:U('mL'),step:2});},
()=>pool([
 ['Pour prélever précisément $10{,}0\\ \\text{mL}$ de solution mère, on utilise :','une pipette jaugée',['un bécher','une éprouvette graduée','un erlenmeyer'],'La pipette jaugée délivre un volume précis. Le bécher et l\'erlenmeyer ne servent pas à mesurer ; l\'éprouvette est moins précise.'],
 ['Pour préparer précisément $100{,}0\\ \\text{mL}$ de solution, on complète avec de l\'eau jusqu\'au trait de jauge :','d\'une fiole jaugée',['d\'un bécher','d\'une éprouvette graduée','d\'un tube à essai'],'La fiole jaugée contient un volume précis lorsque le bas du ménisque est au niveau du trait de jauge.'],
 ['Pour préparer une solution par dissolution d\'un solide, on commence par :','peser le solide avec une balance',['prélever le solide avec une pipette','chauffer la fiole','filtrer le solvant'],'On pèse la masse de soluté, on l\'introduit dans la fiole jaugée, on dissout, puis on complète jusqu\'au trait de jauge.'],
 ['Lors d\'une dilution, on verse le prélèvement de solution mère dans :','une fiole jaugée',['une pipette jaugée','une balance','un entonnoir fermé'],'On prélève à la pipette jaugée, on verse dans la fiole jaugée, puis on complète avec de l\'eau distillée jusqu\'au trait de jauge.'],
 ['Laquelle de ces verreries donne le volume le moins précis ?','le bécher',['la fiole jaugée','la pipette jaugée','la burette graduée'],'Les graduations d\'un bécher ne sont qu\'indicatives.']]),
()=>{const s=P([360,200,30,90,2000]),V=P([.5,.1,.2,.25]),mx=r3(s*V),more=P([5,10,20]),ma=mx+more;
  if(rnd()<.5)return numQ(`À $20\\ ^\\circ\\text{C}$, la concentration maximale d'un soluté dans l'eau est $${val(s,'g/L')}$. La masse maximale que l'on peut dissoudre dans $${val(V,'L')}$ de solution est :`,mx,[r3(s/V),s,r3(mx*10),r3(mx/10)].filter(x=>x!==mx),`$m_{\\max}=${s}\\times${num(V)}=${val(mx,'g')}$. Au-delà, la solution est saturée.`,{fmt:U('g'),step:5});
  return numQ(`À $20\\ ^\\circ\\text{C}$, la concentration maximale d'un soluté dans l'eau est $${val(s,'g/L')}$. On en introduit $${val(ma,'g')}$ et on complète à $${val(V,'L')}$ de solution. La masse de soluté qui reste non dissoute est :`,more,[ma,mx,0,more*2],`On peut dissoudre au plus $${s}\\times${num(V)}=${val(mx,'g')}$. Il reste $${num(ma)}-${num(mx)}=${val(more,'g')}$ de solide : la solution est saturée.`,{fmt:U('g'),step:5});},
()=>{const st=P([1,2,5,10]),k=R(1,3),a=st*k,b=st*(k+1);
  return Q(`Une échelle de teinte est formée de quatre solutions de concentrations $${val(st,'g/L')}$, $${val(2*st,'g/L')}$, $${val(3*st,'g/L')}$ et $${val(4*st,'g/L')}$. La teinte d'une solution inconnue est comprise entre celles de la ${['première','deuxième','troisième'][k-1]} et de la ${['deuxième','troisième','quatrième'][k-1]}. Sa concentration $c$ vérifie :`,m(`${num(a)}\\ \\text{g/L}<c<${num(b)}\\ \\text{g/L}`),[m(`c<${num(st)}\\ \\text{g/L}`),m(`c>${num(4*st)}\\ \\text{g/L}`),m(`c=${num(a+b)}\\ \\text{g/L}`),k>1?m(`${num(a-st)}\\ \\text{g/L}<c<${num(a)}\\ \\text{g/L}`):m(`${num(b)}\\ \\text{g/L}<c<${num(b+st)}\\ \\text{g/L}`)],`Plus une solution colorée est concentrée, plus sa teinte est foncée. La teinte est comprise entre celles des solutions à $${num(a)}$ et $${num(b)}\\ \\text{g/L}$ : la concentration aussi.`);},
()=>{const t=P([[20,500,25,250],[10,250,10,100],[5,100,20,200],[30,500,10,100],[8,200,25,250],[12,100,5,500]]),c0=t[0]*1000/t[1],Fd=t[3]/t[2],g=r3(c0/Fd);
  return numQ(`On dissout $${val(t[0],'g')}$ de soluté pour obtenir $${val(t[1],'mL')}$ de solution. On en prélève $${val(t[2],'mL')}$, que l'on complète avec de l'eau jusqu'à $${val(t[3],'mL')}$. La concentration finale vaut :`,g,[c0,r3(c0*Fd),r3(g*10),r3(t[0]/t[3]*1000)].filter(x=>x!==g),`Première solution : $c=\\dfrac{${t[0]}}{${num(t[1]/1000)}}=${val(c0,'g/L')}$. La dilution fait passer de $${t[2]}$ à $${val(t[3],'mL')}$, soit un facteur $${Fd}$ : $\\dfrac{${num(c0)}}{${Fd}}=${val(g,'g/L')}$.`,{fmt:U('g/L'),step:1});}
];

/* ====================== 3. Atome et noyau ====================== */
const SYM={1:'H',2:'He',3:'Li',5:'B',6:'C',7:'N',8:'O',9:'F',10:'Ne',16:'S',17:'Cl',18:'Ar',28:'Ni',29:'Cu',30:'Zn',91:'Pa',92:'U',93:'Np'};
const NUC=[[12,6,'C'],[14,6,'C'],[16,8,'O'],[23,11,'Na'],[27,13,'Al'],[35,17,'Cl'],[37,17,'Cl'],[19,9,'F'],[24,12,'Mg'],[40,20,'Ca'],[56,26,'Fe'],[63,29,'Cu'],[31,15,'P'],[32,16,'S'],[39,19,'K'],[7,3,'Li'],[14,7,'N']];
GEN.ato=[
()=>pool([
 ['Le noyau d\'un atome est constitué :','de protons et de neutrons',['de protons et d\'électrons','d\'électrons et de neutrons','d\'électrons seulement'],'Le noyau contient les nucléons : protons et neutrons. Les électrons se déplacent autour du noyau.'],
 ['Quelle particule porte une charge électrique positive ?','le proton',['le neutron','l\'électron','l\'atome'],'Le proton est chargé positivement, l\'électron négativement, le neutron n\'est pas chargé.'],
 ['Quelle particule ne porte pas de charge électrique ?','le neutron',['le proton','l\'électron','l\'ion'],'Le neutron est électriquement neutre.'],
 ['Un atome est électriquement neutre car il possède :','autant d\'électrons que de protons',['autant de neutrons que de protons','autant d\'électrons que de neutrons','plus de neutrons que d\'électrons'],'La charge d\'un proton et celle d\'un électron sont opposées : à nombres égaux, elles se compensent.'],
 ['Où est concentrée presque toute la masse d\'un atome ?','dans son noyau',['dans ses électrons','à sa surface','dans le vide entre noyau et électrons'],'Un nucléon est environ $2\\,000$ fois plus lourd qu\'un électron : la masse de l\'atome est pratiquement celle de son noyau.']]),
()=>{const t=P(NUC);return numQ(`Le noyau d'un atome est noté $${iso(t[0],t[1],t[2])}$. Son nombre de protons est :`,t[1],[t[0],t[0]-t[1],t[0]+t[1]].filter(x=>x!==t[1]),`Dans la notation $${iso('A','Z','X')}$, le nombre du bas, $Z$, est le numéro atomique : c'est le nombre de protons. Ici $Z=${t[1]}$.`);},
()=>{const t=P(NUC.filter(x=>x[0]!==2*x[1]));return numQ(`Le noyau d'un atome est noté $${iso(t[0],t[1],t[2])}$. Son nombre de neutrons est :`,t[0]-t[1],[t[0],t[1],t[0]+t[1]],`$A=${t[0]}$ est le nombre de nucléons (protons et neutrons), $Z=${t[1]}$ le nombre de protons. Nombre de neutrons : $A-Z=${t[0]}-${t[1]}=${t[0]-t[1]}$.`);},
()=>{const t=P(NUC.filter(x=>x[0]!==2*x[1]));return numQ(`Un atome a pour noyau $${iso(t[0],t[1],t[2])}$. Son nombre d'électrons est :`,t[1],[t[0],t[0]-t[1],t[0]+t[1]],`Un atome est neutre : il a autant d'électrons que de protons, soit $Z=${t[1]}$.`);},
()=>{const t=P([[12,6,'C',14],[35,17,'Cl',37],[16,8,'O',18],[14,7,'N',15],[63,29,'Cu',65],[238,92,'U',235]]);
  return Q(`Lequel de ces noyaux est un isotope de $${iso(t[0],t[1],t[2])}$ ?`,m(iso(t[3],t[1],t[2])),[m(iso(t[0],t[1]+1,SYM[t[1]+1])),m(iso(t[3],t[1]+1,SYM[t[1]+1])),m(iso(t[0],t[1]-1,SYM[t[1]-1]))],`Deux isotopes ont le même nombre de protons $Z$ (c'est le même élément) mais un nombre de nucléons $A$ différent. Ici $Z=${t[1]}$ et $A=${t[3]}$ au lieu de $${t[0]}$.`);},
()=>{const t=P(NUC.filter(x=>x[0]!==2*x[1])),n=t[0]-t[1];
  return Q(`Un noyau contient $${t[1]}$ protons et $${n}$ neutrons. Il se note :`,m(iso(t[0],t[1],'X')),[m(iso(n,t[1],'X')),m(iso(t[1],n,'X')),m(iso(t[0],n,'X')),m(iso(t[1],t[0],'X'))],`$Z=${t[1]}$ (protons) se place en bas ; $A=${t[1]}+${n}=${t[0]}$ (nucléons) se place en haut.`);},
()=>{const A=P([10,20,30,40,100,200]),v=1.7*A,e=v>=100?-25:-26,mm=r3(v>=100?v/100:v/10);
  return Q(`La masse d'un nucléon est d'environ $${sciu(1.7,-27,'kg')}$. La masse d'un atome dont le noyau contient $${A}$ nucléons est d'environ :`,m(sciu(mm,e,'kg')),[m(sciu(mm,e-1,'kg')),m(sciu(mm,e+1,'kg')),m(sciu(1.7,-27,'kg')),m(sciu(mm,-e,'kg'))],`La masse des électrons est négligeable : $m\\approx A\\times m_{\\text{nucléon}}=${A}\\times${sci(1.7,-27)}=${sciu(mm,e,'kg')}$.`);},
()=>pool([
 ['L\'ordre de grandeur de la taille d\'un atome est :',m(sciu(1,-10,'m')),[m(sciu(1,-15,'m')),m(sciu(1,-6,'m')),m(sciu(1,-3,'m'))],'Un atome mesure environ un dixième de nanomètre, soit $10^{-10}\\ \\text{m}$. Son noyau est $100\\,000$ fois plus petit.'],
 ['L\'ordre de grandeur de la taille d\'un noyau atomique est :',m(sciu(1,-15,'m')),[m(sciu(1,-10,'m')),m(sciu(1,-9,'m')),m(sciu(1,-5,'m'))],'Le noyau mesure environ $10^{-15}\\ \\text{m}$, l\'atome $10^{-10}\\ \\text{m}$.'],
 ['Un atome mesure environ $10^{-10}\\ \\text{m}$ et son noyau $10^{-15}\\ \\text{m}$. L\'atome est plus grand que son noyau d\'un facteur :',m('10^{5}'),[m('10^{-5}'),m('10^{25}'),m('5')],'$\\dfrac{10^{-10}}{10^{-15}}=10^{-10+15}=10^{5}$ : l\'atome est $100\\,000$ fois plus grand que son noyau. Il est essentiellement constitué de vide.'],
 ['Si le noyau d\'un atome avait la taille d\'une bille de $1\\ \\text{cm}$, l\'atome mesurerait environ :','$1\\ \\text{km}$',['$1\\ \\text{m}$','$10\\ \\text{m}$','$100\\ \\text{km}$'],'L\'atome est $10^5$ fois plus grand que son noyau : $1\\ \\text{cm}\\times10^5=10^5\\ \\text{cm}=1\\ \\text{km}$.']]),
()=>{const t=P([[2,3.2,-19],[5,8,-19],[10,1.6,-18],[20,3.2,-18],[50,8,-18],[3,4.8,-19],[4,6.4,-19]]);
  return Q(`La charge élémentaire vaut $e=${sciu(1.6,-19,'C')}$. La charge électrique d'un noyau qui contient $${t[0]}$ protons est :`,m(sciu(t[1],t[2],'C')),[m('-'+sciu(t[1],t[2],'C')),m(sciu(t[1],t[2]-1,'C')),m(sciu(1.6,-19,'C')),m(sciu(t[1],t[2]+1,'C'))],`Chaque proton porte la charge $+e$ et les neutrons ne sont pas chargés : $q=${t[0]}\\times${sci(1.6,-19)}=${sciu(t[1],t[2],'C')}$.`);},
()=>{const t=P([[27,13,'Al','3+',10],[35,17,'Cl','-',18],[23,11,'Na','+',10],[24,12,'Mg','2+',10],[40,20,'Ca','2+',18],[19,9,'F','-',10],[16,8,'O','2-',10],[39,19,'K','+',18],[32,16,'S','2-',18]]),q=t[4]-t[1];
  return numQ(`L'ion $${iso(t[0],t[1],t[2])}^{${t[3]}}$ possède un nombre d'électrons égal à :`,t[4],[t[1],t[1]+(t[1]-t[4]),t[0]-t[1],t[0]].filter(x=>x!==t[4]),`L'atome a $${t[1]}$ électrons. La charge de l'ion montre qu'il a ${q<0?'perdu':'gagné'} $${Math.abs(q)}$ électron${Math.abs(q)>1?'s':''} : $${t[1]}${q<0?'-':'+'}${Math.abs(q)}=${t[4]}$. Un électron ${q<0?'perdu':'gagné'}, c'est une charge négative en ${q<0?'moins':'plus'}.`);}
];

/* ====================== 4. Électrons et tableau périodique ====================== */
const E18=EL.filter(e=>e[2]>=3);
GEN.cor=[
()=>{const e=P(E18),Z=e[2],w=[conf(Z+1),conf(Z-1),Z<=4?'1s^{'+Z+'}':Z<=10?'1s^{2}\\,2s^{'+(Z-2)+'}':'1s^{2}\\,2s^{2}\\,2p^{'+(Z-4)+'}',Z<=4?conf(Z+2):Z<=10?'1s^{2}\\,2p^{'+(Z-2)+'}':'1s^{2}\\,2s^{2}\\,2p^{6}\\,3p^{'+(Z-10)+'}'];
  return Q(`L'atome ${de(e[1])} possède $${Z}$ électrons. Sa configuration électronique à l'état fondamental est :`,m(conf(Z)),w.map(m),`On remplit les sous-couches dans l'ordre $1s$, $2s$, $2p$, $3s$, $3p$ : au plus $2$ électrons sur une sous-couche $s$ et $6$ sur une sous-couche $p$. Avec $${Z}$ électrons : $${conf(Z)}$.`);},
()=>{const e=P(E18),Z=e[2],g=valence(Z);
  return numQ(`Un atome a pour configuration électronique $${conf(Z)}$. Son nombre d'électrons de valence est :`,g,[Z,Z-g,period(Z),g+2].filter(x=>x!==g),`Les électrons de valence sont ceux de la couche externe, ici la couche $n=${period(Z)}$ : il y en a $${g}$.`);},
()=>{const e=P(EL.filter(x=>x[2]>=3)),Z=e[2],g=period(Z);
  return Q(`Un atome a pour configuration électronique $${conf(Z)}$. Dans le tableau périodique, son élément se trouve dans :`,`la ${g===2?'deuxième':'troisième'} période (ligne)`,[`la ${g===2?'troisième':'deuxième'} période (ligne)`,'la première période (ligne)',`la ${['','','quatrième','cinquième'][g]} période (ligne)`,'la huitième période (ligne)'],`Le numéro de la période est celui de la couche externe occupée : ici $n=${g}$.`);},
()=>pool([
 ['L\'hélium, le néon et l\'argon appartiennent à la famille :','des gaz nobles',['des halogènes','des métaux alcalins','des métaux de transition'],'Les gaz nobles occupent la dernière colonne du tableau périodique. Leur couche externe est saturée : ils sont très stables.'],
 ['Le fluor et le chlore appartiennent à la famille :','des halogènes',['des gaz nobles','des métaux alcalins','des alcalino-terreux'],'Les halogènes occupent l\'avant-dernière colonne : ils ont $7$ électrons de valence.'],
 ['Les éléments d\'une même colonne du tableau périodique ont :','le même nombre d\'électrons de valence',['le même nombre de protons','la même masse','le même nombre de couches occupées'],'Même colonne, même nombre d\'électrons de valence, donc des propriétés chimiques voisines : ils forment une famille.'],
 ['Pourquoi les gaz nobles sont-ils chimiquement très stables ?','leur couche externe est saturée',['ils n\'ont pas d\'électrons','leur noyau n\'a pas de neutrons','ils sont très lourds'],'Deux électrons pour l\'hélium (duet), huit électrons de valence pour le néon et l\'argon (octet).'],
 ['Le lithium et le sodium appartiennent à la même colonne. Ils ont chacun :','$1$ électron de valence',['$2$ électrons de valence','$7$ électrons de valence','$8$ électrons de valence'],'Lithium : $1s^2\\,2s^1$. Sodium : $1s^2\\,2s^2\\,2p^6\\,3s^1$. Un seul électron sur la couche externe.']]),
()=>{const t=P([['Na',11,'Na^+','perd un électron'],['Mg',12,'Mg^2+','perd deux électrons'],['Cl',17,'Cl^-','gagne un électron'],['F',9,'F^-','gagne un électron'],['Li',3,'Li^+','perd un électron'],['O',8,'O^2-','gagne deux électrons'],['Al',13,'Al^3+','perd trois électrons'],['S',16,'S^2-','gagne deux électrons']]),all=['^+','^2+','^3+','^-','^2-'].map(c=>t[0]+c).filter(x=>x!==t[2]);
  return Q(`L'atome $${ch(t[0])}$ a pour configuration $${conf(t[1])}$. L'ion monoatomique stable qu'il forme est :`,C(t[2]),shuf(all).map(C),`Pour obtenir la configuration du gaz noble le plus proche, l'atome ${t[3]} : il forme l'ion $${ch(t[2])}$.`);},
()=>pool([
 ['La formule de l\'ion sodium est :',C('Na^+'),[C('Na^-'),C('Na^2+'),C('S^+')],'Le sodium, de symbole Na, perd un électron : $\\text{Na}^+$.'],
 ['La formule de l\'ion chlorure est :',C('Cl^-'),[C('Cl^+'),C('Cl^2-'),C('C^-')],'Le chlore gagne un électron et devient l\'ion chlorure $\\text{Cl}^-$.'],
 ['La formule de l\'ion calcium est :',C('Ca^2+'),[C('Ca^+'),C('Ca^2-'),C('C^2+')],'Le calcium perd deux électrons : $\\text{Ca}^{2+}$.'],
 ['La formule de l\'ion magnésium est :',C('Mg^2+'),[C('Mg^+'),C('Mn^2+'),C('Mg^2-')],'Le magnésium perd deux électrons : $\\text{Mg}^{2+}$.'],
 ['La formule de l\'ion potassium est :',C('K^+'),[C('P^+'),C('K^-'),C('K^2+')],'Le potassium a pour symbole K ; il perd un électron : $\\text{K}^+$.'],
 ['La formule de l\'ion fluorure est :',C('F^-'),[C('F^+'),C('Fe^-'),C('F^2-')],'Le fluor gagne un électron : $\\text{F}^-$.'],
 ['L\'ion $\\text{H}^+$ s\'appelle :','l\'ion hydrogène',['l\'ion hélium','l\'ion hydrure','l\'ion hydroxyde'],'L\'atome d\'hydrogène a perdu son unique électron.'],
 ['Un cation est un ion :','chargé positivement',['chargé négativement','neutre','sans noyau'],'Un cation a perdu un ou plusieurs électrons ; un anion en a gagné.']]),
()=>{const t=P([['Ca^2+','Cl^-','CaCl2','un ion calcium pour deux ions chlorure',['CaCl','Ca2Cl','Ca2Cl2']],['Na^+','Cl^-','NaCl','un ion sodium pour un ion chlorure',['NaCl2','Na2Cl','Na2Cl2']],['Mg^2+','F^-','MgF2','un ion magnésium pour deux ions fluorure',['MgF','Mg2F','Mg2F2']],['K^+','Cl^-','KCl','un ion potassium pour un ion chlorure',['KCl2','K2Cl','K2Cl2']],['Ca^2+','F^-','CaF2','un ion calcium pour deux ions fluorure',['CaF','Ca2F','Ca2F2']],['Na^+','O^2-','Na2O','deux ions sodium pour un ion oxyde',['NaO','NaO2','Na2O2']],['Al^3+','Cl^-','AlCl3','un ion aluminium pour trois ions chlorure',['AlCl','Al3Cl','AlCl2']],['Mg^2+','O^2-','MgO','un ion magnésium pour un ion oxyde',['Mg2O','MgO2','Mg2O2']]]);
  return Q(`Un solide ionique est constitué d'ions $${ch(t[0])}$ et d'ions $${ch(t[1])}$. Sa formule est :`,C(t[2]),t[4].map(C),`Un solide ionique est électriquement neutre : les charges positives et négatives se compensent. Il faut ${t[3]}, d'où $${ch(t[2])}$.`);},
()=>{const e=P(EL.filter(x=>x[2]>=3)),Z=e[2],s=Z===3||Z===4||Z===11||Z===12;
  return Q(`Un atome a pour configuration électronique $${conf(Z)}$. Son élément appartient :`,s?'au bloc $s$':'au bloc $p$',[s?'au bloc $p$':'au bloc $s$','au bloc $d$','à aucun bloc'],`Le bloc est donné par la dernière sous-couche occupée : ici une sous-couche $${s?'s':'p'}$. Le bloc $s$ occupe les deux premières colonnes, le bloc $p$ les six dernières.`);},
()=>{const pairs=[[3,11],[4,12],[5,13],[6,14],[7,15],[8,16],[9,17],[10,18]],t=P(pairs),a=rnd()<.5?t[0]:t[1],b=a===t[0]?t[1]:t[0],others=shuf(EL.filter(x=>x[2]>=3&&valence(x[2])!==valence(a))).slice(0,3);
  return Q(`Un atome a pour configuration électronique $${conf(a)}$. Lequel de ces atomes appartient à la même famille chimique ?`,m(conf(b)),others.map(x=>m(conf(x[2]))),`Même famille, même colonne : même nombre d'électrons de valence. Les deux atomes en ont $${valence(a)}$.`);},
()=>{const t=P([['2+','néon',12],['+','néon',11],['3+','néon',13],['-','néon',9],['2-','néon',8],['-','argon',17],['2-','argon',16],['+','argon',19],['2+','argon',20]]),gz=t[1]==='néon'?10:18,q=t[2]-gz;
  return numQ(`L'ion $\\text{X}^{${t[0]}}$ a la même configuration électronique que l'atome ${t[1]==='argon'?'d\'argon':'de néon'} ($Z=${gz}$). Le numéro atomique de l'élément $\\text{X}$ est :`,t[2],[gz,gz-q,gz+2*q,gz+q+1].filter(x=>x!==t[2]),`L'ion possède $${gz}$ électrons. Sa charge signifie que l'atome a ${q>0?'perdu':'gagné'} $${Math.abs(q)}$ électron${Math.abs(q)>1?'s':''} : l'atome en avait $${gz}${q>0?'+':'-'}${Math.abs(q)}=${t[2]}$, donc $Z=${t[2]}$.`);}
];

/* ====================== 5. Molécules et quantité de matière ====================== */
const MOL=[['H2O','l\'eau',{H:2,O:1}],['CO2','le dioxyde de carbone',{C:1,O:2}],['CH4','le méthane',{C:1,H:4}],['NH3','l\'ammoniac',{N:1,H:3}],['C2H6O','l\'éthanol',{C:2,H:6,O:1}],['C6H12O6','le glucose',{C:6,H:12,O:6}],['C3H8','le propane',{C:3,H:8}],['C2H4O2','l\'acide éthanoïque',{C:2,H:4,O:2}]];
const NOM={H:'d\'hydrogène',C:'de carbone',O:'d\'oxygène',N:'d\'azote'};
const NA=6;
GEN.qte=[
()=>{const t=P(MOL),ks=Object.keys(t[2]),tot=ks.reduce((s,k)=>s+t[2][k],0);
  if(rnd()<.5){const k=P(ks),g=t[2][k];return numQ(`La molécule de formule $${ch(t[0])}$ contient un nombre d'atomes ${NOM[k]} égal à :`,g,[tot,ks.length,g+1,tot-g].filter(x=>x!==g),`Le nombre placé en indice, à droite du symbole, indique le nombre d'atomes. Sans indice, il y en a un seul. Ici : $${g}$.`);}
  return numQ(`La molécule de formule $${ch(t[0])}$ contient au total un nombre d'atomes égal à :`,tot,[ks.length,tot-1,tot+1,Math.max(...ks.map(k=>t[2][k]))].filter(x=>x!==tot),`On additionne les indices : $${ks.map(k=>t[2][k]).join('+')}=${tot}$.`);},
()=>pool([
 ['Dans une molécule, l\'atome d\'hydrogène forme :','$1$ liaison',['$2$ liaisons','$3$ liaisons','$4$ liaisons'],'L\'hydrogène a $1$ électron de valence : avec une liaison, il s\'entoure de $2$ électrons comme l\'hélium.'],
 ['Dans une molécule, l\'atome de carbone forme :','$4$ liaisons',['$1$ liaison','$2$ liaisons','$3$ liaisons'],'Le carbone a $4$ électrons de valence : il lui en manque $4$ pour atteindre $8$. Il forme $4$ liaisons.'],
 ['Dans une molécule, l\'atome d\'oxygène forme :','$2$ liaisons',['$1$ liaison','$3$ liaisons','$4$ liaisons'],'L\'oxygène a $6$ électrons de valence : il lui en manque $2$. Il forme $2$ liaisons et garde $2$ doublets non liants.'],
 ['Dans une molécule, l\'atome d\'azote forme :','$3$ liaisons',['$1$ liaison','$2$ liaisons','$4$ liaisons'],'L\'azote a $5$ électrons de valence : il lui en manque $3$. Il forme $3$ liaisons et garde $1$ doublet non liant.'],
 ['Dans une molécule, l\'atome de chlore forme :','$1$ liaison',['$2$ liaisons','$3$ liaisons','$7$ liaisons'],'Le chlore a $7$ électrons de valence : il lui en manque $1$. Il forme $1$ liaison et garde $3$ doublets non liants.'],
 ['Un doublet liant est formé de :','deux électrons mis en commun par deux atomes',['deux protons','un électron et un proton','deux électrons appartenant à un seul atome'],'Une liaison covalente est la mise en commun de deux électrons entre deux atomes.']]),
()=>pool([
 ['Dans le schéma de Lewis de la molécule d\'eau $\\text{H}_2\\text{O}$, le nombre de doublets non liants est :','$2$',['$0$','$1$','$4$'],'L\'oxygène a $6$ électrons de valence : $2$ servent aux liaisons avec les atomes d\'hydrogène, les $4$ autres forment $2$ doublets non liants.'],
 ['Dans le schéma de Lewis de la molécule d\'ammoniac $\\text{NH}_3$, le nombre de doublets non liants est :','$1$',['$0$','$2$','$3$'],'L\'azote a $5$ électrons de valence : $3$ servent aux liaisons, les $2$ autres forment $1$ doublet non liant.'],
 ['Dans le schéma de Lewis de la molécule de méthane $\\text{CH}_4$, le nombre de doublets non liants est :','$0$',['$1$','$2$','$4$'],'Le carbone engage ses $4$ électrons de valence dans $4$ liaisons ; l\'hydrogène n\'a pas de doublet non liant.'],
 ['Dans le schéma de Lewis de la molécule de chlorure d\'hydrogène $\\text{HCl}$, le nombre de doublets non liants est :','$3$',['$0$','$1$','$7$'],'Le chlore a $7$ électrons de valence : $1$ sert à la liaison, les $6$ autres forment $3$ doublets non liants.'],
 ['Dans le schéma de Lewis de la molécule de dioxyde de carbone $\\text{CO}_2$, chaque atome d\'oxygène est lié au carbone par :','une liaison double',['une liaison simple','une liaison triple','aucune liaison'],'Le carbone forme $4$ liaisons et chaque oxygène $2$ : il y a deux liaisons doubles $\\text{O}=\\text{C}=\\text{O}$.'],
 ['Dans le schéma de Lewis de la molécule de diazote $\\text{N}_2$, les deux atomes sont liés par :','une liaison triple',['une liaison simple','une liaison double','quatre liaisons'],'Chaque atome d\'azote doit former $3$ liaisons : les deux atomes mettent en commun trois doublets.']]),
()=>pool([
 ['Dans une molécule stable, un atome de carbone, d\'azote ou d\'oxygène est entouré de :','$8$ électrons, soit $4$ doublets',['$2$ électrons, soit $1$ doublet','$6$ électrons, soit $3$ doublets','$18$ électrons'],'Doublets liants et non liants compris, ces atomes s\'entourent de $8$ électrons, comme le gaz noble le plus proche.'],
 ['Dans une molécule stable, un atome d\'hydrogène est entouré de :','$2$ électrons, soit $1$ doublet',['$8$ électrons, soit $4$ doublets','$1$ électron','$4$ électrons, soit $2$ doublets'],'L\'hydrogène acquiert la configuration de l\'hélium, $1s^2$.'],
 ['L\'énergie de liaison est l\'énergie qu\'il faut fournir pour :','rompre la liaison',['former la liaison','ioniser l\'atome','chauffer la molécule'],'Plus cette énergie est grande, plus la liaison est solide.'],
 ['Dans une molécule, les atomes mettent des électrons en commun pour :','acquérir la configuration d\'un gaz noble',['perdre leur noyau','devenir des ions','augmenter leur masse'],'Chaque atome complète ainsi sa couche externe : c\'est ce qui rend la molécule stable.']]),
()=>{const MA={H:.17,C:2,O:2.7,N:2.3},t=P(MOL.filter(x=>x[0]!=='C6H12O6')),ks=Object.keys(t[2]),g=r3(ks.reduce((s,k)=>s+t[2][k]*MA[k],0)),w1=r3(ks.reduce((s,k)=>s+MA[k],0));
  return Q(`Masses des atomes, en $10^{-26}\\ \\text{kg}$ : hydrogène $0{,}17$ ; carbone $2{,}0$ ; azote $2{,}3$ ; oxygène $2{,}7$. La masse d'une molécule de formule $${ch(t[0])}$ vaut :`,m(sciu(g,-26,'kg')),[m(sciu(w1,-26,'kg')),m(sciu(r3(g+MA[ks[0]]),-26,'kg')),m(sciu(r3(g*10),-26,'kg')),m(sciu(r3(g-MA[ks[ks.length-1]]),-26,'kg'))],`La masse d'une molécule est la somme des masses de ses atomes : $${ks.map(k=>(t[2][k]>1?t[2][k]+'\\times':'')+num(MA[k])).join('+')}=${num(g)}$, soit $${sciu(g,-26,'kg')}$.`);},
()=>{const t=P([[6,3,-23,2,23],[9,3,-23,3,23],[12,2,-23,6,23],[4,2,-23,2,23],[15,5,-23,3,23],[1,2,-23,5,22],[3,6,-23,5,22],[12,4,-23,3,23],[8,2,-23,4,23]]);
  return Q(`Une entité a une masse de $${sciu(t[1],t[2],'g')}$. Le nombre d'entités contenues dans un échantillon de $${val(t[0],'g')}$ est :`,m(sci(t[3],t[4])),[m(sci(t[3],-t[4])),m(sci(t[3],t[4]-1)),m(sci(r3(t[0]*t[1]),t[2])),m(sci(t[3],t[4]+1))],`$N=\\dfrac{m_{\\text{échantillon}}}{m_{\\text{entité}}}=\\dfrac{${t[0]}}{${sci(t[1],t[2])}}=${sci(t[3],t[4])}$. Diviser par $10^{-23}$, c'est multiplier par $10^{23}$.`);},
()=>{const t=P([[1.2,24,2],[3,23,.5],[6,22,.1],[1.8,24,3],[1.2,23,.2],[3,24,5],[6,24,10],[2.4,24,4]]);
  return numQ(`Une mole contient $${sci(6,23)}$ entités. Un échantillon contient $${sci(t[0],t[1])}$ molécules. La quantité de matière correspondante est :`,t[2],[r3(t[2]*10),r3(t[2]/10),r3(1/t[2]),6],`$n=\\dfrac{N}{N_A}=\\dfrac{${sci(t[0],t[1])}}{${sci(6,23)}}=${val(t[2],'mol')}$.`,{fmt:U('mol'),step:.5});},
()=>{const t=P([[.5,3,23],[2,1.2,24],[.1,6,22],[3,1.8,24],[5,3,24],[.2,1.2,23],[10,6,24],[4,2.4,24]]);
  return Q(`Une mole contient $${sci(6,23)}$ entités. Le nombre de molécules contenues dans $${val(t[0],'mol')}$ d'eau est :`,m(sci(t[1],t[2])),[m(sci(t[1],t[2]-1)),m(sci(t[1],t[2]+1)),m(sci(6,23)),m(sci(t[1],-t[2]))],`$N=n\\times N_A=${num(t[0])}\\times${sci(6,23)}=${sci(t[1],t[2])}$.`);},
()=>{const t=P([[18,3,6,23,1,'d\'eau'],[9,3,3,23,.5,'d\'eau'],[36,3,1.2,24,2,'d\'eau'],[12,2,6,23,1,'de carbone'],[24,2,1.2,24,2,'de carbone'],[6,2,3,23,.5,'de carbone'],[54,3,1.8,24,3,'d\'eau']]);
  return numQ(`Une entité ${t[5]} a une masse de $${sciu(t[1],-23,'g')}$ et une mole contient $${sci(6,23)}$ entités. La quantité de matière contenue dans $${val(t[0],'g')}$ ${t[5]} est :`,t[4],[r3(t[4]*10),r3(t[4]/10),t[0],r3(t[0]/t[1])].filter(x=>x!==t[4]),`Nombre d'entités : $N=\\dfrac{${t[0]}}{${sci(t[1],-23)}}=${sci(t[2],t[3])}$. Quantité de matière : $n=\\dfrac{N}{N_A}=\\dfrac{${sci(t[2],t[3])}}{${sci(6,23)}}=${val(t[4],'mol')}$.`,{fmt:U('mol'),step:.5});},
()=>{const t=P([[['$0{,}5\\ \\text{mol}$',3],['$'+sci(2,23)+'$ molécules',2],['$0{,}1\\ \\text{mol}$',.6],['$'+sci(6,22)+'$ molécules',.6]],[['$2\\ \\text{mol}$',12],['$'+sci(6,23)+'$ molécules',6],['$1\\ \\text{mol}$',6],['$'+sci(9,23)+'$ molécules',9]],[['$'+sci(1.2,24)+'$ molécules',12],['$1{,}5\\ \\text{mol}$',9],['$'+sci(6,23)+'$ molécules',6],['$0{,}5\\ \\text{mol}$',3]],[['$'+sci(3,24)+'$ molécules',30],['$3\\ \\text{mol}$',18],['$'+sci(9,23)+'$ molécules',9],['$2\\ \\text{mol}$',12]]]),best=t.filter(x=>x[1]===Math.max(...t.map(y=>y[1])));
  if(best.length!==1)return null;
  return Q(`Une mole contient $${sci(6,23)}$ entités. Lequel de ces échantillons contient le plus de molécules ?`,best[0][0],t.filter(x=>x!==best[0]).map(x=>x[0]),`On convertit tout en nombre de molécules : $1\\ \\text{mol}$ correspond à $${sci(6,23)}$ molécules. Le plus grand est ${best[0][0]}${/mol\}/.test(best[0][0])?', soit $'+sci(r3(best[0][1]>=10?best[0][1]/10:best[0][1]),best[0][1]>=10?24:23)+'$ molécules':''}.`);}
];
})(typeof window!=='undefined'?window:globalThis);
