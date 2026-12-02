# PRD Website Portofolio - Jean Alexsander Caesar

Tanggal: 2026-11-24

## 1. Ringkasan Produk

Website portofolio ini menampilkan Jean Alexsander Caesar, lulusan Sarjana Informatika Universitas Atma Jaya Yogyakarta (IPK 3,47) yang berfokus pada pengembangan web, sebagai kandidat Web Developer. Seluruh konten diambil dari CV ATS miliknya, sehingga tidak ada klaim yang dibuat-buat. Pemilik situs bisa menambah dan menghapus project sendiri lewat halaman admin tanpa mengubah kode.

**Latar belakang.** CV hanya memuat tautan ringkas ke portofolio. Rekruter perlu tempat untuk melihat hasil kerja secara visual: tampilan project, teknologi yang dipakai, dan tautan demo atau repositori.

**Tujuan produk**

- Menjadi bukti nyata kemampuan Next.js, React, TypeScript, Tailwind, dan Supabase yang tertulis di CV.
- Memudahkan rekruter menilai profil dalam waktu kurang dari 2 menit.
- Memudahkan pemilik menambah project baru dalam waktu kurang dari 3 menit.

**Di luar ruang lingkup (versi 1)**

- Blog atau CMS artikel.
- Banyak admin atau manajemen role.
- Pembayaran, komentar, dan fitur sosial.
- Multi-bahasa penuh (versi 1 memakai Bahasa Indonesia; opsi Inggris dibahas di pertanyaan terbuka).

## 2. Target Pengguna

Pengguna utama adalah rekruter dan hiring manager yang membuka tautan portofolio dari CV, lalu memutuskan melanjutkan atau tidak dalam hitungan menit.

| Pengguna | Kebutuhan | Yang dilakukan di situs |
| --- | --- | --- |
| Rekruter / HR | Menilai kecocokan cepat | Membaca ringkasan, melihat skill, mengunduh CV |
| Hiring manager / engineer | Menilai kualitas teknis | Membuka project, demo, dan repositori GitHub |
| Calon klien (freelance) | Melihat contoh website nyata | Melihat project website profil, menghubungi via email atau WhatsApp |
| Jean (admin) | Mengelola isi tanpa coding | Login, menambah dan menghapus project |

## 3. Konten dari CV

Semua teks di bawah bersumber dari CV dan dipakai apa adanya. Hal yang tidak ada di CV (foto, deskripsi panjang, tangkapan layar project) ditandai sebagai data yang perlu disiapkan.

| Bagian situs | Isi dari CV |
| --- | --- |
| Hero | Nama: Jean Alexsander Caesar. Peran: Web Developer (Full-Stack). Tautan: LinkedIn, GitHub, email jeanalexsander183@gmail.com, tombol unduh CV |
| Tentang | Lulusan Sarjana Informatika UAJY; pengalaman JavaScript, TypeScript, React, Next.js, Laravel, MySQL; membangun website profil, sistem penjadwalan, dan UI/UX responsif |
| Pengalaman | Full-Stack Web Developer, SMK Mardikenya Purwokerto (Juni-Oktober 2025): sistem penjadwalan sekolah dengan algoritma genetika. Magang UI/UX Designer, Universitas Katolik Indonesia Atma Jaya (Januari-Februari 2025). Asisten Lapangan, Bebras Computational Thinking Challenge (November 2023) |
| Project awal (seed data) | GKJ Arcawinangun Dashboard Rekap Persembahan; CV Aneka Technic Website Profil; GKJ Arcawinangun Website Informasi Gereja; Atma Hub App; GoFit UAJY; Grand Atma Hotel |
| Pendidikan | Sarjana Informatika, Fakultas Teknologi Industri, UAJY, IPK 3,47/4,00, Agustus 2021-November 2025; daftar mata kuliah relevan |
| Keahlian | Bahasa: C, HTML/CSS, JavaScript/TypeScript, PHP. Framework: Next.js, Laravel, TailwindCSS, Bootstrap 5, React.js. Database: MySQL. Tools: Figma, VS Code, GitHub, Canva, Google Workspace, Microsoft Office |
| Sertifikasi | HTML, CSS & JavaScript (Udemy, Juli 2026); Figma UI UX Design Essentials (Juli 2026); Belajar Pemrograman dengan C, Dicoding (April 2023) |
| Bahasa | Indonesia (penutur asli), Inggris (profesional) |

**Catatan penyelarasan dengan CV**

- CV menyebut Supabase di project GKJ Arcawinangun, tetapi bagian Keahlian hanya mencantumkan MySQL. Sebaiknya Supabase, Framer Motion, dan TypeScript ditambahkan ke daftar skill di situs dan di CV agar konsisten.
- Project GKJ Arcawinangun dan CV Aneka Technic bertanda Agustus-September 2026, sehingga ditaruh paling atas karena paling baru.
- Rincian project (tangkapan layar, peran, hasil) belum ada di CV. Jean perlu menyiapkannya untuk tiap project.

## 4. Fitur Halaman Publik

Halaman publik berupa satu halaman panjang (single page) dengan navigasi anchor, ditambah halaman detail untuk tiap project.

| # | Fitur | Deskripsi | Prioritas |
| --- | --- | --- | --- |
| P1 | Navbar | Menempel di atas, tautan ke tiap bagian, tombol ganti tema | Wajib |
| P2 | Hero | Nama, peran, kalimat singkat, tombol Lihat Project dan Unduh CV | Wajib |
| P3 | Tentang | Ringkasan profil dari CV dan statistik ringkas (IPK, jumlah project, tahun pengalaman) | Wajib |
| P4 | Daftar project | Kartu project dengan gambar, judul, tech stack, tautan Demo dan Repositori; filter berdasarkan teknologi | Wajib |
| P5 | Detail project | Halaman `/projects/[slug]` berisi deskripsi, peran, teknologi, galeri gambar | Wajib |
| P6 | Pengalaman | Linimasa vertikal untuk kerja, magang, dan kegiatan | Wajib |
| P7 | Keahlian | Dikelompokkan: bahasa, framework, database, tools | Wajib |
| P8 | Pendidikan dan sertifikasi | Kartu ringkas dengan tahun | Wajib |
| P9 | Kontak | Email, WhatsApp, LinkedIn, GitHub; formulir opsional | Wajib (tautan), Opsional (formulir) |
| P10 | Unduh CV | Berkas PDF dari CV yang sama | Wajib |
| P11 | SEO dasar | Meta tag, Open Graph, sitemap, robots.txt | Wajib |
| P12 | Halaman 404 | Tampilan sendiri sesuai tema | Sebaiknya ada |

## 5. Fitur Admin

Admin hanya satu orang (Jean). Halaman admin berada di `/admin`, tersembunyi dari navigasi publik, dan hanya bisa diakses setelah login.

| # | Fitur | Perilaku | Prioritas |
| --- | --- | --- | --- |
| A1 | Login admin | Email dan password lewat Supabase Auth; sesi disimpan aman; tombol Keluar | Wajib |
| A2 | Proteksi rute | `/admin/*` mengalihkan ke login jika belum masuk; hanya email admin yang diizinkan | Wajib |
| A3 | Daftar project | Tabel semua project: gambar kecil, judul, tanggal, status terbit | Wajib |
| A4 | Tambah project | Formulir: judul, slug otomatis, deskripsi singkat, deskripsi lengkap, tech stack (tag), tautan demo, tautan repositori, periode, gambar sampul, galeri | Wajib |
| A5 | Hapus project | Tombol hapus dengan dialog konfirmasi; menghapus data dan gambar terkait | Wajib |
| A6 | Pratinjau | Melihat kartu project sebelum disimpan | Sebaiknya ada |
| A7 | Edit project | Mengubah project yang sudah ada | Versi 1.1 |
| A8 | Urutan dan sematkan | Mengatur project unggulan di bagian atas | Versi 1.1 |

**Alur tambah project**

1. Admin login, lalu membuka Daftar project.
2. Menekan Tambah project dan mengisi formulir.
3. Sistem memvalidasi isian wajib dan mengunggah gambar.
4. Setelah Simpan, project muncul di halaman publik tanpa deploy ulang.

**Alur hapus project**

1. Admin menekan Hapus pada baris project.
2. Dialog konfirmasi menampilkan judul project.
3. Setelah Ya, Hapus, data dan gambar dihapus lalu daftar diperbarui.

**Kriteria penerimaan**

- Pengunjung tanpa login tidak bisa membuka `/admin` maupun memanggil operasi tulis ke database.
- Project baru tampil di halaman publik dalam 5 detik setelah disimpan.
- Project yang dihapus tidak lagi muncul di halaman publik, dan gambarnya terhapus dari penyimpanan.
- Judul, deskripsi singkat, dan minimal satu teknologi wajib diisi; ukuran gambar dibatasi (misalnya 2 MB) dan formatnya JPG, PNG, atau WebP.

## 6. Desain, Dark Mode, dan Motion

Gaya visual bersih dan minimalis: banyak ruang kosong, satu warna aksen, tipografi tegas, tanpa dekorasi berlebihan.

**Prinsip tampilan**

- Satu font sans-serif modern (misalnya Inter atau Geist) dengan skala ukuran yang konsisten.
- Lebar konten maksimum sekitar 1100 px, grid 12 kolom di desktop, 1 kolom di ponsel.
- Satu warna aksen untuk tombol dan tautan; sisanya netral.
- Kartu dengan sudut membulat dan bayangan tipis.

**Dark mode**

- Tiga pilihan: Terang, Gelap, Ikuti sistem. Bawaan mengikuti pengaturan perangkat.
- Pilihan disimpan di perangkat pengunjung dan diterapkan sebelum halaman tampil, supaya tidak berkedip.
- Semua warna didefinisikan sebagai token (latar, teks, permukaan, garis, aksen) dan memenuhi kontras WCAG AA di kedua tema.
- Transisi tema halus, sekitar 200 ms.

**Efek motion saat scroll**

| Elemen | Efek | Catatan |
| --- | --- | --- |
| Judul bagian | Muncul naik sambil memudar (fade-up) saat masuk layar | Sekali saja |
| Kartu project dan keahlian | Muncul berurutan (stagger) 60-80 ms per kartu | Sekali saja |
| Linimasa pengalaman | Garis vertikal memanjang mengikuti posisi scroll, tiap item muncul saat garis mencapainya | Terhubung ke scroll |
| Hero | Teks muncul bertahap saat dimuat, lalu sedikit bergeser (parallax ringan) saat scroll | Tidak mengganggu keterbacaan |
| Navbar | Mengecil dan menambah bayangan setelah scroll; tautan aktif menyorot sesuai bagian | |
| Bilah progres | Garis tipis di atas layar menunjukkan progres scroll | Opsional |
| Angka statistik | Hitung naik saat terlihat | Opsional |

**Aturan motion**

- Durasi 400-700 ms dengan easing lembut; hanya animasi `transform` dan `opacity` agar tetap 60 fps.
- Menghormati pengaturan `prefers-reduced-motion`: animasi dimatikan atau disederhanakan menjadi fade.
- Konten tidak boleh tersembunyi jika JavaScript gagal dimuat.
- Implementasi memakai Framer Motion (sudah ada di pengalaman proyek CV Aneka Technic).

## 7. Model Data dan Tech Stack

Stack dipilih dari teknologi yang sudah ada di CV, agar proyek ini sekaligus menjadi bukti keahlian dan Jean bisa merawatnya sendiri.

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js (App Router), React, TypeScript | Ada di CV; SSR/SSG baik untuk SEO |
| Gaya | Tailwind CSS | Ada di CV; token warna mudah untuk dark mode |
| Motion | Framer Motion | Ada di CV; mendukung animasi berbasis scroll |
| Dark mode | `next-themes` | Menyimpan pilihan tema tanpa kedipan |
| Database, auth, storage | Supabase (PostgreSQL, Auth, Storage) | Pernah dipakai di dashboard GKJ Arcawinangun |
| Keamanan data | Row Level Security (RLS) | Publik hanya bisa membaca; hanya admin yang bisa menulis |
| Hosting | Vercel | Deploy otomatis dari GitHub |

**Tabel `projects`**

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| id | uuid | Kunci utama |
| slug | text, unik | Untuk URL detail |
| title | text | Wajib |
| summary | text | Deskripsi singkat untuk kartu |
| description | text | Deskripsi lengkap |
| tech_stack | text[] | Daftar teknologi |
| demo_url | text | Opsional |
| repo_url | text | Opsional |
| cover_image | text | Alamat gambar di Storage |
| gallery | text[] | Gambar tambahan |
| period | text | Misalnya Agustus 2026 |
| is_published | boolean | Bawaan true |
| created_at | timestamptz | Otomatis |

**Aturan RLS**

- Siapa pun boleh membaca baris dengan `is_published = true`.
- Hanya pengguna dengan email admin yang boleh menambah, mengubah, dan menghapus baris, serta mengunggah dan menghapus gambar di bucket `project-images`.

Data pengalaman, pendidikan, dan keahlian cukup disimpan sebagai berkas data statis di kode (diambil dari CV) pada versi 1, karena jarang berubah dan tidak diminta masuk fitur admin.

## 8. Non-Fungsional, Metrik, Rencana, dan Risiko

**Kebutuhan non-fungsional**

- **Performa:** skor Lighthouse minimal 90 untuk Performance, Accessibility, Best Practices, dan SEO; LCP di bawah 2,5 detik; gambar dioptimalkan lewat `next/image`.
- **Responsif:** nyaman dipakai dari lebar 360 px sampai layar desktop besar.
- **Aksesibilitas:** navigasi keyboard, teks alternatif gambar, kontras WCAG AA.
- **Keamanan:** kunci rahasia hanya di variabel lingkungan; RLS aktif; validasi isian di sisi klien dan server.
- **Peramban:** versi terbaru Chrome, Safari, Firefox, dan Edge.

**Metrik keberhasilan**

| Metrik | Target |
| --- | --- |
| Skor Lighthouse (4 kategori) | 90 atau lebih |
| Waktu menambah satu project | Kurang dari 3 menit |
| Tampilan halaman per bulan (setelah CV disebar) | Dipantau lewat analitik sederhana, target ditentukan setelah 1 bulan |
| Tautan rusak di halaman publik | 0 |

**Rencana pengerjaan**

| Tahap | Isi | Perkiraan |
| --- | --- | --- |
| 1. Desain | Wireframe dan token warna terang dan gelap di Figma | 2-3 hari |
| 2. Halaman publik | Hero, Tentang, Pengalaman, Keahlian, Pendidikan, Kontak, dark mode | 4-5 hari |
| 3. Motion | Efek scroll, linimasa, penghormatan reduced motion | 2 hari |
| 4. Backend dan admin | Supabase, RLS, login, tambah dan hapus project, halaman detail | 4-5 hari |
| 5. Isi data dan uji | Memasukkan 6 project dari CV, uji perangkat, Lighthouse, SEO | 2-3 hari |
| 6. Rilis | Deploy ke Vercel, domain, pasang tautan di CV | 1 hari |

Total sekitar 3-4 minggu dengan pengerjaan paruh waktu.

**Risiko**

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Animasi terlalu banyak | Terasa lambat atau mengganggu | Batasi ke `transform` dan `opacity`, uji di ponsel menengah, hormati reduced motion |
| Gambar project tidak tersedia | Kartu tampak kosong | Siapkan tangkapan layar sebelum tahap 5; sediakan gambar pengganti |
| Akses admin bocor | Data diubah pihak lain | RLS, hanya satu email admin, aktifkan verifikasi dua langkah di Supabase |
| Isi situs tidak sama dengan CV | Mengurangi kepercayaan | Satu sumber data, periksa ulang sebelum rilis |

**Pertanyaan terbuka**

- [ ] Apakah situs perlu versi Bahasa Inggris, mengingat kemampuan Inggris profesional di CV?
- [ ] Apakah foto profil akan dipakai? Jika ya, mohon siapkan.
- [ ] Apakah formulir kontak diperlukan, atau cukup tautan email, WhatsApp, dan LinkedIn?
- [ ] Apakah nomor telepon di CV boleh ditampilkan publik?
- [ ] Domain yang diinginkan (misalnya nama-anda.dev atau subdomain Vercel)?
- [ ] Apakah halaman admin perlu fitur edit project sekarang, bukan di versi 1.1?
