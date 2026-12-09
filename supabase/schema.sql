-- Rode no SQL Editor do Supabase. Uma linha por usuário, protegida por RLS.
create table public.planner (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
alter table public.planner enable row level security;
create policy "dono le" on public.planner for select using (auth.uid() = user_id);
create policy "dono insere" on public.planner for insert with check (auth.uid() = user_id);
create policy "dono atualiza" on public.planner for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
