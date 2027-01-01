-- Perpustakaan Skill GE Creator — skema katalog Supabase
-- Developer: Galuh Erlangga, ST
create table if not exists public.gaya (
  id bigint generated always as identity primary key,
  nomor int unique not null,
  nama text not null,
  slug text unique not null,
  kategori text,
  pro boolean not null default true,
  deskripsi text,
  prompt text,
  contoh_video text,
  contoh_poster text,
  contoh_label text,
  unggulan boolean not null default false,
  aktif boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.paket (
  id bigint generated always as identity primary key,
  nama text not null,
  deskripsi text,
  harga int,
  unggulan boolean not null default false,
  aktif boolean not null default true
);
alter table public.gaya enable row level security;
alter table public.paket enable row level security;
create policy "katalog publik dibaca" on public.gaya for select using (true);
create policy "paket publik dibaca" on public.paket for select using (true);
