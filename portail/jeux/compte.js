/* Compte getRIDA pour les jeux du portail (getrida.com/jeux/…).
 *
 * Chargé dans le <head> de la page des jeux et de chaque jeu, AVANT le jeu.
 *
 * 1. Connexion obligatoire : tant que la personne n'est pas connectée à son compte
 *    getRIDA, la page reste masquée derrière un écran « Se connecter ».
 *    C'est une porte au niveau de la page : les fichiers du jeu restent des
 *    fichiers publics du portail.
 *
 * 2. Résultats en base : le jeu continue de lire et d'écrire sa clé localStorage,
 *    comme avant. Ce script en fait la copie de travail du compte connecté :
 *      - à la connexion, si le compte a déjà des résultats en base, ils remplacent
 *        ce qui se trouve dans le navigateur (les résultats locaux sont supprimés) ;
 *      - si le compte n'a rien en base et que le navigateur contient des résultats
 *        d'avant les comptes, ils sont envoyés en base : ils deviennent ceux du compte ;
 *      - ensuite, chaque écriture du jeu part en base ;
 *      - à la déconnexion, la copie du navigateur est effacée.
 *    Une étiquette (clé « <clé du jeu>.compte ») retient à quel compte appartient
 *    la copie, la version lue en base et s'il reste des écritures à envoyer :
 *    la copie d'un compte n'est jamais reprise par un autre.
 *
 * Utilisation :
 *   <script src="/jeux/compte.js"></script>
 *   <nav data-jc-fil></nav>      (facultatif : le fil d'Ariane de la page y est écrit, d'après « page »)
 *   <script>JeuxCompte.init({ page: 'soldats', key: 'soldats-mult-v1' })</script>
 * Options : page (retour après connexion : accueil, soldats, sans-faute-matieres pour le choix de la
 *   matière, sans-faute-maths et sans-faute-pc pour le choix de la classe, sans-faute-2de pour le choix
 *   entre QCM et problèmes en maths de Seconde, sans-faute pour ce QCM, sans-faute-2de-pb pour ces
 *   problèmes, sans-faute-1re pour les maths de Première, sans-faute-pc2 pour la physique-chimie de
 *   Seconde, sans-faute-admin ; voir src/lib/jeux.ts),
 *   game (jeu dont on lit et écrit la progression ; par défaut, le même identifiant que page),
 *   key (clé localStorage du jeu ; absente sur la page d'accueil),
 *   merge(local, base) (réunit deux progressions quand deux appareils jouent en
 *   même temps ; sans elle, la base l'emporte et la page se recharge),
 *   onReplace(data) (le jeu remplace son état en mémoire ; sans elle, rechargement),
 *   isEmpty(data) (vrai si cette progression ne contient encore aucun résultat),
 *   onState(state) (check, guest, user, error).
 *
 * Hors des domaines getRIDA (aperçu, essais en local) : rien de tout cela, le jeu
 * enregistre dans le navigateur.
 */
(function () {
  'use strict';
  var host = location.hostname, api = null;
  if (host === 'getrida.com' || host === 'www.getrida.com') api = 'https://project.getrida.com';
  else if (host === 'project.getrida.com' || host === 'staging.getrida.com') api = '';

  var JC = window.JeuxCompte = { active: api !== null, api: api, state: api === null ? 'off' : 'check', user: null };
  if (api === null) {
    JC.init = function () {};
    JC.accountHtml = function () { return '<span>Progression enregistrée dans ce navigateur, sur cet appareil.</span>'; };
    return;
  }

  // Clés des jeux connus : toutes les copies sont effacées à la déconnexion.
  var KEYS = ['sansfaute.v1', 'sansfaute.1re.v1', 'sansfaute.pc2.v1', 'soldats-mult-v1'];
  var cfg = null, timer = 0, busy = false, again = false, conflicts = 0, reloading = false, leaving = false, gate = null;
  var root = document.documentElement;
  var LS = null; try { LS = window.localStorage; } catch (e) {}
  var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;

  function lsGet(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { rawSet.call(LS, k, v); } catch (e) {} }
  function lsDel(k) { try { rawRemove.call(LS, k); } catch (e) {} }
  function parse(s) { try { var o = JSON.parse(s); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (e) { return null; } }
  function stable(o) {
    if (o === null || typeof o !== 'object') return JSON.stringify(o === undefined ? null : o);
    if (Array.isArray(o)) return '[' + o.map(stable).join(',') + ']';
    return '{' + Object.keys(o).sort().map(function (k) { return JSON.stringify(k) + ':' + stable(o[k]); }).join(',') + '}';
  }
  // Pour comparer deux progressions : l'ordre des clés ne compte pas, et « rien » vaut « vide ».
  function same(a, b) { function n(o) { return o && typeof o === 'object' && Object.keys(o).length ? stable(o) : '{}'; } return n(a) === n(b); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tag() { return cfg && cfg.key ? parse(lsGet(cfg.key + '.compte')) : null; }
  function setTag(t) { lsSet(cfg.key + '.compte', JSON.stringify(t)); }
  function uid() { return (JC.user && JC.user.id) || ''; }

  // Le jeu écrit sa clé : on note qu'il reste quelque chose à envoyer, puis on envoie.
  function touched() {
    var t = tag();
    if (!t) return; // pas encore rattaché à un compte : rien à envoyer
    if (!t.d) { t.d = 1; setTag(t); }
    if (JC.state === 'user') schedule();
  }
  Storage.prototype.setItem = function (k) { rawSet.apply(this, arguments); if (cfg && cfg.key && this === LS && k === cfg.key) touched(); };
  Storage.prototype.removeItem = function (k) { rawRemove.apply(this, arguments); if (cfg && cfg.key && this === LS && k === cfg.key) { touched(); if (JC.state === 'user') send(true); } };

  /* ---------- fil d'Ariane ---------- */
  // Le chemin de chaque page depuis la page des jeux : [libellé, adresse] ; le dernier est la page
  // elle-même, sans lien. La page des jeux n'a pas de fil ; aucune page ne mène à l'administration.
  // Sans faute est rangé par matière, puis par classe ; en maths de Seconde, on choisit ensuite
  // entre le QCM et les problèmes.
  var JEUX = ['Jeux', '/jeux/'], SF = ['Sans faute', '/jeux/sans-faute/'];
  var MATHS = ['Mathématiques', '/jeux/sans-faute/maths/'], PC = ['Physique-chimie', '/jeux/sans-faute/physique-chimie/'];
  var M2 = ['Seconde', '/jeux/sans-faute/maths/seconde/'];
  var FIL = {
    soldats: [JEUX, ['Soldats multiplicateurs']],
    'sans-faute-matieres': [JEUX, ['Sans faute']],
    'sans-faute-classes': [JEUX, ['Sans faute']], // ancien identifiant de la même page
    'sans-faute-maths': [JEUX, SF, ['Mathématiques']],
    'sans-faute-pc': [JEUX, SF, ['Physique-chimie']],
    'sans-faute-2de': [JEUX, SF, MATHS, ['Seconde']],
    'sans-faute': [JEUX, SF, MATHS, M2, ['QCM']],
    'sans-faute-2de-pb': [JEUX, SF, MATHS, M2, ['Problèmes']],
    'sans-faute-1re': [JEUX, SF, MATHS, ['Première']],
    'sans-faute-pc2': [JEUX, SF, PC, ['Seconde']],
    'sans-faute-admin': [JEUX, ['Administration']] // elle couvre tous les jeux
  };
  function filHtml() {
    var path = cfg && FIL[cfg.page];
    if (!path) return '';
    return '<ol>' + path.map(function (p, i) {
      return i < path.length - 1 ? '<li><a href="' + esc(p[1]) + '">' + esc(p[0]) + '</a></li>' : '<li aria-current="page">' + esc(p[0]) + '</li>';
    }).join('') + '</ol>';
  }

  /* ---------- écran de connexion ---------- */
  var css = document.createElement('style');
  css.textContent =
    'html.jc-lock{overflow:hidden!important}' +
    'html.jc-lock body>*:not(#jc-gate){visibility:hidden!important}' +
    '#jc-gate{display:none}' +
    'html.jc-lock #jc-gate{display:flex;position:fixed;inset:0;z-index:2147483647;align-items:center;justify-content:center;padding:24px;background:#f4f4f5;color:#18181b;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;visibility:visible}' +
    '#jc-gate .jc-card{width:100%;max-width:420px;background:#fff;border:1px solid #e4e4e7;border-radius:16px;padding:28px 24px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.08)}' +
    '#jc-gate h2{margin:0 0 8px;font:700 1.3rem/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#18181b;letter-spacing:0;text-shadow:none}' +
    '#jc-gate p{margin:0 0 18px;color:#52525b}' +
    '#jc-gate .jc-btn{display:inline-block;padding:11px 22px;border:0;border-radius:10px;background:#4f46e5;color:#fff;font:600 1rem/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-decoration:none;cursor:pointer}' +
    '#jc-gate .jc-btn:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}' +
    '#jc-gate small{display:block;margin-top:14px;color:#71717a;font-size:.85rem}' +
    '[data-jc-fil]:empty{display:none}' +
    '[data-jc-fil] ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 8px;font-size:.9rem;line-height:1.5}' +
    '[data-jc-fil] li{margin:0;padding:0}' +
    '[data-jc-fil] li+li::before{content:"\\203A";margin-right:8px;opacity:.55}' +
    '[data-jc-fil] a{color:inherit;text-decoration:underline;text-underline-offset:3px}' +
    '[data-jc-fil] [aria-current]{font-weight:600}' +
    '@media (prefers-color-scheme:dark){html.jc-lock #jc-gate{background:#09090b}#jc-gate .jc-card{background:#18181b;border-color:#27272a}#jc-gate h2{color:#f4f4f5}#jc-gate p{color:#a1a1aa}#jc-gate small{color:#a1a1aa}}';
  (document.head || root).appendChild(css);
  root.classList.add('jc-lock');

  function gateHtml() {
    if (JC.state === 'guest') {
      return '<h2>Connecte-toi pour jouer</h2><p>Les jeux getRIDA se jouent avec un compte : ta progression est enregistrée et te suit sur tous tes appareils.</p>' +
        '<a class="jc-btn" href="' + esc(JC.loginUrl()) + '">Se connecter</a><small>Pas encore de compte ? Tu pourras en créer un sur la page suivante.</small>';
    }
    if (JC.state === 'error') {
      return '<h2>Connexion impossible à vérifier</h2><p>Le service des comptes ne répond pas pour le moment. Vérifie ta connexion à Internet, puis réessaie.</p>' +
        '<button class="jc-btn" type="button" data-jc-retry>Réessayer</button>';
    }
    return '<p style="margin:0">Vérification de la connexion…</p>';
  }
  function render() {
    if (JC.state === 'user' && !reloading) root.classList.remove('jc-lock'); else root.classList.add('jc-lock');
    if (document.body) {
      if (!gate) { gate = document.createElement('div'); gate.id = 'jc-gate'; gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-label', 'Connexion au compte getRIDA'); gate.innerHTML = '<div class="jc-card"></div>'; document.body.appendChild(gate); }
      gate.firstChild.innerHTML = gateHtml();
    }
    var slots = document.querySelectorAll('[data-jc-compte]');
    for (var i = 0; i < slots.length; i++) slots[i].innerHTML = JC.accountHtml();
    var fils = document.querySelectorAll('[data-jc-fil]'), fil = filHtml();
    for (i = 0; i < fils.length; i++) if (fils[i].innerHTML !== fil) { fils[i].innerHTML = fil; fils[i].setAttribute('aria-label', 'Fil d\'Ariane'); }
  }
  function setState(s) {
    JC.state = s; render();
    if (cfg && cfg.onState) { try { cfg.onState(s); } catch (e) {} }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();

  // Tant que la page est verrouillée, le clavier ne doit pas atteindre le jeu.
  ['keydown', 'keyup', 'keypress'].forEach(function (type) {
    window.addEventListener(type, function (e) {
      if (root.classList.contains('jc-lock') && !(gate && gate.contains(e.target))) e.stopImmediatePropagation();
    }, true);
  });
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('[data-jc-retry]')) { check(); return; }
    if (t.closest('[data-jc-logout]')) { // on part : dernière écriture, puis plus rien dans le navigateur
      send(true); leaving = true;
      KEYS.forEach(function (k) { lsDel(k); lsDel(k + '.compte'); });
    }
  });

  /* ---------- lecture du compte et règles de reprise ---------- */
  function url() { return api + (cfg.key ? '/api/jeux/progress?game=' + encodeURIComponent(cfg.game) : '/api/jeux/session'); }
  function refresh(data) {
    if (cfg.onReplace) { try { cfg.onReplace(data); } catch (e) {} return; }
    reloading = true; location.reload();
  }
  // La base fait foi : son contenu remplace la copie du navigateur.
  function replaceLocal(data, version) {
    var before = parse(lsGet(cfg.key));
    if (data === null) lsDel(cfg.key); else lsSet(cfg.key, JSON.stringify(data));
    setTag({ u: uid(), b: version || null, d: 0 });
    if (!same(data, before)) refresh(data);
  }
  function reconcile(j) {
    var me = uid(), t = tag(), local = parse(lsGet(cfg.key)), base = j.data && typeof j.data === 'object' ? j.data : null;
    if (t && t.u !== me) { // copie d'un autre compte restée là : elle n'est pas à cette personne
      lsDel(cfg.key); lsDel(cfg.key + '.compte');
      if (local) { local = null; if (!base) { setTag({ u: me, b: null, d: 0 }); refresh(null); return; } }
      t = null;
    }
    // Un dossier ouvert mais vide (compte connecté sans avoir encore joué) ne compte pas comme des résultats.
    var empty = function (d) { return !d || !!(cfg.isEmpty && cfg.isEmpty(d)); };
    if (!empty(base)) {
      if (t && t.d) schedule(); // écritures de ce compte pas encore envoyées : on les envoie (conflit géré à l'envoi)
      else replaceLocal(base, j.updatedAt); // le compte a déjà des résultats : ceux du navigateur sont supprimés
    } else if (!empty(local)) {
      setTag({ u: me, b: j.updatedAt || null, d: 1 }); send(); // rien en base : les résultats du navigateur deviennent ceux du compte
    } else if (base) {
      replaceLocal(base, j.updatedAt);
    } else {
      setTag({ u: me, b: null, d: 0 });
    }
  }
  function check() {
    setState('check');
    fetch(url(), { credentials: 'include', headers: { Accept: 'application/json' } }).then(function (r) {
      if (r.status === 401) { setState('guest'); return null; }
      if (!r.ok) throw new Error('http');
      return r.json().then(function (j) {
        JC.user = j.user || {}; JC.state = 'user';
        if (cfg.key) reconcile(j);
        setState('user');
      });
    }).catch(function () { setState('error'); });
  }

  /* ---------- envoi en base ---------- */
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { send(); }, 800); }
  function send(keepalive) {
    if (!cfg || !cfg.key || JC.state !== 'user') return;
    var t = tag(); if (!t || !t.d) return;
    if (busy) { again = true; return; }
    busy = true; clearTimeout(timer);
    var sent = lsGet(cfg.key), retry = false;
    fetch(url(), { method: 'PUT', credentials: 'include', keepalive: !!keepalive, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ data: parse(sent) || {}, base: t.b || null }) }).then(function (r) {
      if (leaving) return null;
      if (r.status === 401) { setState('guest'); return null; } // session terminée : on redemande la connexion
      if (r.status === 409) return r.json().then(conflict);
      if (!r.ok) { retry = true; return null; }
      return r.json().then(function (j) {
        var now = tag() || { u: uid() }; conflicts = 0;
        now.b = j.updatedAt || now.b || null;
        if (lsGet(cfg.key) === sent) now.d = 0; else again = true;
        setTag(now);
      });
    }).catch(function () { retry = true; }).then(function () {
      busy = false; if (leaving) return;
      if (again) { again = false; schedule(); }
      else if (retry) { clearTimeout(timer); timer = setTimeout(function () { send(); }, 15000); }
    });
  }
  // Un autre appareil a écrit entre-temps.
  function conflict(j) {
    var base = j && j.data && typeof j.data === 'object' ? j.data : null;
    if (++conflicts > 3) return;
    if (!base) { var t = tag(); if (t) { t.b = null; setTag(t); } again = true; return; }
    if (cfg.merge) {
      var merged = cfg.merge(parse(lsGet(cfg.key)) || {}, base);
      lsSet(cfg.key, JSON.stringify(merged)); setTag({ u: uid(), b: j.updatedAt || null, d: 1 });
      if (cfg.onReplace) { try { cfg.onReplace(merged); } catch (e) {} }
      again = true;
    } else {
      replaceLocal(base, j.updatedAt);
    }
  }
  window.addEventListener('pagehide', function () { send(true); });

  /* ---------- interface publique ---------- */
  JC.loginUrl = function () { return api + '/jeux/connexion?jeu=' + encodeURIComponent((cfg && cfg.page) || 'accueil'); };
  JC.logoutUrl = function () { return api + '/jeux/deconnexion?jeu=' + encodeURIComponent((cfg && cfg.page) || 'accueil'); };
  JC.accountHtml = function () {
    if (JC.state !== 'user') return '';
    var name = JC.user && JC.user.firstName ? ' : <b>' + esc(JC.user.firstName) + '</b>' : '';
    // Le lien vers l'administration n'est montré qu'à qui y a droit : c'est le serveur qui le dit (user.admin),
    // et c'est encore lui qui vérifie l'accès à chaque lecture de l'administration.
    return '<span>Connecté' + name + '. ' + (cfg && cfg.key ? 'Ta progression est enregistrée dans ton compte getRIDA.' : 'Ta progression dans les jeux est enregistrée dans ton compte getRIDA.') + '</span> ' +
      '<a class="link" data-jc-logout href="' + esc(JC.logoutUrl()) + '">Se déconnecter</a>' +
      (JC.user && JC.user.admin === true ? ' · <a class="link" data-jc-admin href="/jeux/sans-faute/admin/">Administration</a>' : '');
  };
  JC.init = function (options) {
    if (cfg) return;
    cfg = options || {}; cfg.page = cfg.page || 'accueil'; cfg.game = cfg.game || cfg.page;
    check();
  };
})();
