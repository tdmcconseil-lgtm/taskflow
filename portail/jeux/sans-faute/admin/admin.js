/* Sans faute : administration (consultation seule des dossiers des joueurs).
 *
 * Toutes les données viennent de project.getrida.com/api/jeux/admin/… (GET uniquement), qui vérifie
 * côté serveur que le compte connecté a le droit de les lire. Rien ici ne peut modifier un dossier.
 * Les valeurs affichées viennent de comptes d'utilisateurs et de l'état du jeu écrit par leur
 * navigateur : tout est échappé, et on n'y lit que des nombres et des textes courts.
 *
 * Le jeu se joue par matière et par classe (mathématiques de Seconde et de Première, physique-chimie
 * de Seconde) : la liste se consulte classe par classe, et le dossier d'une personne réunit toutes
 * celles où elle a joué.
 */
(function () {
  'use strict';
  var JC = window.JeuxCompte, view = document.getElementById('view'), who = document.getElementById('who');
  // Repris de game.js (noms affichés dans le jeu).
  var LEVELS = ['Échauffement', 'Mise en jambes', 'Réflexes', 'Brouillon', 'Méthode', 'Endurance', 'Pièges', 'Expert', 'Virtuose', 'Sommet'];
  var RANKS = [[0, 'Apprenti'], [3000, 'Calculateur'], [8000, 'Stratège'], [16000, 'Géomètre'], [28000, 'Algébriste'], [45000, 'Analyste'], [70000, 'Virtuose'], [100000, 'Maître'], [150000, 'Grand maître'], [220000, 'Légende']];
  // Le jeu est rangé par matière, puis par classe. Une classe d'une matière = un jeu côté serveur
  // (voir src/lib/jeux.ts), avec sa propre progression, ses propres domaines et, parfois, ses noms de rangs.
  var CLASSES = [
    { id: 'seconde', nom: 'Mathématiques, Seconde', en: 'en mathématiques de Seconde', game: 'sans-faute', domains: [['num', 'Calcul et arithmétique'], ['reel', 'Nombres réels'], ['pow', 'Puissances et racines'], ['alg', 'Calcul littéral'], ['eq', 'Équations, inéquations'], ['pct', 'Proportions et évolutions'], ['fun', 'Fonctions'], ['var', 'Variations et extremums'], ['geom', 'Géométrie'], ['geo', 'Repérage et droites'], ['vec', 'Vecteurs'], ['sta', 'Statistiques'], ['pro', 'Probabilités'], ['log', 'Logique et ensembles'], ['algo', 'Algorithmique']] },
    { id: 'premiere', nom: 'Mathématiques, Première spécialité', en: 'en mathématiques de Première spécialité', game: 'sans-faute-1re', domains: [['sui', 'Suites : générer et calculer'], ['sag', 'Suites arithmétiques et géométriques'], ['deg', 'Second degré'], ['nd', 'Nombre dérivé et tangente'], ['der', 'Calcul de dérivées'], ['vao', 'Variations et optimisation'], ['exp', 'Fonction exponentielle'], ['tri', 'Trigonométrie'], ['ps', 'Produit scalaire'], ['gr', 'Géométrie repérée'], ['pc', 'Probabilités conditionnelles'], ['va', 'Variables aléatoires'], ['lst', 'Algorithmique et listes'], ['rai', 'Logique et raisonnement'], ['aut', 'Automatismes']] },
    { id: 'pc-seconde', nom: 'Physique-chimie, Seconde', en: 'en physique-chimie de Seconde', game: 'sans-faute-pc2', rangs: ['Apprenti', 'Observateur', 'Expérimentateur', 'Laborantin', 'Technicien', 'Chercheur', 'Virtuose', 'Maître', 'Grand maître', 'Légende'],
      domains: [['mel', 'Corps purs et mélanges'], ['sol', 'Solutions aqueuses'], ['ato', 'Atome et noyau'], ['cor', 'Électrons et tableau périodique'], ['qte', 'Molécules et quantité de matière'], ['chi', 'Transformations chimiques'], ['nuc', 'Transformations physiques et nucléaires'], ['mvt', 'Décrire un mouvement'], ['frc', 'Forces et interactions'], ['ine', 'Principe d\'inertie'], ['son', 'Sons'], ['lum', 'Lumière et spectres'], ['len', 'Lentilles et vision'], ['cir', 'Circuits électriques'], ['mes', 'Mesures et ordres de grandeur']] }];
  var cls = CLASSES[0]; // classe affichée dans la liste
  function classe(id) { for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === id) return CLASSES[i]; return CLASSES[0]; }
  var BADGES = [['premier', 'Premier pas'], ['sansfaute', 'Sans faute'], ['enfeu', 'En feu'], ['eclair', 'Éclair'], ['prudent', 'Tête froide'], ['assidu', 'Assidu'], ['marathon', 'Marathon'], ['revanche', 'Revanche prise'], ['mi', 'Mi-parcours'], ['sommet', 'Sommet'], ['constellation', 'Constellation'], ['terrain', 'Tout terrain'], ['boss1', 'Premier boss'], ['boss5', 'Chasseur de boss'], ['boss10', 'Dix sur dix']];

  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function fmt(n) { return Math.round(num(n)).toLocaleString('fr-FR').replace(/^-/, '\u2212'); }
  function pl(n, one, many) { return fmt(n) + ' ' + (n > 1 ? many : one); }
  function date(iso, withTime) {
    var d = new Date(iso); if (isNaN(d)) return '—';
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + (withTime ? ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '');
  }
  function shortDate(iso) { var d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleDateString('fr-FR') + ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }
  function day(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') ? date(s + 'T12:00:00') : '—'; }
  function fullName(u) { return (String(u.firstName || '') + ' ' + String(u.lastName || '')).trim() || '(sans nom)'; }
  function rank(xp) { var i = 0; for (var k = 0; k < RANKS.length; k++) if (xp >= RANKS[k][0]) i = k; return i; }
  function stars(n) { n = Math.max(0, Math.min(3, num(n))); return '<span aria-label="' + n + ' sur 3">' + '★'.repeat(n) + '<span class="muted">' + '☆'.repeat(3 - n) + '</span></span>'; }

  if (!JC || !JC.active) { view.innerHTML = '<div class="msg">Cette page ne fonctionne que sur getrida.com.</div>'; return; }

  function api(path) {
    return fetch(JC.api + '/api/jeux/admin/' + path, { credentials: 'include', headers: { Accept: 'application/json' } }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; });
    });
  }
  function refused(res) {
    if (res.status === 403) {
      view.innerHTML = '<div class="msg"><h2>Accès réservé</h2><p>Cette page est réservée à l\'administrateur du jeu. Tu es connecté avec <b>' + esc(res.body.email || '') + '</b>.</p><p><a class="back" data-jc-logout href="' + esc(JC.logoutUrl()) + '">Se déconnecter</a></p></div>';
      who.innerHTML = ''; return true;
    }
    if (res.status === 401) { location.reload(); return true; }
    if (res.status !== 200) { view.innerHTML = '<div class="msg">Le service ne répond pas comme prévu (code ' + esc(res.status) + '). Recharge la page dans un instant.</div>'; return true; }
    return false;
  }
  function failed() { view.innerHTML = '<div class="msg">Impossible de joindre le service. Vérifie ta connexion, puis recharge la page.</div>'; }

  /* ---------- liste et recherche ---------- */
  var query = '', seq = 0, timer = 0;
  function listShell() {
    view.innerHTML = '<div class="tiles" id="all"></div>' +
      '<nav class="tabs" aria-label="Matière et classe">' + CLASSES.map(function (c) { return '<a href="#classe=' + c.id + '"' + (c === cls ? ' class="on" aria-current="page"' : '') + '>' + esc(c.nom) + '</a>'; }).join('') + '</nav>' +
      '<div class="tiles" id="tiles"></div>' +
      '<div class="search"><input id="q" type="search" autocomplete="off" placeholder="Chercher par adresse e-mail, prénom ou nom" aria-label="Chercher un joueur" value="' + esc(query) + '"></div>' +
      '<p class="hint" id="hint"></p><div id="results"></div>';
    document.getElementById('q').addEventListener('input', function (e) { query = e.target.value; clearTimeout(timer); timer = setTimeout(loadList, 250); });
  }
  function loadList() {
    var mine = ++seq;
    api('joueurs?game=' + cls.game + '&q=' + encodeURIComponent(query)).then(function (res) {
      if (mine !== seq || location.hash.indexOf('#joueur=') === 0) return;
      if (refused(res)) return;
      var b = res.body, rows = b.results || [];
      who.innerHTML = 'Connecté : <b>' + esc(b.admin && b.admin.email) + '</b> · <a data-jc-logout href="' + esc(JC.logoutUrl()) + '">Se déconnecter</a>';
      if (!document.getElementById('tiles')) listShell();
      document.getElementById('all').innerHTML =
        '<div class="tile"><b>' + fmt(b.players) + '</b><span>' + (b.players > 1 ? 'personnes ont' : 'personne a') + ' un compte sur ce jeu, toutes matières et classes confondues</span></div>';
      document.getElementById('tiles').innerHTML =
        '<div class="tile"><b>' + fmt(b.count) + '</b><span>' + (b.count > 1 ? 'personnes ont' : 'personne a') + ' un dossier ' + esc(cls.en) + '</span></div>' +
        '<div class="tile"><b>' + fmt(b.played) + '</b><span>' + (b.played > 1 ? 'y ont' : 'y a') + ' terminé au moins une partie</span></div>';
      document.getElementById('hint').textContent = query.trim()
        ? (b.total ? pl(b.total, 'résultat', 'résultats') + (b.total > rows.length ? ' · les ' + rows.length + ' premiers sont affichés' : '') : 'Aucun joueur ' + cls.en + ' ne correspond à cette recherche.')
        : (b.count > rows.length ? 'Les ' + rows.length + ' dossiers les plus récents ' + cls.en + '. Utilise la recherche pour trouver les autres.' : b.count ? 'Tous les dossiers ' + cls.en + ', du plus récent au plus ancien.' : 'Personne n\'a encore de dossier ' + cls.en + '.');
      var h = '';
      if (rows.length) {
        h = '<div class="tablewrap"><table><thead><tr><th>Nom</th><th>Adresse e-mail</th><th class="n">XP</th><th class="n">Étoiles</th><th class="n">Parties</th><th>Dernière activité</th></tr></thead><tbody>';
        rows.forEach(function (r) {
          var s = obj(r.summary);
          h += '<tr class="row" tabindex="0" data-id="' + esc(r.id) + '"><td>' + esc(fullName(r)) + '</td><td>' + esc(r.email) + '</td><td class="n">' + fmt(s.xp) + '</td><td class="n">' + fmt(s.stars) + ' / 30</td><td class="n">' + fmt(s.games) + '</td><td>' + esc(shortDate(r.updatedAt)) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
      document.getElementById('results').innerHTML = h;
    }).catch(failed);
  }
  function open(e) {
    var row = e.target && e.target.closest ? e.target.closest('tr.row') : null; if (!row) return;
    if (e.type === 'keydown' && e.key !== 'Enter') return;
    location.hash = '#joueur=' + encodeURIComponent(row.getAttribute('data-id')) + '&classe=' + cls.id;
  }
  view.addEventListener('click', open); view.addEventListener('keydown', open);

  /* ---------- dossier d'un joueur ---------- */
  // La progression d'une classe (p : { data, createdAt, updatedAt }).
  function classeHtml(c, p) {
    var d = obj(p.data);
    var st = obj(d.stars), best = obj(d.best), medals = obj(d.medals), runs = obj(d.runs), dom = obj(d.dom), badges = obj(d.badges);
    var xp = num(d.xp), r = rank(xp), unlocked = Math.max(1, num(d.unlocked)), totalStars = 0, totalMedals = 0, l;
    for (l = 1; l <= 10; l++) { totalStars += Math.max(0, Math.min(3, num(st[l]))); if (medals[l]) totalMedals++; }
    var h = '<p class="muted">Dossier ouvert le ' + esc(date(p.createdAt)) + ' · dernière activité le ' + esc(date(p.updatedAt, true)) + '</p>';
    h += '<h3>Vue d\'ensemble</h3><div class="tiles">' +
      '<div class="tile"><b>' + esc((c.rangs || [])[r] || RANKS[r][1]) + '</b><span>rang ' + (r + 1) + ' sur 10</span></div>' +
      '<div class="tile"><b>' + fmt(xp) + '</b><span>points d\'expérience</span></div>' +
      '<div class="tile"><b>' + totalStars + ' / 30</b><span>étoiles</span></div>' +
      '<div class="tile"><b>' + totalMedals + ' / 10</b><span>médailles de boss</span></div>' +
      '<div class="tile"><b>' + fmt(d.games) + '</b><span>parties terminées</span></div>' +
      '<div class="tile"><b>' + fmt(d.days) + '</b><span>' + (num(d.days) > 1 ? 'jours' : 'jour') + ' de suite · dernier jour joué : ' + esc(day(d.last)) + '</span></div></div>';
    h += '<h3>Niveaux</h3><div class="tablewrap"><table><thead><tr><th class="n">Niveau</th><th>Nom</th><th>État</th><th>Étoiles</th><th class="n">Record</th><th>Boss</th><th>Partie en cours</th></tr></thead><tbody>';
    for (l = 1; l <= 10; l++) {
      var s = num(st[l]), run = obj(runs[l]), res2 = Array.isArray(run.res) ? run.res : [], items = Array.isArray(run.items) ? run.items : [];
      var errs = res2.filter(function (x) { return x < 0; }).length;
      h += '<tr><td class="n">' + l + '</td><td>' + LEVELS[l - 1] + '</td><td>' + (s >= 1 ? '<span class="ok">Réussi</span>' : l <= unlocked ? 'Ouvert' : '<span class="muted">Verrouillé</span>') + '</td><td>' + stars(s) + '</td><td class="n">' + (typeof best[l] === 'number' ? fmt(best[l]) : '<span class="muted">—</span>') + '</td><td>' + (medals[l] ? '<span class="ok">Médaille</span>' : s >= 1 ? 'Débloqué' : '<span class="muted">—</span>') + '</td><td>' + (num(run.i) >= 1 && items.length ? '<span class="run">' + num(run.i) + ' sur ' + items.length + ' · ' + pl(errs, 'erreur', 'erreurs') + '</span>' : '<span class="muted">—</span>') + '</td></tr>';
    }
    h += '</tbody></table></div>';
    h += '<h3>Réussite par domaine</h3><div class="tablewrap"><table><thead><tr><th>Domaine</th><th class="n">Bonnes réponses</th><th class="n">Réponses</th><th>Réussite</th></tr></thead><tbody>';
    c.domains.forEach(function (x) {
      var a = Array.isArray(dom[x[0]]) ? dom[x[0]] : [0, 0], good = num(a[0]), all = num(a[1]), rate = all ? Math.round(good / all * 100) : 0;
      h += '<tr><td>' + x[1] + '</td><td class="n">' + fmt(good) + '</td><td class="n">' + fmt(all) + '</td><td>' + (all ? '<span class="bar"><i style="width:' + Math.max(0, Math.min(100, rate)) + '%"></i></span>' + rate + ' %' : '<span class="muted">pas encore joué</span>') + '</td></tr>';
    });
    h += '</tbody></table></div>';
    var got = BADGES.filter(function (b) { return badges[b[0]]; }).length;
    h += '<h3>Badges · ' + got + ' sur ' + BADGES.length + '</h3><ul class="badges">';
    BADGES.forEach(function (b) { var on = badges[b[0]]; h += '<li class="' + (on ? '' : 'off') + '">' + b[1] + (on ? ' <span class="muted">· ' + esc(day(String(on))) + '</span>' : '') + '</li>'; });
    h += '</ul>';
    h += '<h3>Révisions</h3><div class="tiles">' +
      '<div class="tile"><b>' + fmt(Array.isArray(d.misses) ? d.misses.length : 0) + '</b><span>questions ratées en attente de Revanche</span></div>' +
      '<div class="tile"><b>' + fmt(d.revOK) + '</b><span>erreurs corrigées en Revanche</span></div></div>';
    return h;
  }
  // Le dossier réunit les matières et les classes où la personne a joué ; celle d'où l'on vient est affichée en premier.
  function loadPlayer(id, from) {
    var mine = ++seq, back = '<p><a class="back" href="#classe=' + from.id + '">← Retour à la liste</a></p>';
    view.innerHTML = '<p class="muted">Chargement du dossier…</p>';
    var order = [from].concat(CLASSES.filter(function (c) { return c !== from; }));
    Promise.all(order.map(function (c) { return api('joueurs/' + encodeURIComponent(id) + '?game=' + c.game); })).then(function (all) {
      if (mine !== seq) return;
      var found = all.filter(function (res) { return res.status === 200; }), k;
      for (k = 0; k < all.length; k++) if (all[k].status !== 200 && all[k].status !== 404) { refused(all[k]); return; }
      if (!found.length) { view.innerHTML = back + '<div class="msg">Ce dossier n\'existe pas ou n\'existe plus.</div>'; return; }
      var u = obj(found[0].body.user);
      var h = back + '<div class="id"><h2>' + esc(fullName(u)) + '</h2><div>' + esc(u.email) + '</div>' +
        '<div class="muted">Compte getRIDA créé le ' + esc(date(u.createdAt)) + '</div></div>';
      order.forEach(function (c, n) {
        h += '<section class="classe"><h2 class="ctitle">' + esc(c.nom) + '</h2>' +
          (all[n].status === 200 ? classeHtml(c, obj(all[n].body.progress)) : '<p class="muted">Pas de dossier ici.</p>') + '</section>';
      });
      view.innerHTML = h; window.scrollTo(0, 0);
    }).catch(failed);
  }

  function route() {
    var m = /^#joueur=([^&]+)(?:&classe=([a-z-]+))?$/.exec(location.hash), c = /^#classe=([a-z-]+)$/.exec(location.hash);
    if (m) { cls = classe(m[2]); loadPlayer(decodeURIComponent(m[1]), cls); return; }
    if (c) cls = classe(c[1]);
    listShell(); loadList();
  }
  window.addEventListener('hashchange', function () { if (JC.state === 'user') route(); });
  JC.init({ page: 'sans-faute-admin', onState: function (s) { if (s === 'user') route(); } });
})();
