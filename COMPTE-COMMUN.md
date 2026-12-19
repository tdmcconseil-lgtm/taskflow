# Compte commun getRIDA (connexion unique)

Un seul compte pour toutes les applis getRIDA, servi sur **compte.getrida.com** par Ma Copro
(dépôt `macopropriete`, voir son `docs/compte-commun.md`). getRIDA s'y connecte par OpenID Connect.

Tant que `ACCOUNT_ISSUER` n'est pas défini, getRIDA garde son ancienne connexion locale.

## Bascule (une fois)

1. **Prérequis** : compte.getrida.com en ligne (DNS + Caddy + `AUTH_URL` côté Ma Copro).
2. **Enregistrer getRIDA** sur le compte commun (dans `~/macopropriete`) :
   ```bash
   docker compose -f docker-compose.prod.yml exec macopro-app node scripts/oauth-client.mjs \
     --name "getRIDA" \
     --redirect https://project.getrida.com/auth/callback \
     --logout https://project.getrida.com/auth/logged-out \
     --tos https://project.getrida.com/cgu --policy https://project.getrida.com/confidentialite
   ```
3. **Reprendre les comptes existants** (dans `~/taskflow`) : essai à blanc, puis pour de bon.
   ```bash
   docker compose -f docker-compose.prod.yml exec \
     -e COMPTE_URL=https://compte.getrida.com -e OAUTH_ADMIN_SECRET=<celui de Ma Copro> \
     app npx tsx scripts/compte-commun-import.ts --dry-run
   # puis sans --dry-run
   ```
   - adresse inconnue du compte commun : compte créé avec le **même mot de passe** et rattaché ;
     à la première connexion, la personne confirme son adresse une fois (lien par email) ;
   - adresse déjà connue (compte Ma Copro) : rien n'est modifié ; la personne se connecte avec le
     mot de passe du compte commun (ou « mot de passe oublié ») et le rattachement se fait seul.
4. **Activer** dans `.env` : `ACCOUNT_ISSUER=https://compte.getrida.com/api/auth`,
   `ACCOUNT_CLIENT_ID`, `ACCOUNT_CLIENT_SECRET` (affichés à l'étape 2), puis `./deploy.sh`.
5. **Retour arrière** : vider ces trois variables et relancer `./deploy.sh` (l'ancienne connexion
   revient ; les comptes créés entre-temps par le compte commun n'ont pas de mot de passe local).

## Fonctionnement

- `/login`, `/signup` → `/auth/start` → compte.getrida.com → `/auth/callback` (session `tf_session`).
- La page demandée est gardée (`?next=`) : un lien d'email ramène à la bonne page après connexion.
- Rattachement : `User.accountSub` (claim `sub`), sinon email vérifié, sinon création.
- `/logout` ferme aussi la session commune (déconnecte des autres applis getRIDA).

## Pastille sur la page « Compte getRIDA »

La page des applis (compte.getrida.com/compte) affiche, pour getRIDA, le total des pastilles du menu
(discussions non lues + événements nouveaux). Ma Copro le lit sur `/api/compte/pastilles?sub=…`,
de serveur à serveur. Mettre la même valeur `ACCOUNT_BADGES_SECRET` (`openssl rand -hex 32`) dans le
`.env` de getRIDA et dans celui de Ma Copro. Sans elle, pas de pastille pour getRIDA (rien d'autre ne change).
