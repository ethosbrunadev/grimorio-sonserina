-- Tabela de códigos de acesso da versão paga do Grimório 2027.
-- Rode no SQL Editor do Supabase (projeto xdyptpgdxqiuealjqvnz).
create table if not exists public.access_codes (
  code text primary key,
  used_by uuid references auth.users on delete set null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.access_codes enable row level security;
-- cada usuário só enxerga o código que ele mesmo resgatou (não dá para listar códigos)
create policy "dono le seu codigo" on public.access_codes
  for select using (auth.uid() = used_by);
-- qualquer usuário logado pode resgatar um código ainda livre, marcando-o como seu
create policy "resgata codigo livre" on public.access_codes
  for update using (used_by is null) with check (auth.uid() = used_by);
-- sem policy de insert: códigos só entram via SQL Editor, nunca pela API
