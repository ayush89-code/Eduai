#!/usr/bin/env bash
# One-time setup of a fresh Ubuntu 24.04 (arm64) Oracle VM. Run as the normal user:
#   bash vm-setup.sh
set -euo pipefail

echo "==> Packages"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
  curl ca-certificates git rsync cron iptables iptables-persistent nano
sudo systemctl enable --now cron

echo "==> Docker"
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sudo sh
fi
sudo usermod -aG docker "$USER"

echo "==> 4 GB swap (safety net for memory spikes during builds)"
if ! swapon --show | grep -q /swapfile; then
  sudo fallocate -l 4G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi

echo "==> Firewall: allow 80/443 (Oracle Ubuntu images ship a REJECT-all rule)"
for port in 80 443; do
  if ! sudo iptables -C INPUT -p tcp --dport "$port" -j ACCEPT 2>/dev/null; then
    n=$(sudo iptables -L INPUT --line-numbers -n | awk '/REJECT/{print $1; exit}')
    if [ -n "${n:-}" ]; then
      sudo iptables -I INPUT "$n" -p tcp --dport "$port" -j ACCEPT
    else
      sudo iptables -A INPUT -p tcp --dport "$port" -j ACCEPT
    fi
  fi
done
sudo netfilter-persistent save

echo "==> App folders"
mkdir -p "$HOME/eduai" "$HOME/backups"

echo "==> Nightly DB backup at 02:30 (copy scripts/backup-db.sh to ~/eduai/scripts first deploy)"
( crontab -l 2>/dev/null | grep -v backup-db.sh ; \
  echo "30 2 * * * bash $HOME/eduai/scripts/backup-db.sh >> $HOME/backups/backup.log 2>&1" ) | crontab -

echo
echo "Done. Log out and back in (so the docker group applies), then create ~/eduai/.env"
