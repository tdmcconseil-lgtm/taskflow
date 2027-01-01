/* Jeux du portail : administration (consultation seule des dossiers des joueurs).
 *
 * Toutes les données viennent de project.getrida.com/api/jeux/admin/… (GET uniquement), qui vérifie
 * côté serveur que le compte connecté a le droit de les lire. Rien ici ne peut modifier un dossier.
 * Les valeurs affichées viennent de comptes d'utilisateurs et de l'état du jeu écrit par leur
 * navigateur : tout est échappé, et on n'y lit que des nombres et des textes courts.
 *
 * Sans faute est rangé par matière, puis par classe, et l'administration suit ce rangement ;
 * Soldats multiplicateurs, l'autre jeu, y figure comme une entrée de plus :
 *   #ensemble                 vue d'ensemble : tous les joueurs, avec leur avancement dans chaque
 *                             matière et chaque classe de Sans faute, et dans Soldats multiplicateurs ;
 *   #classe=<classe>          les joueurs d'une classe d'une matière, ou de Soldats multiplicateurs ;
 *   #joueur=<id>[&classe=…]   le dossier d'une personne, jeu par jeu et matière par matière.
 */
(function () {
  'use strict';
  var JC = window.JeuxCompte, view = document.getElementById('view'), who = document.getElementById('who');
  // Repris de game.js (noms affichés dans le jeu).
  var LEVELS = ['Échauffement', 'Mise en jambes', 'Réflexes', 'Brouillon', 'Méthode', 'Endurance', 'Pièges', 'Expert', 'Virtuose', 'Sommet'];
  var RANKS = [[0, 'Apprenti'], [3000, 'Calculateur'], [8000, 'Stratège'], [16000, 'Géomètre'], [28000, 'Algébriste'], [45000, 'Analyste'], [70000, 'Virtuose'], [100000, 'Maître'], [150000, 'Grand maître'], [220000, 'Légende']];
  // Une classe d'une matière = un jeu côté serveur (voir src/lib/jeux.ts), avec sa propre progression,
  // ses propres domaines et, parfois, ses noms de rangs. note : précision affichée sous son titre.
  var MATIERES = [
    { id: 'maths', nom: 'Mathématiques', classes: [
      { id: 'seconde', nom: 'Seconde', titre: 'Mathématiques, Seconde', en: 'en mathématiques de Seconde', game: 'sans-faute',
        note: 'Seul le QCM est suivi : les problèmes de Seconde se cherchent au brouillon et ne gardent aucune trace.',
        domains: [['num', 'Calcul et arithmétique'], ['reel', 'Nombres réels'], ['pow', 'Puissances et racines'], ['alg', 'Calcul littéral'], ['eq', 'Équations, inéquations'], ['pct', 'Proportions et évolutions'], ['fun', 'Fonctions'], ['var', 'Variations et extremums'], ['geom', 'Géométrie'], ['geo', 'Repérage et droites'], ['vec', 'Vecteurs'], ['sta', 'Statistiques'], ['pro', 'Probabilités'], ['log', 'Logique et ensembles'], ['algo', 'Algorithmique']] },
      { id: 'premiere', nom: 'Première spécialité', titre: 'Mathématiques, Première spécialité', en: 'en mathématiques de Première spécialité', game: 'sans-faute-1re',
        domains: [['sui', 'Suites : générer et calculer'], ['sag', 'Suites arithmétiques et géométriques'], ['deg', 'Second degré'], ['nd', 'Nombre dérivé et tangente'], ['der', 'Calcul de dérivées'], ['vao', 'Variations et optimisation'], ['exp', 'Fonction exponentielle'], ['tri', 'Trigonométrie'], ['ps', 'Produit scalaire'], ['gr', 'Géométrie repérée'], ['pc', 'Probabilités conditionnelles'], ['va', 'Variables aléatoires'], ['lst', 'Algorithmique et listes'], ['rai', 'Logique et raisonnement'], ['aut', 'Automatismes']] }] },
    { id: 'physique-chimie', nom: 'Physique-chimie', classes: [
      { id: 'pc-seconde', nom: 'Seconde', titre: 'Physique-chimie, Seconde', en: 'en physique-chimie de Seconde', game: 'sans-faute-pc2',
        rangs: ['Apprenti', 'Observateur', 'Expérimentateur', 'Laborantin', 'Technicien', 'Chercheur', 'Virtuose', 'Maître', 'Grand maître', 'Légende'],
        domains: [['mel', 'Corps purs et mélanges'], ['sol', 'Solutions aqueuses'], ['ato', 'Atome et noyau'], ['cor', 'Électrons et tableau périodique'], ['qte', 'Molécules et quantité de matière'], ['chi', 'Transformations chimiques'], ['nuc', 'Transformations physiques et nucléaires'], ['mvt', 'Décrire un mouvement'], ['frc', 'Forces et interactions'], ['ine', 'Principe d\'inertie'], ['son', 'Sons'], ['lum', 'Lumière et spectres'], ['len', 'Lentilles et vision'], ['cir', 'Circuits électriques'], ['mes', 'Mesures et ordres de grandeur']] }] },
    // L'autre jeu du portail : une seule « classe », et un état d'une autre forme (type: 'soldats').
    { id: 'soldats', nom: 'Soldats multiplicateurs', classes: [
      { id: 'soldats', nom: 'Batailles', titre: 'Soldats multiplicateurs', en: 'dans Soldats multiplicateurs', game: 'soldats', type: 'soldats' }] }];
  var CLASSES = [];
  MATIERES.forEach(function (m) { m.classes.forEach(function (c) { c.matiere = m; CLASSES.push(c); }); });
  var cls = null; // classe affichée (null : vue d'ensemble)
  function classe(id) { for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === id) return CLASSES[i]; return null; }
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

  function rankName(c, r) { return (c.rangs || [])[r] || RANKS[r][1]; }

  /* ---------- cadre commun aux listes : total, matières, classes, recherche ---------- */
  var query = '', seq = 0, timer = 0;
  function shell() {
    var h = '<div class="tiles" id="all"></div><nav class="tabs" aria-label="Matière">' +
      '<a href="#ensemble"' + (cls ? '' : ' class="on" aria-current="page"') + '>Vue d\'ensemble</a>' +
      MATIERES.map(function (m) { return '<a href="#classe=' + m.classes[0].id + '"' + (cls && cls.matiere === m ? ' class="on" aria-current="true"' : '') + '>' + esc(m.nom) + '</a>'; }).join('') + '</nav>';
    if (cls && cls.type !== 'soldats') h += '<nav class="tabs sub" aria-label="Classe, ' + esc(cls.matiere.nom.toLowerCase()) + '">' +
      cls.matiere.classes.map(function (c) { return '<a href="#classe=' + c.id + '"' + (c === cls ? ' class="on" aria-current="page"' : '') + '>' + esc(c.nom) + '</a>'; }).join('') + '</nav>';
    h += '<div class="tiles" id="tiles"></div>' + (cls && cls.note ? '<p class="hint" id="note">' + esc(cls.note) + '</p>' : '') +
      '<div class="search"><input id="q" type="search" autocomplete="off" placeholder="Chercher par adresse e-mail, prénom ou nom" aria-label="Chercher un joueur" value="' + esc(query) + '"></div>' +
      '<p class="hint" id="hint"></p><div id="results"></div>';
    view.innerHTML = h;
    document.getElementById('q').addEventListener('input', function (e) { query = e.target.value; clearTimeout(timer); timer = setTimeout(load, 250); });
  }
  function load() { if (cls) loadList(); else loadOverview(); }
  function signedIn(b) { who.innerHTML = 'Connecté : <b>' + esc(b.admin && b.admin.email) + '</b> · <a data-jc-logout href="' + esc(JC.logoutUrl()) + '">Se déconnecter</a>'; }
  function total(n) { document.getElementById('all').innerHTML = '<div class="tile"><b>' + fmt(n) + '</b><span>' + (n > 1 ? 'personnes ont' : 'personne a') + ' un compte sur les jeux, tous jeux, matières et classes confondus</span></div>'; }

  /* ---------- vue d'ensemble : tous les joueurs, une colonne par classe ---------- */
  var people = [], tri = { key: 'activite', dir: -1 };
  function sortValue(p, key) {
    if (key === 'nom') return (String(p.lastName || '') + ' ' + String(p.firstName || '')).trim().toLowerCase();
    if (key === 'activite') return new Date(p.updatedAt).getTime() || 0;
    var c = obj(obj(p.classes)[key]); return c.summary ? num(obj(c.summary)[key === 'soldats' ? 'won' : 'xp']) : null; // une classe : ses points ; Soldats : ses victoires
  }
  function sorted() {
    return people.slice().sort(function (a, b) {
      var x = sortValue(a, tri.key), y = sortValue(b, tri.key);
      if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1; // sans dossier : toujours à la fin
      if (typeof x === 'string') return tri.dir * x.localeCompare(y, 'fr');
      return tri.dir * (x - y);
    });
  }
  function th(key, label, extra) {
    var on = tri.key === key;
    return '<th' + (extra || '') + (on ? ' aria-sort="' + (tri.dir > 0 ? 'ascending' : 'descending') + '"' : '') + '><button type="button" class="sort" data-sort="' + esc(key) + '">' + esc(label) +
      '<span aria-hidden="true">' + (on ? (tri.dir > 0 ? ' ↑' : ' ↓') : '') + '</span></button></th>';
  }
  function cell(c, p) {
    var e = obj(obj(p.classes)[c.game]); if (!e.summary) return '<td class="muted">—</td>';
    var s = obj(e.summary), r = rank(num(s.xp));
    if (c.type === 'soldats') return '<td><b>' + pl(num(s.won), 'victoire', 'victoires') + '</b> · ' + pl(num(s.lost), 'défaite', 'défaites') + '<br><span class="small muted">' +
      (num(s.won) + num(s.lost) ? pl(num(s.stars), 'étoile', 'étoiles') + ' · ' + pl(num(s.answers), 'bonne réponse', 'bonnes réponses') : 'aucune bataille terminée') + '</span></td>';
    return '<td><b>Rang ' + (r + 1) + '</b> · ' + esc(rankName(c, r)) + '<br><span class="small muted">' + (num(s.games) ? pl(num(s.stars), 'étoile', 'étoiles') + ' · ' + pl(num(s.games), 'partie', 'parties') : 'aucune partie terminée') + '</span></td>';
  }
  // « 01/01/2027 22:46 » sur deux lignes : la date, puis l'heure.
  function twoLines(t) { var i = t.indexOf(' '); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<br><span class="small muted">' + esc(t.slice(i + 1)) + '</span>'; }
  function drawOverview() {
    var el = document.getElementById('results'); if (!el) return;
    if (!people.length) { el.innerHTML = ''; return; }
    var h = '<div class="tablewrap"><table class="ens"><thead><tr>' + th('nom', 'Joueur', ' rowspan="2"') +
      MATIERES.map(function (m) { return '<th class="grp" colspan="' + m.classes.length + '" scope="colgroup">' + esc(m.nom) + '</th>'; }).join('') +
      th('activite', 'Dernière activité', ' rowspan="2"') + '</tr><tr>' +
      CLASSES.map(function (c) { return th(c.game, c.nom, ' class="sub"'); }).join('') + '</tr></thead><tbody>';
    sorted().forEach(function (p) {
      h += '<tr class="row" tabindex="0" data-id="' + esc(p.id) + '"><td><b>' + esc(fullName(p)) + '</b><br><span class="small muted">' + esc(p.email) + '</span></td>' +
        CLASSES.map(function (c) { return cell(c, p); }).join('') + '<td>' + twoLines(shortDate(p.updatedAt)) + '</td></tr>';
    });
    el.innerHTML = h + '</tbody></table></div>';
  }
  function loadOverview() {
    var mine = ++seq;
    api('ensemble?q=' + encodeURIComponent(query)).then(function (res) {
      if (mine !== seq || cls || location.hash.indexOf('#joueur=') === 0) return;
      if (refused(res)) return;
      var b = res.body, counts = obj(b.counts); people = Array.isArray(b.results) ? b.results : [];
      signedIn(b);
      if (!document.getElementById('tiles')) shell();
      total(num(b.players));
      document.getElementById('tiles').innerHTML = CLASSES.map(function (c) {
        var n = num(counts[c.game]);
        return '<a class="tile" href="#classe=' + c.id + '"><b>' + fmt(n) + '</b><span>' + (n > 1 ? 'dossiers' : 'dossier') + ' ' + esc(c.en) + '</span></a>';
      }).join('');
      document.getElementById('hint').textContent = query.trim()
        ? (b.total ? pl(b.total, 'résultat', 'résultats') + (b.total > people.length ? ' · les ' + people.length + ' premiers sont affichés' : '') : 'Aucun joueur ne correspond à cette recherche.')
        : (b.players > people.length ? 'Les ' + people.length + ' joueurs les plus récemment actifs. Utilise la recherche pour trouver les autres.'
          : b.players ? 'Tous les joueurs, avec leur avancement dans chaque matière et dans chaque jeu. Clique sur un titre de colonne pour trier, sur une ligne pour ouvrir le dossier.' : 'Personne n\'a encore de dossier.');
      drawOverview();
    }).catch(failed);
  }

  /* ---------- une classe d'une matière : ses joueurs ---------- */
  function loadList() {
    var mine = ++seq, c = cls;
    api('joueurs?game=' + c.game + '&q=' + encodeURIComponent(query)).then(function (res) {
      if (mine !== seq || cls !== c || location.hash.indexOf('#joueur=') === 0) return;
      if (refused(res)) return;
      var b = res.body, rows = b.results || [];
      signedIn(b);
      if (!document.getElementById('tiles')) shell();
      total(num(b.players));
      document.getElementById('tiles').innerHTML =
        '<div class="tile"><b>' + fmt(b.count) + '</b><span>' + (b.count > 1 ? 'personnes ont' : 'personne a') + ' un dossier ' + esc(c.en) + '</span></div>' +
        '<div class="tile"><b>' + fmt(b.played) + '</b><span>' + (b.played > 1 ? 'y ont' : 'y a') + ' terminé au moins une ' + (c.type === 'soldats' ? 'bataille' : 'partie') + '</span></div>';
      document.getElementById('hint').textContent = query.trim()
        ? (b.total ? pl(b.total, 'résultat', 'résultats') + (b.total > rows.length ? ' · les ' + rows.length + ' premiers sont affichés' : '') : 'Aucun joueur ' + c.en + ' ne correspond à cette recherche.')
        : (b.count > rows.length ? 'Les ' + rows.length + ' dossiers les plus récents ' + c.en + '. Utilise la recherche pour trouver les autres.' : b.count ? 'Tous les dossiers ' + c.en + ', du plus récent au plus ancien.' : 'Personne n\'a encore de dossier ' + c.en + '.');
      var h = '';
      if (rows.length && c.type === 'soldats') {
        h = '<div class="tablewrap"><table><thead><tr><th>Nom</th><th>Adresse e-mail</th><th class="n">Victoires</th><th class="n">Défaites</th><th class="n">Bonnes réponses</th><th class="n">Étoiles</th><th class="n">Pièces</th><th>Jeu terminé</th><th>Dernière activité</th></tr></thead><tbody>';
        rows.forEach(function (r) {
          var s = obj(r.summary);
          h += '<tr class="row" tabindex="0" data-id="' + esc(r.id) + '"><td>' + esc(fullName(r)) + '</td><td>' + esc(r.email) + '</td><td class="n">' + fmt(s.won) + '</td><td class="n">' + fmt(s.lost) + '</td><td class="n">' + fmt(s.answers) + '</td><td class="n">' + fmt(s.stars) + '</td><td class="n">' + fmt(s.coins) + '</td><td>' + (s.done === true ? '<span class="ok">Oui</span>' : '<span class="muted">pas encore</span>') + '</td><td>' + esc(shortDate(r.updatedAt)) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      } else if (rows.length) {
        h = '<div class="tablewrap"><table><thead><tr><th>Nom</th><th>Adresse e-mail</th><th>Rang</th><th class="n">XP</th><th class="n">Étoiles</th><th class="n">Médailles</th><th class="n">Parties</th><th>Dernière activité</th></tr></thead><tbody>';
        rows.forEach(function (r) {
          var s = obj(r.summary), k = rank(num(s.xp));
          h += '<tr class="row" tabindex="0" data-id="' + esc(r.id) + '"><td>' + esc(fullName(r)) + '</td><td>' + esc(r.email) + '</td><td>' + (k + 1) + ' · ' + esc(rankName(c, k)) + '</td><td class="n">' + fmt(s.xp) + '</td><td class="n">' + fmt(s.stars) + ' / 30</td><td class="n">' + fmt(s.medals) + ' / 10</td><td class="n">' + fmt(s.games) + '</td><td>' + esc(shortDate(r.updatedAt)) + '</td></tr>';
        });
        h += '</tbody></table></div>';
      }
      document.getElementById('results').innerHTML = h;
    }).catch(failed);
  }
  function click(e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (e.type === 'keydown' && e.key !== 'Enter') return;
    var sort = t.closest('button.sort'), jump = t.closest('button.jump'), row = t.closest('tr.row');
    if (sort) { // tri de la vue d'ensemble : un second clic inverse le sens
      if (e.type !== 'click') return;
      var key = sort.getAttribute('data-sort');
      tri = { key: key, dir: tri.key === key ? -tri.dir : (key === 'nom' ? 1 : -1) };
      drawOverview(); var again = view.querySelector('button.sort[data-sort="' + key + '"]'); if (again) again.focus();
      return;
    }
    if (jump) { if (e.type !== 'click') return; var sec = document.getElementById(jump.getAttribute('data-sec')); if (sec) sec.scrollIntoView({ block: 'start' }); return; }
    if (row) location.hash = '#joueur=' + encodeURIComponent(row.getAttribute('data-id')) + (cls ? '&classe=' + cls.id : '');
  }
  view.addEventListener('click', click); view.addEventListener('keydown', click);

  /* ---------- dossier d'un joueur ---------- */
  // La progression d'une classe (p : { data, createdAt, updatedAt }).
  function classeHtml(c, p) {
    var d = obj(p.data);
    var st = obj(d.stars), best = obj(d.best), medals = obj(d.medals), runs = obj(d.runs), dom = obj(d.dom), badges = obj(d.badges);
    var xp = num(d.xp), r = rank(xp), unlocked = Math.max(1, num(d.unlocked)), totalStars = 0, totalMedals = 0, l;
    for (l = 1; l <= 10; l++) { totalStars += Math.max(0, Math.min(3, num(st[l]))); if (medals[l]) totalMedals++; }
    var h = '<p class="muted">Dossier ouvert le ' + esc(date(p.createdAt)) + ' · dernière activité le ' + esc(date(p.updatedAt, true)) + '</p>';
    h += '<h4>Vue d\'ensemble</h4><div class="tiles">' +
      '<div class="tile"><b>' + esc((c.rangs || [])[r] || RANKS[r][1]) + '</b><span>rang ' + (r + 1) + ' sur 10</span></div>' +
      '<div class="tile"><b>' + fmt(xp) + '</b><span>points d\'expérience</span></div>' +
      '<div class="tile"><b>' + totalStars + ' / 30</b><span>étoiles</span></div>' +
      '<div class="tile"><b>' + totalMedals + ' / 10</b><span>médailles de boss</span></div>' +
      '<div class="tile"><b>' + fmt(d.games) + '</b><span>' + (num(d.games) > 1 ? 'parties terminées' : 'partie terminée') + '</span></div>' +
      '<div class="tile"><b>' + fmt(d.days) + '</b><span>' + (num(d.days) > 1 ? 'jours' : 'jour') + ' de suite · dernier jour joué : ' + esc(day(d.last)) + '</span></div></div>';
    h += '<h4>Niveaux</h4><div class="tablewrap"><table><thead><tr><th class="n">Niveau</th><th>Nom</th><th>État</th><th>Étoiles</th><th class="n">Record</th><th>Boss</th><th>Partie en cours</th></tr></thead><tbody>';
    for (l = 1; l <= 10; l++) {
      var s = num(st[l]), run = obj(runs[l]), res2 = Array.isArray(run.res) ? run.res : [], items = Array.isArray(run.items) ? run.items : [];
      var errs = res2.filter(function (x) { return x < 0; }).length;
      h += '<tr><td class="n">' + l + '</td><td>' + LEVELS[l - 1] + '</td><td>' + (s >= 1 ? '<span class="ok">Réussi</span>' : l <= unlocked ? 'Ouvert' : '<span class="muted">Verrouillé</span>') + '</td><td>' + stars(s) + '</td><td class="n">' + (typeof best[l] === 'number' ? fmt(best[l]) : '<span class="muted">—</span>') + '</td><td>' + (medals[l] ? '<span class="ok">Médaille</span>' : s >= 1 ? 'Débloqué' : '<span class="muted">—</span>') + '</td><td>' + (num(run.i) >= 1 && items.length ? '<span class="run">' + num(run.i) + ' sur ' + items.length + ' · ' + pl(errs, 'erreur', 'erreurs') + '</span>' : '<span class="muted">—</span>') + '</td></tr>';
    }
    h += '</tbody></table></div>';
    h += '<h4>Réussite par domaine</h4><div class="tablewrap"><table><thead><tr><th>Domaine</th><th class="n">Bonnes réponses</th><th class="n">Réponses</th><th>Réussite</th></tr></thead><tbody>';
    c.domains.forEach(function (x) {
      var a = Array.isArray(dom[x[0]]) ? dom[x[0]] : [0, 0], good = num(a[0]), all = num(a[1]), rate = all ? Math.round(good / all * 100) : 0;
      h += '<tr><td>' + x[1] + '</td><td class="n">' + fmt(good) + '</td><td class="n">' + fmt(all) + '</td><td>' + (all ? '<span class="bar"><i style="width:' + Math.max(0, Math.min(100, rate)) + '%"></i></span>' + rate + ' %' : '<span class="muted">pas encore joué</span>') + '</td></tr>';
    });
    h += '</tbody></table></div>';
    var got = BADGES.filter(function (b) { return badges[b[0]]; }).length;
    h += '<h4>Badges · ' + got + ' sur ' + BADGES.length + '</h4><ul class="badges">';
    BADGES.forEach(function (b) { var on = badges[b[0]]; h += '<li class="' + (on ? '' : 'off') + '">' + b[1] + (on ? ' <span class="muted">· ' + esc(day(String(on))) + '</span>' : '') + '</li>'; });
    h += '</ul>';
    h += '<h4>Révisions</h4><div class="tiles">' +
      '<div class="tile"><b>' + fmt(Array.isArray(d.misses) ? d.misses.length : 0) + '</b><span>questions ratées en attente de Revanche</span></div>' +
      '<div class="tile"><b>' + fmt(d.revOK) + '</b><span>erreurs corrigées en Revanche</span></div></div>';
    return h;
  }
  /* Soldats multiplicateurs : l'état du jeu (repris de portail/jeux/soldats/index.html) contient
   * won, lost, answers, coins, name (pseudo), done, bossDone, prog (par difficulté : { unlocked, best:
   * { niveau: étoiles } }), stats (par multiplication « axb » : { ok, ko }) et run (séries en cours). */
  var S_DIFF = [['Facile', 3], ['Moyen', 4], ['Difficile', 5], ['Expert', 6], ['Légende', 7], ['Secret', 1]];
  function sNeed(k) { var p = k.split('x').map(Number), a = p[0], b = p[1]; return a > 12 && b > 12 ? 5 : [1, 2, 3, 5, 10].some(function (v) { return v === a || v === b; }) ? 2 : a >= 7 && b >= 7 ? 4 : 3; }
  function sStars(d) { var t = 0, prog = obj(d.prog), i, k, best; for (i in prog) { best = obj(obj(prog[i]).best); for (k in best) t += num(best[k]); } return t; }
  function soldatsHtml(p) {
    var d = obj(p.data), prog = obj(d.prog), stats = obj(d.stats), run = obj(d.run), agg = {}, k, keys, ok = 0, ko = 0;
    for (k in stats) { // on réunit « 7x8 » et « 8x7 »
      var ab = k.split('x').map(Number), v = obj(stats[k]); if (!(ab[0] >= 2 && ab[1] >= 2)) continue;
      var n = Math.min(ab[0], ab[1]) + 'x' + Math.max(ab[0], ab[1]); agg[n] = agg[n] || { ok: 0, ko: 0 }; agg[n].ok += num(v.ok); agg[n].ko += num(v.ko);
    }
    keys = Object.keys(agg); keys.forEach(function (x) { ok += agg[x].ok; ko += agg[x].ko; });
    var mast = Object.keys(run).filter(function (x) { return /^\d+x\d+$/.test(x) && num(run[x]) >= sNeed(x); }).length;
    var pseudo = typeof d.name === 'string' && d.name.trim() ? d.name.trim().slice(0, 20) : '';
    var h = '<p class="muted">Dossier ouvert le ' + esc(date(p.createdAt)) + ' · dernière activité le ' + esc(date(p.updatedAt, true)) + (pseudo ? ' · pseudo dans le jeu : <b>' + esc(pseudo) + '</b>' : '') + '</p>';
    h += '<h4>Vue d\'ensemble</h4><div class="tiles">' +
      '<div class="tile"><b>' + fmt(d.won) + '</b><span>' + (num(d.won) > 1 ? 'batailles gagnées' : 'bataille gagnée') + '</span></div>' +
      '<div class="tile"><b>' + fmt(d.lost) + '</b><span>' + (num(d.lost) > 1 ? 'batailles perdues' : 'bataille perdue') + '</span></div>' +
      '<div class="tile"><b>' + fmt(d.answers) + '</b><span>' + (num(d.answers) > 1 ? 'bonnes réponses' : 'bonne réponse') + ' en bataille</span></div>' +
      '<div class="tile"><b>' + fmt(sStars(d)) + '</b><span>' + (sStars(d) > 1 ? 'étoiles' : 'étoile') + '</span></div>' +
      '<div class="tile"><b>' + fmt(mast) + '</b><span>' + (mast > 1 ? 'multiplications maîtrisées' : 'multiplication maîtrisée') + '</span></div>' +
      '<div class="tile"><b>' + fmt(d.coins) + '</b><span>' + (num(d.coins) > 1 ? 'pièces' : 'pièce') + '</span></div></div>';
    h += '<p class="hint">' + (d.done === true ? 'Jeu terminé : la difficulté Légende est réussie.' : 'Jeu pas encore terminé.') + (d.bossDone === true ? ' Boss final vaincu.' : '') + '</p>';
    h += '<h4>Difficultés</h4><div class="tablewrap"><table><thead><tr><th>Difficulté</th><th>État</th><th class="n">Niveaux réussis</th><th class="n">Étoiles</th></tr></thead><tbody>';
    S_DIFF.forEach(function (x, i) {
      var pr = obj(prog[i]), best = obj(pr.best), wins = 0, st = 0, l;
      for (l in best) if (+l <= x[1]) { wins++; st += num(best[l]); }
      h += '<tr><td>' + x[0] + '</td><td>' + (wins >= x[1] ? '<span class="ok">Réussie</span>' : (wins || num(pr.unlocked) > 1 || prog[i]) ? 'Commencée' : '<span class="muted">pas commencée</span>') + '</td><td class="n">' + wins + ' / ' + x[1] + '</td><td class="n">' + st + ' / ' + 3 * x[1] + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<h4>Multiplications · ' + (ok + ko ? Math.round(ok / (ok + ko) * 100) + ' % de réussite sur ' + pl(ok + ko, 'réponse', 'réponses') : 'pas encore de réponse') + '</h4>';
    var weak = keys.filter(function (x) { return agg[x].ko > 0; }).sort(function (a, b) { return agg[b].ko - agg[a].ko || agg[a].ok - agg[b].ok; }).slice(0, 10);
    if (weak.length) {
      h += '<div class="tablewrap"><table><thead><tr><th>Les plus souvent ratées</th><th class="n">Erreurs</th><th class="n">Bonnes réponses</th><th>Réussite</th><th>État</th></tr></thead><tbody>';
      weak.forEach(function (x) {
        var a = agg[x], rate = Math.round(a.ok / (a.ok + a.ko) * 100);
        h += '<tr><td>' + esc(x.replace('x', ' × ')) + '</td><td class="n">' + fmt(a.ko) + '</td><td class="n">' + fmt(a.ok) + '</td><td><span class="bar"><i style="width:' + rate + '%"></i></span>' + rate + ' %</td><td>' + (num(run[x]) >= sNeed(x) ? '<span class="ok">Maîtrisée</span>' : '<span class="muted">à retravailler</span>') + '</td></tr>';
      });
      h += '</tbody></table></div>';
    } else h += '<p class="muted">' + (ok ? 'Aucune erreur enregistrée.' : 'Aucune multiplication jouée.') + '</p>';
    return h;
  }
  // Le dossier réunit toutes les matières et toutes les classes ; la matière et la classe d'où l'on vient
  // sont affichées en premier. from : la classe d'où l'on vient, ou null depuis la vue d'ensemble.
  function loadPlayer(id, from) {
    var mine = ++seq, back = '<p><a class="back" href="' + (from ? '#classe=' + from.id : '#ensemble') + '">← ' + (from ? 'Retour à la liste : ' + esc(from.titre) : 'Retour à la vue d\'ensemble') + '</a></p>';
    view.innerHTML = '<p class="muted">Chargement du dossier…</p>';
    var mats = from ? [from.matiere].concat(MATIERES.filter(function (m) { return m !== from.matiere; })) : MATIERES, order = [];
    mats.forEach(function (m) { (from && m === from.matiere ? [from].concat(m.classes.filter(function (c) { return c !== from; })) : m.classes).forEach(function (c) { order.push(c); }); });
    Promise.all(order.map(function (c) { return api('joueurs/' + encodeURIComponent(id) + '?game=' + c.game); })).then(function (all) {
      if (mine !== seq) return;
      var found = all.filter(function (res) { return res.status === 200; }), k;
      for (k = 0; k < all.length; k++) if (all[k].status !== 200 && all[k].status !== 404) { refused(all[k]); return; }
      if (!found.length) { view.innerHTML = back + '<div class="msg">Ce dossier n\'existe pas ou n\'existe plus.</div>'; return; }
      var u = obj(found[0].body.user);
      var h = back + '<div class="id"><h2>' + esc(fullName(u)) + '</h2><div>' + esc(u.email) + '</div>' +
        '<div class="muted">Compte getRIDA créé le ' + esc(date(u.createdAt)) + '</div></div>';
      // en un coup d'œil : une ligne par classe
      h += '<h4>En un coup d\'œil</h4><div class="tablewrap"><table id="resume"><thead><tr><th>Jeu ou matière</th><th>Classe</th><th>Rang</th><th class="n">XP</th><th class="n">Étoiles</th><th class="n">Médailles</th><th class="n">Parties</th><th>Dernière activité</th></tr></thead><tbody>';
      order.forEach(function (c, n) {
        if (all[n].status !== 200) { h += '<tr><td>' + esc(c.matiere.nom) + '</td><td>' + esc(c.nom) + '</td><td class="muted" colspan="6">pas de dossier</td></tr>'; return; }
        var p = obj(all[n].body.progress), d = obj(p.data), st = obj(d.stars), md = obj(d.medals), xp = num(d.xp), r = rank(xp), ts = 0, tm = 0, l;
        if (c.type === 'soldats') {
          h += '<tr><td>' + esc(c.matiere.nom) + '</td><td><button type="button" class="jump" data-sec="sec-' + c.id + '">' + esc(c.nom) + '</button></td><td colspan="2">' + pl(num(d.won), 'victoire', 'victoires') + ' · ' + pl(num(d.lost), 'défaite', 'défaites') +
            '</td><td class="n">' + fmt(sStars(d)) + '</td><td class="n muted">—</td><td class="n">' + fmt(num(d.won) + num(d.lost)) + '</td><td>' + esc(shortDate(p.updatedAt)) + '</td></tr>';
          return;
        }
        for (l = 1; l <= 10; l++) { ts += Math.max(0, Math.min(3, num(st[l]))); if (md[l]) tm++; }
        h += '<tr><td>' + esc(c.matiere.nom) + '</td><td><button type="button" class="jump" data-sec="sec-' + c.id + '">' + esc(c.nom) + '</button></td><td>' + (r + 1) + ' · ' + esc(rankName(c, r)) + '</td><td class="n">' + fmt(xp) +
          '</td><td class="n">' + ts + ' / 30</td><td class="n">' + tm + ' / 10</td><td class="n">' + fmt(d.games) + '</td><td>' + esc(shortDate(p.updatedAt)) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      mats.forEach(function (m) {
        h += '<section class="matiere"><h2 class="mtitle">' + esc(m.nom) + '</h2>';
        order.forEach(function (c, n) {
          if (c.matiere !== m) return;
          h += '<section class="classe" id="sec-' + c.id + '"><h3 class="ctitle">' + esc(c.nom) + '</h3>' + (c.note ? '<p class="hint">' + esc(c.note) + '</p>' : '') +
            (all[n].status !== 200 ? '<p class="muted">Pas de dossier ici.</p>' : c.type === 'soldats' ? soldatsHtml(obj(all[n].body.progress)) : classeHtml(c, obj(all[n].body.progress))) + '</section>';
        });
        h += '</section>';
      });
      view.innerHTML = h; window.scrollTo(0, 0);
    }).catch(failed);
  }

  function route() {
    var m = /^#joueur=([^&]+)(?:&classe=([a-z-]+))?$/.exec(location.hash), c = /^#classe=([a-z-]+)$/.exec(location.hash);
    if (m) { cls = classe(m[2]); loadPlayer(decodeURIComponent(m[1]), cls); return; }
    cls = c ? classe(c[1]) : null;
    shell(); load();
  }
  window.addEventListener('hashchange', function () { if (JC.state === 'user') route(); });
  JC.init({ page: 'sans-faute-admin', onState: function (s) { if (s === 'user') route(); } });
})();
