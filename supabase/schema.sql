-- Care4Students basic database. EU REGION PROJECT ONLY. TEST DATA ONLY: no real students' data.
-- Run once in the Supabase SQL editor. Nothing here has been checked by a lawyer.

create table public.accounts (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  role text not null default 'student' check (role in ('student','realtor')),
  city text,
  university text
);

create table public.flats (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now(),
  -- Rental ads need energy values or one exemption.
  constraint flats_energy check (data ? 'energyExemption' or (data ? 'hwb' and ((data ? 'eeb' and data ? 'energyClass') or data ? 'fgee')))
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table public.saved_flats (
  user_id uuid not null references auth.users(id) on delete cascade,
  flat_id text not null,
  primary key (user_id, flat_id)
);

create table public.roommate_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hidden boolean not null default false,
  data jsonb not null
);

create table public.swipes (
  user_id uuid not null references auth.users(id) on delete cascade,
  target_id text not null,
  liked boolean not null,
  created_at timestamptz not null default now(),
  primary key (user_id, target_id)
);

create table public.matches (
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_a, user_b),
  check (user_a < user_b)
);

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My group',
  member_ids text[] not null default '{}',
  flat_ids text[] not null default '{}'
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table public.blocks (
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, profile_id)
);

create table public.trackers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create table public.checklist (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text not null,
  done boolean not null default false,
  primary key (user_id, item_id)
);

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.accounts enable row level security;
alter table public.flats enable row level security;
alter table public.posts enable row level security;
alter table public.saved_flats enable row level security;
alter table public.roommate_profiles enable row level security;
alter table public.swipes enable row level security;
alter table public.matches enable row level security;
alter table public.groups enable row level security;
alter table public.reports enable row level security;
alter table public.blocks enable row level security;
alter table public.trackers enable row level security;
alter table public.checklist enable row level security;
alter table public.service_requests enable row level security;

-- A user edits only own rows.
create policy own_account on public.accounts for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy own_saved on public.saved_flats for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Likes are private: nobody reads another user's swipes.
create policy own_swipes on public.swipes for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_blocks on public.blocks for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_trackers on public.trackers for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_checklist on public.checklist for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_requests on public.service_requests for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy add_report on public.reports for insert to authenticated with check (user_id = auth.uid());
create policy read_own_report on public.reports for select to authenticated using (user_id = auth.uid());

-- Flats and posts: readable by signed-in users, written by their owner.
create policy read_flats on public.flats for select to authenticated using (true);
create policy write_flats on public.flats for insert to authenticated with check (owner_id = auth.uid());
create policy edit_flats on public.flats for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy remove_flats on public.flats for delete to authenticated using (owner_id = auth.uid());
create policy read_posts on public.posts for select to authenticated using (true);
create policy write_posts on public.posts for insert to authenticated with check (owner_id = auth.uid());
create policy edit_posts on public.posts for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy remove_posts on public.posts for delete to authenticated using (owner_id = auth.uid());

-- Profiles: visible unless hidden or blocked (either way); owner writes.
create or replace function public.blocked_between(other uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (
    select 1 from public.blocks b
    where (b.user_id = auth.uid() and b.profile_id = other::text)
       or (b.user_id = other and b.profile_id = auth.uid()::text)
  );
$$;
create policy read_profiles on public.roommate_profiles for select to authenticated
  using (user_id = auth.uid() or (not hidden and not public.blocked_between(user_id)));
create policy write_profile on public.roommate_profiles for insert to authenticated with check (user_id = auth.uid());
create policy edit_profile on public.roommate_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy remove_profile on public.roommate_profiles for delete to authenticated using (user_id = auth.uid());

-- A match row is created when two likes meet. Clients can only read their own matches.
create policy read_matches on public.matches for select to authenticated using (user_a = auth.uid() or user_b = auth.uid());

create or replace function public.make_match() returns trigger
language plpgsql security definer set search_path = public as $$
declare other uuid;
begin
  if new.target_id !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    return new; -- an example profile
  end if;
  other := new.target_id::uuid;
  if new.liked and exists (select 1 from public.swipes s where s.user_id = other and s.target_id = new.user_id::text and s.liked) then
    insert into public.matches (user_a, user_b) values (least(new.user_id, other), greatest(new.user_id, other)) on conflict do nothing;
  elsif not new.liked then
    delete from public.matches where user_a = least(new.user_id, other) and user_b = greatest(new.user_id, other);
  end if;
  return new;
end $$;
create trigger swipes_make_match after insert or update on public.swipes for each row execute function public.make_match();

create or replace function public.drop_match() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.matches
  where (user_a = old.user_id and user_b::text = old.target_id) or (user_b = old.user_id and user_a::text = old.target_id);
  return old;
end $$;
create trigger swipes_drop_match after delete on public.swipes for each row execute function public.drop_match();

-- A contact (email or phone) is shared with matches only, so it is not part of the profile every tester can read.
create table public.roommate_contacts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  contact text not null check (char_length(contact) <= 120)
);
alter table public.roommate_contacts enable row level security;
create policy own_contact on public.roommate_contacts for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy match_contact on public.roommate_contacts for select to authenticated using (
  not public.blocked_between(user_id) and exists (
    select 1 from public.matches m
    where (m.user_a = auth.uid() and m.user_b = roommate_contacts.user_id) or (m.user_b = auth.uid() and m.user_a = roommate_contacts.user_id)
  )
);

-- Groups: the owner writes; members read, and can only leave.
create policy read_groups on public.groups for select to authenticated using (owner_id = auth.uid() or auth.uid()::text = any(member_ids));
create policy add_groups on public.groups for insert to authenticated with check (owner_id = auth.uid());
create policy edit_groups on public.groups for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy remove_groups on public.groups for delete to authenticated using (owner_id = auth.uid());

create or replace function public.leave_group(group_id uuid) returns void
language sql security definer set search_path = public as $$
  update public.groups set member_ids = array_remove(member_ids, auth.uid()::text) where id = group_id;
$$;

create or replace function public.delete_my_account() returns void
language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
revoke all on function public.leave_group(uuid) from public, anon;
grant execute on function public.leave_group(uuid) to authenticated;

-- Photo bucket (profile pictures only, no documents). Private; signed-in users read, each writes in own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy photos_read on storage.objects for select to authenticated using (bucket_id = 'photos');
create policy photos_add on storage.objects for insert to authenticated with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy photos_edit on storage.objects for update to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy photos_remove on storage.objects for delete to authenticated using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
