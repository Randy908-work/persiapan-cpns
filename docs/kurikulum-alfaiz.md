# Phase 5.2: integrasi kurikulum Al Faiz

Dokumen ini adalah laporan Phase 5.2. Isinya pemetaan kurikulum, struktur data baru, modul figural, validasi rubrik TKP, hasil uji, dan daftar file yang diubah. Pekerjaan dilakukan bertahap. Tahap ini membangun peta dan struktur data, lalu mengisi kompetensi yang paling kosong (figural, TIU numerik, TKP, Bahasa Indonesia). Bank soal lama tidak diubah.

## Sumber dan aturan

| Fungsi | Sumber | Dipakai untuk |
| --- | --- | --- |
| Dasar resmi | KepmenPANRB Nomor 674 Tahun 2026 ([PDF JDIH](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf)) | Daftar kompetensi SKD, jumlah soal (30/35/45), durasi 100 menit, ambang batas |
| Referensi belajar | SKD HOTS Al Faiz CPNS & Kedinasan 2026 | Urutan tema, tipe penalaran, kedalaman pembahasan |

Kompetensi resmi menurut 674/2026:

- **TWK**: nasionalisme, integritas, bela negara, empat konsensus kebangsaan, Bahasa Indonesia.
- **TIU**: verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), figural (serial, analogi, penalaran matriks).
- **TKP**: pelayanan publik, jejaring kerja, sosial budaya, adaptasi terhadap perkembangan TIK, profesionalisme, anti radikalisme.

Bila buku berbeda dari 674/2026, yang dipakai adalah 674/2026. Contohnya, analogi kata dan klasifikasi gambar (ketidaksamaan) tidak lagi disebut di kisi-kisi 2026. Keduanya tetap ada di web, tetapi dihitung sebagai **latihan pendukung**.

**Hak cipta.** PDF buku tidak disimpan di repo. Isi PDF tidak dibaca ulang di tahap ini, karena berkasnya 60 MB di Google Drive dan tidak bisa diunduh utuh dari lingkungan kerja. Struktur tema diambil dari catatan OCR sebelumnya (`peta-materi-skd-al-faiz.md` di file proyek). Semua soal baru ditulis sendiri: redaksi, angka, konteks, susunan opsi, gambar, dan pembahasannya orisinal. Soal di web tidak disebut soal asli BKN. Rubrik TKP juga tidak disebut kunci resmi BKN.

## 1. Pemetaan kurikulum

Angka "latihan" adalah jumlah soal di set latihan. Angka "tryout" adalah jumlah soal di paket tryout. Satu soal tidak disalin. Soal hanya dirujuk dari beberapa sudut pandang.

### TWK (8 tema buku)

| # | Tema buku | Kompetensi resmi | Modul materi (id bab) | Latihan | Tryout |
| --- | --- | --- | --- | --- | --- |
| 1 | Implementasi Pancasila | Empat konsensus kebangsaan | twk-pancasila | 3 | 5 |
| 2 | Implementasi UUD 1945 | Empat konsensus kebangsaan | twk-pembukaan, twk-lembaga | 5 | 9 |
| 3 | Nasionalisme | Nasionalisme | twk-nasionalisme | 3 | 11 |
| 4 | Pilar NKRI | Empat konsensus kebangsaan | twk-nkri | 1 | 3 |
| 5 | Integritas | Integritas | twk-integritas | 5 | 10 |
| 6 | Bela Negara | Bela negara | twk-belanegara | 3 | 10 |
| 7 | Gagasan Utama | Bahasa Indonesia | twk-bahasa, **twk-bhs-gagasan** | 4 | 8 |
| 8 | Kalimat Efektif | Bahasa Indonesia | **twk-bhs-efektif**, **twk-bhs-ejaan** | 7 | 4 |

Sebelas modul yang diminta (Pancasila, Pembukaan dan pasal UUD 1945, lembaga negara, nasionalisme, empat konsensus, integritas, bela negara, Bahasa Indonesia, gagasan utama, kalimat efektif, ejaan) semuanya sudah ada sebagai bab materi. Modul Bahasa Negara dipecah menjadi tiga submateri baru. Masing-masing berisi teori, contoh, pembahasan contoh, dan tombol latihan. Bab lama `twk-bahasa` tetap ada sebagai ringkasan agar status "selesai dibaca" yang lama tidak hilang.

### TIU (11 tema buku)

| # | Tema buku | Kompetensi resmi | Modul | Latihan | Tryout |
| --- | --- | --- | --- | --- | --- |
| 1 | Pecahan dan Desimal | Numerik · berhitung | tiu-pecahan | 3 | 7 |
| 2 | Hubungan X dan Y | Numerik · perbandingan kuantitatif | tiu-xy | 3 | 5 |
| 3 | Analogi Kata dan Kalimat | Pendukung (tidak di kisi-kisi 2026) | tiu-analogi | 0 | 0 |
| 4 | Pola Kalimat | Pendukung | tiu-polakalimat | 0 | 2 |
| 5 | Silogisme | Verbal · silogisme | tiu-silogisme | 1 | 6 |
| 6 | Pola Bilangan | Numerik · deret angka | tiu-deret | 2 | 6 |
| 7 | Perbandingan Senilai dan Tak Senilai | Numerik · soal cerita, berhitung | tiu-perbandingan | 3 | 9 |
| 8 | Figural 9 Kotak | Figural · penalaran matriks | **tiu-figural9** | 7 | 0 |
| 9 | Figural | Figural · serial, analogi (+ klasifikasi pendukung) | tiu-figural | 14 | 0 |
| 10 | Penalaran Analitis | Verbal · analitis, penalaran induktif | tiu-analitis | 7 | 10 |
| 11 | Tabel | Numerik · soal cerita, berhitung | tiu-tabel | 1 | 0 |

Buku tidak punya tema penalaran induktif tersendiri. Soal induktif ditempatkan di tema Penalaran Analitis. Modul lama dipertahankan. Satu-satunya modul baru di TIU adalah Figural 9 Kotak, yang dipisah dari bab Figural.

### TKP (6 tema buku)

| # | Tema buku | Kompetensi resmi | Modul | Latihan | Tryout |
| --- | --- | --- | --- | --- | --- |
| 1 | Pelayanan Publik | Pelayanan publik | tkp-pelayanan | 6 | 10 |
| 2 | Profesionalisme | Profesionalisme | tkp-profesional | 6 | 10 |
| 3 | Jejaring Kerja | Jejaring kerja | tkp-jejaring | 6 | 10 |
| 4 | Teknologi Informasi dan Komunikasi | Adaptasi terhadap perkembangan TIK | tkp-tik | 6 | 8 |
| 5 | Sosial Budaya | Sosial budaya | tkp-sosbud | 6 | 8 |
| 6 | Anti Radikalisme | Anti radikalisme | tkp-radikal | 6 | 9 |

## 2. Materi yang sudah tersedia

- TWK: semua 8 tema punya bab materi, total 11 bab (8 lama dan 3 submateri Bahasa baru).
- TIU: 11 tema punya bab, ditambah bab Strategi TIU. Figural 9 Kotak adalah bab baru.
- TKP: 6 tema punya bab, ditambah bab Lensa BerAKHLAK dan Strategi TKP.
- Latihan per tema bisa dibuka lewat **Latihan > Peta kurikulum & bank soal**, dengan pengelompokan tema buku, kompetensi resmi, atau tingkat kesulitan.

## 3. Materi yang belum lengkap

Kriterianya: setiap tema punya materi, contoh soal, latihan mandiri, pembahasan, dan penanda progres.

- **Contoh soal di dalam bab** baru ada di 4 bab baru (gagasan utama, kalimat efektif, ejaan, figural 9 kotak). Bab lama berisi ringkasan teori tanpa contoh terurai. Peta kurikulum menandainya "– Contoh soal".
- **Analogi Kata dan Pola Kalimat**: belum punya latihan. Keduanya latihan pendukung, jadi prioritasnya rendah.
- **Tabel**: baru 1 soal latihan.
- **Pilar NKRI**: baru 1 soal latihan.
- **Figural di tryout**: Tryout SKD 1 tidak memuat soal figural (35 soal TIU-nya verbal dan numerik). Sejak tahap 3, Tryout SKD 2 memuat 12 soal figural.

## 4. Soal yang perlu dibuat secara orisinal (tahap berikutnya)

Urutan prioritas, dengan target awal per kompetensi:

1. ~~**TKP**: target 6 soal latihan per tema~~ Selesai di tahap 1 (25 soal baru di `tkp-rubrik-2`/`tkp-rubrik-3`; 91 soal TKP kini punya rubrik eksplisit).
2. ~~**TIU verbal analitis**: 6 soal~~ Selesai di tahap 2 (`tiu-analitis-1`: urutan tinggi, antrean, jadwal piket, pemilihan tim, rak buku, meja bundar).
3. ~~**TIU figural**: 3 soal lagi per tipe~~ Selesai di tahap 2 (`tiu-figural-2`: 3 matriks, 3 serial, 3 analogi). Paket figural masuk Tryout SKD 2 di tahap 3.
4. ~~**TIU tabel dan soal cerita**: 5 soal.~~ Selesai di tahap dua sumber (`tiu-numerik-2`, 4 soal tabel + 10 numerik lain).
5. ~~**TWK Pilar NKRI dan Pancasila**: masing-masing 4 soal kasus.~~ Selesai sebagian di tahap dua sumber (`twk-kompetensi-1`: 3 Pilar NKRI/Bhinneka + 1 Pancasila; konsensus kini 13 soal).
6. ~~**Contoh soal terurai** di setiap bab lama.~~ Selesai di tahap dua sumber: 32 modul, masing-masing punya contoh terurai. Lihat `docs/curriculum/laporan-dua-sumber.md`.
7. ~~Tryout SKD 2 dengan figural~~ Selesai di tahap 3 (`skd-2`, lihat bagian 10).

## 5. Struktur data baru

Semua tambahan bersifat aditif. Tidak ada key localStorage baru, tidak ada id lama yang berubah, dan tidak perlu migrasi.

```js
// Peta kurikulum (index.html, const KUR)
KUR.komp[subtes] = [[idKompetensi, nama], ...]           // kompetensi resmi 674/2026
KUR.tema[subtes] = [{id, nm, komp:[...], mod:[idBab...], cat?}] // tema buku -> kompetensi + modul
KUR.lv = dasar | menengah | sulit | hots

// Field opsional pada soal baru
{ t, q, o, k, e, s,          // seperti sebelumnya
  tm: "figural9",            // tema buku
  kp: "f-matriks",           // kompetensi resmi
  lv: "hots",                // tingkat kesulitan
  jn: "Figural",             // jenis kemampuan
  tb: {h:[...], r:[[...]]},  // tabel data (opsional), dirender aman
  fig: {tp, cells:[panel|null]}, fo:[panel x5],   // figural (opsional)
  sc:[...], rb:[...], ukur:"..." }               // TKP: skor eksplisit, alasan per opsi, kompetensi
```

- **Soal lama** tidak diberi field baru. Kategorinya diturunkan oleh `tagOf(subtes, q, idSet)` dari label `q.t`. Untuk TWK "Pilar Negara", tema dipilih dari kata kunci di teks soal (UUD/pasal/lembaga → UUD 1945, Pancasila/sila/Garuda → Pancasila, selain itu → Pilar NKRI). Tingkat kesulitan soal lama: set `*-dasar-*` = Dasar, `*-hots-*` = HOTS, selain itu Menengah.
- **Tanpa duplikasi**: `bankRefs()` dan `toRefs()` hanya membuat rujukan `{set, i, q}`. Membuka soal dari peta kurikulum membuka set aslinya di nomor itu, jadi jawaban tetap tersimpan di `P.ans[idSet]`.
- **Set baru**: `tiu-figural-1` (12), `tiu-numerik-1` (9), `twk-bahasa-1` (6), `tkp-rubrik-1` (6). Total 33 soal orisinal. Semuanya ditambahkan di akhir daftar, jadi set pertama setiap subtes tetap sama.

## 6. Modul figural

- **Data visual terstruktur**: setiap panel berisi elemen `{sh, fl, r, s, x, y}`. `sh` adalah salah satu dari 9 bentuk tetap (lingkaran, persegi, segitiga, belah ketupat, segi lima, segi enam, bintang, tanda tambah, panah). `fl` adalah isian (putih, hitam, setengah, bertitik). `r` adalah rotasi, `s` ukuran, `x`/`y` posisi. `fr` menambah bingkai.
- **Renderer SVG internal** (`panelSvg`) hanya menyusun SVG dari angka yang dibatasi dan nama bentuk dari daftar tetap. Data soal tidak berisi SVG atau HTML mentah. Elemen tidak valid dibuang dan dicatat di `FIG_ERR`, yang diuji harus kosong.
- **Tipe**: matriks 3×3 (`matriks`), serial (`serial`), analogi (`analogi`, tampil A : B = C : ?), klasifikasi (`klasifikasi`, hanya opsi).
- **Aksesibilitas**: gambar soal punya `role="img"` dan deskripsi teks yang dibuat otomatis dari data yang sama (misalnya "Matriks 3 kali 3. Baris 1: lingkaran putih besar; ..."). Setiap opsi punya teks tersembunyi untuk pembaca layar. SVG diberi `aria-hidden`.
- **Responsif**: panel memakai `aspect-ratio` dan lebar relatif. Sudah diuji tanpa gulir samping di 360 px dan 1366 px.
- **Penilaian**: memakai sistem latihan yang ada (`P.ans`, `setStat`, benar 5). Di tryout, pengacak opsi ikut mengacak `fo` untuk paket yang diacak; `skd-2` tidak mengacak ulang (lihat bagian 10).
- **Pembahasan** menjelaskan aturan pola dan alasan pilihan pengecoh.

## 7. Validasi rubrik TKP

Aturan validasi `cekRubrik`: 5 opsi, setiap skor bilangan bulat 1–5, tepat satu skor 5, tidak ada skor kembar, dan setiap opsi punya alasan. Validasi **tidak mengubah skor**. Soal yang tidak lolos ditandai `q.review` dan tampil "Perlu review".

| Kelompok | Jumlah | Hasil |
| --- | --- | --- |
| Rubrik eksplisit baru (`tkp-rubrik-1`) | 6 | 6 lolos. Skor tersimpan persis seperti ditulis. |
| Soal TKP lama yang dulu memakai skor kembar | 39 | Ditulis ulang (PR lanjutan, keputusan Randy 15-12-2026): skor 1–5 berbeda, alasan per opsi, dan kompetensi yang diukur. Opsi skor 5 tidak berubah. 45/45 rubrik eksplisit lolos. |
| Soal TKP lama lain (skor sudah 1–5 berbeda) | 21 | Alasan per opsi dan kompetensi ditambahkan (tahap 1); skor tidak diubah. |
| Set baru `tkp-rubrik-2` dan `tkp-rubrik-3` (tahap 1) | 25 | Ditulis dengan rubrik eksplisit sejak awal. Setiap tema TKP kini punya 6 soal latihan. |
| Set baru `tiu-figural-2` dan `tiu-analitis-1` (tahap 2) | 15 | Figural memakai renderer SVG yang sama (tanpa SVG mentah). Setiap tipe figural (serial, analogi, matriks) dan verbal analitis kini punya minimal 6 soal latihan. Uji K14. |

Perapian skor otomatis lama sudah **dicabut**. Kini skor setiap soal TKP dipakai persis seperti ditulis penyusun. Nilai di riwayat tryout tetap seperti tersimpan, karena riwayat menyimpan angka totalnya. Bila hasil tryout lama dibuka ulang, rincian per soal dihitung dengan rubrik baru, jadi bisa sedikit berbeda dari total yang tercatat.

## 8. Hasil uji regresi

`bash tests/jalankan.sh` lulus (exit 0):

- Bank soal: 248 soal unik setelah tahap 3 (rujukan `twk-1` dan `skd-2` ke soal yang sama tidak dihitung dua kali dan tidak dianggap duplikat), 0 masalah, 0 duplikat. Ukuran tryout: skd-1 30/35/45 (tetap), skd-2 30/35/45 (baru), kilat-1 10/10/10, twk-1 20. Ambang batas tetap.
- E2E tamu, tryout, penilaian, layar: semua lulus, tanpa perubahan.
- Akun dan sinkron (Firebase tiruan): semua lulus, tanpa perubahan.
- Aksesibilitas (temuan QA Phase 4): semua lulus.
- **Baru**, `tests/kurikulum.js` (45 uji): progres lama tetap terbaca, id set lama tetap, semua soal punya kategori, semua kompetensi resmi terwakili, data figural valid, rubrik eksplisit lolos untuk semua 91 soal TKP dan tidak dinormalisasi, tidak ada lagi skor kembar, setiap tema TKP punya minimal 6 soal, verbal analitis dan tiap tipe figural punya minimal 6 soal, format tryout lengkap 110/100, Tryout SKD 2 (format, 12 figural, semua kompetensi resmi, tanpa soal kembar dengan SKD 1, skor maksimal 550 lulus, figural tampil di layar tryout), label simulasi singkat, figural tampil dengan deskripsi, tanpa gulir samping di 360 px, jawaban figural dinilai, rubrik per opsi tampil, tabel tampil, peta kurikulum (11 tema TIU, 8 tema TWK, filter kompetensi, tanpa duplikasi), submateri Bahasa, dan tidak ada error JavaScript.

## 9. File yang diubah

| File | Perubahan |
| --- | --- |
| `index.html` | `KUR`, `tagOf`, `bankRefs`/`toRefs` (kategori). Renderer figural (`figPanel`, `panelSvg`, `panelDesc`, `figHtml`, `oHtml`), tabel soal (`tblHtml`), rubrik (`rubrikHtml`, `cekRubrik`, `validasiTKP`, `RAW_SC`). 4 set baru. 4 bab materi baru. Halaman `#kurikulum-<subtes>` beserta tombolnya di Materi dan Latihan. Hook render di latihan, hasil latihan, tryout, dan hasil tryout. Label deskripsi tryout (lengkap vs singkat; id, isi, dan durasi tidak berubah). CSS figural/tabel/peta. |
| `tests/kurikulum.js` | Uji baru Phase 5.2. |
| `tests/jalankan.sh` | Menjalankan `tests/kurikulum.js`. |
| `tests/mk.sh` | Membuka `KUR`, `tagOf`, `FIG_ERR`, `VAL_TKP`, `SUB` untuk uji. |
| `tests/bank.js` | Cek duplikat untuk soal figural kini membandingkan gambarnya, bukan hanya teks perintahnya yang sengaja seragam. |
| `docs/kurikulum-alfaiz.md` | Laporan ini. |
| `README.md` | Bagian peta kurikulum dan daftar uji. |

Yang **tidak** disentuh: key localStorage (`skd-belajar-v1`, `skd-belajar-tamu`), struktur `P`, Firebase dan aturan Firestore, `scoreTO`/`ambangTO`/`PG`, isi dan id paket tryout, serta riwayat tryout.

## 10. Tahap 3: Tryout SKD 2

- **Id** `skd-2`, ditaruh tepat setelah `skd-1` di daftar tryout. `skd-1`, `kilat-1`, dan `twk-1` tidak berubah (id, isi, urutan soal, durasi).
- **Format**: TWK 30, TIU 35, TKP 45, 110 soal, 100 menit, ambang 65/80/166 (sama dengan `skd-1`, KepmenPANRB 674/2026).
- **Komposisi per kompetensi**:
  - TWK: empat konsensus 8, integritas 6, Bahasa Indonesia 6, nasionalisme 5, bela negara 5.
  - TIU: verbal 11 (analitis 7, silogisme 2, induktif 2), numerik 12 (berhitung, deret, perbandingan kuantitatif, soal cerita masing-masing 3), figural 12 (matriks, serial, analogi masing-masing 4). Urutannya verbal, numerik, lalu figural.
  - TKP: pelayanan publik 8, profesionalisme 8, jejaring kerja 8, adaptasi TIK 7, sosial budaya 7, anti radikalisme 7.
- **Sumber soal**: tidak ada soal baru. Paket ini hanya berisi rujukan (`SKD2_REF`, pasangan set + nomor) ke soal yang sudah ada di set latihan dan Tryout Kilat 1, jadi tidak ada data yang disalin dan tidak ada penambahan soal massal. Tidak ada soal yang sama dengan `skd-1`. Konsekuensinya, sebagian soal mungkin sudah pernah dikerjakan di latihan. Deskripsi paket menyebut hal ini.
- **Opsi tidak diacak ulang**. Soal yang dirujuk tampil sama seperti di latihan (soal dari Kilat 1 memakai urutan acak Kilat 1).
- **Urutan `SKD2_REF` tidak boleh diubah**, karena jawaban tryout yang berjalan dan riwayatnya disimpan per nomor soal.
- `validasiTKP` kini menghitung soal yang dirujuk ulang sekali saja, jadi angka 91 rubrik TKP tetap.
- Rujukan yang rusak dicatat di `findTO("skd-2").err` dan membuat uji K15 gagal.
- **Cek ulang tahap 2** (PR 17 merged sebelum sempat di-review CodeRabbit): keenam soal verbal analitis diperiksa dengan pencarian semua kemungkinan susunan. Setiap soal punya tepat satu jawaban, dan jawaban itu sama dengan kuncinya.
