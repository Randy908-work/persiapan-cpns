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
