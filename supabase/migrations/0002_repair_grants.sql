-- ============================================================
-- Perbaikan setelah 0001_init.sql
-- Jalankan di Supabase SQL Editor jika:
--   - muncul "permission denied for table projects"
--   - atau "Bucket not found" saat upload gambar
--
-- Skrip ini aman dijalankan berulang kali.
-- ============================================================

-- ------------------------------------------------------------
-- 1. Hak akses tabel
-- Supabase tidak selalu memberi grant otomatis ke anon pada
-- project baru, jadi grant ditulis eksplisit.
-- ------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

do $$
begin
  execute 'grant execute on function public.is_admin() to anon, authenticated';
exception when undefined_function then
  raise notice 'Fungsi is_admin() belum ada. Jalankan ulang 0001_init.sql.';
end $$;

-- ------------------------------------------------------------
-- 2. Bucket gambar project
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

-- ------------------------------------------------------------
-- 3. Policy Storage
-- Dibungkus exception handler supaya skrip tetap lanjut kalau
-- role Anda bukan owner tabel storage.objects. Jika bagian ini
-- dilewati, buat policy manual lewat Storage → Policies.
-- ------------------------------------------------------------
do $$
begin
  execute 'drop policy if exists "Public can view project images" on storage.objects';
  execute 'create policy "Public can view project images" on storage.objects for select to anon, authenticated using (bucket_id = ''project-images'')';
exception when others then
  raise notice 'Lewati policy SELECT storage. Buat manual di Storage > Policies.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can upload project images" on storage.objects';
  execute 'create policy "Admins can upload project images" on storage.objects for insert to authenticated with check (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy INSERT storage. Buat manual di Storage > Policies.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can update project images" on storage.objects';
  execute 'create policy "Admins can update project images" on storage.objects for update to authenticated using (bucket_id = ''project-images'' and public.is_admin()) with check (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy UPDATE storage. Buat manual di Storage > Policies.';
end $$;

do $$
begin
  execute 'drop policy if exists "Admins can delete project images" on storage.objects';
  execute 'create policy "Admins can delete project images" on storage.objects for delete to authenticated using (bucket_id = ''project-images'' and public.is_admin())';
exception when others then
  raise notice 'Lewati policy DELETE storage. Buat manual di Storage > Policies.';
end $$;

-- ------------------------------------------------------------
-- 4. Ringkasan
-- ------------------------------------------------------------
select
  (select count(*) from public.projects) as jumlah_project,
  (select count(*) from public.contact_messages) as jumlah_pesan,
  (select count(*) from storage.buckets where id = 'project-images') as bucket_ok;
