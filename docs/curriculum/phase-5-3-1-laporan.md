# Laporan Phase 5.3.1 — Content Quality Assurance & Coverage Remediation

Tanggal: 18-12-2026 · Branch: `feature/phase-5-3-1-quality-assurance` (dibuat dari `feature/phase-5-3-deep-learning`, PR 20 belum merge) · Dasar resmi: KepmenPANRB 674/2026. Buku Al Faiz 2026 dan The Master 2024/2025 hanya rujukan peta tema dan teknik; tidak ada soal, opsi, pembahasan, atau ilustrasi buku yang disalin.

## Ringkasan

| Hal | Hasil |
|---|---|
| Soal lama yang diaudit | 170 (TWK 61, TIU 72, TKP 37) + 10 soal Phase 5.3 yang ambigu = 180 entri audit |
| Kunci jawaban yang diubah | **0**. Semua kunci dihitung/diperiksa ulang; uji C15 membandingkan 180 kunci/skor dengan snapshot sebelum audit |
| Pembahasan diperbaiki | 170 soal lama kini lolos cek mutu (sebelumnya 170 gagal); pembahasan lama tetap disimpan (`eLama`) |
| Koreksi substantif | 2 soal (teks opsi diperjelas, kunci tetap) |
| Rujukan hukum | 14 dari 16 rujukan dicocokkan ke naskah resmi; EYD V dan teks pasal gratifikasi ditandai perlu review |
| Soal ambigu | 10 soal Phase 5.3 diperbaiki (analogi, X–Y, prosedur pembulatan) |
| Blueprint TWK | 70 subkonsep dikelompokkan ke 30 unit pembelajaran bertarget kebutuhan (total 234 soal) |
| Soal baru | 37 (16 TWK kasus/HOTS, 6 pola kalimat, 15 figural); bank unik 478 → 515 |
| Uji regresi | `bash tests/jalankan.sh`: **215 LULUS, 0 GAGAL** |

## 1. Daftar 170 soal yang diperiksa

Kategori audit disimpan di setiap soal (`q.qa531`) dan ditampilkan uji C15:

| Kategori | Jumlah | Arti |
|---|---|---|
| Valid (kategori 1) | 161 | Kunci dan konsep benar; hanya pembahasan yang diperdalam |
| Koreksi pembahasan (kategori 2) | 2 | skd-1#15 (klaim contoh buku yang tak terverifikasi dihapus), tiu-numerik-1#8 (prosedur pembulatan ditulis) |
| Perlu review kunci (kategori 3) | 5 | tkp-rubrik-3#11, skd-1#75, skd-1#89, skd-1#106, kilat-1#29: urutan skor tengah (2–4) masih bisa diperdebatkan; skor 5 tidak berubah. Ditandai `review-rubrik`, tidak diubah |
| Bermasalah/koreksi substantif (kategori 4) | 2 | twk-hots-1#2 (opsi B "Rantai" diberi penjelasan makna agar tidak ganda tafsir), kilat-1#30 (opsi "Melaporkan orang tua mereka" → "Memberi tahu orang tua mereka" agar tidak bermuatan negatif yang tak dimaksud) |
| Ambigu diperbaiki | 10 | soal Phase 5.3, lihat bagian 6 |

Daftar lengkap per kategori ada di Tabel A (lampiran).

## 2–4. Soal valid, pembahasan diperbaiki, kunci perlu koreksi

- 161 soal valid; 170 pembahasan ditulis ulang mengikuti standar: TWK (Konsep, Penalaran/Mengapa benar, Opsi lain, Dasar hukum bila relevan, Penerapan), TIU (Diketahui, Metode, Langkah, Hasil, Cara cepat bila ada, Opsi lain), TKP (Situasi, Kompetensi, Nilai, alasan skor tiap opsi, Tindakan terbaik, Risiko, Pelajaran).
- Rubrik TKP tetap disebut **rubrik latihan**, bukan kunci resmi BKN.
- Kunci yang perlu dikoreksi: **tidak ada**. Hitungan diulang manual dan oleh mesin (C5), silogisme dengan semua model himpunan (C6), analitis dengan pencarian semua susunan (C6), figural dengan mesin pola independen (C7).

## 5. Validasi hukum

Sumber resmi yang dibaca (lewat WebFetch, 18-12-2026): naskah UUD 1945, UU 30/2014, UU 23/2014 (dan UU 9/2015), UU 12/2011 (dan UU 15/2019, UU 13/2022), UU 20/2023, UU 25/2009, UU 24/2009 (status Putusan MK 4/PUU-X/2012 dan pencabutan Pasal 66–71 oleh UU 1/2023), UU 15/2004, UU 28/1999, UU 23/2019 (jdih.setkab, jdih.kemenkeu, peraturan.bpk.go.id). Hasil per rujukan tersimpan di `REF[..].cek` di index.html.

Belum dapat dipastikan, sehingga tidak dibuat penjelasan hukum tambahan:
- **EYD V**: situs Badan Bahasa tidak dapat diakses dari lingkungan kerja; 3 soal (twk-bahasa-1#5, #6, skd-1#26) ditandai perlu review.
- **Gratifikasi (Pasal 12B–12C)**: dicocokkan ke laman resmi KPK, tetapi teks pasal dan statusnya setelah KUHP baru (UU 1/2023) belum dibaca langsung.

Tabel B (lampiran) memuat setiap soal TWK yang memakai dasar hukum.

## 6. Soal ambigu

| Soal | Masalah | Perbaikan |
|---|---|---|
| p53-ana-10 | Hubungan analogi bisa dibaca dua arah | Pembahasan memuat uji kalimat hubungan untuk setiap opsi |
| p53-ana-15 | KOMPAS : ARAH punya lebih dari satu jawaban wajar | Batang soal diganti TERMOMETER : SUHU = INDIKATOR KINERJA : …; kunci (Capaian) tetap |
| p53-xy-02 | Membulatkan 1/56 menjadi 0,018 sebelum dibandingkan dengan Y membuat X dan Y tampak sama | Batang soal tetap; pembahasan ditambah pemeriksaan eksak dengan perkalian silang (500 < 504) |
| p53-hit-05, p53-per-10, p53-tab-03/04/05/09/10, tiu-numerik-1#8 | Pembulatan tidak dijelaskan | Prosedur pembulatan ditulis langkah demi langkah dan dicek ulang |

Tidak ada soal yang masih ambigu sehingga tidak ada yang ditandai untuk diganti.

## 7. Cakupan TWK

70 subkonsep Phase 5.3 ternyata banyak yang tumpang tindih (misalnya pengertian nasionalisme, identitas nasional, dan tantangan nasionalisme membahas konsep yang sama). Target "10 per subkonsep" (700 soal) tidak proporsional. Perubahan:
- `BP.unit`: 30 unit pembelajaran, semuanya di bawah lima kompetensi resmi (nasionalisme 4, integritas 4, bela negara 3, empat konsensus 13, bahasa Indonesia 6). Setiap subkonsep masuk tepat satu unit (uji C15). Target per unit 6–10 soal sesuai kebutuhan belajar (total **234**), alasan tertulis di setiap unit.
- Tampilan "Subkonsep & cakupan" TWK kini menampilkan kartu unit.
- 16 soal TWK baru diarahkan ke unit terlemah dengan tipe yang diminta: dilema etika (3), hak dan kewajiban konstitusional (2), konflik keberagaman (2), hubungan antarlembaga/putusan MK, sistem presidensial, BPK, penyalahgunaan wewenang, konflik kepentingan, kepentingan nasional, diplomasi budaya, penalaran bacaan (2). Sebaran: menengah 5, sulit 5, HOTS 6.
- Status jujur: **0 dari 30 unit sudah memenuhi target** (contoh: u-int-dilema 5/8, u-uud-hak 4/8, u-bhs-makna 2/6). Unit tidak dipenuhi dengan soal massal; sisanya pekerjaan tahap berikut.

## 8. Cakupan TIU

- Subkonsep "pendukung" (bukan kompetensi resmi Kepmen 674/2026: analogi kata, pola kalimat, klasifikasi dan ketaksamaan gambar) memakai target kebutuhan 8 soal; subkonsep resmi tetap 15.
- Soal baru: pola kalimat 6 (2 → 8), klasifikasi gambar 3 (5 → 8), ketaksamaan gambar 5 (3 → 8), matriks 2 (13 → 15), serial 2 (13 → 15), analogi gambar 3 (12 → 15).
- Figural baru memakai transformasi bermakna, bukan sekadar warna: simetri cermin, keseragaman bentuk, jumlah sisi total, putaran lawan cerminan (termasuk putaran 45°), dua aturan berjalan bersamaan dengan siklus berbeda, dan jebakan cermin lawan putaran 180°. Mesin pola di `tests/cakupan.js` ditambah tiga ciri klasifikasi (`cermin`, `seragam`, `totalSisi`) untuk membuktikan kuncinya.
- Hasil: TIU memenuhi target 100% subkonsep; pola TIU 116 → **121/133**.

## 9. Distribusi kesulitan

Label tidak diubah demi persentase; setiap label dihitung dari tujuh skor karakteristik (`dk`) dan diuji C2.

| | Dasar | Menengah | Sulit | HOTS | Total |
|---|---|---|---|---|---|
| Sebelum (Phase 5.3) | 170 (35,6%) | 195 (40,8%) | 82 (17,2%) | 31 (6,5%) | 478 |
| Sesudah | 172 (33,4%) | 212 (41,2%) | 94 (18,3%) | 37 (7,2%) | 515 |
| Target editorial | 30% | 40% | 20% | 10% | |

HOTS masih di bawah target. Penambahan HOTS berikutnya harus berupa soal baru yang benar-benar multi-langkah, bukan relabel.

## 10. Pemeriksaan buku

- **The Master 2024/2025**: dapat dibaca secara sah dari file proyek (pindaian; OCR `pdfimages` + `tesseract -l ind`). Daftar isi dicek ulang: TWK (integritas, nasionalisme, bela negara, pilar negara, bahasa Indonesia), TIU (analogi, silogisme, analitis, deret, pecahan, perbandingan kuantitatif, soal cerita, tabel, analogi gambar, ketaksamaan gambar, seri gambar), TKP enam kompetensi. Semua tema terpetakan di blueprint. Catatan: buku ini masih berdasar PermenPANRB 27/2021, sehingga tidak memuat penalaran matriks figural dan penalaran induktif dari Kepmen 674/2026; dua tema itu mengikuti Kepmen.
- **Al Faiz 2026**: **belum diperiksa isinya.** Berkas Drive 60 MB (milik orang lain) ditolak unduh oleh konektor (batas 10 MB) dan pembacaan teks kosong (pindaian). Randy sudah diminta menyimpan PDF di folder Downloads laptop agar bisa dibaca per bab. Integrasi substansi Al Faiz **tidak diklaim**; yang dipakai tetap hanya `peta-materi-skd-al-faiz.md`.

## 11. File yang diubah

- `index.html`: REF diperbarui; blok `/*@@P531-QA@@*/` (overlay audit 180 entri, tanpa mengubah id, kunci, skor); blok `/*@@P531-SOAL@@*/` (37 soal baru, set `twk-p531-hots`, `tiu-p531-polakalimat`, `tiu-p531-figural`); `BP.unit`, `TARGET_SK`, `cakupan()`, `cakupanHtml()`.
- `tests/cakupan.js`: ciri klasifikasi baru, C15 (overlay, kunci terkunci, kategori audit, pembahasan lama, unit TWK).
- `tests/kunci-531.json`: snapshot kunci/skor 180 soal sebelum audit.
- `tests/mk.sh`: mengekspos `QA531` dan `QA531_ERR` ke uji.
- `docs/curriculum/phase-5-3-1-laporan.md`: laporan ini.

Sumber data overlay dan soal: `/mnt/project-files/web-belajar/p531-src/` (`sisip531.py` dan `sisip531soal.py` menyisipkan isinya ke index.html).

Tidak diubah: id soal lama, key localStorage, Firebase, riwayat belajar, sistem dan penilaian tryout, mode tamu, integrasi materi.

## 12. Uji regresi

`bash tests/jalankan.sh` → **215 LULUS, 0 GAGAL** (Phase 5.3: 207). Termasuk bank soal, e2e tamu/tryout/penilaian, akun (Firebase tiruan), kurikulum, modul, aksesibilitas, dan cakupan (blueprint, kalibrasi kesulitan, verifikasi kunci hitungan/logika/figural, rubrik TKP, rujukan, mutu pembahasan, C15).

## 13. Masalah yang belum selesai

1. Al Faiz 2026 belum dibaca (menunggu PDF di laptop Randy).
2. EYD V dan teks pasal gratifikasi belum terverifikasi ke sumber resmi.
3. 5 soal TKP `review-rubrik` perlu keputusan pemilik tentang urutan skor tengah.
4. 30 unit TWK belum ada yang memenuhi target (234); HOTS 7,2% (target 10%).
5. 12 pola TIU belum punya soal (121/133).
6. Soal kilat-1 yang dipakai ulang di skd-2 tampil dengan id `skd-2#n` di daftar cakupan (hanya tampilan; id kanonik tetap `kilat-1#m`).

## Lampiran

### Tabel A. Daftar 180 soal yang diaudit

- **TIU · ambigu-diperbaiki** (10): p53-hit-05, p53-per-10, p53-xy-02, p53-tab-03, p53-tab-04, p53-tab-05, p53-tab-09, p53-tab-10, p53-ana-10, p53-ana-15
- **TIU · koreksi-pembahasan** (1): tiu-numerik-1#8
- **TIU · valid** (71): tiu-gaya-buku#1, tiu-gaya-buku#2, tiu-gaya-buku#3, tiu-gaya-buku#4, tiu-figural-1#3, tiu-figural-1#5, tiu-figural-1#6, tiu-figural-1#8, tiu-figural-1#9, tiu-figural-1#10, tiu-figural-1#11, tiu-numerik-1#1, tiu-numerik-1#2, tiu-numerik-1#3, tiu-numerik-1#4, tiu-numerik-1#5, tiu-numerik-1#6, tiu-numerik-1#9, tiu-figural-2#3, tiu-figural-2#7, tiu-figural-2#8, tiu-figural-2#9, tiu-analitis-1#1, tiu-analitis-1#2, tiu-analitis-1#3, tiu-analitis-1#4, tiu-analitis-1#5, tiu-analitis-1#6, tiu-numerik-2-09, skd-1#31, skd-1#34, skd-1#35, skd-1#36, skd-1#38, skd-1#39, skd-1#40, skd-1#41, skd-1#42, skd-1#43, skd-1#44, skd-1#45, skd-1#46, skd-1#47, skd-1#48, skd-1#49, skd-1#50, skd-1#51, skd-1#52, skd-1#53, skd-1#54, skd-1#55, skd-1#56, skd-1#57, skd-1#58, skd-1#59, skd-1#60, skd-1#61, skd-1#62, skd-1#63, skd-1#64, skd-1#65, kilat-1#12, kilat-1#17, kilat-1#11, kilat-1#13, kilat-1#14, kilat-1#15, kilat-1#16, kilat-1#18, kilat-1#19, kilat-1#20
- **TKP · review-rubrik** (5): tkp-rubrik-3#11, skd-1#75, skd-1#89, skd-1#106, kilat-1#29
- **TKP · substantif** (1): kilat-1#30
- **TKP · valid** (31): skd-1#76, skd-1#78, skd-1#80, skd-1#81, skd-1#83, skd-1#84, skd-1#85, skd-1#86, skd-1#88, skd-1#90, skd-1#91, skd-1#92, skd-1#93, skd-1#95, skd-1#96, skd-1#98, skd-1#99, skd-1#100, skd-1#101, skd-1#103, skd-1#105, skd-1#107, skd-1#108, skd-1#109, skd-1#110, kilat-1#26, kilat-1#27, kilat-1#28, kilat-1#22, kilat-1#21, kilat-1#24
- **TWK · koreksi-pembahasan** (1): skd-1#15
- **TWK · substantif** (1): twk-hots-1#2
- **TWK · valid** (59): twk-dasar-1#1, twk-dasar-1#2, twk-dasar-1#3, twk-dasar-1#5, twk-dasar-1#6, twk-dasar-1#7, twk-dasar-1#8, twk-dasar-1#9, twk-dasar-1#10, twk-hots-1#1, twk-hots-1#3, twk-hots-1#4, twk-hots-1#6, twk-hots-1#7, twk-hots-1#8, twk-gaya-buku#2, twk-gaya-buku#4, twk-gaya-buku#5, twk-bahasa-1#3, twk-bahasa-1#4, twk-bahasa-1#5, twk-bahasa-1#6, skd-1#1, skd-1#2, skd-1#3, skd-1#4, skd-1#5, skd-1#6, skd-1#7, skd-1#8, skd-1#9, skd-1#10, skd-1#11, skd-1#12, skd-1#13, skd-1#14, skd-1#16, skd-1#18, skd-1#19, skd-1#20, skd-1#21, skd-1#22, skd-1#23, skd-1#24, skd-1#25, skd-1#26, skd-1#27, skd-1#28, skd-1#30, kilat-1#5, kilat-1#7, kilat-1#6, kilat-1#1, kilat-1#4, kilat-1#2, kilat-1#3, kilat-1#8, kilat-1#9, kilat-1#10

### Tabel B. Validasi dasar hukum soal TWK

| ID Soal | Dasar Hukum | Status Verifikasi | Koreksi |
|---|---|---|---|
| twk-dasar-1#2 | UUD 1945 — Pasal 1 ayat (3), Pasal 24A ayat (1), Pasal 24C ayat (1) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-dasar-1#5 | UUD 1945; UU 3/2002 — Pasal 27 ayat (3) | UU 3/2002: rujukan umum tanpa kutipan pasal | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-dasar-1#9 | UUD 1945 — Pasal 28J, Pasal 28J ayat (1) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-dasar-1#10 | UUD 1945 Pasal 36A; UU 24/2009 Pasal 57 huruf b dan c (huruf d hanya disebut sebagai catatan: tidak mengikat menurut Putusan MK 4/PUU-X/2012, pembahasan tidak bertumpu padanya) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-hots-1#2 | UU 24/2009 — Pasal 48 ayat (2), Pasal 48 ayat (2) huruf a | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru; opsi B diperjelas (koreksi substantif) |
| twk-hots-1#8 | UU 23/2019 — Pasal 7 ayat (3) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-gaya-buku#1 | UU 15/2004 — Pasal 20 ayat (1), Pasal 20 ayat (3), Pasal 20 ayat (5), Pasal 23E, Pasal 26 ayat (2) | Terverifikasi ke naskah resmi | — |
| twk-bahasa-1#5 | EYD V | EYD V: perlu review (situs resmi Badan Bahasa tidak terjangkau) | Rujukan resmi ditambahkan ke pembahasan baru |
| twk-bahasa-1#6 | EYD V | EYD V: perlu review (situs resmi Badan Bahasa tidak terjangkau) | Rujukan resmi ditambahkan ke pembahasan baru |
| p53-twk-03 | UU 30/2014 — Pasal 17 ayat (2), Pasal 18 | Terverifikasi ke naskah resmi | — |
| p53-twk-04 | UU 30/2014 — Pasal 17, Pasal 17 ayat (2), Pasal 18 | Terverifikasi ke naskah resmi | — |
| p53-twk-07 | UU 30/2014 — Pasal 42 | Terverifikasi ke naskah resmi | — |
| p53-twk-09 | UU 23/2019 — Pasal 7 ayat (3) | Terverifikasi ke naskah resmi | — |
| p53-twk-10 | UU 23/2019 — Pasal 7 ayat (3) | Terverifikasi ke naskah resmi | — |
| p53-twk-11 | UU 23/2019 — Pasal 4 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-12 | UU 23/2019 — Pasal 4 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-14 | UU 25/2009 — Pasal 4 | Terverifikasi ke naskah resmi | — |
| p53-twk-15 | UUD 1945 | Terverifikasi ke naskah resmi | — |
| p53-twk-16 | UU 12/2011; UUD 1945 — Pasal 2, Pasal 27 ayat (1) | Terverifikasi ke naskah resmi | — |
| p53-twk-20 | UUD 1945 — Pasal 29 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-21 | UUD 1945 | Terverifikasi ke naskah resmi | — |
| p53-twk-22 | UUD 1945 — Pasal 37, Pasal 37 ayat (5) | Terverifikasi ke naskah resmi | — |
| p53-twk-23 | UUD 1945 — Pasal 24A ayat (1), Pasal 24C ayat (1) | Terverifikasi ke naskah resmi | — |
| p53-twk-24 | UUD 1945 — Pasal 22D ayat (1) | Terverifikasi ke naskah resmi | — |
| p53-twk-25 | UUD 1945 — Pasal 5 ayat (1), Pasal 20, Pasal 20 ayat (1), Pasal 20 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-26 | UUD 1945 — Pasal 24 ayat (1) | Terverifikasi ke naskah resmi | — |
| p53-twk-27 | UUD 1945 — Pasal 6A ayat (1), Pasal 7C, Pasal 17 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-28 | UUD 1945 — Pasal 7C, Pasal 23 ayat (3) | Terverifikasi ke naskah resmi | — |
| p53-twk-29 | UU 23/2014; UUD 1945 — Pasal 10 ayat (1), Pasal 18 ayat (5) | Terverifikasi ke naskah resmi | — |
| p53-twk-30 | UU 23/2014; PP 28/2018 — Pasal 10 ayat (1), Pasal 23 ayat (2), Pasal 27 ayat (1), Pasal 27 ayat (1) huruf c | PP 28/2018: Pasal 27(1) huruf c dicocokkan saat review PR 20 | — |
| p53-twk-31 | UU 23/2014 — Pasal 1 | Terverifikasi ke naskah resmi | — |
| p53-twk-32 | UUD 1945 — Pasal 1 ayat (1), Pasal 18 | Terverifikasi ke naskah resmi | — |
| p53-twk-35 | UUD 1945 — Pasal 29 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-36 | UUD 1945 — Pasal 29 ayat (2) | Terverifikasi ke naskah resmi | — |
| p53-twk-37 | UUD 1945; UU 24/2009 — Pasal 36A | Terverifikasi ke naskah resmi | — |
| p53-twk-42 | UU 20/2023 | Terverifikasi ke naskah resmi | — |
| p531-twk-01 | UU 30/2014 — Pasal 42 ayat (1), Pasal 43 ayat (1) huruf b | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-03 | UU 27/2022 | UU 27/2022: rujukan umum tanpa kutipan pasal | Soal baru Phase 5.3.1 |
| p531-twk-04 | UUD 1945 — Pasal 28E ayat (3), Pasal 28J ayat (2) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-05 | UUD 1945 — Pasal 27 ayat (1) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-08 | UUD 1945 — Pasal 20 ayat (1), Pasal 24C ayat (1) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-09 | UUD 1945 — Pasal 17 ayat (2), Pasal 20A ayat (1) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-10 | UUD 1945; UU 15/2004 — Pasal 20, Pasal 20 ayat (1), Pasal 23E ayat (1), Pasal 23E ayat (2), Pasal 23E ayat (3) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-11 | UU 30/2014 — Pasal 17 ayat (2), Pasal 18 ayat (1), Pasal 18 ayat (2), Pasal 18 ayat (3) | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| p531-twk-12 | UU 30/2014 — Pasal 42 ayat (1), Pasal 43 ayat (1) huruf b | Terverifikasi ke naskah resmi | Soal baru Phase 5.3.1 |
| skd-1#2 | UUD 1945 — Pasal 1 ayat (2), Pasal 11 ayat (2) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#3 | UUD 1945; UU 12/2011 — Pasal 7 ayat (1), Pasal 24A ayat (1), Pasal 24C ayat (1) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#5 | UUD 1945 — Pasal 1 ayat (1), Pasal 18, Pasal 37 ayat (5) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#10 | UU 24/2009 — Pasal 33 ayat (1) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#14 | UU 31/1999 jo. 20/2001 — Pasal 12B dan Pasal 12C (tenggat lapor) | Gratifikasi: dicocokkan ke laman resmi KPK; teks pasal belum dibaca langsung | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#19 | UU 28/1999 — Pasal 3, Pasal 5 | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#20 | UUD 1945; UU 3/2002 — Pasal 27 ayat (3), Pasal 30 ayat (1), Pasal 30 ayat (2) | UU 3/2002: rujukan umum tanpa kutipan pasal | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#22 | UUD 1945 — Pasal 27 ayat (3) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#24 | UUD 1945 — Pasal 30 ayat (2) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| skd-1#26 | EYD V | EYD V: perlu review (situs resmi Badan Bahasa tidak terjangkau) | Rujukan resmi ditambahkan ke pembahasan baru |
| kilat-1#6 | UU 23/2019 — Pasal 7 ayat (3) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| kilat-1#2 | UUD 1945 — Pasal 24C ayat (1) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |
| kilat-1#3 | UUD 1945 — Pasal 7B, Pasal 24C ayat (2) | Terverifikasi ke naskah resmi | Rujukan resmi ditambahkan ke pembahasan baru |

### Tabel C. Sebaran kesulitan (soal unik, label dihitung dari tujuh skor karakteristik)

| Subtes | Dasar | Menengah | Sulit | HOTS | Total |
|---|---|---|---|---|---|
| TWK | 49 | 56 | 30 | 14 | 149 |
| TIU | 81 | 117 | 52 | 13 | 263 |
| TKP | 42 | 39 | 12 | 10 | 103 |
| Semua | 172 (33.4%) | 212 (41.2%) | 94 (18.3%) | 37 (7.2%) | 515 |

Soal baru Phase 5.3.1 (37): dasar 2, menengah 17, sulit 12, hots 6
