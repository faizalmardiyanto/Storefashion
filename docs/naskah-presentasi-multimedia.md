# Panduan & Naskah Presentasi Proyek FashionStore
**Mata Kuliah:** Multimedia  
**Topik:** Pengembangan Platform Retail Fashion B2C Berbasis Editorial Modern, Desain Sistem Multimedia Responsif & Arsitektur Full-Stack Terintegrasi  
**Presenter:** Faizal Mardiyanto (NIM: *[Isi NIM Anda]* )  
**Dosen Pembimbing:** *[Nama Dosen Pembimbing Mata Kuliah Multimedia]*  
**Live URL Demo:** [storefashion.vercel.app](https://storefashion.vercel.app/)  
**File Slide PPTX:** [`docs/presentasi-fashionstore.pptx`](file:///C:/Users/faiza/.gemini/antigravity/scratch/fashionstore/docs/presentasi-fashionstore.pptx)  

---

## Ringkasan Struktur Slide Presentasi (16:9 Widescreen)

| Slide | Kategori | Judul Slide | Inti Pembahasan Multimedia & Teknis |
| :---: | :--- | :--- | :--- |
| **1** | **Cover** | **FashionStore** | Judul, identitas presenter, dosen pembimbing, dan status live deployment di Vercel + Neon DB. |
| **2** | **Pendahuluan** | **Latar Belakang & Analisis Masalah E-Commerce Fashion** | Ambiguitas visual, layout marketplace yang bising/ramai iklan, friksi stok varian tidak sinkron vs. solusi editorial minimalis. |
| **3** | **Konsep & Fitur** | **Konsep Produk & Ruang Lingkup Sistem Multimedia** | 3 Pilar Nilai (Estetika Editorial, Interaktivitas Responsif, Integritas Transaksional) & Diagram Customer Journey Flow. |
| **4** | **Desain Visual** | **Design System & Identitas Visual (Multimedia Design Tokens)** | Palet warna harmonis (#FAF9F7 canvas, #9A5B36 terracotta), tipografi majalah fesyen (Playfair Display + Plus Jakarta Sans), dan token kartu/input. |
| **5** | **Aset Multimedia** | **Digital Asset Pipeline & Kurasi Fotografi Produk** | Rasio aspek gambar 3:4 standar lookbook fashion, kurasi 11 foto asli beresolusi tinggi (Unsplash), dan pipeline unggah media Multer (max 5MB). |
| **6** | **User Experience** | **Perancangan Wireframe & Alur Interaksi (UX Design)** | Wireframe visual Homepage dan Katalog berbasis SVG, reduksi beban kognitif (cognitive load), dan navigasi instan tanpa refresh penuh. |
| **7** | **Demonstrasi UI (1)**| **Implementasi Storefront: Homepage & Detail Produk** | Hero section dengan foto tekstur bahan nyata, pemilih swatch warna & pill ukuran interaktif, stok varian real-time per kombinasi. |
| **8** | **Demonstrasi UI (2)**| **Implementasi Storefront: Katalog Desktop & Mobile** | Grid 3-4 kolom pada desktop vs. adaptasi responsif mobile (drawer filter geser, hamburger navigation, sentuhan ramah jempol). |
| **9** | **Konsol Admin** | **Admin Console: Dashboard KPI, Grafik & Kontrol Stok** | Visualisasi metrik penjualan dengan grafik batang harian, peringatan visual stok menipis (low-stock warning), dan ekspor laporan CSV. |
| **10** | **Arsitektur Sistem**| **Arsitektur Sistem & Integrasi Full-Stack Vercel** | Diagram arsitektur multi-service (React 19 SPA + Express Serverless + Neon PostgreSQL + Prisma ORM v6). |
| **11** | **Basis Data** | **Struktur Data 3NF & State Machine Siklus Pesanan** | ERD 17 tabel ternormalisasi 3NF, integritas transaksi atomik anti-overselling, dan Finite State Machine pesanan e-commerce. |
| **12** | **Pengujian** | **Pengujian Mutu Sistem & Bukti Deployment Live** | Hasil uji otomatis Vitest 100% PASS pada 7 modul kritis, 0 Type Error, integrasi CI/CD live di domain Vercel. |
| **13** | **Penutup** | **Kesimpulan & Penutup (Sesi Q&A / Live Demo)** | Rangkuman capaian proyek multimedia, ucapan terima kasih, dan ajakan demonstrasi interaktif. |

---

## Naskah Percakapan (Speaker Notes) Lengkap per Slide

### Slide 1: Cover Proyek
> **Ucapan Presenter:**
> *"Selamat pagi / siang Bapak/Ibu dosen pembimbing dan rekan-rekan sekalian. Terima kasih atas kesempatan yang diberikan.*  
> *Hari ini saya, Faizal Mardiyanto, akan mempresentasikan proyek tugas mata kuliah Multimedia yang berjudul **FashionStore: Pengembangan Platform Retail Fashion B2C Berbasis Editorial Modern, Desain Sistem Multimedia Responsif, dan Arsitektur Full-Stack Terintegrasi**.*  
> *Proyek ini bukan sekadar rancangan antarmuka statis, melainkan sebuah platform e-commerce fungsional lengkap yang telah terpasang secara langsung (live deployment) di cloud platform Vercel dengan basis data relasional Neon Serverless PostgreSQL.*  
> *Mari kita mulai dari latar belakang dan permasalahan yang mendasari proyek ini."*

---

### Slide 2: Latar Belakang & Analisis Masalah
> **Ucapan Presenter:**
> *"Bapak/Ibu pembimbing, di industri ritel fesyen digital saat ini, terdapat kesenjangan visual dan fungsional yang cukup besar pada platform e-commerce konvensional.*  
> *Pertama, **ambiguitas visual**. Banyak aplikasi hanya menampilkan foto thumbnail kecil berpiksel rendah yang gagal memperlihatkan tekstur kain, potongan jahitan, atau kecocokan warna aslinya.*  
> *Kedua, **kepadatan visual (visual clutter)**. Banyak marketplace dijejali iklan promosi yang berkedip dan banner tumpang tindih sehingga mengaburkan hirarki informasi produk.*  
> *Ketiga, **ketidaksesuaian stok (overselling)**, di mana pembeli berhasil checkout tetapi pesanan kemudian dibatalkan sepihak karena stok ukuran tertentu ternyata sudah habis.*  
> *Oleh sebab itu, solusi kami menghadirkan pendekatan desain multimedia editorial yang bersih, kurasi aset fotografi beresolusi tinggi, serta sistem sinkronisasi stok varian secara real-time."*

---

### Slide 3: Konsep Produk & Ruang Lingkup Sistem Multimedia
> **Ucapan Presenter:**
> *"Platform FashionStore dibangun di atas 3 pilar nilai utama:*  
> *1. **Estetika Editorial**, menghadirkan atmosfer butik premium yang elegan namun tetap ramah pengguna.*  
> *2. **Interaktivitas Responsif**, memberikan umpan balik visual instan saat pengguna berinteraksi dengan kontrol antarmuka, seperti swatch warna, pemilih ukuran, dan drawer keranjang belanja.*  
> *3. **Integritas Data Transaksional**, menjamin setiap produk yang masuk keranjang dan dibayar tercatat akurat di basis data.*  
> *Di bagian bawah, dapat kita amati alur perjalanan pengguna (Customer Journey): dimulai dari discovery produk pada katalog, konversi instan di detail produk dan payment sandbox, hingga pasca-pembelian berupa pelacakan pesanan dan pemberian ulasan berbasis pembeli terverifikasi."*

---

### Slide 4: Design System & Identitas Visual (Fokus Multimedia)
> **Ucapan Presenter:**
> *"Sebagai proyek multimedia, fondasi terpenting adalah **Design System** yang kami formulasikan secara khusus.*  
> *Untuk palet warna, kami menghindari warna hitam atau putih pekat yang melelahkan mata. Kami memilih warna canvas warm neutral `#FAF9F7`, surface putih bersih `#FFFFFF`, teks tinta `#18181B`, serta aksen utama Terracotta Bronze `#9A5B36` yang memberi kesan mewah alami.*  
> *Pada sisi tipografi, kami mengombinasikan Display Serif **Playfair Display** untuk judul editorial besar dan **Plus Jakarta Sans** untuk teks antarmuka yang memerlukan keterbacaan tinggi.*  
> *Semua komponen interaktif memiliki token yang konsisten: radius kartu 12px, input form 8px, dan badge status transaksi dengan pewarnaan semantik seperti hijau untuk Delivered, kuning untuk Pending Payment, dan merah untuk Cancelled."*

---

### Slide 5: Digital Asset Pipeline & Kurasi Fotografi Produk
> **Ucapan Presenter:**
> *"Elemen multimedia sentral dalam e-commerce fashion adalah fotografi.*  
> *Di sini, kami mengkurasi 11 foto produk asli resolusi tinggi dari fotografer fesyen profesional. Seluruh foto distandarisasi ke dalam **rasio aspek 3:4 (portrait standard lookbook)**. Standarisasi ini sangat krusial agar tidak terjadi lonjakan tata letak (Cumulative Layout Shift) saat browser memuat halaman.*  
> *Selain itu, kami membangun pipeline pengunggahan berkas media menggunakan pustaka Multer di backend. Sistem ini secara otomatis memvalidasi format file yang diizinkan (JPG, PNG, dan WebP) serta membatasi ukuran maksimal 5 MB guna menjaga efisiensi penyimpanan dan kecepatan loading pengguna."*

---

### Slide 6: Perancangan Wireframe & Alur Interaksi (UX Design)
> **Ucapan Presenter:**
> *"Sebelum beralih ke tahap coding, kami memvalidasi pengalaman pengguna melalui wireframe digital presisi tinggi berbasis vektor SVG.*  
> *Pada wireframe Homepage, kami menerapkan pola pembacaan **F-Pattern** dengan kontras tajam pada tombol panggilan aksi (Call-to-Action).*  
> *Pada wireframe Katalog, kami merancang filter di sisi kiri yang menyatu dengan grid produk. Setiap pergantian filter kategori atau rentang harga disinkronkan langsung ke URL query tanpa memerlukan refresh halaman penuh, sehingga interaksi terasa sangat cepat dan intuitif bagi pengguna."*

---

### Slide 7: Implementasi Storefront: Homepage & Detail Produk
> **Ucapan Presenter:**
> *"Bapak/Ibu pembimbing dapat melihat hasil implementasi antarmuka pada slide ini.*  
> *Di sebelah kiri adalah tampilan Homepage nyata. Perpaduan tipografi editorial dengan fotografi produk tekstur kulit dan kemeja linen menciptakan impresi visual modern dan bersih.*  
> *Di sebelah kanan adalah halaman Detail Produk. Di sini terdapat komponen pemilih varian dinamis. Begitu pembeli mengklik salah satu swatch warna atau pill ukuran, sistem secara otomatis memperbarui kode SKU dan menampilkan jumlah unit stok yang tersedia saat itu juga."*

---

### Slide 8: Implementasi Storefront: Katalog Desktop & Mobile
> **Ucapan Presenter:**
> *"Salah satu kompetensi kunci multimedia adalah adaptabilitas multi-perangkat.*  
> *Pada layar desktop lebar (1440px), katalog menampilkan grid multi-kolom yang luas dengan panel filter yang selalu dapat diakses di sisi kiri.*  
> *Sedangkan saat diakses melalui smartphone (viewport 390px), tata letak secara mulus bertransformasi menjadi grid 2 kolom yang proporsional. Panel filter dipindahkan ke dalam drawer geser (slide-over modal) dan navigasi utama diringkas ke dalam menu hamburger yang ramah sentuhan ibu jari."*

---

### Slide 9: Admin Console: Dashboard KPI, Grafik & Kontrol Stok
> **Ucapan Presenter:**
> *"Tidak hanya sisi storefront, FashionStore juga menghadirkan antarmuka pengelolaan terpusat yaitu **Admin Console**.*  
> *Dashboard ini dilengkapi kartu metrik performa toko (pendapatan, jumlah pesanan, total pelanggan, dan produk aktif).*  
> *Terdapat visualisasi grafik batang penjualan harian, notifikasi peringatan otomatis saat stok varian menipis di bawah batas aman, modul penginputan nomor resi pengiriman kurir, serta tombol ekspor laporan transaksi dalam format CSV siap cetak."*

---

### Slide 10: Arsitektur Sistem & Integrasi Full-Stack Vercel
> **Ucapan Presenter:**
> *"Di balik antarmuka visual tersebut, sistem digerakkan oleh arsitektur perangkat lunak full-stack modern berbasis monorepo multi-service.*  
> *Frontend dibangun menggunakan **React 19, TypeScript, dan Vite 6** dengan utilitas styling **Tailwind CSS**.*  
> *Backend berupa REST API berbasis **Node.js, Express, dan Prisma ORM v6** yang dilindungi middleware keamanan Helmet, CORS, dan rate limiter.*  
> *Seluruh sistem di-deploy secara otomatis melalui pipeline Vercel Serverless, terhubung ke basis data **Neon Serverless PostgreSQL** via koneksi connection pooler terenkripsi SSL."*

---

### Slide 11: Struktur Data 3NF & State Machine Siklus Pesanan
> **Ucapan Presenter:**
> *"Untuk menjamin keandalan data, skema basis data dirancang secara terstruktur dengan **17 tabel ternormalisasi hingga bentuk normal ketiga (3NF)**.*  
> *Siklus hidup transaksi dikendalikan oleh **Finite State Machine** yang ketat:*  
> *Saat pesanan dibuat, stok langsung dikurangi dan pesanan berstatus PENDING_PAYMENT.*  
> *Melalui payment gateway sandbox, pesanan berubah menjadi PAID.*  
> *Jika terjadi pembatalan, sistem menjalankan rollback transaksi atomik Prisma sehingga kuantitas stok dikembalikan ke etalase.*  
> *Selain itu, ulasan produk diproteksi secara logika bisnis: hanya pembeli yang status pesanannya telah DELIVERED yang berhak memberikan rating dan ulasan bintang."*

---

### Slide 12: Pengujian Mutu Sistem & Bukti Deployment Live
> **Ucapan Presenter:**
> *"Kualitas sistem telah diverifikasi secara menyeluruh melalui pengujian integrasi otomatis menggunakan kerangka kerja **Vitest dan Supertest**.*  
> *Tujuh modul kritis lulus 100%, termasuk uji simulasi persaingan pesanan (race condition) untuk membuktikan sistem kebal terhadap overselling.*  
> *Pada proses kompilasi produksi, baik kode frontend maupun backend menghasilkan **0 Type Error**.*  
> *Dan seperti yang dapat dibuktikan, aplikasi telah aktif berjalan di domain publik **https://storefashion.vercel.app/** dan repositori kode tersimpan rapi di GitHub."*

---

### Slide 13: Kesimpulan & Penutup
> **Ucapan Presenter:**
> *"Sebagai kesimpulan, proyek FashionStore berhasil menyatukan prinsip estetika multimedia, desain sistem editorial yang konsisten, kurasi fotografi resolusi tinggi, serta ketangguhan arsitektur full-stack yang siap pakai di lingkungan cloud.*  
> *Kami sangat terbuka untuk segala masukan dan pertanyaan dari Bapak/Ibu dosen pembimbing, dan kami siap melanjutkan ke sesi demonstrasi interaktif secara langsung pada platform web yang sedang aktif.*  
> *Terima kasih banyak atas perhatian dan waktu yang diberikan."*

---

## Petunjuk Praktis untuk Presentasi di Depan Pembimbing
1. Buka file presentasi PowerPoint: [`docs/presentasi-fashionstore.pptx`](file:///C:/Users/faiza/.gemini/antigravity/scratch/fashionstore/docs/presentasi-fashionstore.pptx).
2. Edit pada Slide 1:
   - Ganti `[Isi NIM Anda]` dengan Nomor Induk Mahasiswa Anda yang sebenarnya.
   - Ganti `[Nama Dosen Pembimbing Mata Kuliah Multimedia]` dengan nama dosen pembimbing Anda lengkap dengan gelar akademik.
3. Siapkan tab browser yang sudah membuka:
   - [https://storefashion.vercel.app/](https://storefashion.vercel.app/) (Storefront Pelanggan).
   - [https://storefashion.vercel.app/login](https://storefashion.vercel.app/login) (Gunakan akun demo admin: `admin@fashionstore.id` / `Admin123!`).
   - [https://github.com/faizalmardiyanto/Storefashion.git](https://github.com/faizalmardiyanto/Storefashion.git) (Repositori kode jika pembimbing ingin memeriksa implementasi).
