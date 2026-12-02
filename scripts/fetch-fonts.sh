#!/usr/bin/env bash
set -euo pipefail
BASE="https://raw.githubusercontent.com/google/fonts/main/ofl"
fetch() { # family-dir  file  dest-dir
  mkdir -p "public/fonts/$3"
  curl -fsSL "$BASE/$1/$(printf %s "$2" | sed 's/\[/%5B/g; s/\]/%5D/g')" -o "public/fonts/$3/$2"
  curl -fsSL "$BASE/$1/OFL.txt" -o "public/fonts/$3/OFL.txt"
}
fetch fraunces      'Fraunces[SOFT,WONK,opsz,wght].ttf' fraunces
fetch intertight    'InterTight[wght].ttf'              inter-tight
fetch jetbrainsmono 'JetBrainsMono[wght].ttf'           jetbrains-mono
echo "fonts ok"
