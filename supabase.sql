-- Лексикон: таблица для синхронизации карточек.
-- Каждый пользователь видит и меняет только свои строки.
create table if not exists public.items (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  kind text not null,
  data jsonb,
  mod bigint not null default 0,
  deleted boolean not null default false,
  srv timestamptz not null default now(),
  primary key (user_id, id)
);
alter table public.items enable row level security;
drop policy if exists "own rows" on public.items;
create policy "own rows" on public.items for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.items to authenticated;

-- серверная отметка времени + «побеждает более позднее изменение»
create or replace function public.items_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.mod < old.mod then
    return null;
  end if;
  new.srv := clock_timestamp();
  return new;
end $$;
drop trigger if exists items_touch on public.items;
create trigger items_touch before insert or update on public.items
  for each row execute function public.items_touch();
create index if not exists items_user_srv on public.items (user_id, srv);
