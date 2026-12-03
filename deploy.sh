#!/bin/sh
# Рабочая копия — beta/index.html (её видит только тестировщик по /salary/beta/).
# ./deploy.sh release — то, что сейчас в бете, сделать основной версией для всех
set -e
cd "$(dirname "$0")"
case "$1" in
  release) cp beta/index.html beta/sw.js . ;;
  *) echo "usage: deploy.sh release"; exit 1 ;;
esac
