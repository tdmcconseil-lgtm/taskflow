#!/usr/bin/env python3
"""Problèmes de Sans faute : fabrique, à partir des sources (un fichier .md par problème),

  site <dossier des sources> <sujets.js>
        le fichier du site : énoncés et rappels de cours. Les sources ne contiennent aucune solution.
  word <dossier des sources> <dossier des corrigés> <document.md> [titre]
        un texte réunissant énoncés, rappels et corrigés, à convertir en document Word. Les corrigés sont
        gardés à part, hors du dépôt et hors du site : ils ne sont jamais mis en ligne.

Une source : quelques lignes « clé: valeur », puis deux parties « # ENONCE » et « # RAPPELS ».
Dans l'énoncé (et dans un corrigé) : « ## Titre », paragraphes, listes numérotées (sous-questions décalées
de quatre espaces : « a. … »), blocs de code entre ```, tableaux à barres verticales. Dans les rappels :
« ## Titre » puis des lignes « - … ». Formules entre dollars, code entre accents graves.
"""
import glob, json, os, re, sys

def lire(path):
    txt = open(path, encoding='utf-8').read()
    tete, _, reste = txt.partition('\n# ENONCE\n')
    meta = dict((k.strip(), v.strip()) for k, v in (l.split(':', 1) for l in tete.strip().splitlines() if ':' in l))
    enonce, _, rappels = reste.partition('\n# RAPPELS\n')
    assert enonce.strip() and rappels.strip() and '# CORRIGE' not in txt, path
    return meta, enonce.strip('\n'), rappels.strip('\n')

def blocs(md):
    """Texte -> liste de blocs {h} {p} {q:[[texte,[sous…]]…]} {code} {table:[[…]…]}."""
    out, lines, i = [], md.split('\n'), 0
    while i < len(lines):
        l = lines[i]
        if not l.strip(): i += 1; continue
        if l.startswith('## '): out.append({'h': l[3:].strip()}); i += 1; continue
        if l.startswith('```'):
            j = i + 1
            while not lines[j].startswith('```'): j += 1
            out.append({'code': '\n'.join(lines[i + 1:j])}); i = j + 1; continue
        if l.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                cells = [c.strip() for c in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r'-+', c) for c in cells): rows.append(cells)
                i += 1
            out.append({'table': rows}); continue
        if re.match(r'\d+\. ', l):
            items = []
            while i < len(lines) and (re.match(r'\d+\. ', lines[i]) or re.match(r' {4}[a-z]\. ', lines[i])):
                if lines[i].startswith(' '): items[-1][1].append(lines[i].strip()[3:])
                else: items.append([lines[i].split('. ', 1)[1], []])
                i += 1
            out.append({'q': items}); continue
        par = []
        while i < len(lines) and lines[i].strip() and not re.match(r'(## |```|\||\d+\. )', lines[i]): par.append(lines[i].strip()); i += 1
        out.append({'p': ' '.join(par)})
    return out

def fiches(md):
    out = []
    for l in md.split('\n'):
        if l.startswith('## '): out.append({'t': l[3:].strip(), 'l': []})
        elif l.startswith('- '): out[-1]['l'].append(l[2:].strip())
        else: assert not l.strip(), l
    return out

def sources(src):
    # dans l'ordre des numéros qui commencent les noms de fichiers (01-…, 02-…)
    return sorted(glob.glob(os.path.join(src, '*.md')), key=lambda p: int(re.match(r'\d+', os.path.basename(p)).group()))

def site(src, out):
    sujets = []
    for path in sources(src):
        meta, enonce, rappels = lire(path)
        sujets.append(dict(id=meta['id'], partie=meta['partie'], titre=meta['titre'], duree=meta['duree'], materiel=meta['materiel'],
                           notions=meta['notions'], enonce=blocs(enonce), rappels=fiches(rappels)))
    data = json.dumps(sujets, ensure_ascii=False, indent=1)
    # Garde-fou : aucune solution dans le fichier du site (« Corriger la fonction » est une consigne d'énoncé).
    assert 'corrig' not in data.lower().replace('corriger', ''), 'une solution a fui dans le fichier du site'
    open(out, 'w', encoding='utf-8').write(
        '/* Sans faute, problèmes : énoncés et rappels de cours. Fichier fabriqué par scripts/sans-faute-problemes.py\n'
        ' * à partir des sources ; ne pas le modifier à la main. Les solutions n\'y figurent pas. */\n'
        'window.SUJETS = ' + data + ';\n')
    print('écrit', out, ':', len(sujets), 'problèmes')

SAUT = '```{=openxml}\n<w:p><w:r><w:br w:type="page"/></w:r></w:p>\n```'

def word(src, cor, out, titre):
    dec = lambda t: re.sub(r'^## ', '### ', t, flags=re.M)
    metas = [lire(p)[0] for p in sources(src)]
    md = ['---', f'title: "{titre}"', 'subtitle: "Énoncés, rappels de cours et corrigés"', 'lang: fr-FR', '---', '',
          f'Ce document réunit {len(metas)} problèmes, répartis sur les cinq grandes parties du programme. Chaque problème est suivi de ses rappels de cours, puis de son corrigé, placé sur une page à part pour pouvoir imprimer l\'énoncé seul.', '',
          '| Problème | Partie du programme | Durée | Matériel |', '|---|---|---|---|']
    md += [f'| {n}. {m["titre"]} | {m["partie"]} | {m["duree"]} | {m["materiel"]} |' for n, m in enumerate(metas, 1)] + ['']
    for n, path in enumerate(sources(src), 1):
        meta, enonce, rappels = lire(path)
        corrige = open(os.path.join(cor, os.path.basename(path)), encoding='utf-8').read().strip('\n')
        md += [SAUT, '', f'# Problème {n}. {meta["titre"]}', '', f'**{meta["partie"]}** · {meta["duree"]} · {meta["materiel"]}', '', f'Notions : {meta["notions"]}.', '',
               '## Énoncé', '', dec(enonce), '', '## Rappels de cours', '', dec(rappels), '', SAUT, '', f'## Corrigé du problème {n}', '', dec(corrige), '']
    open(out, 'w', encoding='utf-8').write('\n'.join(md)); print('écrit', out)

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == 'site': site(a[1], a[2])
    elif len(a) >= 4 and a[0] == 'word': word(a[1], a[2], a[3], a[4] if len(a) > 4 else 'Sans faute : problèmes')
    else: sys.exit(__doc__)
