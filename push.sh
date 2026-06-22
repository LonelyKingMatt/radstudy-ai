#!/bin/bash
cd ~/radstudy-ai
TOKEN=$(< ~/radstudy-ai/.gh-token)

echo "https://LonelyKingMatt:${TOKEN}@github.com" > ~/.git-credentials
git config --global credential.helper store

git init -b main 2>/dev/null || git init
git checkout -b main 2>/dev/null || true
git add -A
git commit -m "Initial commit: RadStudy AI MVP

- Landing page with features, pricing, and FAQ
- AI tutor chat powered by OpenAI GPT-4o-mini
- Practice quiz with 20 ARRT-aligned questions
- Score tracking and category breakdown
- ARRT trademark compliance disclaimers"

git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/LonelyKingMatt/radstudy-ai.git
git push -u origin main 2>&1 | cat
echo "DONE: $?"
