# Déploiement de Taskflow sur OVH (VPS)

Guide pas-à-pas. L'application (Next.js + PostgreSQL) tourne dans des conteneurs
Docker, derrière Caddy qui gère le HTTPS automatiquement. Il faut un **serveur**
(OVH **VPS** ou Public Cloud), pas l'hébergement mutualisé.

Ce qui est déjà prêt dans le dépôt : `Dockerfile`, `docker-compose.prod.yml`,
`Caddyfile`, `.env.production.example`, `deploy.sh`.

---

## 1. Commander le serveur et le domaine

1. Sur OVH, commande un **VPS** (le modèle d'entrée de gamme suffit pour
   démarrer) avec **Ubuntu 24.04** ou **Debian 12**. Note l'**adresse IP** et le
   mot de passe/clé SSH fournis.
2. Dans la zone DNS de **getrida.com**, crée deux enregistrements **A** vers
   l'**IP du VPS** :
   - hôte `@` (racine) → IP du VPS
   - hôte `www` → IP du VPS (redirigé automatiquement vers la racine)

   (La propagation peut prendre de quelques minutes à quelques heures.)

## 2. Se connecter en SSH

Depuis ton PC (PowerShell ou un terminal) :

```
ssh ubuntu@IP_DU_VPS      # ou root@IP_DU_VPS selon l'image OVH
```

## 3. Installer Docker (sur le VPS)

```
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER    # puis se déconnecter/reconnecter
```

Vérifier : `docker --version` et `docker compose version`.

## 4. Récupérer le code (dépôt privé)

Le dépôt est privé : on autorise le VPS en lecture via une **clé de déploiement**.

Sur le VPS :

```
ssh-keygen -t ed25519 -C "vps-taskflow" -f ~/.ssh/id_ed25519 -N ""
cat ~/.ssh/id_ed25519.pub
```

Copie la clé affichée, puis sur GitHub : dépôt **taskflow → Settings → Deploy
keys → Add deploy key** (colle la clé, laisse « Allow write access » décoché).

Toujours sur le VPS :

```
git clone git@github.com:tdmcconseil-lgtm/taskflow.git
cd taskflow
```

## 5. Configurer l'environnement

```
cp .env.production.example .env
nano .env
```

Remplis : `POSTGRES_PASSWORD` (le même dans `DATABASE_URL`) et `AUTH_SECRET`
(génère-le avec la commande indiquée dans le fichier). `DOMAIN` et `APP_URL`
sont déjà pré-remplis (`getrida.com` et `https://project.getrida.com`).

## 6. Démarrer

```
docker compose -f docker-compose.prod.yml up -d --build
```

Au premier lancement : build de l'image, démarrage de PostgreSQL, application
automatique des migrations, puis Caddy obtient le certificat HTTPS.

Vérifier :

```
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f app
```

Ouvre `https://project.getrida.com` → crée ton compte via **/signup**
(la base démarre vide).

> Pense à ouvrir les ports **80** et **443** dans le pare-feu du VPS si besoin.

---

## 7. Modifier à distance (mises à jour)

Tu travailles sur ton PC (ou dans un Codespace), tu pousses sur GitHub, puis sur
le VPS :

```
cd ~/taskflow
./deploy.sh
```

`deploy.sh` fait : `git pull` → rebuild → redémarrage (les migrations
éventuelles s'appliquent au démarrage). Tes données en base sont conservées.

## 8. Sauvegarde / restauration de la base

Sauvegarde :

```
docker compose -f docker-compose.prod.yml exec -T db \
  pg_dump -U taskflow taskflow > sauvegarde-$(date +%F).sql
```

Restauration :

```
cat sauvegarde-AAAA-MM-JJ.sql | docker compose -f docker-compose.prod.yml exec -T db \
  psql -U taskflow -d taskflow
```

---

## Dépannage rapide

- **HTTPS ne se met pas en place** : vérifie que le DNS pointe bien sur l'IP du
  VPS et que les ports 80/443 sont ouverts ; regarde `logs caddy`.
- **L'app redémarre en boucle** : `logs app` — souvent une variable manquante
  dans `.env` (ex. `AUTH_SECRET`, `DATABASE_URL`).
- **Emails** : par défaut `MAIL_TRANSPORT=console` (les liens d'invitation sont
  dans `logs app`). Pour de vrais envois, configure un fournisseur SMTP.

---

## Adresses getRIDA (décembre 2026)

| Adresse | Rôle |
| --- | --- |
| `project.getrida.com` | getRIDA Project (cette application) |
| `getrida.com` | portail des applis (`portail/index.html`) ; jeux éducatifs statiques (`portail/jeux/`), non liés depuis le portail, non indexés et réservés aux personnes connectées : page d'entrée `/jeux/`, puis `/jeux/soldats/` et `/jeux/sans-faute/` (choix de la matière, puis `/jeux/sans-faute/maths/` ou `/jeux/sans-faute/physique-chimie/` pour le choix de la classe, puis `…/maths/seconde/`, `…/maths/premiere/`, `…/physique-chimie/seconde/`) ; toute autre adresse redirige (301) vers la même page sur `project.getrida.com` |
| `compte.getrida.com` | compte commun (connexion unique), servi par Ma Copro |
| `macopro.getrida.com` | Ma Copro |
| `staging.getrida.com` | préproduction |

**Connexion et progression des jeux.** Les jeux sont des pages statiques, mais on ne peut y jouer que connecté à son compte getRIDA : `portail/jeux/compte.js`, chargé par la page des jeux et par chaque jeu, garde la page masquée derrière « Se connecter » tant que `project.getrida.com/api/jeux/session` (ou `/api/jeux/progress`) répond 401. C'est une porte au niveau de la page, pas du serveur : les fichiers restent servis à tous par Caddy. La progression de chaque jeu est enregistrée dans la base de cette application (table `GameProgress`, une ligne par personne et par jeu) et suit le joueur d'un appareil à l'autre. Reprise des résultats d'avant les comptes : à la connexion, si le compte n'a rien en base, les résultats trouvés dans le navigateur deviennent ceux du compte ; s'il a déjà des résultats en base, ceux du navigateur sont supprimés. À la déconnexion, le navigateur ne garde rien. La connexion passe par `project.getrida.com/jeux/connexion`, la déconnexion par `/jeux/deconnexion`. Rien à configurer : l'adresse du portail est déduite d'`APP_URL` (`GAMES_ORIGIN` pour la fixer autrement). Un compte créé depuis un jeu est un compte getRIDA ordinaire, sans espace de travail ni abonnement.

**Matières et classes de Sans faute.** Le jeu est rangé par matière, puis par classe : Sans faute › Mathématiques › Seconde ou Première ; Sans faute › Physique-chimie › Seconde. Chaque classe d'une matière est un jeu à part entière en base : `sans-faute` pour les mathématiques de Seconde (identifiant d'origine, les progressions existantes ne bougent pas), `sans-faute-1re` pour les mathématiques de Première spécialité, `sans-faute-pc2` pour la physique-chimie de Seconde. La progression (rang, étoiles, médailles, badges) est donc séparée par matière et par classe. Toutes les pages (choix de la matière `index.html`, choix de la classe `maths/index.html` et `physique-chimie/index.html`, jeu de chaque classe `<matière>/<classe>/index.html`) sont fabriquées à partir d'un même gabarit (`python3 scripts/sans-faute-pages.py portail portail/jeux/sans-faute`, qui porte aussi les numéros de version ajoutés aux adresses des fichiers pour forcer leur rechargement) ; les fichiers communs (`style.css`, `game.js`, `choix.js`, `questions*.js`, `cours*.js`) restent à la racine du jeu, ceux d'une classe sont dans son dossier (`maths/premiere/`, `physique-chimie/seconde/`). Les adresses d'avant le rangement par matière (`/jeux/sans-faute/seconde/` et `/jeux/sans-faute/premiere/`) sont redirigées par Caddy vers les nouvelles. Pour ajouter une classe ou une matière : ses fichiers dans un dossier, sa description dans `scripts/sans-faute-pages.py` (`CLASSES`, `MATIERES`), son identifiant dans `src/lib/jeux.ts` (`GAMES`, `FAMILIES` et, pour une matière, `PAGES`), sa clé dans `portail/jeux/compte.js` (`KEYS`) et son chemin dans le fil d'Ariane (`FIL`), sa ligne dans `choix.js` (`JEUX`) et dans `admin/admin.js` (`CLASSES`), ses redirections dans le `Caddyfile`.

**Problèmes de Sans faute.** En mathématiques de Seconde, la page de la classe (`maths/seconde/index.html`) propose le QCM (`maths/seconde/qcm/`, le jeu, identifiant `sans-faute` inchangé) ou les problèmes (`maths/seconde/problemes/`). Les problèmes (dix, deux par grande partie du programme) sont des énoncés à chercher au brouillon, chacun avec ses rappels de cours ; rien n'est enregistré, mais la connexion reste obligatoire. La page est affichée par `problemes.js` (commun, à la racine du jeu) à partir de `problemes/sujets.js`, fabriqué depuis les sources `scripts/sans-faute-problemes/seconde/*.md` (une par problème, rangées dans l'ordre du numéro qui commence leur nom) par `python3 scripts/sans-faute-problemes.py site scripts/sans-faute-problemes/seconde portail/jeux/sans-faute/maths/seconde/problemes/sujets.js`. **Les corrigés ne sont pas dans le dépôt** et ne doivent pas y entrer : le dépôt est public et tout ce qui est sous `portail/` est servi tel quel. Ils sont gardés à part et remis dans un document Word.

**Navigation entre les pages des jeux.** Chaque page de jeu affiche un fil d'Ariane (« Jeux › Sans faute › Mathématiques › Première ») écrit par `portail/jeux/compte.js` dans l'élément `<nav data-jc-fil>` de la page ; les chemins sont dans la table `FIL` de ce fichier. Le fil est masqué pendant une partie. Aucune page ne contient de lien vers l'administration : on y va par son adresse, et on en sort par le fil.

**Administration des jeux.** `getrida.com/jeux/sans-faute/admin/` couvre les deux jeux, Sans faute et Soldats multiplicateurs. Elle s'ouvre sur une vue d'ensemble : le nombre de personnes ayant un dossier (tous jeux, matières et classes confondus), un compteur par classe et pour Soldats multiplicateurs, et un tableau de tous les joueurs avec leur avancement dans chaque classe de chaque matière et dans Soldats multiplicateurs (une colonne chacun, triable, avec la dernière activité). Elle suit ensuite le rangement des jeux : une entrée par matière de Sans faute, puis ses classes, et une entrée pour Soldats multiplicateurs, avec la liste des joueurs. Une recherche par adresse e-mail, prénom ou nom est proposée partout, et le dossier de chaque joueur réunit ses matières et ses classes. Consultation seule : les API `project.getrida.com/api/jeux/admin/…` (`ensemble` pour la vue d'ensemble, `joueurs` pour une classe, `joueurs/<id>` pour un dossier) n'acceptent que des lectures. Pour une nouvelle matière ou une nouvelle classe, il suffit de l'ajouter à `MATIERES` dans `admin/admin.js` (et à `FAMILIES` dans `src/lib/jeux.ts`). **Liens réservés à l'administrateur.** Le serveur signale aux pages des jeux que la personne connectée a accès à l'administration (`user.admin` dans `/api/jeux/session` et `/api/jeux/progress`, d'après la même liste d'adresses). Pour elle seule, la ligne du compte en bas de chaque page des jeux propose un lien « Administration », et la page d'accueil `getrida.com` affiche un petit lien « Jeux » dans son pied de page. Les autres visiteurs, connectés ou non, ne voient ni l'un ni l'autre ; l'accès à l'administration reste vérifié par le serveur à chaque lecture. L'accès est décidé par le serveur, d'après l'email du compte connecté (`src/lib/jeux-admin.ts`) ; `GAMES_ADMIN_EMAILS` remplace la liste par défaut. Le rôle superadmin de l'application n'ouvre pas cet accès. Un dossier (vide) est ouvert en base dès la première connexion d'une personne au jeu.

Passage de `getrida.com` à `project.getrida.com` (une fois) :

1. DNS OVH : enregistrements **A** `project` et `compte` → IP du VPS (comme `macopro`).
2. `.env` : `APP_URL=https://project.getrida.com`, puis `./deploy.sh` (qui recharge aussi le Caddyfile).
   Le portail étant un nouveau dossier monté dans Caddy, la première fois : `docker compose -f docker-compose.prod.yml up -d --force-recreate caddy`.
3. Stripe (tableau de bord → Développeurs → Webhooks) : remplacer l'adresse du webhook par
   `https://project.getrida.com/api/stripe/webhook`. L'ancienne adresse reste servie en attendant.
4. Les personnes connectées devront se reconnecter une fois (le cookie de session est lié à l'adresse).
