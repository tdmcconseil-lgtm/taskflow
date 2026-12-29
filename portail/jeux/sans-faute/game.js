/* Sans faute : règles du jeu, écrans, boss, sauvegarde locale et synchronisation avec le compte getRIDA. */
(function(){
'use strict';
var QCM=window.QCM,D=QCM.DOMAINS,COURS=window.COURS||{};
/* La classe jouée. Sans indication, c'est la Seconde ; les fichiers d'une autre classe (premiere/…)
   déclarent la leur dans QCM.CLASSE. Chaque classe a sa propre progression : sa clé locale (key)
   et son jeu côté compte getRIDA (page). */
var CL=QCM.CLASSE||{id:'seconde',nom:'Seconde',key:'sansfaute.v1',page:'sans-faute'};
var RAP=window.RAPPELS&&window.RAPPELS.domains&&window.RAPPELS.domains.length?window.RAPPELS:null; /* fiches de la classe précédente */
var KEY=CL.key,app=document.getElementById('app'),sheet=document.getElementById('cours');
var RANKS=[[0,'Apprenti'],[3000,'Calculateur'],[8000,'Stratège'],[16000,'Géomètre'],[28000,'Algébriste'],[45000,'Analyste'],[70000,'Virtuose'],[100000,'Maître'],[150000,'Grand maître'],[220000,'Légende']];
/* Une classe peut donner ses propres noms de rangs (rangs : dix noms) ; les seuils restent les mêmes. */
if(Array.isArray(CL.rangs))RANKS=RANKS.map(function(r,i){return[r[0],CL.rangs[i]||r[1]];});
var LV=['Échauffement','Mise en jambes','Réflexes','Brouillon','Méthode','Endurance','Pièges','Expert','Virtuose','Sommet'];
var BOSS_COURS=QCM.BOSS_COURS||[['alg','eq'],['num'],['geom'],['pct'],['eq'],['fun','var'],['pro'],['alg','eq'],['vec','geo'],['fun','var']];
var BADGES=[
 ['premier','Premier pas','Terminer une partie'],
 ['sansfaute','Sans faute','15 sur 15 à un niveau'],
 ['enfeu','En feu','6 bonnes réponses d\'affilée'],
 ['eclair','Éclair','12 sur 15 ou mieux en moins de 3 minutes'],
 ['prudent','Tête froide','9 sur 15 ou mieux sans aucune mauvaise réponse'],
 ['assidu','Assidu','Jouer 3 jours de suite'],
 ['marathon','Marathon','Jouer 7 jours de suite'],
 ['revanche','Revanche prise','Corriger 10 erreurs en mode Revanche'],
 ['mi','Mi-parcours','Réussir le niveau 5'],
 ['sommet','Sommet','Réussir le niveau 10'],
 ['constellation','Constellation','Gagner 20 étoiles'],
 ['terrain','Tout terrain','10 bonnes réponses dans chaque domaine'],
 ['boss1','Premier boss','Gagner une médaille de boss'],
 ['boss5','Chasseur de boss','Gagner 5 médailles de boss'],
 ['boss10','Dix sur dix','Gagner les 10 médailles de boss']];
var NQ=D.length,ST=[9,12,15]; /* une question par domaine ; seuils des étoiles */
var S=null,G=null,cur=null,boss=null,t0=0;

/* ---------- sauvegarde locale ---------- */
function fresh(){return{v:1,xp:0,best:{},stars:{},medals:{},unlocked:1,dom:{},badges:{},misses:[],runs:{},days:0,last:'',games:0,revOK:0};}
function load(){try{var r=JSON.parse(localStorage.getItem(KEY));if(r&&r.v===1)return Object.assign(fresh(),r);}catch(e){}return null;}
function persist(){saveLocal();}

/* ---------- compte getRIDA : la progression suit le joueur d'un appareil à l'autre ---------- */
function mergeMax(a,b){var o={},k;a=a||{};b=b||{};for(k in a)o[k]=a[k];for(k in b)if(o[k]===undefined||b[k]>o[k])o[k]=b[k];return o;}
function merge(a,b){
  if(!b||b.v!==1)return a;
  var o=fresh(),k;
  o.xp=Math.max(a.xp||0,b.xp||0);o.best=mergeMax(a.best,b.best);o.stars=mergeMax(a.stars,b.stars);o.medals=mergeMax(a.medals,b.medals);
  o.unlocked=Math.max(a.unlocked||1,b.unlocked||1);o.games=Math.max(a.games||0,b.games||0);o.revOK=Math.max(a.revOK||0,b.revOK||0);
  var da=a.dom||{},db=b.dom||{};
  for(k in da)o.dom[k]=da[k].slice();
  for(k in db)if(!o.dom[k]||db[k][1]>o.dom[k][1])o.dom[k]=db[k].slice();
  var ba=a.badges||{},bb=b.badges||{};for(k in ba)o.badges[k]=ba[k];for(k in bb)if(!o.badges[k])o.badges[k]=bb[k];
  var newer=(b.last||'')>(a.last||'')?b:a;o.last=newer.last||'';o.days=newer.days||0;
  var ra=a.runs||{},rb=b.runs||{};for(k in ra)o.runs[k]=ra[k];for(k in rb)if(!o.runs[k]||(rb[k].i||0)>(o.runs[k].i||0))o.runs[k]=rb[k];
  o.misses=(a.misses||[]).slice();
  (b.misses||[]).forEach(function(x){if(!o.misses.some(function(y){return y[0]===x[0]&&y[1]===x[1]&&y[2]===x[2];}))o.misses.push(x);});
  if(o.misses.length>40)o.misses=o.misses.slice(o.misses.length-40);
  return o;
}
function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
/* ---------- compte getRIDA ----------
   Sur getrida.com, compte.js (chargé avant le jeu) impose la connexion et tient la clé locale du jeu
   à l'image de la base : voir portail/jeux/compte.js. Ailleurs (aperçu, essais), le jeu enregistre
   simplement dans le navigateur. */
var JC=window.JeuxCompte&&window.JeuxCompte.active?window.JeuxCompte:null;
function accountHtml(){return JC?JC.accountHtml():'<span>Progression enregistrée dans ce navigateur, sur cet appareil.</span>';}
function initCompte(){
  if(!JC)return;
  try{
    // Version précédente du jeu : la progression locale portait son compte dans « owner ».
    if(S.owner&&!localStorage.getItem(KEY+'.compte'))localStorage.setItem(KEY+'.compte',JSON.stringify({u:S.owner,b:null,d:1}));
    Object.keys(localStorage).forEach(function(k){if(k.indexOf(KEY+':')===0)localStorage.removeItem(k);});
  }catch(e){}
  if(S.owner){delete S.owner;saveLocal();}
  JC.init({page:CL.page,key:KEY,
    // Dès la première connexion, le joueur a un dossier en base, même s'il n'a pas encore joué.
    onState:function(st){if(st==='user'){try{if(!localStorage.getItem(KEY))saveLocal();}catch(e){}}},
    isEmpty:function(d){var k;if(!d||d.games>0||d.xp)return false;for(k in (d.dom||{}))return false;for(k in (d.runs||{}))return false;return !(d.misses&&d.misses.length);},
    merge:function(local,base){var m=merge(Object.assign(fresh(),local),base);delete m.owner;return m;},
    onReplace:function(d){S=d&&d.v===1?Object.assign(fresh(),d):fresh();delete S.owner;if(!G)home();}});
}
function refreshAccount(){var el=document.getElementById('account');if(el)el.innerHTML=accountHtml();}

/* ---------- outils ---------- */
function fmt(n){return Math.round(n).toLocaleString('fr-FR').replace(/^-/,'\u2212');}
function pl(n,one,many){return n+' '+(n>1?many:one);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function tex(s){return String(s).split('$').map(function(p,i){
  if(i%2===0)return esc(p).replace(/`([^`]+)`/g,'<code>$1</code>');
  try{return window.katex?window.katex.renderToString(p,{throwOnError:false}):'<span class="rawmath">'+esc(p)+'</span>';}catch(e){return esc(p);}}).join('');}
function tier(l){return l<=3?'De tête':l<=7?'Avec brouillon':'Expert';}
function base(l){return 100+25*(l-1);}
function speed(l){return l<=3?{T:15,r:.5}:l<=7?{T:45,r:.25}:{T:90,r:.1};}
function mult(s){return s>=6?3:s>=3?2:1;}
function round5(x){return Math.round(x/5)*5;}
function rank(xp){var i=0;for(var k=0;k<RANKS.length;k++)if(xp>=RANKS[k][0])i=k;return i;}
function starsTotal(){var t=0;for(var l=1;l<=10;l++)t+=S.stars[l]||0;return t;}
function medalsTotal(){var t=0;for(var l=1;l<=10;l++)if(S.medals[l])t++;return t;}
function stars(n){return'<span class="stars" role="img" aria-label="'+n+' étoile'+(n>1?'s':'')+' sur 3">'+'<b>★</b>'.repeat(n)+'<i>☆</i>'.repeat(3-n)+'</span>';}
function day(off){var d=new Date();d.setDate(d.getDate()-(off||0));var p=function(x){return(x<10?'0':'')+x;};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());}
function dname(id){for(var i=0;i<D.length;i++)if(D[i].id===id)return D[i].name;return id;}
function seed(){return Math.floor(Math.random()*4294967296)>>>0;}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function domRate(id){var a=S.dom[id];return a&&a[1]?a[0]/a[1]:null;}
function qbody(q){return'<p class="q">'+tex(q.q)+'</p>'+(q.code?'<pre class="code"><code>'+esc(q.code)+'</code></pre>':'')+(q.fig?'<div class="fig">'+q.fig+'</div>':'');}
function choicesHtml(q){var h='<div class="choices" role="group" aria-label="Réponses">';q.choices.forEach(function(c,i){h+='<button class="ch" data-act="choice" data-i="'+i+'"><span class="box">'+'ABCD'[i]+'</span><span class="tx">'+tex(c)+'</span></button>';});return h+'</div>';}

/* ---------- accueil ---------- */
function goal(){
  for(var k=1;k<=10;k++){var rn=runOf(k);if(rn)return'Partie en cours au niveau '+k+' : il te reste '+pl(rn.items.length-rn.i,'question','questions')+'.';}
  if(!S.games)return'Commence par le niveau 1 : quinze questions à faire de tête, une par domaine.';
  var u=S.unlocked,l;
  if(!(S.stars[u]>=1))return'Objectif : '+ST[0]+' bonnes réponses sur '+NQ+' au niveau '+u+(u<10?' pour débloquer le niveau '+(u+1)+'.':' pour atteindre le sommet.');
  for(l=1;l<=10;l++)if((S.stars[l]||0)>=1&&!S.medals[l])return'Le boss du niveau '+l+' t\'attend : un problème complet, sans chrono, pour gagner sa médaille.';
  for(l=1;l<=10;l++){var s=S.stars[l]||0;if(l<=u&&s<3)return'Il te manque '+pl(3-s,'étoile','étoiles')+' au niveau '+l+'. Record à battre : '+fmt(S.best[l]||0)+' points.';}
  return'Trente étoiles et dix médailles. Il reste tes records à battre.';
}
function home(){
  G=null;cur=null;boss=null;
  var r=rank(S.xp),next=RANKS[r+1],lo=RANKS[r][0],p=next?Math.min(100,Math.round((S.xp-lo)/(next[0]-lo)*100)):100,h='';
  h+='<section class="card rankcard" aria-label="Ta progression">'+
     '<div class="rk"><span class="lbl">Rang '+(r+1)+' sur 10</span><span class="rkname">'+RANKS[r][1]+'</span></div>'+
     '<div class="xp"><div class="bar"><i style="width:'+p+'%"></i></div><span class="num small">'+(next?fmt(S.xp)+' / '+fmt(next[0])+' XP · prochain rang : '+next[1]:fmt(S.xp)+' XP · rang maximal atteint')+'</span></div>'+
     '<ul class="facts"><li><b class="num">'+starsTotal()+'</b> étoiles sur 30</li><li><b class="num">'+medalsTotal()+'</b> '+(medalsTotal()>1?'médailles':'médaille')+' sur 10</li><li><b class="num">'+S.days+'</b> '+(S.days>1?'jours':'jour')+' de suite</li><li><b class="num">'+S.games+'</b> '+(S.games>1?'parties':'partie')+'</li></ul></section>';
  h+='<p class="goal">'+goal()+'</p>';
  h+='<section><h2>Niveaux</h2><ol class="levels">';
  for(var l=1;l<=10;l++){
    var open=l<=S.unlocked,st=S.stars[l]||0,rec=S.best[l],bossOpen=st>=1,med=!!S.medals[l],run=open?runOf(l):null;
    h+='<li class="lv'+(open?'':' locked')+'"><span class="n">'+l+'</span>'+
       '<div class="nm"><b>'+LV[l-1]+'</b><small>'+(run?'En cours : '+run.i+' sur '+run.items.length+' · '+pl(run.res.filter(function(x){return x<0;}).length,'erreur','erreurs'):open?tier(l):ST[0]+' sur '+NQ+' au niveau '+(l-1)+' pour débloquer')+'</small></div>'+
       '<div class="sc">'+stars(st)+'<small class="num">'+(rec!==undefined?'Record '+fmt(rec):open?'Pas encore joué':'')+'</small></div>'+
       '<div class="bt"><button class="btn'+(l===S.unlocked||run?' primary':'')+'" data-act="play" data-l="'+l+'"'+(open?'':' disabled')+'>'+(open?(run?'Reprendre':rec!==undefined?'Rejouer':'Jouer'):'Verrouillé')+'</button>'+
       '<button class="btn bossbtn'+(med?' won':'')+'" data-act="boss" data-l="'+l+'"'+(bossOpen?'':' disabled')+' title="'+(bossOpen?'Problème de fin de niveau':'Une étoile au niveau '+l+' pour affronter le boss')+'">'+(med?'Boss ◆':'Boss')+'</button></div></li>';
  }
  h+='</ol></section>';
  var nm=S.misses.length;
  h+='<section class="card rev"><div><h2>Revanche</h2><p>'+(nm?pl(nm,'question ratée t\'attend','questions ratées t\'attendent')+'. Les réussir cette fois rapporte le double de points.':'Les questions ratées ou passées reviendront ici, avec des points doublés.')+'</p></div>'+
     '<button class="btn" data-act="rev"'+(nm?'':' disabled')+'>Prendre ma revanche</button></section>';
  h+='<section><h2>Cours</h2><p class="hint">Une fiche par domaine. Tu peux aussi l\'ouvrir pendant une question, avant de répondre.</p><div class="fiches">';
  D.forEach(function(d){h+='<button class="btn fiche" data-act="cours" data-d="'+d.id+'">'+d.name+'</button>';});
  h+='</div>';
  if(RAP){h+='<h3 class="sub">Rappels de '+esc(RAP.nom)+'</h3><p class="hint">Les fiches de l\'année précédente, pour retrouver une règle oubliée.</p><div class="fiches">';
    RAP.domains.forEach(function(d){if(RAP.fiches[d.id])h+='<button class="btn fiche" data-act="cours" data-d="r:'+d.id+'">'+esc(d.name)+'</button>';});
    h+='</div>';}
  h+='</section>';
  h+='<section><h2>Règles du jeu</h2><ul class="rules">'+
     '<li>Une partie compte '+NQ+' questions : une par domaine, dans un ordre tiré au hasard. Aux niveaux 1 à 3, tout se fait de tête.</li>'+
     '<li><b>Bonne réponse</b> : tu gagnes la valeur de la question, plus un bonus de vitesse.</li>'+
     '<li><b>Série</b> : 3 bonnes réponses d\'affilée doublent les points, 6 les triplent.</li>'+
     '<li><b>Mauvaise réponse</b> : tu perds la moitié de la valeur de la question et la série repart de zéro.</li>'+
     '<li><b>En cas de doute</b> : ouvre le cours, ou passe la question (0 point).</li>'+
     '<li><b>Partie interrompue</b> : tu peux quitter un niveau à tout moment. Ta partie est gardée, avec tes réponses, et tu la reprends où tu t\'étais arrêté.</li>'+
     '<li><b>Étoiles</b> : '+ST[0]+' sur '+NQ+' débloquent le niveau suivant, '+ST[1]+' sur '+NQ+' donnent deux étoiles, '+ST[2]+' sur '+NQ+' en donnent trois.</li>'+
     '<li><b>Boss</b> : avec une étoile, tu peux affronter le boss du niveau, un problème en plusieurs questions, sans chrono. Chaque question vaut double. La médaille demande un sans-faute.</li></ul></section>';
  h+='<section><h2>Profil par domaine</h2><ul class="prof">';
  D.forEach(function(d){var a=S.dom[d.id]||[0,0],rt=a[1]?Math.round(a[0]/a[1]*100):0;
    h+='<li><span class="pn">'+d.name+'</span><div class="bar"><i style="width:'+rt+'%"></i></div><span class="num small">'+(a[1]?rt+' % · '+a[0]+'/'+a[1]:'pas encore joué')+'</span></li>';});
  h+='</ul></section>';
  h+='<section><h2>Badges</h2><ul class="badges">';
  BADGES.forEach(function(b){var on=!!S.badges[b[0]];h+='<li class="'+(on?'on':'off')+'"><b>'+b[1]+'</b><small>'+b[2]+'</small></li>';});
  h+='</ul></section>';
  h+='<footer class="foot"><div class="account" id="account" data-jc-compte>'+accountHtml()+'</div><button class="link" data-act="reset">Effacer la progression</button></footer>';
  app.innerHTML=h;window.scrollTo(0,0);
}

/* ---------- partie ---------- */
/* Une partie de niveau commencée est gardée dans la progression (S.runs) à chaque réponse :
   on la reprend où on s'était arrêté, sur cet appareil ou un autre. */
function runOf(l){
  var r=S.runs&&S.runs[l];
  if(!r||!Array.isArray(r.items)||!Array.isArray(r.res)||!(r.i>=1)||r.res.length!==r.i||r.i>r.items.length)return null;
  for(var k=0;k<r.items.length;k++)if(!r.items[k]||!QCM.GEN[r.items[k][0]])return null;
  return r;
}
function saveRun(){
  if(!G||G.mode!=='level')return;
  if(!S.runs)S.runs={};
  S.runs[G.level]={items:G.items.map(function(it){return[it.d,it.seed];}),i:G.res.length,score:G.score,streak:G.streak,maxStreak:G.maxStreak,good:G.good,res:G.res.slice(),time:Math.round(G.time)};
}
function startLevel(l,restart){
  var r=restart?null:runOf(l);
  if(r){
    G={mode:'level',level:l,items:r.items.map(function(x){return{d:x[0],l:l,seed:x[1]};}),i:r.i,score:r.score||0,streak:r.streak||0,maxStreak:r.maxStreak||0,good:r.good||0,res:r.res.slice(),ans:null,time:r.time||0};
    if(G.i>=G.items.length)finish();else showQ();
    return;
  }
  if(S.runs&&S.runs[l]){delete S.runs[l];persist();}
  var items=shuffle(D.map(function(d){return{d:d.id,l:l,seed:seed()};}));
  G={mode:'level',level:l,items:items,i:0,score:0,streak:0,maxStreak:0,good:0,res:[],ans:null,time:0};showQ();
}
function startRev(){
  var items=S.misses.slice(0,10).map(function(a){return{d:a[0],l:a[1],seed:a[2],rev:true};}).filter(function(it){return QCM.GEN[it.d];});
  if(items.length<10){
    var order=D.map(function(d){var r=domRate(d.id);return[d.id,r===null?.5:r];}).sort(function(a,b){return a[1]-b[1];});
    var lv=Math.max(1,S.unlocked-1),k=0;
    while(items.length<10){items.push({d:order[k%3][0],l:lv,seed:seed()});k++;}
  }
  G={mode:'rev',level:0,items:items,i:0,score:0,streak:0,maxStreak:0,good:0,res:[],ans:null,time:0};showQ();
}
function dots(n){var h='<ol class="dots" aria-label="Avancement">';for(var k=0;k<n;k++){var c=k<G.res.length?(G.res[k]>0?'ok':G.res[k]<0?'ko':'sk'):k===G.i?'cu':'';h+='<li class="'+c+'"></li>';}return h+'</ol>';}
function showQ(){
  var it=G.items[G.i];cur=QCM.make(it.d,it.l,it.seed);
  if(!cur){G.items.splice(G.i,1);if(G.i>=G.items.length)return finish();return showQ();}
  it.seed=cur.seed;
  var sp=speed(it.l),m=mult(G.streak),h='';
  h+='<div class="hud"><span class="hudl"><button class="link" data-act="quit">Quitter</button>'+(G.mode==='level'?'<button class="link" data-act="restart">Recommencer</button>':'')+'</span><span class="where">'+(G.mode==='rev'?'Revanche · points doublés':'Niveau '+G.level+' · '+LV[G.level-1])+'</span><span class="score num" id="score">'+fmt(G.score)+' pts</span></div>';
  h+=dots(G.items.length);
  h+='<div class="meta"><span class="chip">'+dname(it.d)+'</span>'+(G.mode==='rev'?'<span class="chip">Niveau '+it.l+'</span>':'')+'<span class="chip hl" id="mult"'+(m>1?'':' hidden')+'>Série ×'+m+'</span><span class="cnt num">Question '+(G.i+1)+' / '+G.items.length+'</span></div>';
  h+='<div class="timer" id="timer" style="--T:'+sp.T+'s" title="Bonus de vitesse"><i></i></div>';
  h+='<article class="card qcard">'+qbody(cur)+'<p class="stake num">Bonne réponse : +'+fmt(base(it.l)*m*(G.mode==='rev'?2:1))+' et bonus de vitesse · Mauvaise réponse : −'+fmt(round5(base(it.l)/2))+'</p></article>';
  h+=choicesHtml(cur);
  h+='<div class="aside" id="aside"><button class="btn" data-act="cours" data-d="'+it.d+'">Voir le cours</button><button class="btn" data-act="skip">Passer (0 point)</button></div>';
  h+='<div class="fb" id="fb" aria-live="polite"></div>';
  app.innerHTML=h;window.scrollTo(0,0);t0=performance.now();
}
function sameMiss(a,it){return a[0]===it.d&&a[1]===it.l&&a[2]===it.seed;}
function reveal(i,pts,ok,m,last,nextLabel){
  var bs=app.querySelectorAll('.ch');
  for(var k=0;k<bs.length;k++){bs[k].disabled=true;if(k===cur.answer)bs[k].classList.add('good');else if(k===i)bs[k].classList.add('bad');else bs[k].classList.add('dim');}
  var tm=document.getElementById('timer');if(tm)tm.classList.add('stop');
  var as=document.getElementById('aside');if(as){var sk=as.querySelector('[data-act="skip"]');if(sk)sk.remove();}
  document.getElementById('score').textContent=fmt(G.score)+' pts';
  var od=app.querySelector('.dots');if(od)od.outerHTML=dots(G.mode==='boss'?G.n:G.items.length);
  var v;
  if(i<0)v='<p class="verdict sk">Passée <span class="num">0 point</span></p>';
  else if(ok)v='<p class="verdict ok">Juste <span class="num">+'+fmt(pts)+(m>1?' · série ×'+m:'')+'</span></p>';
  else v='<p class="verdict ko">Faux <span class="num">'+fmt(pts)+'</span></p>';
  document.getElementById('fb').innerHTML='<div class="card fbcard '+(ok?'ok':i<0?'sk':'ko')+'">'+v+(ok?'':'<p class="right">Bonne réponse : '+tex(cur.choices[cur.answer])+'</p>')+'<p class="expl">'+tex(cur.expl)+'</p><button class="btn primary" data-act="next" id="next">'+(last?'Voir le résultat':nextLabel)+'</button></div>';
  var nb=document.getElementById('next');if(nb)nb.focus();
}
function answer(i){
  if(!cur||!G||G.ans)return;
  if(G.mode==='boss')return answerBoss(i);
  var it=G.items[G.i],el=(performance.now()-t0)/1000,sp=speed(it.l),b=base(it.l),ok=i===cur.answer,pts=0,m=mult(G.streak);
  if(i<0){G.streak=0;}
  else if(ok){pts=round5((b+b*sp.r*Math.max(0,1-el/sp.T))*m*(G.mode==='rev'?2:1));G.streak++;G.good++;if(G.streak>G.maxStreak)G.maxStreak=G.streak;}
  else{pts=-round5(b/2);G.streak=0;}
  G.score+=pts;G.time+=el;G.res.push(i<0?0:ok?1:-1);G.ans={pick:i,ok:ok,pts:pts};
  var a=S.dom[it.d]||(S.dom[it.d]=[0,0]);a[1]++;if(ok)a[0]++;
  if(!ok){if(!S.misses.some(function(x){return sameMiss(x,it);})){S.misses.push([it.d,it.l,it.seed]);if(S.misses.length>40)S.misses.shift();}}
  else if(it.rev){S.misses=S.misses.filter(function(x){return!sameMiss(x,it);});S.revOK++;}
  saveRun();persist();
  reveal(i,pts,ok,ok?m:1,G.i===G.items.length-1,'Question suivante');
}
function next(){
  if(!G||!G.ans)return;G.i++;G.ans=null;
  if(G.mode==='boss'){if(G.i>=G.n)finishBoss();else showBoss();return;}
  if(G.i>=G.items.length)finish();else showQ();
}

/* ---------- boss ---------- */
function startBoss(l){
  var b=QCM.makeBoss(l,seed());if(!b)return;
  boss=b;G={mode:'boss',level:l,seed:b.seed,n:b.steps.length,i:0,score:0,good:0,maxStreak:0,time:999,res:[],ans:null};showBoss();
}
function showBoss(){
  if(!boss||boss.seed!==G.seed||boss.l!==G.level)boss=QCM.makeBoss(G.level,G.seed);
  if(!boss)return home();
  cur=boss.steps[G.i];
  var l=G.level,h='';
  h+='<div class="hud"><button class="link" data-act="quit">Quitter</button><span class="where">Boss du niveau '+l+'</span><span class="score num" id="score">'+fmt(G.score)+' pts</span></div>';
  h+=dots(G.n);
  h+='<div class="meta"><span class="chip hl">'+esc(boss.format)+'</span><span class="cnt num">Question '+(G.i+1)+' / '+G.n+'</span></div>';
  h+='<article class="card bosscard"><h2 class="bosst">'+esc(boss.title)+'</h2><p class="q">'+tex(boss.intro)+'</p>';
  /* Une ligne de copie est une formule ; précédée de « txt: », c'est du texte qui peut contenir des formules entre $. */
  if(boss.lines.length){h+='<ol class="copy">';boss.lines.forEach(function(x){h+='<li><span>'+(x.indexOf('txt:')===0?tex(x.slice(4)):tex('$'+x+'$'))+'</span></li>';});h+='</ol>';}
  h+='</article>';
  h+='<article class="card qcard">'+qbody(cur)+'<p class="stake num">Bonne réponse : +'+fmt(2*base(l))+' · Mauvaise réponse : −'+fmt(base(l))+' · Pas de chrono</p></article>';
  h+=choicesHtml(cur);
  h+='<div class="aside" id="aside">';
  BOSS_COURS[l-1].forEach(function(id){h+='<button class="btn" data-act="cours" data-d="'+id+'">Cours : '+dname(id)+'</button>';});
  h+='<button class="btn" data-act="skip">Passer (0 point)</button></div>';
  h+='<div class="fb" id="fb" aria-live="polite"></div>';
  app.innerHTML=h;if(G.i===0)window.scrollTo(0,0);
}
function answerBoss(i){
  var l=G.level,ok=i===cur.answer,pts=i<0?0:ok?2*base(l):-base(l);
  if(ok)G.good++;
  G.score+=pts;G.res.push(i<0?0:ok?1:-1);G.ans={pick:i,ok:ok,pts:pts};
  reveal(i,pts,ok,1,G.i===G.n-1,'Question suivante');
}
function finishBoss(){
  var l=G.level,won=G.good===G.n,first=won&&!S.medals[l],r0=rank(S.xp),gain=Math.max(0,G.score);
  if(won)S.medals[l]=1;
  S.xp+=gain;touchDay();
  var nb=newBadges(false),r1=rank(S.xp);persist();
  var h='<section class="card result"><p class="lbl">Boss du niveau '+l+' · '+esc(boss.title)+'</p><h2 class="big">'+(won?'Boss vaincu !':'Le boss résiste')+'</h2>';
  h+='<p class="tot"><b class="num">'+G.good+' / '+G.n+'</b> bonnes réponses · <b class="num">'+fmt(G.score)+'</b> points</p><ul class="lines">';
  if(first)h+='<li class="hlrow">Médaille du niveau '+l+' gagnée.</li>';
  else if(won)h+='<li>Tu avais déjà cette médaille : sans-faute confirmé.</li>';
  else h+='<li>La médaille demande un sans-faute. Les valeurs changent à chaque essai : relis les corrections, puis retente.</li>';
  h+='<li>'+(gain?'+'+fmt(gain)+' XP':'Pas d\'XP cette fois : le score n\'est pas positif')+(r1>r0?' · nouveau rang : <b>'+RANKS[r1][1]+'</b>':'')+'</li>';
  nb.forEach(function(b){h+='<li class="hlrow">Badge gagné : <b>'+b[1]+'</b></li>';});
  h+='</ul><div class="acts"><button class="btn'+(won?'':' primary')+'" data-act="boss" data-l="'+l+'">'+(won?'Rejouer ce boss':'Retenter le boss')+'</button>';
  if(l<10&&l<S.unlocked)h+='<button class="btn'+(won?' primary':'')+'" data-act="play" data-l="'+(l+1)+'">Niveau '+(l+1)+'</button>';
  h+='<button class="btn" data-act="home">Accueil</button></div></section>';
  G=null;cur=null;boss=null;app.innerHTML=h;window.scrollTo(0,0);
}

/* ---------- fin de partie ---------- */
function touchDay(){var t=day(0);if(S.last!==t){S.days=S.last===day(1)?S.days+1:1;S.last=t;}}
function newBadges(isLv){
  var md=medalsTotal(),c={premier:G.mode!=='boss',sansfaute:isLv&&G.good>=ST[2],enfeu:G.maxStreak>=6,eclair:isLv&&G.good>=ST[1]&&G.time<180,prudent:G.mode!=='boss'&&G.good>=(isLv?ST[0]:6)&&G.res.indexOf(-1)<0,
    assidu:S.days>=3,marathon:S.days>=7,revanche:S.revOK>=10,mi:(S.stars[5]||0)>=1,sommet:(S.stars[10]||0)>=1,constellation:starsTotal()>=20,
    terrain:D.every(function(d){return S.dom[d.id]&&S.dom[d.id][0]>=10;}),boss1:md>=1,boss5:md>=5,boss10:md>=10},out=[];
  BADGES.forEach(function(b){if(c[b[0]]&&!S.badges[b[0]]){S.badges[b[0]]=day(0);out.push(b);}});
  return out;
}
function finish(){
  var l=G.level,isLv=G.mode==='level',n=G.items.length,st=0,prev,rec=false,unlock=false,bossNew=false,r0=rank(S.xp);
  if(isLv){
    st=G.good>=ST[2]?3:G.good>=ST[1]?2:G.good>=ST[0]?1:0;prev=S.best[l];
    if(prev===undefined||G.score>prev){S.best[l]=G.score;rec=prev!==undefined;}
    bossNew=st>=1&&!(S.stars[l]>=1);
    if(st>(S.stars[l]||0))S.stars[l]=st;
    if(st>=1&&l===S.unlocked&&l<10){S.unlocked=l+1;unlock=true;}
  }
  var gain=Math.max(0,G.score);S.xp+=gain;S.games++;touchDay();
  if(isLv&&S.runs)delete S.runs[l];
  var nb=newBadges(isLv),r1=rank(S.xp);persist();
  var title=!isLv?'Revanche terminée':st===3?'Sans faute !':st===2?'Très solide':st===1?'Niveau réussi':'Presque';
  var h='<section class="card result"><p class="lbl">'+(isLv?'Niveau '+l+' · '+LV[l-1]:'Mode Revanche')+'</p><h2 class="big">'+title+'</h2>';
  if(isLv)h+='<div class="bigstars">'+stars(st)+'</div>';
  h+='<p class="tot"><b class="num">'+G.good+' / '+n+'</b> bonnes réponses · <b class="num">'+fmt(G.score)+'</b> points</p><ul class="lines">';
  if(isLv){
    if(prev===undefined)h+='<li>Premier score à ce niveau : c\'est ton record à battre.</li>';
    else if(rec)h+='<li class="hlrow">Nouveau record : '+fmt(G.score-prev)+' points de mieux que l\'ancien.</li>';
    else h+='<li>Record à battre : '+fmt(prev)+' points. Il t\'en a manqué '+fmt(prev-G.score)+'.</li>';
    if(unlock)h+='<li class="hlrow">Niveau '+(l+1)+' débloqué.</li>';
    if(bossNew)h+='<li class="hlrow">Boss du niveau '+l+' débloqué.</li>';
    if(st===0)h+='<li>Il faut '+ST[0]+' bonnes réponses pour réussir ce niveau : encore '+(ST[0]-G.good)+'.</li>';
    else if(st<3)h+='<li>Prochaine étoile à '+ST[st]+' bonnes réponses sur '+NQ+'.</li>';
  }
  h+='<li>'+(gain?'+'+fmt(gain)+' XP':'Pas d\'XP cette fois : le score n\'est pas positif')+(r1>r0?' · nouveau rang : <b>'+RANKS[r1][1]+'</b>':'')+'</li>';
  nb.forEach(function(b){h+='<li class="hlrow">Badge gagné : <b>'+b[1]+'</b></li>';});
  h+='</ul><div class="acts">';
  if(isLv){
    h+='<button class="btn'+(unlock?'':' primary')+'" data-act="play" data-l="'+l+'">Rejouer le niveau '+l+'</button>';
    if(l<10&&l<S.unlocked)h+='<button class="btn'+(unlock?' primary':'')+'" data-act="play" data-l="'+(l+1)+'">Niveau '+(l+1)+'</button>';
    if((S.stars[l]||0)>=1&&!S.medals[l])h+='<button class="btn" data-act="boss" data-l="'+l+'">Affronter le boss</button>';
  }
  if(S.misses.length)h+='<button class="btn" data-act="rev">Revanche ('+S.misses.length+')</button>';
  h+='<button class="btn" data-act="home">Accueil</button></div></section>';
  h+='<section><h2>Détail de la partie</h2><ol class="recap">';
  G.items.forEach(function(it,k){var r=G.res[k];h+='<li class="'+(r>0?'ok':r<0?'ko':'sk')+'"><span class="mk">'+(r>0?'✓':r<0?'✗':'–')+'</span><span>'+dname(it.d)+(isLv?'':' · niveau '+it.l)+'</span><button class="link" data-act="cours" data-d="'+it.d+'">Cours</button></li>';});
  h+='</ol></section>';
  G=null;cur=null;app.innerHTML=h;window.scrollTo(0,0);
}

/* ---------- fiches de cours ---------- */
var lastFocus=null;
function openCours(id){
  var rap=RAP&&id.indexOf('r:')===0,f,name=id;
  if(rap){id=id.slice(2);f=RAP.fiches[id];RAP.domains.forEach(function(d){if(d.id===id)name=d.name;});}
  else{f=COURS[id];name=dname(id);}
  if(!f)return;
  var h='<div class="cinner"><div class="chead"><p class="lbl">'+(rap?'Rappel de '+esc(RAP.nom):'Fiche de cours')+'</p><button class="btn" data-act="closecours" id="cclose">Fermer</button></div><h2 class="big">'+esc(name)+'</h2>';
  f.forEach(function(s){h+='<section class="card csec"><h3>'+esc(s.t)+'</h3><ul>';s.l.forEach(function(x){h+='<li>'+tex(x)+'</li>';});h+='</ul></section>';});
  h+='<button class="btn primary" data-act="closecours">'+(G?'Revenir à la question':'Fermer la fiche')+'</button></div>';
  lastFocus=document.activeElement;sheet.innerHTML=h;sheet.hidden=false;sheet.scrollTop=0;document.body.classList.add('noscroll');
  var c=document.getElementById('cclose');if(c)c.focus();
}
function closeCours(){sheet.hidden=true;sheet.innerHTML='';document.body.classList.remove('noscroll');if(lastFocus&&lastFocus.focus&&document.contains(lastFocus))lastFocus.focus();}

/* ---------- événements ---------- */
function arm(btn,label,fn){
  if(btn.getAttribute('data-armed')){fn();return;}
  var old=btn.textContent;btn.setAttribute('data-armed','1');btn.textContent=label;
  setTimeout(function(){if(document.contains(btn)){btn.removeAttribute('data-armed');btn.textContent=old;}},4000);
}
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-act]'):null;if(!b||b.disabled)return;
  var act=b.getAttribute('data-act');
  if(act==='play')startLevel(+b.getAttribute('data-l'));
  else if(act==='boss')startBoss(+b.getAttribute('data-l'));
  else if(act==='rev')startRev();
  else if(act==='choice')answer(+b.getAttribute('data-i'));
  else if(act==='skip')answer(-1);
  else if(act==='next')next();
  else if(act==='home')home();
  else if(act==='cours')openCours(b.getAttribute('data-d'));
  else if(act==='closecours')closeCours();
  else if(act==='quit'){if(G&&G.mode==='level')home();else arm(b,'Quitter sans finir ?',home);}
  else if(act==='restart')arm(b,'Tout recommencer ?',function(){if(G)startLevel(G.level,true);});
  else if(act==='reset')arm(b,'Confirmer l\'effacement',function(){S=fresh();persist();home();});
});
document.addEventListener('keydown',function(e){
  if(!sheet.hidden){if(e.key==='Escape')closeCours();return;}
  if(!G||!cur||G.ans||e.ctrlKey||e.metaKey||e.altKey)return;
  var k=e.key.toLowerCase(),i='1234'.indexOf(k);if(i<0)i='abcd'.indexOf(k);
  if(i>=0&&k.length===1){e.preventDefault();answer(i);}
});

/* ---------- démarrage ---------- */
function start(d){
  d=d||{};S=load()||(d.save&&d.save.v===1?Object.assign(fresh(),d.save):fresh());
  if(d.game&&d.game.mode==='boss'){G=d.game;if(G.ans){G.i++;G.ans=null;}if(G.i>=G.n){boss=QCM.makeBoss(G.level,G.seed);if(boss)finishBoss();else home();}else showBoss();}
  else if(d.game&&d.game.items&&d.game.items.length){G=d.game;if(G.ans){G.i++;G.ans=null;}if(G.i>=G.items.length)finish();else showQ();}
  else home();
  initCompte();
}
var hot=window.claude&&window.claude.hot;
try{if(hot&&hot.snapshot)hot.snapshot(function(){return{save:S,game:G};});}catch(e){}
if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
})();
