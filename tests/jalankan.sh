#!/bin/bash
# Uji regresi web belajar. Butuh Node + Playwright (Chromium). Jalankan dari root repo: bash tests/jalankan.sh
# Firebase di uji ini TIRUAN (modul palsu di browser), tidak menyentuh Firebase produksi.
set -e
cd "$(dirname "$0")/.."
D=$(mktemp -d)
bash tests/mk.sh index.html "$D/index.html"
(cd "$D" && python3 -m http.server 8765 >/dev/null 2>&1) & SRV=$!
trap 'kill $SRV' EXIT
sleep 1
echo "== Bank soal =="; node tests/bank.js "$D/index.html"
echo "== Tamu, tryout, penilaian, layar =="; node tests/e2e.js
echo "== Akun & sinkron (Firebase tiruan) =="; node tests/akun.js
echo
echo "Uji aturan Firestore (butuh Java + firebase-tools, emulator lokal):"
echo "  sed 's/EMAIL_YANG_DIIZINKAN/randy@contoh.com/' firestore.rules > tests/test.rules"
echo "  cd tests && npx firebase emulators:exec --only firestore --project demo-skd 'node rules.test.js'"
