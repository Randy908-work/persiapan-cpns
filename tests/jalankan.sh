#!/bin/bash
# Uji regresi web belajar. Butuh Node + Playwright (Chromium). Jalankan dari root repo: bash tests/jalankan.sh
# Firebase di uji ini TIRUAN (modul palsu di browser), tidak menyentuh Firebase produksi.
set -e
cd "$(dirname "$0")/.."
if (exec 3<>/dev/tcp/127.0.0.1/8765) 2>/dev/null; then echo "Port 8765 sudah dipakai program lain. Hentikan dulu (misalnya: pkill -f 'http.server 8765') agar uji tidak memakai file lama."; exit 1; fi
D=$(mktemp -d)
bash tests/mk.sh index.html "$D/index.html"
python3 -m http.server 8765 -d "$D" >/dev/null 2>&1 & SRV=$!
trap 'kill $SRV' EXIT
sleep 1
echo "== Bank soal =="; node tests/bank.js "$D/index.html"
echo "== Tamu, tryout, penilaian, layar =="; node tests/e2e.js
echo "== Akun & sinkron (Firebase tiruan) =="; node tests/akun.js
echo "== Kurikulum Al Faiz, figural, rubrik TKP (Phase 5.2) =="; node tests/kurikulum.js
echo "== Modul dua sumber, soal baru, profil SKD 2026, 130 menit =="; node tests/modul.js
echo "== Aksesibilitas, dialog, fokus, tata letak (temuan QA Phase 4) =="; node tests/aksesibilitas.js
echo
echo "Uji aturan Firestore (butuh Java + firebase-tools, emulator lokal):"
echo "  sed 's/EMAIL_YANG_DIIZINKAN/randy@contoh.com/' firestore.rules > tests/test.rules"
echo "  cd tests && npx firebase emulators:exec --only firestore --project demo-skd 'node rules.test.js'"
