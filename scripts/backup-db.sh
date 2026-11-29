#!/usr/bin/env bash
# Nightly Postgres dump, keeps the last 7 days. Restore:
#   gunzip -c ~/backups/eduai-YYYY-MM-DD.sql.gz | docker exec -i eduai-postgres sh -c 'psql -U "$POSTGRES_USER" "$POSTGRES_DB"'
set -euo pipefail
mkdir -p "$HOME/backups"
f="$HOME/backups/eduai-$(date +%F).sql.gz"
docker exec eduai-postgres sh -c 'pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB"' | gzip > "$f"
find "$HOME/backups" -name 'eduai-*.sql.gz' -mtime +7 -delete
echo "$(date -Is) backup ok: $f"
