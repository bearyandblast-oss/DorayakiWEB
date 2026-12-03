-- Assegna il ruolo admin all'utente privilegiato.
-- Esegui nel SQL Editor del progetto Supabase dopo aver creato l'utente.
insert into public.staff_profiles (user_id, role)
select id, 'admin'
from auth.users
where lower(email) = lower('risokanadese@gmail.com')
on conflict (user_id) do update set role = excluded.role;
