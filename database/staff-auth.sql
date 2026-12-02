-- Configurazione tabella profili staff per DorayakiMC.
-- Esegui nel SQL Editor del progetto Supabase, dopo averlo collegato al sito.

create table if not exists public.staff_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

alter table public.staff_profiles enable row level security;

drop policy if exists "Staff can read own role" on public.staff_profiles;
create policy "Staff can read own role"
  on public.staff_profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Non aggiungere policy di INSERT/UPDATE pubbliche: i ruoli vanno assegnati
-- esclusivamente dal proprietario tramite SQL Editor o un backend sicuro.
--
-- Procedura Admin:
-- 1) Invita/crea l'utente da Supabase Dashboard > Authentication > Users.
-- 2) Sostituisci admin@tuodominio.xyz qui sotto con l'email dell'utente
--    realmente creato e lancia SOLO questo statement nel SQL Editor:
--
-- insert into public.staff_profiles (user_id, role)
-- select id, 'admin' from auth.users where lower(email) = lower('admin@tuodominio.xyz')
-- on conflict (user_id) do update set role = excluded.role;
--
-- Non usare o esporre la service_role key nel browser o nel repository.
