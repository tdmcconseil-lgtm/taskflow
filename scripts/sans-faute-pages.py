#!/usr/bin/env python3
"""Fabrique les pages du jeu Sans faute à partir d'un seul gabarit.

  python3 build.py apercu            -> index.html (Seconde), premiere.html et classes.html, à ouvrir tels quels (aperçus)
  python3 build.py portail <dossier> -> <dossier>/index.html (choix de la classe), <dossier>/seconde/index.html
                                        et <dossier>/premiere/index.html,
                                        pour getrida.com/jeux/sans-faute/ (connexion obligatoire)

Les fichiers communs (style.css, questions*.js, cours*.js, game.js) restent à la racine du jeu ;
ceux d'une classe sont dans son dossier.
"""
import os, sys

VERSION = '7'  # à augmenter à chaque livraison : force les navigateurs à recharger les fichiers
SEARCH = ("Sans faute est un jeu de QCM de mathématiques de {niveau}, en français. On joue des parties de quinze questions, une par domaine, "
          "sur dix niveaux de difficulté, on affronte un problème « boss » à la fin de chaque niveau, on gagne ou on perd des points, des étoiles, "
          "des médailles et des badges, et on peut consulter une fiche de cours par domaine. La page ressemble à un cahier à grands carreaux le jour "
          "et à un tableau noir la nuit. Autres noms : quiz de maths, entraînement au calcul mental, révisions de lycée.")
CLASSES = {
    'seconde': dict(titre='Sans faute, Seconde', sous='Maths de seconde', niveau='seconde',
                    communs=['questions.js', 'questions2.js', 'questions3.js', 'cours.js', 'cours2.js'], propres=[]),
    # La Première reprend les outils et les figures (questions.js, questions2.js) et garde les fiches de
    # Seconde comme rappels (cours.js, cours2.js) ; questions3.js ne sert qu'à la Seconde.
    'premiere': dict(titre='Sans faute, Première spécialité', sous='Maths de première, spécialité', niveau='première (spécialité)',
                     communs=['questions.js', 'questions2.js', 'cours.js', 'cours2.js'],
                     propres=['q1.js', 'q2.js', 'q3.js', 'boss.js', 'cours.js']),
}

def page(cls, portail):
    c = CLASSES[cls]
    base = '../' if portail else ''
    propre = '' if portail else ('premiere/' if cls == 'premiere' else '')
    v = '?v=' + VERSION if portail else ''
    head = ''
    if portail:
        head = ('<meta name="robots" content="noindex">\n'
                f'<meta name="description" content="Sans faute : un jeu gratuit de QCM de mathématiques de {c["niveau"]}. Dix niveaux, du plus facile au plus difficile, quinze domaines, un boss par niveau, des points, des étoiles et une fiche de cours par domaine.">\n'
                '<script src="/jeux/compte.js?v=3"></script>\n')
    scripts = [base + f + v for f in c['communs']] + [propre + f + v for f in c['propres']] + [base + 'game.js' + v]
    autre = '<a href="../">Changer de classe</a>' if portail else ''
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{c["titre"]}</title>
{head}<meta name="claude:search" content="{SEARCH.format(niveau=c["niveau"])}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Playwrite+FR+Moderne:wght@300;400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<link rel="stylesheet" href="{base}style.css{v}">
</head>
<body>
<div class="sheet">
  <header class="mast">
    <h1>Sans faute</h1>
    <p class="classe"><span>{c["sous"]} · 10 niveaux, du plus facile au plus difficile · 15 domaines · 10 boss</span>{autre}</p>
  </header>
  <main id="app"><p class="loading">Préparation des questions…</p></main>
</div>
<div class="cours" id="cours" hidden role="dialog" aria-modal="true" aria-label="Fiche de cours"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
''' + ''.join(f'<script src="{s}"></script>\n' for s in scripts) + '</body>\n</html>\n'

def chooser(portail):
    """Page de choix de la classe : getrida.com/jeux/sans-faute/ (ou classes.html en aperçu)."""
    v = '?v=' + VERSION if portail else ''
    head = ('<meta name="robots" content="noindex">\n'
            '<meta name="description" content="Sans faute : un jeu gratuit de QCM de mathématiques pour le lycée, en Seconde et en Première spécialité. Dix niveaux, quinze domaines, un boss par niveau et une fiche de cours par domaine.">\n'
            '<script src="/jeux/compte.js?v=3"></script>\n') if portail else ''
    seconde, premiere = ('seconde/', 'premiere/') if portail else ('index.html', 'premiere.html')
    retour = '<a class="link" href="/jeux/">Tous les jeux</a>' if portail else ''
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sans faute</title>
{head}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Playwrite+FR+Moderne:wght@300;400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css{v}">
</head>
<body>
<div class="sheet">
  <header class="mast">
    <h1>Sans faute</h1>
    <p>Des QCM de maths pour le lycée · 10 niveaux, du plus facile au plus difficile · 10 boss par classe</p>
  </header>
  <main id="app">
    <p class="goal">Choisis ta classe. Chacune a ses niveaux, ses étoiles et son rang : tu peux jouer dans les deux.</p>
    <div class="classes">
      <section class="card classe-card" data-classe="seconde">
        <p class="lbl">Classe de seconde</p>
        <h2>Seconde</h2>
        <p>Calcul, équations, fonctions, géométrie, vecteurs, statistiques, probabilités : quinze domaines.</p>
        <p class="etat" aria-live="polite"></p>
        <a class="btn primary" href="{seconde}">Jouer en Seconde</a>
      </section>
      <section class="card classe-card" data-classe="premiere">
        <p class="lbl">Classe de première, spécialité maths</p>
        <h2>Première</h2>
        <p>Suites, second degré, dérivation, exponentielle, trigonométrie, produit scalaire, probabilités conditionnelles : quinze domaines. Les fiches de Seconde restent sous la main, en rappel.</p>
        <p class="etat" aria-live="polite"></p>
        <a class="btn primary" href="{premiere}">Jouer en Première</a>
      </section>
    </div>
    <footer class="foot"><div class="account" data-jc-compte>{'' if portail else '<span>Progression enregistrée dans ce navigateur, sur cet appareil.</span>'}</div>{retour}</footer>
  </main>
</div>
<script src="classes.js{v}"></script>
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
        write(os.path.join(here, 'index.html'), page('seconde', False))
        write(os.path.join(here, 'premiere.html'), page('premiere', False))
        write(os.path.join(here, 'classes.html'), chooser(False))
    elif mode == 'portail' and len(sys.argv) > 2:
        for cls in CLASSES:
            write(os.path.join(sys.argv[2], cls, 'index.html'), page(cls, True))
        write(os.path.join(sys.argv[2], 'index.html'), chooser(True))
    else:
        sys.exit(__doc__)
