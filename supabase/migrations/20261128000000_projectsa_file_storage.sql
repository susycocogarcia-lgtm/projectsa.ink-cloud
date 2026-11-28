insert into storage.buckets (id, name, public)
values ('projectsa-user-files', 'projectsa-user-files', false)
on conflict (id) do update
set public = false,
    file_size_limit = 104857600;

drop policy if exists "Projectsa users can read their own files" on storage.objects;
create policy "Projectsa users can read their own files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'projectsa-user-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Projectsa users can upload their own files" on storage.objects;
create policy "Projectsa users can upload their own files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'projectsa-user-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Projectsa users can update their own files" on storage.objects;
create policy "Projectsa users can update their own files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'projectsa-user-files'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'projectsa-user-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop function if exists app_private.projectsa_within_storage_limit(text, jsonb);

drop policy if exists "Projectsa users can delete their own files" on storage.objects;
create policy "Projectsa users can delete their own files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'projectsa-user-files'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create table if not exists public.projectsa_storage_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  storage_limit_mb integer not null default 20 check (storage_limit_mb >= 0),
  created_at timestamptz not null default now()
);

alter table public.projectsa_storage_limits enable row level security;
drop policy if exists "Users can read their own projectsa storage limit" on public.projectsa_storage_limits;
create policy "Users can read their own projectsa storage limit"
on public.projectsa_storage_limits
for select
to authenticated
using (user_id = auth.uid());

revoke all on table public.projectsa_storage_limits from anon, authenticated;
grant select on table public.projectsa_storage_limits to authenticated;

create or replace function public.projectsa_create_storage_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.projectsa_storage_limits (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.projectsa_create_storage_limit() from public, anon, authenticated;

drop trigger if exists projectsa_create_storage_limit_on_signup on auth.users;
create trigger projectsa_create_storage_limit_on_signup
after insert on auth.users
for each row execute function public.projectsa_create_storage_limit();

insert into public.projectsa_storage_limits (user_id)
select id from auth.users
on conflict (user_id) do nothing;

create table if not exists public.projectsa_file_pins (
  user_id uuid not null references auth.users(id) on delete cascade,
  storage_path text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, storage_path),
  check (split_part(storage_path, '/', 1) = user_id::text)
);

alter table public.projectsa_file_pins enable row level security;
drop policy if exists "Users manage their own projectsa pins" on public.projectsa_file_pins;
create policy "Users manage their own projectsa pins"
on public.projectsa_file_pins
for all
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create table if not exists public.projectsa_collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('slideshow', 'memory')),
  title text not null check (length(title) between 1 and 80),
  song_path text,
  created_at timestamptz not null default now(),
  check (song_path is null or split_part(song_path, '/', 1) = user_id::text)
);

create table if not exists public.projectsa_collection_items (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.projectsa_collections(id) on delete cascade,
  storage_path text not null,
  position integer not null default 0,
  unique (collection_id, storage_path),
  check (split_part(storage_path, '/', 1) <> '')
);

grant select, insert, update, delete on table
  public.projectsa_file_pins,
  public.projectsa_collections,
  public.projectsa_collection_items
to authenticated;

alter table public.projectsa_collections enable row level security;
alter table public.projectsa_collection_items enable row level security;

drop policy if exists "Users manage their own projectsa collections" on public.projectsa_collections;
create policy "Users manage their own projectsa collections"
on public.projectsa_collections
for all
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists "Users manage items in their own projectsa collections" on public.projectsa_collection_items;
create policy "Users manage items in their own projectsa collections"
on public.projectsa_collection_items
for all
to authenticated
using (
  exists (
    select 1
    from public.projectsa_collections as collections
    where collections.id = collection_id
      and collections.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.projectsa_collections as collections
    where collections.id = collection_id
      and collections.user_id = auth.uid()
  )
  and split_part(storage_path, '/', 1) = auth.uid()::text
);

notify pgrst, 'reload schema';
