# Metric by Sigma

Aplikasi web statis untuk tugas besar Analisis Kompleksitas Algoritma. Aplikasi membandingkan binary search iteratif dan rekursif pada dataset **Students Performance in Exams**.

## Anggota Kelompok

| NIM | Nama | Kelas |
| -------------- | --------------- | -------------- |
| 109082500013 | Andika Rofif Sulistyawan | S1IF-13-01 | 
| 109082500021 | Gilang Haryo Yudianto | S1IF-13-01 | 
| 109082530031 | Nesta Ramadana Andriyanto | S1IF-13-01 | 

## Fitur

- Memuat otomatis `StudentsPerformance.csv` saat halaman dibuka (tanpa unggah manual).
- Menghitung nilai akhir sebagai rata-rata `math score`, `reading score`, dan `writing score`.
- Mengurutkan secara menaik data berdasarkan nilai akhir sebelum pencarian.
- Mencari nilai menggunakan binary search iteratif atau rekursif.
- Mengukur running time kedua algoritma pada beberapa ukuran input.
- Menampilkan tabel, grafik, dan ekspor hasil benchmark ke CSV.

## Teknologi

- HTML
- Tailwind CSS
- Vanilla JavaScript ES Modules
- PapaParse
- Chart.js
- Lucide Icons

Tidak membutuhkan Vite, npm, atau backend. Koneksi internet diperlukan untuk memuat library dari CDN.

## Dataset

File `StudentsPerformance.csv` (1000 baris, dataset Kaggle *Students Performance in Exams*) sudah disertakan dan dimuat otomatis ketika aplikasi dibuka. Pemuatan otomatis memakai `fetch`, sehingga aplikasi harus dijalankan lewat local server atau GitHub Pages (bukan `file://`). Jika gagal, aplikasi menampilkan pesan error.

Sumber dataset: https://www.kaggle.com/datasets/spscientist/students-performance-in-exams

Kolom CSV yang wajib tersedia:
- `math score`
- `reading score`
- `writing score`

## Definisi nilai akhir

Dataset sumber tidak menyediakan kolom `final score`. Aplikasi mendefinisikannya sebagai:

`finalScore = round((math score + reading score + writing score) / 3, 3)`

Data diurutkan menaik berdasarkan `finalScore`. Karena terdapat nilai yang sama, Binary Search dapat mengembalikan salah satu record yang memiliki nilai target tersebut.

## Metodologi benchmark

- Pengurutan data dilakukan sebelum pengukuran.
- Waktu yang diukur hanya pemanggilan fungsi pencarian.
- Pengguna memilih skenario benchmark. Pada worst case, target ditetapkan lebih besar dari nilai maksimum sampel sehingga tidak ditemukan dan pencarian berjalan sampai interval habis. Pada best case, target diambil dari elemen tengah sampel sehingga ditemukan pada perbandingan pertama.
- Dilakukan warm-up, beberapa sampel, dan median waktu per pencarian.
- Waktu dilaporkan dalam mikrodetik (`µs`).
- Hasil juga dipengaruhi perangkat, browser, beban sistem, dan optimisasi JavaScript.

## Catatan akademik

Secara teori, kompleksitas kasus terbaik binary search adalah `Θ(1)` dan kasus terburuk adalah `O(log n)`. Implementasi iteratif menggunakan ruang tambahan `O(1)`, sedangkan rekursif menggunakan ruang call stack `O(log n)`. Grafik empiris adalah observasi implementasi, bukan pengganti pembuktian kompleksitas asimtotik.
