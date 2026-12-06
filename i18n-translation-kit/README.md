# Kit de traduction getRIDA — interface (i18n)

Ce dossier contient **un gabarit CSV par langue** à faire traduire par un
professionnel. La source de vérité est le français (`src/lib/i18n/dictionaries/fr.ts`) ;
l'anglais est fourni comme **référence** pour lever les ambiguïtés.

> Généré par `scripts/i18n-export.ts`. **Ne pas éditer à la main** : relancer le
> script régénère ces fichiers (il préserve la structure mais **écrase** le contenu).

## Les fichiers

| Fichier | Langue (EN) | Langue (natif) |
| --- | --- | --- |
| `pt.csv` | Portuguese | Português |
| `nl.csv` | Dutch | Nederlands |
| `pl.csv` | Polish | Polski |
| `tr.csv` | Turkish | Türkçe |
| `sv.csv` | Swedish | Svenska |
| `da.csv` | Danish | Dansk |
| `fi.csv` | Finnish | Suomi |
| `cs.csv` | Czech | Čeština |
| `zh.csv` | Chinese (Simplified) | 中文 (简体) |
| `ja.csv` | Japanese | 日本語 |

Chaque CSV contient **1235 lignes** :
- **1145** chaînes à traduire (colonne `translation_*` **vide**) ;
- **90** identifiants/codes techniques **déjà remplis** et à **conserver tels quels**
  (marqués `do_not_translate = yes`) ;
- **95** chaînes contiennent des **balises** `{exemple}`.

## Colonnes

| Colonne | Rôle |
| --- | --- |
| `key` | Identifiant technique de la chaîne. **Ne pas modifier.** |
| `source_fr` | Texte français source. **Ne pas modifier.** |
| `reference_en` | Traduction anglaise, pour comprendre le contexte. **Ne pas modifier.** |
| `translation_<code>` | **La colonne à remplir.** Votre traduction. |
| `do_not_translate` | `yes` = recopier la source telle quelle (déjà fait). |
| `placeholders` | Balises présentes dans la source, **à reproduire à l'identique.** |

## Consignes pour la traduction

1. **Remplir uniquement** la colonne `translation_<code>`. Ne toucher à aucune
   autre colonne.
2. **Traduire toutes** les lignes où `do_not_translate` est vide. Aucune case ne
   doit rester vide (le système n'autorise aucune chaîne manquante).
3. **Lignes `do_not_translate = yes`** : laisser la valeur déjà présente
   (identifiants, codes, noms propres comme « getRIDA »). Ne pas traduire.
4. **Balises `{...}`** (ex. `{name}`, `{count}`, `{price}`) : les **reproduire
   exactement**, sans les traduire ni les renommer. Elles seront remplacées à
   l'exécution par une valeur dynamique. Leur **ordre** peut être adapté à la
   syntaxe de la langue, mais chaque balise de la source doit être présente.
5. **Conserver le registre** : interface de logiciel professionnel, concis,
   vouvoiement d'usage local.
6. **Encodage** : les fichiers sont en **UTF-8**. Conserver cet encodage à
   l'enregistrement (ne pas réenregistrer en ISO-8859/Windows-1252).

## Après la traduction

Renvoyer les CSV complétés. Ils seront reconvertis en modules TypeScript
(`src/lib/i18n/dictionaries/<code>.ts`) via `scripts/i18n-import.ts`, qui
**vérifie que toutes les clés sont présentes** avant toute mise en service
(voir `src/lib/i18n/README-LANGUES.md`).
