# Huniee Cake & Dessert — Website Prototype

Website profil, promosi, dan katalog produk Huniee Cake & Dessert Polewali.

## Teknologi
- HTML5
- CSS3 (CSS Variables, responsive layout)
- Vanilla JavaScript
- Foto produk diambil dari PDF daftar menu yang diberikan

## Fitur pemesanan
- **Tambah ke Keranjang**: pengunjung dapat menggabungkan beberapa produk, mengubah jumlah, menghapus produk, dan mengirim seluruh pesanan sekaligus ke WhatsApp.
- **Pesan Langsung**: membuka checkout untuk satu produk tanpa menambah atau mengubah isi keranjang yang sudah ada.
- Form checkout meminta nama, nomor WhatsApp pelanggan, tanggal, metode ambil sendiri/pengiriman, alamat bila dikirim, dan catatan opsional. Ringkasan produk serta total sementara disertakan pada pesan WhatsApp.
- Harga dan ketersediaan tetap perlu dikonfirmasi oleh Huniee.

## Cara menjalankan
1. Ekstrak folder ZIP.
2. Buka folder `huniee-cake-website` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka langsung di browser.
4. Koneksi internet diperlukan untuk memuat Google Fonts. Website tetap dapat digunakan tanpa font tersebut dengan font cadangan.

## Cara mengubah katalog
Buka `js/script.js`, lalu cari bagian `const products = [...]`.
Setiap produk memiliki:
- `id`: identitas unik produk
- `name`: nama produk
- `category`: `chocolate`, `cheese`, `dessert`, atau `bundle`
- `price`: harga dalam angka Rupiah
- `image`: nama file foto di `assets/images/`
- `description`: deskripsi singkat produk

Untuk menambah produk, salin salah satu objek produk dan ubah nilainya. Pastikan nama file foto sesuai dengan file yang ada di `assets/images/`.

## Cara mengelola galeri foto dan video
- Foto galeri menggunakan file di `assets/images/`; sumber foto, judul, dan teks alternatif dapat diubah pada bagian `#gallery-grid` di `index.html`.
- Galeri menyediakan filter Semua, Foto, dan Video.
- Folder `assets/videos/` berisi petunjuk dan tiga slot video placeholder. Tambahkan video dokumentasi asli dengan nama `proses-pembuatan.mp4`, `dekorasi-cake.mp4`, dan `pesanan-siap-diambil.mp4`, atau ubah atribut `data-video-src` pada kartu video di `index.html` agar sesuai dengan nama file.
- Kartu video akan membuka pemutar popup. Jika file belum ada, popup menampilkan petunjuk penggantian placeholder; tidak ada video dokumentasi fiktif yang disertakan.

## Cara mengganti foto
1. Siapkan foto produk milik Huniee.
2. Simpan di `assets/images/` (disarankan JPG/WebP, ukuran terkompresi).
3. Ubah nilai `image` pada produk di `js/script.js`.
4. Untuk gambar hero/galeri, ubah juga sumber gambar di `index.html`.

Foto pada prototype ini merupakan potongan dari materi visual dan pricelist yang diberikan. Sebelum website dipublikasikan, ganti dengan foto asli resolusi tinggi bila tersedia.

## Cara mengubah kontak
- Nomor WhatsApp: ubah `whatsappNumber` di `js/script.js` dan tautan WhatsApp di `index.html`.
- Instagram: cari `hunieecake_polewali` di `index.html`.
- Alamat: cari bagian `LOKASI` pada `index.html`.

## Hak akses / pengelolaan
Prototype ini **tidak memiliki fitur login, registrasi, panel admin, atau database**.
Pengunjung dapat melihat katalog, menyusun keranjang, melakukan checkout satu produk atau beberapa produk, serta mengirim detail pesanan melalui WhatsApp. Pengubahan katalog/konten dilakukan dengan mengedit file website oleh developer atau pihak bisnis yang memiliki akses ke file project dan tempat hosting.
Perlu diperhatikan: website statis tidak menyediakan pembatasan teknis terhadap siapa pun yang memiliki akses ke file sumber/hosting. Jika kelak diperlukan pengelolaan online yang aman oleh pemilik, buat panel pengelolaan terpisah dengan autentikasi khusus admin.

## Catatan data
- Harga katalog mengikuti daftar harga yang dikirim pengguna. Konfirmasi kembali ke pemilik sebelum publikasi.
- Tiramisu whole cake: diameter 12 cm Rp130.000, 15 cm Rp205.000, 20 cm Rp400.000; data ini terbaca dari pricelist PDF.
- Minimum order H-1; tiramisu whole cake H-2 sesuai materi pricelist.
- Nomor WhatsApp yang digunakan sebagai tujuan tautan pesan: `6285654208954` sesuai instruksi pengguna.
- Alamat ditampilkan sesuai informasi yang diberikan pengguna; pastikan detailnya dikonfirmasi sebelum website dipublikasikan.

## Struktur folder
```text
huniee-cake-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   ├── logo/
│   └── videos/
└── README.md
```
