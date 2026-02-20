#!/bin/bash
set -e

cd /mnt/c/Users/loann/portfolio

echo "=== Initialisation du repo ==="
git init
git branch -M main

echo "=== Ajout des fichiers ==="
git add -A
git commit -m "Initial portfolio deployment

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>"

echo "=== Création du repo GitHub ==="
gh repo create portfolio --public --source=. --remote=origin --push

echo "=== Activation de GitHub Pages ==="
sleep 2
gh api repos/Loannb8733/portfolio/pages -X POST -f "source[branch]=main" -f "source[path]=/" 2>/dev/null || echo "Pages peut-être déjà activé"

echo ""
echo "=== DEPLOYE ! ==="
echo "Ton portfolio sera accessible dans ~1 min à :"
echo "  https://loannb8733.github.io/portfolio/"
echo ""
