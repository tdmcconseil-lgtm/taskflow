/* Sans faute : page de choix de la classe (getrida.com/jeux/sans-faute/).
 * Chaque classe est un jeu à part entière, avec sa propre progression : la page lit celle de la
 * personne connectée pour chaque classe et l'affiche sur sa carte. Elle ne modifie rien.
 * Hors de getrida.com (aperçu, essais), elle lit la progression gardée dans le navigateur.
 */
(function () {
  'use strict';
  // jeu : identifiant côté compte getRIDA (voir src/lib/jeux.ts) ; cle : copie locale tenue par compte.js.
  var CLASSES = [{ id: 'seconde', nom: 'Seconde', jeu: 'sans-faute', cle: 'sansfaute.v1' }, { id: 'premiere', nom: 'Première', jeu: 'sans-faute-1re', cle: 'sansfaute.1re.v1' }];
  // Repris de game.js (seuils et noms des rangs).
  var RANKS = [[0, 'Apprenti'], [3000, 'Calculateur'], [8000, 'Stratège'], [16000, 'Géomètre'], [28000, 'Algébriste'], [45000, 'Analyste'], [70000, 'Virtuose'], [100000, 'Maître'], [150000, 'Grand maître'], [220000, 'Légende']];
  var JC = window.JeuxCompte && window.JeuxCompte.active ? window.JeuxCompte : null;

  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function pl(n, one, many) { return n + ' ' + (n > 1 ? many : one); }
  function card(c) { return document.querySelector('[data-classe="' + c.id + '"]'); }

  // data : la progression (objet), null s'il n'y en a pas, undefined si on n'a pas pu la lire.
  function show(c, data) {
    var el = card(c); if (!el) return;
    var etat = el.querySelector('.etat'), btn = el.querySelector('.btn');
    if (data === undefined) { etat.textContent = 'Progression indisponible pour le moment.'; return; }
    var d = obj(data), runs = obj(d.runs), stars = obj(d.stars), medals = obj(d.medals), xp = num(d.xp), r = 0, st = 0, md = 0, run = 0, l, k;
    for (k = 0; k < RANKS.length; k++) if (xp >= RANKS[k][0]) r = k;
    for (l = 1; l <= 10; l++) { st += Math.max(0, Math.min(3, num(stars[l]))); if (medals[l]) md++; if (!run && runs[l] && num(runs[l].i) >= 1) run = l; }
    if (!num(d.games) && !run) { etat.textContent = 'Pas encore commencé.'; btn.textContent = 'Jouer en ' + c.nom; return; }
    etat.textContent = 'Rang ' + (r + 1) + ' sur 10, ' + RANKS[r][1] + ' · ' + pl(st, 'étoile', 'étoiles') + ' sur 30 · ' + pl(md, 'médaille', 'médailles') + ' sur 10' + (run ? ' · partie en cours au niveau ' + run : '');
    btn.textContent = 'Continuer en ' + c.nom;
  }
  function local(c) { try { var o = JSON.parse(localStorage.getItem(c.cle)); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
  function load() {
    CLASSES.forEach(function (c) {
      fetch(JC.api + '/api/jeux/progress?game=' + encodeURIComponent(c.jeu), { credentials: 'include', headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (j) { show(c, j && j.data && typeof j.data === 'object' ? j.data : null); })
        .catch(function () { show(c, undefined); });
    });
  }
  if (JC) JC.init({ page: 'sans-faute-classes', onState: function (s) { if (s === 'user') load(); } });
  else CLASSES.forEach(function (c) { show(c, local(c)); });
})();
