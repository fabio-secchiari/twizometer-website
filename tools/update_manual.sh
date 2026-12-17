#!/usr/bin/env bash
# Aggiorna il manuale del sito dai sorgenti del repository tom-wizard.
# Uso: tools/update_manual.sh [percorso/di/tom-wizard]   (default: ../tom-wizard)
# Richiede pandoc. Rigenera content/{en,de,fr}.html da markdown/index*.md
# e copia figures/ e icons/, così i nomi delle immagini coincidono sempre.
set -euo pipefail
SRC="${1:-../tom-wizard}"
cd "$(dirname "$0")/.."
[ -f "$SRC/markdown/index.md" ] || { echo "Non trovo $SRC/markdown/index.md" >&2; exit 1; }

for pair in "en:index.md" "de:index_de.md" "fr:index_fr.md"; do
    lang="${pair%%:*}"; md="${pair#*:}"
    pandoc -f markdown -t html --wrap=none "$SRC/markdown/$md" -o "content/$lang.html"
    cp "$SRC/markdown/$md" "assets/$md"
    echo "content/$lang.html <- markdown/$md"
done

for dir in figures icons; do
    rm -rf "$dir"
    cp -r "$SRC/$dir" "$dir"
done

# Controllo: ogni immagine citata nel manuale deve esistere.
missing=$(grep -ohE 'src="(figures|icons)/[^"]+"' content/*.html | sed 's/^src="//; s/"$//' | sort -u |
          while read -r f; do [ -f "$f" ] || echo "$f"; done)
if [ -n "$missing" ]; then
    echo "Immagini mancanti:" >&2; echo "$missing" >&2; exit 1
fi
echo "OK: tutte le immagini esistono."
