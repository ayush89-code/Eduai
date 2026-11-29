#!/usr/bin/env bash
# Runs ON THE VM (called by GitHub Actions after the code is synced to ~/eduai).
set -euo pipefail
cd "$HOME/eduai"
test -f .env || { echo "Missing ~/eduai/.env"; exit 1; }
docker compose -f docker-compose.prod.yml --env-file .env up -d --build --remove-orphans
docker image prune -f >/dev/null
docker compose -f docker-compose.prod.yml ps
