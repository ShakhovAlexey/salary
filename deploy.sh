#!/bin/sh
# ./deploy.sh beta     — выложить текущую версию в /beta/ для проверки
# ./deploy.sh release  — то, что сейчас в /beta/, сделать основной версией
set -e
cd "$(dirname "$0")"
case "$1" in
  beta)    mkdir -p beta; cp index.html sw.js icon-192.png icon-512.png beta/
           sed 's/"name": *"[^"]*"/"name": "Зарплата БЕТА"/; s/"short_name": *"[^"]*"/"short_name": "Зарплата β"/' manifest.json > beta/manifest.json ;;
  release) cp beta/index.html beta/sw.js . ;;
  *) echo "usage: deploy.sh beta|release"; exit 1 ;;
esac
