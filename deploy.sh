#!/usr/bin/env bash
# Met à jour l'application sur le serveur : récupère le code, reconstruit et
# redémarre. Les migrations de base s'appliquent au démarrage du conteneur app.
set -euo pipefail

cd "$(dirname "$0")"

echo "→ Récupération du code…"
git pull --ff-only

echo "→ Reconstruction et redémarrage…"
# Hash du commit déployé, injecté dans l'image (pied de page + route /version).
export GIT_SHA="$(git rev-parse --short HEAD)"
docker compose -f docker-compose.prod.yml up -d --build

echo "→ Rechargement de la configuration Caddy (Caddyfile)…"
# Le Caddyfile est monté comme fichier unique : `git pull` le remplace par un
# nouveau fichier, que le conteneur ne voit pas (il garde l'ancien). Un simple
# `caddy reload` relirait donc l'ancienne configuration. Si la version vue par
# Caddy diffère de celle du dépôt, on recrée le conteneur (coupure ~1 s).
if docker compose -f docker-compose.prod.yml exec -T caddy cat /etc/caddy/Caddyfile | cmp -s - Caddyfile; then
  docker compose -f docker-compose.prod.yml exec -T caddy caddy reload --config /etc/caddy/Caddyfile
else
  echo "  Caddyfile modifié : recréation du conteneur Caddy…"
  docker compose -f docker-compose.prod.yml up -d --force-recreate --no-deps caddy
fi

echo "→ État des services :"
docker compose -f docker-compose.prod.yml ps
echo "✓ Déploiement terminé."
