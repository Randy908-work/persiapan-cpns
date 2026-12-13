# persiapan-cpns

Mari maksimalkan kesempatan untuk belajar SKD.

Repo ini berisi kode **web belajar SKD CPNS** pribadi (TWK, TIU, TKP): ringkasan materi, latihan soal dengan pembahasan, tryout bertimer, statistik, dan kartu Update Terkini. Semua materi dan soal ada di dalam satu file HTML, tanpa server dan tanpa build.

**Situs live:** https://aquamarine-salmiakki-7d66dc.netlify.app/

## Isi repo

| Path | Keterangan |
| --- | --- |
| `index.html` | Sumber utama. Satu file berisi tampilan, data materi, dan bank soal. |
| `netlify/` | Paket siap unggah ke Netlify: `index.html` versi PWA, `manifest.webmanifest`, `sw.js`, dan ikon. |
| `arsip/index-v1.html` | Cadangan versi 1 (sebelum tampilan gaya aplikasi bimbel). |

Progres belajar disimpan di `localStorage` browser dengan key `skd-belajar-v1`. Jangan ganti key ini atau id set soal agar progres lama tetap terbaca.

## Cara update

1. Ubah `index.html` di root (materi, soal, atau tampilan).
2. Buat ulang `netlify/index.html`: salin `index.html`, hapus tag `<meta name="claude:search">`, lalu tambahkan tag manifest, ikon, dan registrasi service worker seperti di versi `netlify/index.html` yang sekarang.
3. Naikkan nama cache di `netlify/sw.js` (misalnya `skd-v3` menjadi `skd-v4`) supaya HP mengambil versi baru.
4. Unggah isi folder `netlify/` ke proyek Netlify yang sama (Netlify Drop / Deploys). Link situs tetap sama.
5. Commit perubahan ke repo ini sebagai riwayat versi.
