#!/usr/bin/env bash
# Build lalu kirim hasil build ke VPS.
# Pemakaian: VPS=ubuntu@IP_VPS ./deploy/deploy.sh
set -euo pipefail

: "${VPS:?Set VPS, contoh: VPS=ubuntu@123.45.67.89 ./deploy/deploy.sh}"
TARGET="${TARGET:-/var/www/semutmerah}"

cd "$(dirname "$0")/.."
npm ci
npm run build

# --delete hanya menghapus file lama di folder situs ($TARGET), bukan di tempat lain.
rsync -avz --delete dist/ "$VPS:$TARGET/"
echo "Selesai: situs terkirim ke $VPS:$TARGET"
