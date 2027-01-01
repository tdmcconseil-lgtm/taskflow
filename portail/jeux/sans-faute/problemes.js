/* Sans faute : page « Problèmes » d'une classe (par exemple getrida.com/jeux/sans-faute/maths/seconde/problemes/).
 * Affiche la liste des problèmes, puis, pour celui qu'on ouvre, son énoncé et ses rappels de cours.
 * Les sujets viennent du fichier sujets.js de la classe (window.SUJETS), qui ne contient aucune solution.
 * Rien n'est enregistré : un problème se fait au brouillon. L'adresse retient le problème ouvert (#identifiant).
 */
(function () {
  'use strict';
  var SUJETS = Array.isArray(window.SUJETS) ? window.SUJETS : [];
  var app = document.getElementById('app');
  var JC = window.JeuxCompte && window.JeuxCompte.active ? window.JeuxCompte : null;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // Texte avec formules entre dollars et code entre accents graves.
  function tex(s) {
    return String(s).split('$').map(function (p, i) {
      if (i % 2 === 0) return esc(p).replace(/`([^`]+)`/g, '<code>$1</code>');
      try { return window.katex ? window.katex.renderToString(p, { throwOnError: false }) : '<span class="rawmath">' + esc(p) + '</span>'; } catch (e) { return esc(p); }
    }).join('');
  }
  function bloc(b) {
    if (b.h) return '<h3>' + tex(b.h) + '</h3>';
    if (b.p) return '<p>' + tex(b.p) + '</p>';
    if (b.code) return '<pre class="code">' + esc(b.code) + '</pre>';
    if (b.table) return '<div class="pb-tw"><table class="pb-table"><tbody>' + b.table.map(function (r, i) {
      return '<tr>' + r.map(function (c, j) { return (i === 0 || j === 0 ? '<th scope="' + (i === 0 ? 'col' : 'row') + '">' : '<td>') + tex(c) + (i === 0 || j === 0 ? '</th>' : '</td>'); }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    if (b.q) return '<ol class="pb-q">' + b.q.map(function (q) {
      return '<li><span>' + tex(q[0]) + '</span>' + (q[1].length ? '<ol type="a">' + q[1].map(function (x) { return '<li><span>' + tex(x) + '</span></li>'; }).join('') + '</ol>' : '') + '</li>';
    }).join('') + '</ol>';
    return '';
  }
  function compte() { return '<footer class="foot pb-foot"><div class="account" data-jc-compte>' + (JC ? JC.accountHtml() : '<span>Aperçu : hors de getrida.com, aucune connexion n\'est demandée.</span>') + '</div></footer>'; }

  function liste() {
    document.title = 'Sans faute, problèmes';
    app.innerHTML = '<p class="goal">' + SUJETS.length + ' problèmes à chercher au brouillon, sur les cinq grandes parties du programme. Chacun vient avec ses rappels de cours.</p>' +
      '<div class="classes">' + SUJETS.map(function (s, n) {
        return '<section class="card classe-card"><p class="lbl">Problème ' + (n + 1) + ' · ' + esc(s.partie) + '</p><h2>' + esc(s.titre) + '</h2>' +
          '<p>' + esc(s.notions.charAt(0).toUpperCase() + s.notions.slice(1)) + '.</p><p class="etat court">' + esc(s.duree) + ' · ' + esc(s.materiel) + '</p>' +
          '<a class="btn primary" href="#' + encodeURIComponent(s.id) + '">Ouvrir le problème</a></section>';
      }).join('') + '</div>' + compte();
  }
  function sujet(s, n) {
    document.title = 'Sans faute, problème ' + (n + 1) + ' : ' + s.titre;
    app.innerHTML = '<p class="pb-nav"><a href="#">← Tous les problèmes</a><button class="btn" type="button" data-print>Imprimer</button></p>' +
      '<article class="card pb"><p class="lbl">Problème ' + (n + 1) + ' · ' + esc(s.partie) + '</p><h2>' + esc(s.titre) + '</h2>' +
      '<p class="pb-meta">' + esc(s.duree) + ' · ' + esc(s.materiel) + '</p>' + s.enonce.map(bloc).join('') + '</article>' +
      '<section class="card pb pb-rappels" aria-label="Rappels de cours"><p class="lbl">Pour ce problème</p><h2>Rappels de cours</h2>' +
      s.rappels.map(function (f) { return '<div class="csec"><h3>' + tex(f.t) + '</h3><ul>' + f.l.map(function (l) { return '<li>' + tex(l) + '</li>'; }).join('') + '</ul></div>'; }).join('') +
      '</section>' + (n + 1 < SUJETS.length ? '<p class="pb-nav"><a href="#">← Tous les problèmes</a><a href="#' + encodeURIComponent(SUJETS[n + 1].id) + '">Problème suivant →</a></p>' : '<p class="pb-nav"><a href="#">← Tous les problèmes</a></p>') + compte();
    var p = app.querySelector('[data-print]'); if (p) p.addEventListener('click', function () { window.print(); });
  }
  function route() {
    var id = decodeURIComponent((location.hash || '').slice(1)), n = -1, i;
    for (i = 0; i < SUJETS.length; i++) if (SUJETS[i].id === id) n = i;
    if (n < 0) liste(); else sujet(SUJETS[n], n);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  if (JC) JC.init({ page: document.body.getAttribute('data-page') || 'sans-faute-2de-pb', onState: function () { var c = app.querySelector('[data-jc-compte]'); if (c) c.innerHTML = JC.accountHtml(); } });
  route();
})();
