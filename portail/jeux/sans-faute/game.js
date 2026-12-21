/* Sans faute : règles du jeu, écrans et sauvegarde locale. */
(function(){
'use strict';
var QCM=window.QCM,D=QCM.DOMAINS,COURS=window.COURS||{};
var KEY='sansfaute.v1',app=document.getElementById('app'),sheet=document.getElementById('cours');
var RANKS=[[0,'Apprenti'],[3000,'Calculateur'],[8000,'Stratège'],[16000,'Géomètre'],[28000,'Algébriste'],[45000,'Analyste'],[70000,'Virtuose'],[100000,'Maître'],[150000,'Grand maître'],[220000,'Légende']];
var LV=['Échauffement','Mise en jambes','Réflexes','Brouillon','Méthode','Endurance','Pièges','Expert','Virtuose','Sommet'];
var BADGES=[
 ['premier','Premier pas','Terminer une partie'],
 ['sansfaute','Sans faute','10 sur 10 à un niveau'],
 ['enfeu','En feu','6 bonnes réponses d\'affilée'],
 ['eclair','Éclair','8 sur 10 ou mieux en moins de 2 minutes'],
 ['prudent','Tête froide','6 sur 10 ou mieux sans aucune mauvaise réponse'],
 ['assidu','Assidu','Jouer 3 jours de suite'],
 ['marathon','Marathon','Jouer 7 jours de suite'],
 ['revanche','Revanche prise','Corriger 10 erreurs en mode Revanche'],
 ['mi','Mi-parcours','Réussir le niveau 5'],
 ['sommet','Sommet','Réussir le niveau 10'],
 ['constellation','Constellation','Gagner 20 étoiles'],
 ['terrain','Tout terrain','10 bonnes réponses dans chaque domaine']];
var S=null,G=null,cur=null,t0=0;

/* ---------- sauvegarde ---------- */
function fresh(){return{v:1,xp:0,best:{},stars:{},unlocked:1,dom:{},badges:{},misses:[],days:0,last:'',games:0,revOK:0};}
function load(){try{var r=JSON.parse(localStorage.getItem(KEY));if(r&&r.v===1)return Object.assign(fresh(),r);}catch(e){}return null;}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

/* ---------- outils ---------- */
function fmt(n){return Math.round(n).toLocaleString('fr-FR');}
function pl(n,one,many){return n+' '+(n>1?many:one);}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function tex(s){return String(s).split('$').map(function(p,i){if(i%2===0)return esc(p);try{return window.katex?window.katex.renderToString(p,{throwOnError:false}):'<span class="rawmath">'+esc(p)+'</span>';}catch(e){return esc(p);}}).join('');}
function tier(l){return l<=3?'De tête':l<=7?'Avec brouillon':'Expert';}
function base(l){return 100+25*(l-1);}
function speed(l){return l<=3?{T:15,r:.5}:l<=7?{T:45,r:.25}:{T:90,r:.1};}
function mult(s){return s>=6?3:s>=3?2:1;}
function round5(x){return Math.round(x/5)*5;}
function rank(xp){var i=0;for(var k=0;k<RANKS.length;k++)if(xp>=RANKS[k][0])i=k;return i;}
function starsTotal(){var t=0;for(var l=1;l<=10;l++)t+=S.stars[l]||0;return t;}
function stars(n){return'<span class="stars" role="img" aria-label="'+n+' étoile'+(n>1?'s':'')+' sur 3">'+'<b>★</b>'.repeat(n)+'<i>☆</i>'.repeat(3-n)+'</span>';}
function day(off){var d=new Date();d.setDate(d.getDate()-(off||0));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dname(id){for(var i=0;i<D.length;i++)if(D[i].id===id)return D[i].name;return id;}
function seed(){return Math.floor(Math.random()*4294967296)>>>0;}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function domRate(id){var a=S.dom[id];return a&&a[1]?a[0]/a[1]:null;}

/* ---------- accueil ---------- */
function goal(){
  if(!S.games)return'Commence par le niveau 1 : dix questions à faire de tête, une par domaine.';
  var u=S.unlocked;
  if(!(S.stars[u]>=1))return'Objectif : 6 bonnes réponses sur 10 au niveau '+u+(u<10?' pour débloquer le niveau '+(u+1)+'.':' pour atteindre le sommet.');
  for(var l=1;l<=10;l++){var s=S.stars[l]||0;if(l<=u&&s<3)return'Il te manque '+pl(3-s,'étoile','étoiles')+' au niveau '+l+'. Record à battre : '+fmt(S.best[l]||0)+' points.';}
  return'Trente étoiles sur trente. Il reste tes records à battre.';
}
function home(){
  G=null;cur=null;
  var r=rank(S.xp),next=RANKS[r+1],lo=RANKS[r][0],p=next?Math.min(100,Math.round((S.xp-lo)/(next[0]-lo)*100)):100,h='';
  h+='<section class="card rankcard" aria-label="Ta progression">'+
     '<div class="rk"><span class="lbl">Rang '+(r+1)+' sur 10</span><span class="rkname">'+RANKS[r][1]+'</span></div>'+
     '<div class="xp"><div class="bar"><i style="width:'+p+'%"></i></div><span class="num small">'+(next?fmt(S.xp)+' / '+fmt(next[0])+' XP · prochain rang : '+next[1]:fmt(S.xp)+' XP · rang maximal atteint')+'</span></div>'+
     '<ul class="facts"><li><b class="num">'+starsTotal()+'</b> étoiles sur 30</li><li><b class="num">'+S.days+'</b> '+(S.days>1?'jours':'jour')+' de suite</li><li><b class="num">'+S.games+'</b> '+(S.games>1?'parties':'partie')+'</li></ul></section>';
  h+='<p class="goal">'+goal()+'</p>';
  h+='<section><h2>Niveaux</h2><ol class="levels">';
  for(var l=1;l<=10;l++){
    var open=l<=S.unlocked,st=S.stars[l]||0,rec=S.best[l];
    h+='<li class="lv'+(open?'':' locked')+'"><span class="n">'+l+'</span>'+
       '<div class="nm"><b>'+LV[l-1]+'</b><small>'+(open?tier(l):'6 sur 10 au niveau '+(l-1)+' pour débloquer')+'</small></div>'+
       '<div class="sc">'+stars(st)+'<small class="num">'+(rec!==undefined?'Record '+fmt(rec):open?'Pas encore joué':'')+'</small></div>'+
       '<button class="btn'+(l===S.unlocked?' primary':'')+'" data-act="play" data-l="'+l+'"'+(open?'':' disabled')+'>'+(open?(rec!==undefined?'Rejouer':'Jouer'):'Verrouillé')+'</button></li>';
  }
  h+='</ol></section>';
  var nm=S.misses.length;
  h+='<section class="card rev"><div><h2>Revanche</h2><p>'+(nm?pl(nm,'question ratée t\'attend','questions ratées t\'attendent')+'. Les réussir cette fois rapporte le double de points.':'Les questions ratées ou passées reviendront ici, avec des points doublés.')+'</p></div>'+
     '<button class="btn" data-act="rev"'+(nm?'':' disabled')+'>Prendre ma revanche</button></section>';
  h+='<section><h2>Cours</h2><p class="hint">Une fiche par domaine. Tu peux aussi l\'ouvrir pendant une question, avant de répondre.</p><div class="fiches">';
  D.forEach(function(d){h+='<button class="btn fiche" data-act="cours" data-d="'+d.id+'">'+d.name+'</button>';});
  h+='</div></section>';
  h+='<section><h2>Règles du jeu</h2><ul class="rules">'+
     '<li>Une partie compte 10 questions, une par domaine. Aux niveaux 1 à 3, tout se fait de tête.</li>'+
     '<li><b>Bonne réponse</b> : tu gagnes la valeur de la question, plus un bonus de vitesse.</li>'+
     '<li><b>Série</b> : 3 bonnes réponses d\'affilée doublent les points, 6 les triplent.</li>'+
     '<li><b>Mauvaise réponse</b> : tu perds la moitié de la valeur de la question et la série repart de zéro.</li>'+
     '<li><b>En cas de doute</b> : ouvre le cours, ou passe la question (0 point).</li>'+
     '<li><b>Étoiles</b> : 6 sur 10 débloquent le niveau suivant, 8 sur 10 donnent deux étoiles, 10 sur 10 en donnent trois.</li></ul></section>';
  h+='<section><h2>Profil par domaine</h2><ul class="prof">';
  D.forEach(function(d){var a=S.dom[d.id]||[0,0],rt=a[1]?Math.round(a[0]/a[1]*100):0;
    h+='<li><span class="pn">'+d.name+'</span><div class="bar"><i style="width:'+rt+'%"></i></div><span class="num small">'+(a[1]?rt+' % · '+a[0]+'/'+a[1]:'pas encore joué')+'</span></li>';});
  h+='</ul></section>';
  h+='<section><h2>Badges</h2><ul class="badges">';
  BADGES.forEach(function(b){var on=!!S.badges[b[0]];h+='<li class="'+(on?'on':'off')+'"><b>'+b[1]+'</b><small>'+b[2]+'</small></li>';});
  h+='</ul></section>';
  h+='<footer class="foot"><span>Progression enregistrée dans ce navigateur, sur cet appareil.</span><button class="link" data-act="reset">Effacer la progression</button></footer>';
  app.innerHTML=h;window.scrollTo(0,0);
}

/* ---------- partie ---------- */
function startLevel(l){
  var items=shuffle(D.map(function(d){return{d:d.id,l:l,seed:seed()};}));
  G={mode:'level',level:l,items:items,i:0,score:0,streak:0,maxStreak:0,good:0,res:[],ans:null,time:0};showQ();
}
function startRev(){
  var items=S.misses.slice(0,10).map(function(a){return{d:a[0],l:a[1],seed:a[2],rev:true};});
  if(items.length<10){
    var order=D.map(function(d){var r=domRate(d.id);return[d.id,r===null?.5:r];}).sort(function(a,b){return a[1]-b[1];});
    var lv=Math.max(1,S.unlocked-1),k=0;
    while(items.length<10){items.push({d:order[k%3][0],l:lv,seed:seed()});k++;}
  }
  G={mode:'rev',level:0,items:items,i:0,score:0,streak:0,maxStreak:0,good:0,res:[],ans:null,time:0};showQ();
}
function dots(){var h='<ol class="dots" aria-label="Avancement">';for(var k=0;k<G.items.length;k++){var c=k<G.res.length?(G.res[k]>0?'ok':G.res[k]<0?'ko':'sk'):k===G.i?'cu':'';h+='<li class="'+c+'"></li>';}return h+'</ol>';}
function showQ(){
  var it=G.items[G.i];cur=QCM.make(it.d,it.l,it.seed);
  if(!cur){G.items.splice(G.i,1);if(G.i>=G.items.length)return finish();return showQ();}
  it.seed=cur.seed;
  var sp=speed(it.l),m=mult(G.streak),h='';
  h+='<div class="hud"><button class="link" data-act="quit">Quitter</button><span class="where">'+(G.mode==='rev'?'Revanche · points doublés':'Niveau '+G.level+' · '+LV[G.level-1])+'</span><span class="score num" id="score">'+fmt(G.score)+' pts</span></div>';
  h+=dots();
  h+='<div class="meta"><span class="chip">'+dname(it.d)+'</span>'+(G.mode==='rev'?'<span class="chip">Niveau '+it.l+'</span>':'')+'<span class="chip hl" id="mult"'+(m>1?'':' hidden')+'>Série ×'+m+'</span><span class="cnt num">Question '+(G.i+1)+' / '+G.items.length+'</span></div>';
  h+='<div class="timer" id="timer" style="--T:'+sp.T+'s" title="Bonus de vitesse"><i></i></div>';
  h+='<article class="card qcard"><p class="q">'+tex(cur.q)+'</p><p class="stake num">Bonne réponse : +'+fmt(base(it.l)*m*(G.mode==='rev'?2:1))+' et bonus de vitesse · Mauvaise réponse : −'+fmt(round5(base(it.l)/2))+'</p></article>';
  h+='<div class="choices" role="group" aria-label="Réponses">';
  cur.choices.forEach(function(c,i){h+='<button class="ch" data-act="choice" data-i="'+i+'"><span class="box">'+'ABCD'[i]+'</span><span class="tx">'+tex(c)+'</span></button>';});
  h+='</div>';
  h+='<div class="aside" id="aside"><button class="btn" data-act="cours" data-d="'+it.d+'">Voir le cours</button><button class="btn" data-act="skip">Passer (0 point)</button></div>';
  h+='<div class="fb" id="fb" aria-live="polite"></div>';
  app.innerHTML=h;window.scrollTo(0,0);t0=performance.now();
}
function sameMiss(a,it){return a[0]===it.d&&a[1]===it.l&&a[2]===it.seed;}
function answer(i){
  if(!cur||!G||G.ans)return;
  var it=G.items[G.i],el=(performance.now()-t0)/1000,sp=speed(it.l),b=base(it.l),ok=i===cur.answer,pts=0,m=mult(G.streak);
  if(i<0){G.streak=0;}
  else if(ok){pts=round5((b+b*sp.r*Math.max(0,1-el/sp.T))*m*(G.mode==='rev'?2:1));G.streak++;G.good++;if(G.streak>G.maxStreak)G.maxStreak=G.streak;}
  else{pts=-round5(b/2);G.streak=0;}
  G.score+=pts;G.time+=el;G.res.push(i<0?0:ok?1:-1);G.ans={pick:i,ok:ok,pts:pts};
  var a=S.dom[it.d]||(S.dom[it.d]=[0,0]);a[1]++;if(ok)a[0]++;
  if(!ok){if(!S.misses.some(function(x){return sameMiss(x,it);})){S.misses.push([it.d,it.l,it.seed]);if(S.misses.length>40)S.misses.shift();}}
  else if(it.rev){S.misses=S.misses.filter(function(x){return!sameMiss(x,it);});S.revOK++;}
  persist();
  var bs=app.querySelectorAll('.ch');
  for(var k=0;k<bs.length;k++){bs[k].disabled=true;if(k===cur.answer)bs[k].classList.add('good');else if(k===i)bs[k].classList.add('bad');else bs[k].classList.add('dim');}
  var tm=document.getElementById('timer');if(tm)tm.classList.add('stop');
  var as=document.getElementById('aside');if(as){var sk=as.querySelector('[data-act="skip"]');if(sk)sk.remove();}
  document.getElementById('score').textContent=fmt(G.score)+' pts';
  var od=app.querySelector('.dots');if(od)od.outerHTML=dots();
  var last=G.i===G.items.length-1,v;
  if(i<0)v='<p class="verdict sk">Passée <span class="num">0 point</span></p>';
  else if(ok)v='<p class="verdict ok">Juste <span class="num">+'+fmt(pts)+(m>1?' · série ×'+m:'')+'</span></p>';
  else v='<p class="verdict ko">Faux <span class="num">−'+fmt(-pts)+'</span></p>';
  document.getElementById('fb').innerHTML='<div class="card fbcard '+(ok?'ok':i<0?'sk':'ko')+'">'+v+(ok?'':'<p class="right">Bonne réponse : '+tex(cur.choices[cur.answer])+'</p>')+'<p class="expl">'+tex(cur.expl)+'</p><button class="btn primary" data-act="next" id="next">'+(last?'Voir le résultat':'Question suivante')+'</button></div>';
  var nb=document.getElementById('next');if(nb)nb.focus();
}
function next(){if(!G||!G.ans)return;G.i++;G.ans=null;if(G.i>=G.items.length)finish();else showQ();}

/* ---------- fin de partie ---------- */
function newBadges(isLv){
  var c={premier:true,sansfaute:isLv&&G.good===10,enfeu:G.maxStreak>=6,eclair:isLv&&G.good>=8&&G.time<120,prudent:G.good>=6&&G.res.indexOf(-1)<0,
    assidu:S.days>=3,marathon:S.days>=7,revanche:S.revOK>=10,mi:(S.stars[5]||0)>=1,sommet:(S.stars[10]||0)>=1,constellation:starsTotal()>=20,
    terrain:D.every(function(d){return S.dom[d.id]&&S.dom[d.id][0]>=10;})},out=[];
  BADGES.forEach(function(b){if(c[b[0]]&&!S.badges[b[0]]){S.badges[b[0]]=day(0);out.push(b);}});
  return out;
}
function finish(){
  var l=G.level,isLv=G.mode==='level',n=G.items.length,st=0,prev,rec=false,unlock=false,r0=rank(S.xp);
  if(isLv){
    st=G.good>=10?3:G.good>=8?2:G.good>=6?1:0;prev=S.best[l];
    if(prev===undefined||G.score>prev){S.best[l]=G.score;rec=prev!==undefined;}
    if(st>(S.stars[l]||0))S.stars[l]=st;
    if(st>=1&&l===S.unlocked&&l<10){S.unlocked=l+1;unlock=true;}
  }
  var gain=Math.max(0,G.score);S.xp+=gain;S.games++;
  var t=day(0);if(S.last!==t){S.days=S.last===day(1)?S.days+1:1;S.last=t;}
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
    else if(st===0)h+='<li>Il faut 6 bonnes réponses pour réussir ce niveau : encore '+(6-G.good)+'.</li>';
    else if(st<3)h+='<li>Prochaine étoile à '+(st===1?8:10)+' bonnes réponses sur 10.</li>';
  }
  h+='<li>'+(gain?'+'+fmt(gain)+' XP':'Pas d\'XP cette fois : le score est négatif')+(r1>r0?' · nouveau rang : <b>'+RANKS[r1][1]+'</b>':'')+'</li>';
  nb.forEach(function(b){h+='<li class="hlrow">Badge gagné : <b>'+b[1]+'</b></li>';});
  h+='</ul><div class="acts">';
  if(isLv){h+='<button class="btn'+(unlock?'':' primary')+'" data-act="play" data-l="'+l+'">Rejouer le niveau '+l+'</button>';if(l<10&&l<S.unlocked)h+='<button class="btn'+(unlock?' primary':'')+'" data-act="play" data-l="'+(l+1)+'">Niveau '+(l+1)+'</button>';}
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
  var f=COURS[id];if(!f)return;
  var h='<div class="cinner"><div class="chead"><p class="lbl">Fiche de cours</p><button class="btn" data-act="closecours" id="cclose">Fermer</button></div><h2 class="big">'+dname(id)+'</h2>';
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
  else if(act==='rev')startRev();
  else if(act==='choice')answer(+b.getAttribute('data-i'));
  else if(act==='skip')answer(-1);
  else if(act==='next')next();
  else if(act==='home')home();
  else if(act==='cours')openCours(b.getAttribute('data-d'));
  else if(act==='closecours')closeCours();
  else if(act==='quit')arm(b,'Quitter sans finir ?',home);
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
  if(d.game&&d.game.items&&d.game.items.length){G=d.game;if(G.ans){G.i++;G.ans=null;}if(G.i>=G.items.length)finish();else showQ();}
  else home();
}
var hot=window.claude&&window.claude.hot;
try{if(hot&&hot.snapshot)hot.snapshot(function(){return{save:S,game:G};});}catch(e){}
if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
})();
