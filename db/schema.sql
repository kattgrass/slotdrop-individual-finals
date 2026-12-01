
-- SlotDrop Individual Finals
-- Three tables only: products, orders, order_items.

create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  category text not null,
  description text not null,
  provider_name text not null,
  location text not null,
  price numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) not null check (original_price >= 0),
  duration_minutes integer not null check (duration_minutes > 0),
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  total numeric(10,2) not null check (total >= 0),
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0)
);

-- Enable Row Level Security on all three tables.
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public storefront can read product listings only.
create policy "Public can read products"
on public.products
for select
to anon, authenticated
using (true);

grant select on public.products to anon, authenticated;

-- Intentionally no read policies or grants for orders
-- and order_items in this assignment stage.
