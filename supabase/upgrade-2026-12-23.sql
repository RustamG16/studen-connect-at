-- Only for a project that ran an older schema.sql before 23 Dec 2026. A new project needs schema.sql alone.
-- TEST DATA ONLY. Flats that lack the new energy values are deleted first, or the new rule cannot be added.
delete from public.flats where not (data ? 'energyExemption' or (data ? 'hwb' and ((data ? 'eeb' and data ? 'energyClass') or data ? 'fgee')));
alter table public.flats drop constraint if exists flats_energy;
alter table public.flats add constraint flats_energy check (data ? 'energyExemption' or (data ? 'hwb' and ((data ? 'eeb' and data ? 'energyClass') or data ? 'fgee')));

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
