# Portofolio Jean Alexsander Caesar

Website portofolio satu halaman dengan halaman detail project, dark mode, versi
Indonesia/Inggris, dan panel admin untuk menambah, mengubah, serta menghapus
project. Dibangun sesuai `PRD_Website_Portofolio_Jean_Alexsander_Caesar.md`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) + `next-themes`
- Supabase: PostgreSQL, Auth, Storage
- Zod untuk validasi, lucide-react untuk ikon

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Tanpa kredensial Supabase, situs tetap berjalan dalam **mode fallback**: enam
project dibaca dari `data/seed-projects.ts`, dan `/admin` menampilkan panduan
konfigurasi. Formulir kontak berubah menjadi tombol email.

Perintah lain:

```bash
npm run build      # build produksi
npm start          # jalankan hasil build
npm run typecheck  # cek TypeScript
```

## Mengaktifkan Supabase

1. Buat project di https://supabase.com/dashboard.
2. Buka **SQL Editor**, tempel seluruh isi
   `supabase/migrations/0001_init.sql`, lalu **Run**. Skrip ini membuat tabel,
   RLS, grant untuk role `anon`/`authenticated`, bucket `project-images`, dan
   enam project awal dari CV.
   Jika setelahnya muncul `permission denied for table projects` atau
   `Bucket not found`, jalankan `supabase/migrations/0002_repair_grants.sql`
   dengan cara yang sama (aman diulang).
3. Buka **Authentication → Users → Add user**, buat user dengan email admin
   (default `jeanalexsander183@gmail.com`) dan password yang kuat. Matikan
   “Auto Confirm” jika perlu, atau konfirmasi lewat email.
4. Salin `.env.example` menjadi `.env.local`, isi nilainya, lalu restart
   `npm run dev`.

| Variabel | Wajib | Keterangan |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Ya | Project URL dari Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ya | Anon/publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Disarankan | Hanya server; dipakai membersihkan file Storage saat project dihapus |
| `ADMIN_EMAIL` | Ya | Harus sama dengan user Supabase Auth yang boleh masuk |
| `NEXT_PUBLIC_SITE_URL` | Ya saat deploy | URL publik, untuk metadata, sitemap, dan Open Graph |

Jika email admin berbeda, ubah juga baris `insert into public.admin_users` di
bagian awal SQL, atau tambahkan lewat Table Editor.

## Panel admin

- URL: `/admin` (tidak ditautkan dari navigasi utama selain tautan kecil di footer).
- Login memakai Supabase Auth. Hanya email di `admin_users` + `ADMIN_EMAIL`
  yang diizinkan; RLS menjadi lapisan kedua.
- Fitur: daftar project, tambah, edit, hapus (beserta gambar), unggah sampul
  dan galeri (JPG/PNG/WebP, maks. 2 MB), pratinjau kartu, dan inbox pesan kontak.
- Setelah disimpan, `revalidatePath` dipanggil sehingga project langsung tampil
  di halaman publik tanpa deploy ulang.

## Yang perlu diverifikasi / dilengkapi

Semua teks diambil dari CV, tetapi beberapa hal belum tersedia di CV dan perlu
dicek Jean:

1. **Nomor WhatsApp** — sudah terisi `+62 822-2350-6567` di `lib/site-config.ts`.
   Tautan WhatsApp muncul otomatis di bagian kontak dan CV.
2. **URL LinkedIn dan GitHub** — sudah terisi di `lib/site-config.ts`
   (`linkedin.com/in/jeanalexsandercaesar` dan `github.com/jeanAlexsander`).
3. **Deskripsi, peran, tech stack, dan tanggal project** — PRD mencatat detail
   ini belum ada di CV. Data awal adalah draf ringkas; perbarui lewat `/admin`
   setelah Supabase aktif.
4. **Mata kuliah relevan** — daftar di `data/profile.ts` memakai mata kuliah
   umum Informatika. Sesuaikan dengan transkrip.
5. **CV PDF** — tombol CV mengarah ke `/cv` yang bisa dicetak/disimpan sebagai
   PDF. Jika sudah ada PDF asli, taruh di `public/cv/` dan ubah `cvPath` di
   `lib/site-config.ts` menjadi `/cv/nama-file.pdf`.
6. **Tangkapan layar project** — tanpa gambar, kartu memakai ilustrasi gradien
   otomatis. Unggah sampul asli lewat form admin.
7. **Sertifikasi** — tanggal “Juli 2026” mengikuti PRD/CV; pastikan sudah benar.

## Struktur singkat

```
app/
  (public)/            halaman publik: beranda, detail project, CV, 404
  admin/login/         login admin
  admin/(protected)/   dashboard, form project, inbox pesan
  layout.tsx           font, provider tema & bahasa, metadata, JSON-LD
  sitemap.ts robots.ts opengraph-image.tsx icon.svg
components/
  site/                navbar, hero, section, project, timeline, kontak, footer
  motion/              reveal, stagger, count-up
  admin/               shell, form, tabel project, inbox, login
data/                  profil dari CV + seed project
lib/
  actions/             server actions (auth, project, kontak, pesan)
  data/                akses data + fallback seed
  supabase/            klien browser/server/admin, storage, auth
  i18n/                dictionary ID/EN + provider
supabase/migrations/   skema SQL + RLS + data awal
proxy.ts               refresh sesi + proteksi /admin
```

## Catatan teknis

- **Bahasa**: pilihan ID/EN disimpan di cookie dan diterapkan di server, jadi
  tidak ada kedipan bahasa. Satu URL untuk dua bahasa; versi Inggris tidak
  diindeks terpisah.
- **Tema**: Terang/Gelap/Sistem via `next-themes`, diterapkan sebelum paint.
- **Motion**: hanya `transform`/`opacity`, menghormati `prefers-reduced-motion`,
  dan ada fallback `<noscript>` agar konten tidak tersembunyi tanpa JavaScript.
- **Keamanan**: RLS aktif; hanya admin yang bisa menulis tabel dan Storage.
  Service role key tidak pernah dikirim ke klien.
- **Kontak**: pesan disimpan di `contact_messages` (honeypot anti-spam
  sederhana) dan dibaca di `/admin/messages`.

## Deploy ke Vercel

1. Push repo ke GitHub, impor ke Vercel.
2. Tambahkan semua variabel lingkungan dari tabel di atas.
3. Set `NEXT_PUBLIC_SITE_URL` ke domain final, lalu deploy.
4. Setelah domain aktif, perbarui juga Site URL di Supabase
   (Authentication → URL Configuration) dan pasang tautan portofolio di CV.
