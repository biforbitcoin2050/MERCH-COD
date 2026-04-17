create type order_status as enum (
  'cancelled',
  'expired',
  'completed',
  'failed',
  'pending',
  'processing'
);

create table if not exists products (
  id bigint generated always as identity primary key,
  name text not null,
  production_cost numeric(12,2) not null check (production_cost >= 0)
);

create table if not exists orders (
  id bigint generated always as identity primary key,
  order_ref text not null unique,
  date date not null,
  client_name text not null,
  wilaya text not null,
  product_id bigint not null references products(id),
  quantity int not null check (quantity > 0),
  selling_price numeric(12,2) not null check (selling_price >= 0),
  status order_status not null default 'pending',
  supplier_paid boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists ad_spend (
  id bigint generated always as identity primary key,
  product_id bigint not null references products(id),
  amount numeric(12,2) not null check (amount >= 0),
  period_start date not null,
  period_end date not null
);

create index if not exists idx_orders_product_id on orders(product_id);
create index if not exists idx_orders_status on orders(status);
create index if not exists idx_orders_date on orders(date);

-- Example webhook payloads:
-- {"action":"create_order","order_ref":"ORD-001","date":"2026-04-17","client_name":"A","wilaya":"Alger","product_id":1,"quantity":1,"selling_price":2500}
-- {"action":"update_order_status","order_ref":"ORD-001","status":"completed"}
