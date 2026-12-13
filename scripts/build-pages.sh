#!/usr/bin/env bash
# Menyusun folder _site untuk GitHub Pages dari index.html (sumber) + aset PWA di netlify/.
# Dipakai oleh workflow .github/workflows/pages.yml; bisa juga dijalankan lokal: bash scripts/build-pages.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:-_site}"
VER="${CACHE_VERSION:-$(git rev-parse --short HEAD 2>/dev/null || date +%s)}"
rm -rf "$OUT"; mkdir -p "$OUT"

# Aset PWA (manifest, ikon, service worker). Semua jalurnya relatif, jadi jalan di subpath /persiapan-cpns/.
cp netlify/manifest.webmanifest netlify/*.png "$OUT"/
# Nama cache service worker diganti otomatis per commit supaya HP selalu mengambil versi baru.
sed -E "s/const C=\"[^\"]*\"/const C=\"skd-$VER\"/" netlify/sw.js > "$OUT/sw.js"
grep -q "const C=\"skd-$VER\"" "$OUT/sw.js"

# index.html versi PWA: hapus meta claude:search, tambah tag manifest/ikon, daftarkan service worker.
awk '
  /<meta name="claude:search"/ {
    print "<link rel=\"manifest\" href=\"manifest.webmanifest\">"
    print "<link rel=\"icon\" href=\"icon-192.png\">"
    print "<link rel=\"apple-touch-icon\" href=\"apple-touch-icon.png\">"
    print "<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">"
    print "<meta name=\"mobile-web-app-capable\" content=\"yes\">"
    print "<meta name=\"apple-mobile-web-app-title\" content=\"Belajar SKD\">"
    done=1; next
  }
  /<\/body>/ && !sw {
    print "<script>if(\"serviceWorker\" in navigator&&location.protocol===\"https:\"){if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener(\"controllerchange\",()=>location.reload(),{once:true});navigator.serviceWorker.register(\"sw.js\",{updateViaCache:\"none\"}).catch(()=>{})}</script>"
    sw=1
  }
  { print }
  END { if (!done || !sw) { print "build-pages: penanda meta/body tidak ditemukan" > "/dev/stderr"; exit 1 } }
' index.html > "$OUT/index.html"

touch "$OUT/.nojekyll"
echo "Selesai: $OUT (cache skd-$VER)"
