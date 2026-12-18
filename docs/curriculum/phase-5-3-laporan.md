# Laporan Phase 5.3: Deep Learning & Comprehensive Question Coverage

Branch `feature/phase-5-3-deep-learning`. Audit awal pada commit `74436a6` (merge PR 19). Semua angka di laporan ini dihitung oleh kode (`cakupan()` di `index.html` dan `tests/cakupan.js`), bukan ditulis tangan. Uji penuh: `bash tests/jalankan.sh` → **207 LULUS, 0 GAGAL**.

## A. Executive Summary

- Bank soal unik naik dari **282 menjadi 478** (TWK 81 → 133, TIU 110 → 242, TKP 91 → 103). Ada 196 soal baru. Semuanya orisinal, dan tidak ada soal kembar atau yang hanya diubah redaksinya (uji kemiripan 3-gram ≥ 80%).
- Kurikulum kini punya **94 subkonsep** (TWK 70, TIU 18, TKP 6). Ke-94 subkonsep itu sudah punya materi, contoh penerapan, dan latihan. Sebelum fase ini, 27 subkonsep belum punya soal sama sekali.
- Kunci soal baru diverifikasi ulang oleh mesin uji yang terpisah dari kode web:
  - 63 soal hitungan dihitung ulang.
  - 5 soal X–Y diuji ke semua pasangan nilai.
  - 15 soal silogisme dan logika dibuktikan ke semua model himpunan atau proposisi.
  - 4 soal analitis diuji dengan mencoba semua susunan.
  - 25 soal figural diuji dengan mesin pola.
  - Uji mutasi memastikan kunci yang sengaja diubah pasti tertangkap.
- Setiap soal kini menyimpan subkonsep, pola soal, dan **label kesulitan eksplisit**. Label itu dihitung dari tujuh skor karakteristik, tidak lagi ditebak dari nama set. Kalibrasi ulang mengoreksi 5 label lama.
- Temuan audit T1–T7 ditangani. Rinciannya ada di bagian D. Hal yang belum selesai disebut terus terang di bagian L.

## B. Sumber dan Batasannya

| Sumber | Peran | Cara dipakai | Batasan |
|---|---|---|---|
| C. KepmenPANRB 674/2026 (JDIH PANRB) | Dasar resmi kompetensi dan format SKD | Kompetensi TWK/TIU/TKP, 110 soal, 100 menit, nilai ambang | Diperiksa dari PDF JDIH pada 13-12-2026 |
| A. Al Faiz SKD 2026 | Peta tema dan gaya HOTS | Lewat `knowledge/claude/peta-materi-skd-al-faiz.md` | **PDF tidak bisa dibaca dari container** (60 MB, berkas Drive milik orang lain). Tidak ada isi buku yang dipakai di luar peta tema itu. |
| B. The Master Sang Tutor 2024/2025 | Teknik dan contoh konsep | Hasil OCR pindaian, hanya untuk mengecek konsep dan teknik | Edisi 2024/2025 tidak mengalahkan aturan 2026. Tidak ada soal, opsi, pembahasan, atau ilustrasi yang disalin. |
| Peraturan perundang-undangan | Dasar hukum soal TWK | Daftar `REF` di `index.html`, lengkap dengan tautan resmi (bagian K) | Lihat status pengecekan per peraturan di bagian K |

Perbedaan antarsumber yang dicatat:
- Analogi kata dan klasifikasi gambar tidak disebut dalam kisi-kisi 2026, jadi tetap diberi label "latihan pendukung".
- Ketaksamaan gambar juga diberi label pendukung.
- Buku 2024/2025 masih memuat pola lama yang lebih banyak hafalan, sedangkan soal TWK baru di fase ini berbentuk kasus dan penalaran, sesuai kisi-kisi 2026.

## C. Gap Audit (sebelum Phase 5.3, commit 74436a6)

- Setiap modul hanya punya 1 contoh terurai, dan materi belum dipecah per subkonsep. Persentase "materi tersedia" untuk TWK tercatat 0% menurut kata kunci subkonsep.
- 27 subkonsep tanpa soal sama sekali: 25 di TWK, ditambah analogi kata dan ketaksamaan gambar di TIU.
- Pola kasus TKP yang terwakili baru 44 dari 49.
- Banyak pembahasan dangkal: 32 pembahasan TWK di bawah 150 karakter, dan 50 pembahasan TIU di bawah 120 karakter.
- Label kesulitan berasal dari nama set. Akibatnya beberapa soal berlabel HOTS sebenarnya berkarakter sulit atau menengah.
- Rubrik TKP memaksa lima skor berbeda (aturan "skor kembar"), padahal tidak selalu ada dasar untuk membedakannya.
- Soal BPK (twk-gaya-buku #1) merujuk tindak lanjut rekomendasi ke Pasal 23E UUD. Dasar yang tepat adalah UU 15/2004 Pasal 20.
- Uji Phase 5.2 hanya mencetak GAGAL tanpa menghentikan `jalankan.sh`.

## D. Penanganan Temuan Audit

| Temuan | Penanganan |
|---|---|
| T1 materi dangkal | `SUBMAT`: 94 submateri. Setiap submateri berisi definisi dan karakteristik, isi, klasifikasi, dan contoh penerapan. Ke-32 modul kini punya minimal 2 contoh terurai, tips, dan peta submateri. Lihat bagian E. |
| T2 variasi TIU | 132 soal TIU baru, mencakup semua pola di blueprint kecuali beberapa pola figural (bagian L). Silogisme ditambah jika–maka, ingkaran, ekuivalensi, dan premis individu. Figural ditambah matriks 2×2, refleksi, rotasi panel, klasifikasi, dan ketaksamaan. |
| T3 variasi TKP | Pola konteks kasus dicatat per soal. Ada 12 kasus baru, sehingga ke-49 konteks kini terwakili. Kasus berbeda situasi dan nilai yang diuji, bukan hanya nama tokoh atau tempatnya. |
| T4 kalibrasi kesulitan | Tujuh karakteristik (0–2) dijumlahkan menjadi skor 0–14: 0–3 dasar, 4–6 menengah, 7–9 sulit, 10–14 HOTS. Skor dan labelnya tersimpan di setiap soal (`dk`, `lv`), dan uji C2 memastikan keduanya konsisten. |
| T5 jumlah soal yang jujur | Ada pemisahan antara soal tampil, soal unik, subkonsep, dan sebaran kesulitan. Kartu tryout kini menyebut jumlah soal yang pertama kali muncul di paket itu. SKD 2 tertulis "0 soal baru, disusun ulang dari bank". |
| T6 uji kurikulum | `tests/cakupan.js` masuk ke `jalankan.sh`. `jalankan.sh` kini gagal bila ada satu baris GAGAL dari skrip mana pun, dan menampilkan ringkasan. |
| T7 rujukan dan rubrik | Soal BPK kini merujuk UU 15/2004 Pasal 20 ayat (1), (3), (5) dan Pasal 26 ayat (2). Kuncinya tidak berubah. Aturan "skor kembar" dicabut: skor sama diperbolehkan bila alasannya ditulis, contohnya p53-tkp-04. Tidak ada perapian skor otomatis. |

## E. Pendalaman Materi

Setiap modul sekarang memuat bagian-bagian berikut:
- tujuan, peta submateri, dan pengantar
- submateri per subkonsep, yang terdiri atas:
  - definisi dan karakteristik
  - isi
  - klasifikasi
  - contoh penerapan
- strategi, tips, dan rumus (bila relevan)
- kesalahan umum
- minimal dua contoh terurai lengkap (5 opsi, langkah, dan alasan tiap opsi)
- ringkasan dan latihan lanjutan

Uji C12 dan C13 memeriksa kelengkapan struktur ini dan tampilannya di HP (360 px) serta laptop (1366 px).

## F. Bank Soal Baru

| Set baru | Jumlah | Isi |
|---|---|---|
| tiu-p53-hitung | 20 | berhitung, pecahan |
| tiu-p53-persen | 20 | persentase, perbandingan |
| tiu-p53-cerita | 18 | soal cerita, deret, X–Y |
| tiu-p53-tabel | 10 | dua tabel, termasuk evaluasi dan prediksi |
| tiu-p53-silogisme | 15 | kategoris, proposisi, ingkaran, ekuivalensi |
| tiu-p53-analogi | 15 | analogi kata (pendukung) |
| tiu-p53-penalaran | 9 | induktif dan analitis |
| tiu-p53-figural | 25 | matriks, serial, analogi, klasifikasi, ketaksamaan |
| tkp-p53-kasus | 12 | konteks baru dan kasus sulit/HOTS |
| twk-p53-nilai | 14 | nasionalisme, integritas, bela negara |
| twk-p53-konsensus | 28 | Pancasila, UUD, NKRI, Bhinneka Tunggal Ika |
| twk-p53-bahasa | 10 | ide pokok, kalimat penjelas, makna kata, antarparagraf, tersirat |

Soal baru memakai ID baru (`p53-…`). ID soal lama, key localStorage, Firebase, penilaian, riwayat tryout, dan isi tryout tidak berubah.

Sebaran kesulitan untuk 196 soal baru:

| Tingkat | Jumlah | Persen | Target |
|---|---|---|---|
| Dasar | 57 | 29% | 30% |
| Menengah | 79 | 40% | 40% |
| Sulit | 47 | 24% | 20% |
| HOTS | 13 | 7% | 10% |

Sebaran untuk seluruh bank (478 soal) adalah 36% dasar, 41% menengah, 17% sulit, dan 7% HOTS. HOTS masih di bawah target 10%, karena soal HOTS hanya diberi label bila skor karakteristiknya memang mencapai 10 atau lebih.

## G. Pembahasan

- **TIU** memakai struktur: Diketahui, Metode, Langkah, Hasil, Cara cepat (bila ada), dan Opsi lain.
- **TWK** memakai struktur: Konsep, Penalaran atau Mengapa benar, Opsi lain, Dasar hukum (bila ada), dan Penerapan.
- **TKP** memakai struktur berikut, ditambah alasan untuk setiap skor:
  - Situasi
  - Kompetensi
  - Nilai
  - Tindakan terbaik
  - Risiko opsi lemah
  - Pelajaran

Uji C10 memastikan seluruh 196 soal baru memuat bagian-bagian itu. Masih ada 170 soal lama yang pembahasannya belum lolos cek mutu. Jumlah ini dilaporkan di uji sebagai INFO, bukan disembunyikan.

## H. Matriks Cakupan

Kurikulum memiliki tampilan baru "Subkonsep & cakupan". Statusnya bertingkat: Belum tersedia → Materi tersedia → Materi dan contoh tersedia → Latihan tersedia → Sudah divalidasi.

| Subtes | Subkonsep | Materi | Punya soal | Memenuhi target | Sudah divalidasi | Pola terwakili |
|---|---|---|---|---|---|---|
| TWK | 70 | 100% | 100% | 0% (target 10 per subkonsep) | 0% | 106/280 |
| TIU | 18 | 100% | 100% | 67% (12/18, target 15) | 6% (1) | 116/133 |
| TKP | 6 | 100% | 100% | 100% (target 15) | 0% | 49/49 |

Status "Sudah divalidasi" sengaja ketat. Syaratnya, target jumlah terpenuhi dan **semua** soal di subkonsep itu lolos cek mutu pembahasan serta kalibrasi. Karena soal lama belum diperdalam, sebagian besar subkonsep berhenti di status "Latihan tersedia". Laporan ini tidak mengklaim seluruh kemungkinan soal sudah tercakup.

Statistik juga kini menampilkan **rekomendasi belajar**. Subkonsep yang sudah dikerjakan minimal 2 soal dengan akurasi di bawah 70% ditampilkan sebagai rekomendasi, lengkap dengan tombol untuk langsung berlatih.

## I. Verifikasi

`tests/cakupan.js` menulis ulang mesin pemeriksa secara terpisah dari kode web. Isi pemeriksaannya:
- C1–C2: blueprint dan konsistensi kalibrasi.
- C3: cakupan.
- C4: soal kembar dan soal hampir kembar.
- C5: hitung ulang soal hitungan, termasuk `tb` (isi tabel yang dibaca langsung dari tabel soal), `dekat` (opsi terdekat), dan `cxy` (semua pasangan X–Y).
- C6: bukti silogisme dan logika ke semua model himpunan, serta pencarian semua susunan untuk soal analitis.
- C7: mesin pola figural (rotasi, isian, bentuk, ukuran, posisi, jumlah, cermin, rotasi panel, tambah, dan kurang unsur) dan keunikan teks alternatif opsi gambar.
- C8: rubrik TKP.
- C9: rujukan TWK dan tautan resminya.
- C10: mutu pembahasan.
- C11: format tryout 30/35/45, 110 soal, 100 menit, serta keunikan soal per tryout.
- C12–C13: struktur dan tampilan modul.
- C14: tidak ada error JavaScript.

Uji mutasi dijalankan dengan mengubah kunci 1 soal hitungan, 1 silogisme, dan 1 figural. Ketiganya tertangkap sebagai GAGAL.

## J. Tryout

Format tryout SKD lengkap tetap 30/35/45, 110 soal, dan 100 menit sesuai KepmenPANRB 674/2026. Aturan sekolah kedinasan tidak dicampurkan. Opsi 130 menit hanya berlaku untuk jalur Disabilitas netra, sesuai Lampiran I huruf F.

Jumlah soal per paket:

| Paket | Soal | Soal pertama kali muncul di paket ini |
|---|---|---|
| SKD 1 | 110 | 110 |
| SKD 2 | 110 | 0 (disusun ulang dari bank) |
| Kilat 1 | 30 | 30 |
| TWK 1 | 20 | 0 |

Isi tryout tidak diubah agar riwayat tetap sah.

## K. Rujukan Regulasi

| ID | Peraturan | Tautan | Status |
|---|---|---|---|
| uud1945 | UUD NRI 1945 (setelah perubahan keempat) | https://jdih.kemenkeu.go.id/download/9d9e91bd-e9f0-4e8c-86f1-c6841cf834f3/UUD1945dlmsatunaskah.pdf | Tautan dicek. Pasal yang dikutip (1, 5, 6A, 7C, 17, 18, 20, 22D, 23, 24, 24A, 24C, 27, 29, 36A, 37) **perlu dicocokkan ulang baris per baris oleh peninjau** |
| uu15-2004 | UU 15/2004 Pasal 20, 21, 26 | https://jdih.kemenkeu.go.id/fullText/2004/15TAHUN2004UU.htm | Teks pasal dicek |
| uu23-2019 | UU 23/2019 Pasal 4 ayat (2), Pasal 7 ayat (3) | https://peraturan.bpk.go.id/Details/123685/uu-no-23-tahun-2019 | Teks pasal dicek |
| uu30-2014 | UU 30/2014 Pasal 17, 18, 42, 43 | https://peraturan.bpk.go.id/Details/38695/uu-no-30-tahun-2014 | Pasal 17 ayat (2), 42 ayat (1), dan 43 ayat (1) dicek. **Rincian Pasal 18 perlu dicek ulang** |
| uu25-2009 | UU 25/2009 Pasal 4 | https://peraturan.bpk.go.id/Details/38748/uu-no-25-tahun-2009 | Teks pasal dicek |
| uu23-2014 | UU 23/2014 Pasal 1, Pasal 10 ayat (1) | https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014 | Tautan dicek. **Bunyi pasal perlu dicek ulang** |
| uu12-2011 | UU 12/2011 Pasal 2 dan 7 | https://peraturan.bpk.go.id/Details/39188/uu-no-12-tahun-2011 | Tautan dicek. **Bunyi pasal perlu dicek ulang** |
| uu20-2023 | UU 20/2023 tentang ASN (asas netralitas) | https://peraturan.bpk.go.id/Details/269470/uu-no-20-tahun-2023 | Tautan dicek. Nomor pasal sengaja tidak disebut. **Perlu dicek ulang** |
| uu24-2009 | UU 24/2009 | https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009 | Tautan dicek |
| uu3-2002 | UU 3/2002 | https://peraturan.bpk.go.id/Details/44421/uu-no-3-tahun-2002 | Tautan dicek |
| uu27-2022 | UU 27/2022 | https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022 | Tautan dicek |
| kepmen674 | KepmenPANRB 674/2026 | https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf | Dicek 13-12-2026 |
| eyd5 | EYD Edisi V | https://ejaan.kemdikbud.go.id/ | **Belum dicek dari container**, tandai review |

## L. Sisa Pekerjaan dan Butir yang Memerlukan Review Ahli

- **Target TWK belum tercapai.** Target 10 soal per subkonsep untuk 70 subkonsep berarti sekitar 700 soal, sedangkan saat ini baru ada 133. Fase ini sengaja memprioritaskan agar setiap subkonsep punya soal bermutu, bukan mengejar jumlah.
- **TIU di bawah target 15 per subkonsep:**
  - pola kalimat (2)
  - figural matriks (13)
  - serial (13)
  - analogi gambar (12)
  - klasifikasi (5)
  - ketaksamaan (3)
- **Pembahasan lama.** Ada 170 soal lama dengan pembahasan yang belum lolos cek mutu. Soal-soal ini perlu diperdalam bertahap tanpa mengubah kunci.
- **Memerlukan review ahli:**
  - Rujukan yang ditandai "perlu dicek ulang" di bagian K.
  - Rubrik TKP adalah rubrik latihan, bukan kunci resmi BKN. Kasus p53-tkp-04 memakai skor kembar beralasan.
  - Soal analogi kata p53-ana-10 (dua rumpang) dan p53-ana-15 (capaian vs target) berpotensi diperdebatkan.
  - Soal X–Y dan tabel yang memakai "paling mendekati" menuntut pembulatan, dan pembahasannya menyebut nilai pastinya.
- **Aksesibilitas figural.** Deskripsi teks otomatis memakai kata ukuran yang kasar. Dua soal kini memakai teks alternatif manual (`fig.alt`), dan batas posisi kiri/kanan diperhalus (≤ 35 dan ≥ 65).
- **Al Faiz.** Isi Al Faiz di luar peta tema belum diperiksa. Bila PDF dapat diakses, perlu audit silang tema per bab.

## M. Penilaian Akhir

**Cukup** (mendekati Baik). Dasar penilaiannya:
- Materi sudah **Baik**. Ke-94 subkonsep punya submateri, contoh, dan tips, dan setiap modul punya dua contoh terurai.
- Kebenaran kunci soal baru sudah **Baik**. Seluruh soal hitungan, logika, analitis, dan figural baru dibuktikan otomatis.
- Cakupan TKP sudah **Baik**: target terpenuhi dan semua 49 konteks terwakili.
- Cakupan TIU **Cukup**: 12 dari 18 subkonsep memenuhi target.
- Cakupan TWK masih **Kurang**: semua subkonsep punya soal, tetapi tidak ada yang mencapai 10 soal.
- Status "Sudah divalidasi" baru tercapai di 1 dari 94 subkonsep, karena soal lama belum diperdalam.

## Lampiran: perbaikan setelah review CodeRabbit (17-12-2026)

- UU 30/2014: materi kini memakai rincian Pasal 18 ayat (1)–(3). Bertindak di luar cakupan bidang atau materi wewenang adalah mencampuradukkan wewenang, bukan melampaui wewenang.
- Jenis paragraf: ineratif (kalimat utama di tengah) dipisah dari campuran (di awal dan di akhir).
- p53-sil-04 diberi premis bahwa dokumen rahasia ada. p53-sil-12 memakai premis yang sama dengan pemeriksa logika. Kuncinya tetap.
- p53-tab-08: pembahasan tidak lagi menyebut realisasi Layanan sebagai yang terkecil.
- p53-fig-04: teks alternatif menyebut ukuran tiap baris.
- p53-twk-30: kantor perwakilan di luar negeri diganti pameran promosi potensi daerah. Dasarnya PP 28/2018 Pasal 23 ayat (2) dan Pasal 27 ayat (1) huruf c, yang melarang daerah membuka kantor perwakilan di luar negeri. Kuncinya tetap B.
- Kartu tryout kini menulis "pertama kali muncul di paket ini". Cakupan membedakan subkonsep yang soalnya hanya ada di tryout.
- Tombol rekomendasi dan cakupan membuka soal yang belum dijawab. Bila semua sudah dijawab, tombolnya bertuliskan "Tinjau".
- Modul tkp-lensa dan tkp-strategi kini punya dua contoh terurai, sehingga pengecualian di C12 dihapus.
- tests/bank.js kini mewajibkan alasan per opsi (rb) untuk soal TKP dengan skor kembar.
