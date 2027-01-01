#!/usr/bin/env python3
"""Fabrique les pages du jeu Sans faute à partir d'un seul gabarit.

Le jeu est rangé par matière, puis par classe :

  Sans faute  >  Mathématiques  >  Seconde, Première
              >  Physique-chimie  >  Seconde

En mathématiques de Seconde, on choisit ensuite entre le QCM et les problèmes :

  Sans faute  >  Mathématiques  >  Seconde  >  QCM, Problèmes

  python3 build.py apercu            -> pages à ouvrir telles quelles (aperçus) : matieres.html, maths.html,
                                        physique-chimie.html, index.html (QCM de maths de Seconde), premiere.html,
                                        pc-seconde.html, seconde.html (QCM ou problèmes), problemes-seconde.html
  python3 build.py portail <dossier> -> pages de getrida.com/jeux/sans-faute/ (connexion obligatoire) :
                                        <dossier>/index.html                          choix de la matière
                                        <dossier>/<matière>/index.html                choix de la classe
                                        <dossier>/<matière>/<classe>/index.html       le jeu
                                      et, pour une classe qui a des problèmes :
                                        <dossier>/<matière>/<classe>/index.html            QCM ou problèmes
                                        <dossier>/<matière>/<classe>/qcm/index.html        le jeu
                                        <dossier>/<matière>/<classe>/problemes/index.html  les problèmes

Les fichiers communs (style.css, questions.js, questions2.js, questions3.js, cours.js, cours2.js, game.js,
choix.js, problemes.js) restent à la racine du jeu ; ceux d'une classe sont dans son dossier. Les sujets des
problèmes (problemes/sujets.js) sont fabriqués par scripts/sans-faute-problemes.py.
"""
import os, sys

VERSION = '12' # à augmenter à chaque livraison : force les navigateurs à recharger les fichiers
COMPTE = '6'   # version de /jeux/compte.js (la même sur toutes les pages des jeux)
SEARCH = ("Sans faute est un jeu de QCM de {matiere} de {niveau}, en français. On joue des parties de quinze questions, une par domaine, "
          "sur dix niveaux de difficulté, on affronte un problème « boss » à la fin de chaque niveau, on gagne ou on perd des points, des étoiles, "
          "des médailles et des badges, et on peut consulter une fiche de cours par domaine. La page ressemble à un cahier à grands carreaux le jour "
          "et à un tableau noir la nuit. Autres noms : quiz de {matiere}, entraînement, révisions de lycée.")

# Une classe = un jeu à part entière, avec sa propre progression (jeu : identifiant côté compte getRIDA,
# voir src/lib/jeux.ts). dossier : son dossier sous celui de la matière ; src : où sont ses fichiers ici.
# problemes : la classe a aussi des problèmes ; sa page d'entrée propose alors le QCM ou les problèmes
# (page : identifiant de cette page d'entrée ; page_pb : celui de la page des problèmes), et le jeu est
# rangé dans un sous-dossier qcm/.
CLASSES = {
    'seconde': dict(matiere='maths', dossier='seconde', src='', apercu='index.html', jeu='sans-faute',
                    nom='Seconde', lbl='Classe de seconde',
                    texte='Calcul, équations, fonctions, géométrie, vecteurs, statistiques, probabilités : quinze domaines.',
                    titre='Sans faute, Seconde', sous='Maths de seconde', niveau='seconde',
                    problemes=True, page='sans-faute-2de', page_pb='sans-faute-2de-pb', apercu_modes='seconde.html', apercu_pb='problemes-seconde.html',
                    communs=['questions.js', 'questions2.js', 'questions3.js', 'cours.js', 'cours2.js'], propres=[]),
    # La Première reprend les outils et les figures (questions.js, questions2.js) et garde les fiches de
    # Seconde comme rappels (cours.js, cours2.js) ; questions3.js ne sert qu'à la Seconde.
    'premiere': dict(matiere='maths', dossier='premiere', src='premiere/', apercu='premiere.html', jeu='sans-faute-1re',
                     nom='Première', lbl='Classe de première, spécialité maths',
                     texte='Suites, second degré, dérivation, exponentielle, trigonométrie, produit scalaire, probabilités conditionnelles : quinze domaines. Les fiches de Seconde restent sous la main, en rappel.',
                     titre='Sans faute, Première spécialité', sous='Maths de première, spécialité', niveau='première (spécialité)',
                     communs=['questions.js', 'questions2.js', 'cours.js', 'cours2.js'],
                     propres=['q1.js', 'q2.js', 'q3.js', 'boss.js', 'cours.js']),
    # La physique-chimie reprend seulement les outils (questions.js, questions2.js).
    'pc-seconde': dict(matiere='physique-chimie', dossier='seconde', src='pc-seconde/', apercu='pc-seconde.html', jeu='sans-faute-pc2',
                       nom='Seconde', lbl='Classe de seconde',
                       texte='Mélanges et solutions, atomes et molécules, transformations de la matière, mouvements et forces, sons, lumière, circuits électriques : quinze domaines. Tout se fait de tête ou au brouillon, sans calculatrice.',
                       titre='Sans faute, physique-chimie de Seconde', sous='Physique-chimie de seconde', niveau='seconde',
                       communs=['questions.js', 'questions2.js'],
                       propres=['q1.js', 'q2.js', 'q3.js', 'boss.js', 'cours.js']),
}
# page : identifiant de la page de choix de la classe (retour après connexion, fil d'Ariane ; voir src/lib/jeux.ts).
MATIERES = {
    'maths': dict(nom='Mathématiques', des='des mathématiques', page='sans-faute-maths', apercu='maths.html',
                  texte='Seconde et Première spécialité.', choisir='Choisir les mathématiques',
                  sous='Des QCM de maths pour le lycée', classes=['seconde', 'premiere']),
    'physique-chimie': dict(nom='Physique-chimie', des='de physique-chimie', page='sans-faute-pc', apercu='physique-chimie.html',
                            texte='Seconde.', choisir='Choisir la physique-chimie',
                            sous='Des QCM de physique-chimie pour le lycée', classes=['pc-seconde']),
}
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Playwrite+FR+Moderne:wght@300;400&display=swap" rel="stylesheet">\n')

def page(cls, portail):
    """La page du jeu pour une classe."""
    c = CLASSES[cls]
    base = ('../../../' if c.get('problemes') else '../../') if portail else ''
    propre = '' if portail else c['src']
    v = '?v=' + VERSION if portail else ''
    matiere = MATIERES[c['matiere']]['nom'].lower()
    head = ''
    if portail:
        head = ('<meta name="robots" content="noindex">\n'
                f'<meta name="description" content="Sans faute : un jeu gratuit de QCM de {matiere} de {c["niveau"]}. Dix niveaux, du plus facile au plus difficile, quinze domaines, un boss par niveau, des points, des étoiles et une fiche de cours par domaine.">\n'
                f'<script src="/jeux/compte.js?v={COMPTE}"></script>\n')
    scripts = [base + f + v for f in c['communs']] + [propre + f + v for f in c['propres']] + [base + 'game.js' + v]
    fil = '    <nav data-jc-fil></nav>\n' if portail else ''  # fil d'Ariane, écrit par /jeux/compte.js
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{c["titre"]}</title>
{head}<meta name="claude:search" content="{SEARCH.format(niveau=c["niveau"], matiere=matiere)}">
{FONTS}<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<link rel="stylesheet" href="{base}style.css{v}">
</head>
<body>
<div class="sheet">
  <header class="mast">
{fil}    <h1>Sans faute</h1>
    <p>{c["sous"]} · 10 niveaux, du plus facile au plus difficile · 15 domaines · 10 boss</p>
  </header>
  <main id="app"><p class="loading">Préparation des questions…</p></main>
</div>
<div class="cours" id="cours" hidden role="dialog" aria-modal="true" aria-label="Fiche de cours"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
''' + ''.join(f'<script src="{s}"></script>\n' for s in scripts) + '</body>\n</html>\n'

def choix(titre, description, page_id, sous, but, cartes, base, portail):
    """Une page de choix (matière ou classe) : des cartes, remplies par choix.js avec la progression."""
    v = '?v=' + VERSION if portail else ''
    head = ('<meta name="robots" content="noindex">\n'
            f'<meta name="description" content="{description}">\n'
            f'<script src="/jeux/compte.js?v={COMPTE}"></script>\n') if portail else ''
    fil = '    <nav data-jc-fil></nav>\n' if portail else ''
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titre}</title>
{head}{FONTS}<link rel="stylesheet" href="{base}style.css{v}">
</head>
<body data-page="{page_id}">
<div class="sheet">
  <header class="mast">
{fil}    <h1>Sans faute</h1>
    <p>{sous}</p>
  </header>
  <main id="app">
    <p class="goal">{but}</p>
    <div class="classes">
{cartes}    </div>
    <footer class="foot"><div class="account" data-jc-compte>{'' if portail else '<span>Progression enregistrée dans ce navigateur, sur cet appareil.</span>'}</div></footer>
  </main>
</div>
<script src="{base}choix.js{v}"></script>
</body>
</html>
'''

def matieres(portail):
    """Choix de la matière : getrida.com/jeux/sans-faute/."""
    cartes = ''
    for mid, m in MATIERES.items():
        lignes = ''.join(f'        <p class="etat" data-jeu="{CLASSES[c]["jeu"]}" data-nom="{CLASSES[c]["nom"]}" aria-live="polite"></p>\n' for c in m['classes'])
        lien = mid + '/' if portail else m['apercu']
        cartes += (f'      <section class="card classe-card" data-matiere="{mid}">\n'
                   f'        <p class="lbl">Matière</p>\n        <h2>{m["nom"]}</h2>\n        <p>{m["texte"]}</p>\n{lignes}'
                   f'        <a class="btn primary" href="{lien}">{m["choisir"]}</a>\n      </section>\n')
    return choix('Sans faute',
                 'Sans faute : un jeu gratuit de QCM pour le lycée, en mathématiques et en physique-chimie. Dix niveaux, quinze domaines, un boss par niveau et une fiche de cours par domaine.',
                 'sans-faute-matieres', 'Des QCM pour le lycée · mathématiques et physique-chimie · 10 niveaux, du plus facile au plus difficile',
                 'Choisis ta matière, puis ta classe. Chaque classe a ses niveaux, ses étoiles et son rang.', cartes, '', portail)

def classes(mid, portail):
    """Choix de la classe dans une matière : getrida.com/jeux/sans-faute/<matière>/."""
    m = MATIERES[mid]
    cartes = ''
    for cid in m['classes']:
        c = CLASSES[cid]
        lien = c['dossier'] + '/' if portail else c.get('apercu_modes', c['apercu'])
        cartes += (f'      <section class="card classe-card" data-classe="{cid}">\n'
                   f'        <p class="lbl">{c["lbl"]}</p>\n        <h2>{c["nom"]}</h2>\n        <p>{c["texte"]}</p>\n'
                   f'        <p class="etat" data-jeu="{c["jeu"]}" aria-live="polite"></p>\n'
                   f'        <a class="btn primary" href="{lien}" data-jouer="{c["nom"]}">Jouer en {c["nom"]}</a>\n      </section>\n')
    plusieurs = len(m['classes']) > 1
    but = ('Choisis ta classe. Chacune a ses niveaux, ses étoiles et son rang : tu peux jouer dans toutes.' if plusieurs
           else 'Une seule classe pour le moment. Elle a ses niveaux, ses étoiles et son rang.')
    return choix('Sans faute, ' + m['nom'].lower(),
                 f'Sans faute : un jeu gratuit de QCM {m["des"]} pour le lycée. Dix niveaux, quinze domaines, un boss par niveau et une fiche de cours par domaine.',
                 m['page'], m['sous'] + ' · 10 niveaux, du plus facile au plus difficile · 10 boss par classe', but, cartes,
                 '../' if portail else '', portail)

def modes(cid, portail):
    """Entrée d'une classe qui a des problèmes : on choisit entre le QCM et les problèmes."""
    c = CLASSES[cid]
    m = MATIERES[c['matiere']]
    qcm, pb = ('qcm/', 'problemes/') if portail else (c['apercu'], c['apercu_pb'])
    cartes = (f'      <section class="card classe-card" data-mode="qcm">\n        <p class="lbl">Pour s\'entraîner</p>\n        <h2>QCM</h2>\n'
              f'        <p>Des parties de quinze questions, une par domaine, sur dix niveaux, avec un boss à la fin de chaque niveau et une fiche de cours par domaine.</p>\n'
              f'        <p class="etat" data-jeu="{c["jeu"]}" aria-live="polite"></p>\n'
              f'        <a class="btn primary" href="{qcm}" data-jouer="QCM" data-debut="Jouer au QCM" data-suite="Continuer le QCM">Jouer au QCM</a>\n      </section>\n'
              f'      <section class="card classe-card" data-mode="problemes">\n        <p class="lbl">Pour approfondir</p>\n        <h2>Problèmes</h2>\n'
              f'        <p>Dix problèmes à chercher au brouillon, deux par grande partie du programme, chacun avec ses rappels de cours.</p>\n'
              f'        <p class="etat court">Environ 50 minutes par problème.</p>\n'
              f'        <a class="btn primary" href="{pb}">Voir les problèmes</a>\n      </section>\n')
    return choix(c['titre'], f'Sans faute, {m["nom"].lower()} de {c["nom"]} : un QCM sur dix niveaux et des problèmes à chercher au brouillon.',
                 c['page'], c['sous'] + ' · un QCM et des problèmes', 'QCM ou problèmes ? Le QCM garde ta progression ; les problèmes se cherchent au brouillon.',
                 cartes, '../../' if portail else '', portail)

def problemes(cid, portail):
    """Page des problèmes d'une classe : liste, puis énoncé et rappels de cours (problemes.js, sujets.js)."""
    c = CLASSES[cid]
    base = '../../../' if portail else ''
    v = '?v=' + VERSION if portail else ''
    sujets = 'sujets.js' if portail else 'problemes/' + cid + '/sujets.js'
    matiere = MATIERES[c['matiere']]['nom'].lower()
    head = ('<meta name="robots" content="noindex">\n'
            f'<meta name="description" content="Sans faute : des problèmes de {matiere} de {c["niveau"]} à chercher au brouillon, avec des rappels de cours.">\n'
            f'<script src="/jeux/compte.js?v={COMPTE}"></script>\n') if portail else ''
    fil = '    <nav data-jc-fil></nav>\n' if portail else ''
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sans faute, problèmes</title>
{head}{FONTS}<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<link rel="stylesheet" href="{base}style.css{v}">
</head>
<body data-page="{c["page_pb"]}">
<div class="sheet">
  <header class="mast">
{fil}    <h1>Sans faute</h1>
    <p>{c["sous"]} · problèmes à chercher au brouillon</p>
  </header>
  <main id="app"><p class="loading">Préparation des problèmes…</p></main>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script src="{sujets}{v}"></script>
<script src="{base}problemes.js{v}"></script>
</body>
</html>
'''

def write(path, text):
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)
    print('écrit', path)

if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    mode = sys.argv[1] if len(sys.argv) > 1 else 'apercu'
    if mode == 'apercu':
        write(os.path.join(here, 'matieres.html'), matieres(False))
        for mid, m in MATIERES.items():
            write(os.path.join(here, m['apercu']), classes(mid, False))
        for cid, c in CLASSES.items():
            write(os.path.join(here, c['apercu']), page(cid, False))
            if c.get('problemes'):
                write(os.path.join(here, c['apercu_modes']), modes(cid, False))
                write(os.path.join(here, c['apercu_pb']), problemes(cid, False))
    elif mode == 'portail' and len(sys.argv) > 2:
        out = sys.argv[2]
        write(os.path.join(out, 'index.html'), matieres(True))
        for mid in MATIERES:
            write(os.path.join(out, mid, 'index.html'), classes(mid, True))
        for cid, c in CLASSES.items():
            d = os.path.join(out, c['matiere'], c['dossier'])
            if c.get('problemes'):
                write(os.path.join(d, 'index.html'), modes(cid, True))
                write(os.path.join(d, 'qcm', 'index.html'), page(cid, True))
                write(os.path.join(d, 'problemes', 'index.html'), problemes(cid, True))
            else:
                write(os.path.join(d, 'index.html'), page(cid, True))
    else:
        sys.exit(__doc__)
