/* Sans faute : pages de choix, de la matière (getrida.com/jeux/sans-faute/), puis de la classe
 * (…/maths/, …/physique-chimie/), puis, en mathématiques de Seconde, entre le QCM et les problèmes
 * (…/maths/seconde/).
 * Chaque classe est un jeu à part entière, avec sa propre progression : la page lit celle de la
 * personne connectée et l'affiche dans chaque élément [data-jeu]. Elle ne modifie rien.
 * Hors de getrida.com (aperçu, essais), elle lit la progression gardée dans le navigateur.
 *
 * Dans la page : <body data-page="…"> (identifiant de la page, voir src/lib/jeux.ts),
 *   <p class="etat" data-jeu="sans-faute"></p>                      la progression de ce jeu ;
 *   <p class="etat" data-jeu="sans-faute" data-nom="Seconde"></p>   la même, précédée du nom de la classe ;
 *   <a data-jouer="Seconde">Jouer en Seconde</a>                    devient « Continuer en Seconde » ;
 *   <a data-jouer="QCM" data-debut="Jouer au QCM" data-suite="Continuer le QCM">   pour choisir les deux libellés.
 */
(function () {
  'use strict';
  // Par jeu (identifiant côté compte getRIDA) : cle, la copie locale tenue par compte.js ; rangs, ses noms
  // de rangs s'ils ne sont pas ceux des mathématiques. Repris de game.js et des fichiers de chaque classe.
  var JEUX = {
    'sans-faute': { cle: 'sansfaute.v1' },
    'sans-faute-1re': { cle: 'sansfaute.1re.v1' },
    'sans-faute-pc2': { cle: 'sansfaute.pc2.v1', rangs: ['Apprenti', 'Observateur', 'Expérimentateur', 'Laborantin', 'Technicien', 'Chercheur', 'Virtuose', 'Maître', 'Grand maître', 'Légende'] }
  };
  var SEUILS = [0, 3000, 8000, 16000, 28000, 45000, 70000, 100000, 150000, 220000];
  var RANGS = ['Apprenti', 'Calculateur', 'Stratège', 'Géomètre', 'Algébriste', 'Analyste', 'Virtuose', 'Maître', 'Grand maître', 'Légende'];
  var JC = window.JeuxCompte && window.JeuxCompte.active ? window.JeuxCompte : null;
  var lignes = [].slice.call(document.querySelectorAll('[data-jeu]')).filter(function (el) { return JEUX[el.getAttribute('data-jeu')]; });

  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function pl(n, one, many) { return n + ' ' + (n > 1 ? many : one); }

  // data : la progression (objet), null s'il n'y en a pas, undefined si on n'a pas pu la lire.
  function show(el, data) {
    var jeu = JEUX[el.getAttribute('data-jeu')], nom = el.getAttribute('data-nom'), texte, commence = false;
    if (data === undefined) texte = 'Progression indisponible pour le moment.';
    else {
      var d = obj(data), runs = obj(d.runs), stars = obj(d.stars), medals = obj(d.medals), xp = num(d.xp), r = 0, st = 0, md = 0, run = 0, l, k;
      for (k = 0; k < SEUILS.length; k++) if (xp >= SEUILS[k]) r = k;
      for (l = 1; l <= 10; l++) { st += Math.max(0, Math.min(3, num(stars[l]))); if (medals[l]) md++; if (!run && runs[l] && num(runs[l].i) >= 1) run = l; }
      commence = !!(num(d.games) || run);
      texte = commence
        ? 'Rang ' + (r + 1) + ' sur 10, ' + (jeu.rangs || RANGS)[r] + ' · ' + pl(st, 'étoile', 'étoiles') + ' sur 30 · ' + pl(md, 'médaille', 'médailles') + ' sur 10' + (run ? ' · partie en cours au niveau ' + run : '')
        : 'Pas encore commencé.';
    }
    el.textContent = nom ? nom + ' : ' + texte.charAt(0).toLowerCase() + texte.slice(1) : texte;
    var btn = el.parentNode && el.parentNode.querySelector('[data-jouer]');
    if (btn && data !== undefined) btn.textContent = commence ? (btn.getAttribute('data-suite') || 'Continuer en ' + btn.getAttribute('data-jouer')) : (btn.getAttribute('data-debut') || 'Jouer en ' + btn.getAttribute('data-jouer'));
  }
  function local(cle) { try { var o = JSON.parse(localStorage.getItem(cle)); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
  function load() {
    lignes.forEach(function (el) {
      fetch(JC.api + '/api/jeux/progress?game=' + encodeURIComponent(el.getAttribute('data-jeu')), { credentials: 'include', headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (j) { show(el, j && j.data && typeof j.data === 'object' ? j.data : null); })
        .catch(function () { show(el, undefined); });
    });
  }
  if (JC) JC.init({ page: document.body.getAttribute('data-page') || 'sans-faute-matieres', onState: function (s) { if (s === 'user') load(); } });
  else lignes.forEach(function (el) { show(el, local(JEUX[el.getAttribute('data-jeu')].cle)); });
})();
