create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  category text not null check (char_length(btrim(category)) > 0),
  price integer not null check (price >= 0),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

grant select, insert, delete on table public.products to authenticated;
revoke all on table public.products from anon;

drop policy if exists "Products readable by authenticated users" on public.products;
create policy "Products readable by authenticated users"
on public.products for select
to authenticated
using (true);

drop policy if exists "Authenticated users can insert products" on public.products;
create policy "Authenticated users can insert products"
on public.products for insert
to authenticated
with check (true);

drop policy if exists "Authenticated users can delete products" on public.products;
create policy "Authenticated users can delete products"
on public.products for delete
to authenticated
using (true);
