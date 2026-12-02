-- ============================================================
-- Portofolio Jean Alexsander Caesar
-- Skema Supabase: tabel, RLS, storage, dan data awal.
-- Jalankan sekali di Supabase Dashboard → SQL Editor → Run.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1. Daftar admin
-- ------------------------------------------------------------
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Sengaja tanpa policy: hanya service role yang bisa membaca tabel ini.
-- Tambah/ubah admin lewat SQL Editor atau Table Editor.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Ganti email di bawah jika email admin berbeda.
insert into public.admin_users (email)
values ('jeanalexsander183@gmail.com')
on conflict (email) do nothing;

-- ------------------------------------------------------------
-- 2. Tabel projects
-- ------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  title_en text,
  summary text not null,
  summary_en text,
  description text,
  description_en text,
  role text,
  role_en text,
  tech_stack text[] not null default '{}',
  demo_url text,
  repo_url text,
  cover_image text,
  gallery text[] not null default '{}',
  period text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists projects_public_order_idx
  on public.projects (is_published, sort_order, created_at desc);

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Admins can read all projects" on public.projects;
create policy "Admins can read all projects"
  on public.projects for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can insert projects" on public.projects;
create policy "Admins can insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update projects" on public.projects;
create policy "Admins can update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete projects" on public.projects;
create policy "Admins can delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- ------------------------------------------------------------
-- 3. Pesan dari formulir kontak
-- ------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 10 and 4000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    is_read = false
    and char_length(name) between 2 and 120
    and char_length(email) between 3 and 200
    and char_length(message) between 10 and 4000
  );

drop policy if exists "Admins can read messages" on public.contact_messages;
create policy "Admins can read messages"
  on public.contact_messages for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can update messages" on public.contact_messages;
create policy "Admins can update messages"
  on public.contact_messages for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete messages" on public.contact_messages;
create policy "Admins can delete messages"
  on public.contact_messages for delete
  to authenticated
  using (public.is_admin());

-- ------------------------------------------------------------
-- 4. Hak akses tabel
-- Supabase tidak selalu memberi grant otomatis ke anon pada project
-- baru, jadi ditulis eksplisit di sini.
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

grant execute on function public.is_admin() to anon, authenticated;

-- ------------------------------------------------------------
-- 5. Storage bucket untuk gambar project
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 2097152,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Policy dibungkus exception handler: kalau role Anda bukan owner
-- storage.objects, skrip tetap lanjut dan policy bisa dibuat manual
-- lewat Storage → Policies.
do $$
begin
  execute 'drop policy if exists "Public can view project images" on storage.objects';
  execute 'create policy "Public can view project images" on storage.objects for select to anon, authenticated using (bucket_id = ''project-images'')';
exception when others then
  raise notice 'Lewati policy SELECT storage: role bukan owner storage.objects.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can upload project images" on storage.objects';
  execute 'create policy "Admins can upload project images" on storage.objects for insert to authenticated with check (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy INSERT storage: role bukan owner storage.objects.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can update project images" on storage.objects';
  execute 'create policy "Admins can update project images" on storage.objects for update to authenticated using (bucket_id = ''project-images'' and public.is_admin()) with check (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy UPDATE storage: role bukan owner storage.objects.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can delete project images" on storage.objects';
  execute 'create policy "Admins can delete project images" on storage.objects for delete to authenticated using (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy DELETE storage: role bukan owner storage.objects.';
end $$;

-- ------------------------------------------------------------
-- 6. Data awal dari CV
-- Deskripsi, peran, dan tech stack di bawah ini adalah draf ringkas
-- yang perlu diverifikasi Jean lewat /admin.
-- ------------------------------------------------------------
insert into public.projects
  (slug, title, title_en, summary, summary_en, description, description_en, role, role_en, tech_stack, period, is_published, sort_order)
values
  (
    'gkj-arcawinangun-dashboard',
    'GKJ Arcawinangun — Dashboard Rekap Persembahan',
    'GKJ Arcawinangun — Offering Recap Dashboard',
    'Dashboard internal untuk mencatat dan merekap data persembahan jemaat GKJ Arcawinangun.',
    'An internal dashboard to record and recap congregation offering data for GKJ Arcawinangun.',
    $$Dashboard ini membantu pengurus gereja mencatat data persembahan mingguan dan melihat rekapitulasi per periode. Data tersimpan di Supabase sehingga rekap dapat dibuka kembali kapan saja.

Tampilan dibuat sederhana agar pengurus dapat berpindah antar periode tanpa langkah berlebih, dengan tabel rekap yang mudah dibaca di desktop maupun ponsel.$$,
    $$This dashboard helps church administrators record weekly offering data and review recaps by period. Data is stored in Supabase so recaps can be reopened at any time.

The interface is kept simple so administrators can move between periods without extra steps, with recap tables that remain readable on desktop and mobile.$$,
    'Full-Stack Developer',
    'Full-Stack Developer',
    array['Next.js', 'TypeScript', 'Supabase', 'TailwindCSS'],
    'Agustus – September 2026',
    true,
    1
  ),
  (
    'cv-aneka-technic',
    'CV Aneka Technic — Website Profil',
    'CV Aneka Technic — Company Profile Website',
    'Website profil perusahaan untuk memperkenalkan layanan dan pengalaman CV Aneka Technic.',
    'A company profile website introducing the services and experience of CV Aneka Technic.',
    $$Website satu halaman dengan navigasi anchor, bagian layanan, dan informasi kontak. Animasi scroll halus dipakai untuk menjaga pengalaman membaca tetap ringan.

Struktur konten disusun agar pengunjung bisa memahami layanan perusahaan dalam beberapa detik pertama.$$,
    $$A single-page website with anchor navigation, a services section, and contact information. Subtle scroll animations keep the reading experience light.

The content structure helps visitors understand the company's services within the first few seconds.$$,
    'Web Developer',
    'Web Developer',
    array['Next.js', 'TypeScript', 'TailwindCSS', 'Framer Motion'],
    'Agustus – September 2026',
    true,
    2
  ),
  (
    'gkj-arcawinangun-website',
    'GKJ Arcawinangun — Website Informasi Gereja',
    'GKJ Arcawinangun — Church Information Website',
    'Website informasi gereja untuk menampilkan profil, jadwal kegiatan, dan pengumuman jemaat.',
    'A church information website presenting the profile, event schedule, and congregation announcements.',
    $$Halaman publik yang menyajikan informasi gereja dengan tata letak bersih dan mudah dipindai. Konten disimpan di Supabase agar dapat diperbarui tanpa mengubah kode.

Navigasi dibuat sederhana supaya jemaat dari berbagai usia dapat menemukan informasi yang dibutuhkan.$$,
    $$A public site presenting church information with a clean, easy-to-scan layout. Content is stored in Supabase so it can be updated without changing code.

Navigation is kept simple so congregation members of all ages can find the information they need.$$,
    'Full-Stack Developer',
    'Full-Stack Developer',
    array['Next.js', 'Supabase', 'TailwindCSS'],
    null,
    true,
    3
  ),
  (
    'atma-hub-app',
    'Atma Hub App',
    'Atma Hub App',
    'Aplikasi hub kampus untuk memusatkan informasi dan layanan mahasiswa.',
    'A campus hub application that brings student information and services together.',
    'Project aplikasi yang dirancang untuk memudahkan mahasiswa menemukan informasi kampus dalam satu tempat. Fokus pengerjaan ada pada alur navigasi dan tampilan antarmuka yang konsisten.',
    'An application project designed to help students find campus information in one place. The work focused on navigation flow and a consistent interface.',
    'Front-End Developer',
    'Front-End Developer',
    array['React', 'TypeScript', 'TailwindCSS'],
    null,
    true,
    4
  ),
  (
    'gofit-uajy',
    'GoFit UAJY',
    'GoFit UAJY',
    'Aplikasi kebugaran untuk mendukung aktivitas olahraga mahasiswa UAJY.',
    'A fitness application supporting sports activities for UAJY students.',
    'Project aplikasi kebugaran yang dikembangkan untuk lingkungan UAJY. Berfokus pada pencatatan aktivitas dan penyajian data yang sederhana.',
    'A fitness application project developed for the UAJY community. It focuses on activity tracking and straightforward data presentation.',
    'Web Developer',
    'Web Developer',
    array['Laravel', 'MySQL', 'Bootstrap 5'],
    null,
    true,
    5
  ),
  (
    'grand-atma-hotel',
    'Grand Atma Hotel',
    'Grand Atma Hotel',
    'Website profil hotel yang menampilkan informasi kamar dan fasilitas.',
    'A hotel profile website presenting room and facility information.',
    'Website profil hotel dengan tata letak responsif untuk memperkenalkan kamar dan fasilitas. Struktur halaman dibuat sederhana agar informasi mudah ditemukan pengunjung.',
    'A hotel profile website with a responsive layout introducing rooms and facilities. The page structure is kept simple so visitors can find information easily.',
    'Web Developer',
    'Web Developer',
    array['Laravel', 'MySQL', 'Bootstrap 5'],
    null,
    true,
    6
  )
on conflict (slug) do nothing;
