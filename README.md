# persiapan-cpns

Mari maksimalkan kesempatan untuk belajar SKD.

Repo ini berisi kode **web belajar SKD CPNS** pribadi (TWK, TIU, TKP): ringkasan materi, latihan soal dengan pembahasan, tryout bertimer, statistik, dan kartu Update Terkini. Semua materi dan soal ada di dalam satu file HTML, tanpa server dan tanpa build.

**Situs live:** https://randy908-work.github.io/persiapan-cpns/

Alamat lama di Netlify (https://aquamarine-salmiakki-7d66dc.netlify.app/) masih ada, tetapi tidak ikut terupdate lagi. Progres belajar tersimpan per alamat, jadi progres di alamat Netlify tidak ikut pindah ke alamat GitHub Pages.

## Isi repo

| Path | Keterangan |
| --- | --- |
| `index.html` | Sumber utama. Satu file berisi tampilan, data materi, dan bank soal. |
| `netlify/` | Aset PWA (`manifest.webmanifest`, `sw.js`, ikon) yang dipakai untuk situs. `netlify/index.html` adalah paket lama untuk Netlify. |
| `scripts/build-pages.sh` | Menyusun folder `_site` untuk GitHub Pages dari `index.html` + aset di `netlify/`. |
| `.github/workflows/pages.yml` | Workflow yang menayangkan situs ke GitHub Pages setiap ada perubahan di `main`. |
| `.coderabbit.yaml` | Pengaturan CodeRabbit, reviewer otomatis untuk pull request (lihat bagian Review kode). |
| `firestore.rules` | Aturan keamanan Firestore untuk login Google (lihat bagian Login Google). |
| `arsip/index-v1.html` | Cadangan versi 1 (sebelum tampilan gaya aplikasi bimbel). |

Progres belajar disimpan di `localStorage` browser dengan key `skd-belajar-v1`. Jangan ganti key ini atau id set soal agar progres lama tetap terbaca.

## Cara update

1. Ubah `index.html` di root (materi, soal, atau tampilan). Cukup file ini saja.
2. Buat pull request ke `main`, lalu merge.
3. Workflow **Tayangkan ke GitHub Pages** berjalan otomatis (lihat tab **Actions**). Workflow ini menambahkan tag manifest, ikon, dan service worker ke `index.html`, mengganti nama cache `sw.js` dengan kode commit, lalu menayangkannya. Dalam 1 sampai 2 menit perubahan sudah tampil di https://randy908-work.github.io/persiapan-cpns/.
4. Di HP, tutup lalu buka lagi web/aplikasinya sekali supaya versi baru terambil.

Untuk menayangkan ulang tanpa perubahan: tab **Actions** > **Tayangkan ke GitHub Pages** > **Run workflow**.

Mencoba hasil susunan di komputer: `bash scripts/build-pages.sh` lalu buka folder `_site`.

### Pengaturan sekali saja

Di **Settings** > **Pages**, bagian **Build and deployment** > **Source** harus berisi **GitHub Actions**.

## Memasang sebagai aplikasi

Situs ini adalah PWA, jadi bisa dipasang tanpa file `.exe` atau toko aplikasi. Isinya sama dengan situs live dan ikut terbarui otomatis.

- **Laptop Windows:** buka situs live di Edge atau Chrome, lalu klik **Pasang** di Beranda (atau **Pengaturan > Aplikasi**), atau ikon pasang di ujung kanan kolom alamat. Aplikasi muncul di Start dan bisa disematkan ke taskbar. Klik kanan ikonnya untuk pintasan Tryout, Latihan, Materi, dan Update.
- **Android (Chrome):** menu titik tiga > Tambahkan ke layar utama > Instal. **iPhone (Safari):** Bagikan > Tambah ke Layar Utama.
- **Menghapus:** Windows Settings > Apps > Installed apps > Belajar SKD CPNS.

Jangan ubah `id` di `netlify/manifest.webmanifest`. Bila berubah, browser menganggapnya aplikasi baru dan aplikasi yang sudah terpasang tidak ikut terbarui.

## Review kode (CodeRabbit)

Setiap pull request ke `main` direview otomatis oleh **CodeRabbit** dalam Bahasa Indonesia. Pengaturannya ada di `.coderabbit.yaml`.

1. Buka PR seperti biasa. Dalam beberapa menit CodeRabbit menulis ringkasan dan komentar di tab **Conversation** dan **Files changed**.
2. Baca komentarnya. Saran yang valid diperbaiki dulu di PR yang sama, lalu CodeRabbit mereview ulang otomatis.
3. Kalau sudah beres, merge PR.

Perintah yang bisa ditulis sebagai komentar di PR: `@coderabbitai review` (minta review ulang), `@coderabbitai summary` (buat ulang ringkasan), atau tanya langsung dengan menyebut `@coderabbitai`.

Aplikasi CodeRabbit harus terpasang sekali di akun GitHub dan diberi akses ke repo ini (https://github.com/apps/coderabbitai).

## Login Google (Firebase), mulai versi 8

Web memakai **Firebase Authentication** (login Google) dan **Cloud Firestore** (profil dan progres per akun). Paket gratis Spark sudah cukup.

- Konfigurasi ada di bagian atas `index.html`: `const FIREBASE_CONFIG=...`. Nilainya publik, bukan rahasia. Selama `null`, web berjalan tanpa login seperti dulu.
- Aturan keamanan Firestore ada di `firestore.rules`. File ini hanya templat: Firebase tidak membacanya dari GitHub. Yang berlaku adalah aturan yang ditempel di Firebase Console. Alamat Gmail yang diizinkan sengaja tidak ditulis di repo; ganti `EMAIL_YANG_DIIZINKAN` saat menempelnya di Firebase Console > Firestore Database > Rules.
- Di Firebase Console > Authentication > Settings > Authorized domains, tambahkan `randy908-work.github.io`.
- Data akun tersimpan di dokumen `users/{uid}`: `profil` (nama, email, jenjang, jurusan, instansi) dan `progres` (salinan isi `skd-belajar-v1`). Progres tetap juga disimpan di `localStorage` agar bisa dipakai tanpa internet.

## Mode tamu (tanpa login)

Siapa pun yang punya link https://randy908-work.github.io/persiapan-cpns/?tamu bisa membuka materi, latihan, tryout, dan Update tanpa login. Di layar login juga ada tombol "Lihat tanpa login". Mode tamu tidak memuat Firebase sama sekali; progres dan profil tamu disimpan di localStorage key `skd-belajar-tamu` (terpisah dari `skd-belajar-v1` milik akun). Keluar lewat Pengaturan > Mode tamu > Keluar mode tamu.

## Peta kurikulum (Phase 5.2)

Setiap materi dan soal punya dua kategori: **tema buku** (struktur SKD HOTS Al Faiz 2026, sebagai referensi belajar) dan **kompetensi resmi** (KepmenPANRB 674/2026), ditambah jenis kemampuan dan tingkat kesulitan (Dasar, Menengah, Sulit, HOTS). Buka lewat Latihan > Peta kurikulum & bank soal (`#kurikulum-twk`, `#kurikulum-tiu`, `#kurikulum-tkp`). Soal figural memakai data bentuk terstruktur dan renderer SVG internal. Soal TKP baru memakai rubrik eksplisit per opsi yang tidak dinormalisasi otomatis. Laporan lengkap: [`docs/kurikulum-alfaiz.md`](docs/kurikulum-alfaiz.md).

Tahap dua sumber (Al Faiz 2026 × The Master 2024/2025): setiap bab materi kini berupa modul terstruktur (tujuan, pengantar, konsep, strategi, rumus, contoh soal dengan pembahasan bertahap, kesalahan umum, ringkasan, latihan bertingkat, tombol Latihan Materi). Angka SKD disimpan di satu profil `SKD_PROFIL["cpns-2026"]` (alias `PG`), termasuk opsi 130 menit untuk pelamar disabilitas sensorik netra. Peta buku: [`docs/curriculum/source-mapping.md`](docs/curriculum/source-mapping.md). Laporan: [`docs/curriculum/laporan-dua-sumber.md`](docs/curriculum/laporan-dua-sumber.md).

Semua soal dibuat sendiri. PDF buku tidak disimpan di repo ini.

## Passing grade

Nilai ambang batas SKD ada di satu tempat: `const PG=` di `index.html` (tahun, dasar hukum, tautan sumber, jalur umum/cum laude-diaspora/disabilitas-Papua). Ubah hanya setelah dicek ke keputusan MenPAN-RB yang resmi. Saat ini: KepmenPANRB No. 674 Tahun 2026, Lampiran II.

## Uji regresi

`bash tests/jalankan.sh` (butuh Node dan Playwright). Menguji bank soal, mode tamu, latihan, tryout (timer, refresh, jam dimundurkan, waktu habis, hitung skor manual), tampilan HP sampai laptop, login dan sinkron memakai Firebase tiruan, peta kurikulum, figural, rubrik TKP, dan Tryout SKD 2 di `tests/kurikulum.js`, modul dua sumber, soal baru, 21 unit kompetensi, hitung ulang kunci, profil SKD 2026 dan 130 menit di `tests/modul.js`, serta aksesibilitas (dialog dengan Escape dan focus trap, fokus keyboard, kontras, panel nomor soal, layar pendek) di `tests/aksesibilitas.js`. Cara menguji aturan Firestore di emulator (31 kasus di `tests/rules.test.js`) ada di akhir skrip.
