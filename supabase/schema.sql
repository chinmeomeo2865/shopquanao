-- ─────────────────────────────────────────────────────────────
-- CHIN Fashion — Supabase Schema
-- Chạy toàn bộ file này trong Supabase SQL Editor
-- ─────────────────────────────────────────────────────────────

-- ── Tables ────────────────────────────────────────────────────

create table if not exists products (
  id            uuid        default gen_random_uuid() primary key,
  name          text        not null,
  slug          text        unique not null,
  description   text,
  price         numeric     not null,
  discount_price numeric,
  category      text,
  images        text[]      default '{}',
  sizes         text[]      default '{}',
  colors        text[]      default '{}',
  stock         int         default 0,
  brand         text        default 'CHIN',
  gender        text        check (gender in ('male','female','unisex')),
  featured      bool        default false,
  created_at    timestamptz default now()
);

create table if not exists users (
  id     uuid references auth.users primary key,
  email  text,
  name   text,
  avatar text,
  role   text default 'user'
);

create table if not exists orders (
  id               uuid        default gen_random_uuid() primary key,
  user_id          uuid        references users(id),
  items            jsonb       not null,
  total            numeric     not null,
  payment_status   text        default 'pending',
  shipping_status  text        default 'processing',
  address          jsonb,
  stripe_payment_id text,
  created_at       timestamptz default now()
);

create table if not exists wishlist (
  id         uuid default gen_random_uuid() primary key,
  user_id    uuid references users(id),
  product_id uuid references products(id),
  unique(user_id, product_id)
);

create table if not exists reviews (
  id         uuid        default gen_random_uuid() primary key,
  user_id    uuid        references users(id),
  product_id uuid        references products(id),
  rating     int         check (rating between 1 and 5),
  comment    text,
  created_at timestamptz default now()
);

-- ── Row Level Security ─────────────────────────────────────────

alter table products enable row level security;
alter table users    enable row level security;
alter table orders   enable row level security;
alter table wishlist enable row level security;
alter table reviews  enable row level security;

-- Products: public read
create policy "products_public_read" on products for select using (true);
create policy "products_admin_all"   on products for all   using (auth.jwt() ->> 'role' = 'admin');

-- Users: own row only
create policy "users_own_row" on users for all using (auth.uid() = id);

-- Orders: own orders only
create policy "orders_own" on orders for all using (auth.uid() = user_id);

-- Wishlist: own wishlist only
create policy "wishlist_own" on wishlist for all using (auth.uid() = user_id);

-- Reviews: public read, own write
create policy "reviews_public_read" on reviews for select using (true);
create policy "reviews_own_write"   on reviews for insert with check (auth.uid() = user_id);

-- ── Trigger: auto-create user profile on signup ───────────────

create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.users (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── Seed Data: 12 Products ────────────────────────────────────

insert into products (name, slug, description, price, discount_price, category, images, sizes, colors, stock, gender, featured) values

-- T-Shirts
('Boxy Cotton Tee', 'boxy-cotton-tee',
 'A premium heavyweight cotton tee cut slightly oversized. 220gsm combed cotton. The kind of shirt you wear every day without thinking about it.',
 490000, null, 'T-Shirts',
 array['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L','XL','XXL'], array['#FAFAFA','#0A0A0A','#A3A3A3','#C4B5A5'],
 50, 'unisex', true),

('Slim Ribbed Tank', 'slim-ribbed-tank',
 'Fitted ribbed tank in a soft cotton-modal blend. Goes with everything.',
 390000, null, 'T-Shirts',
 array['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L'], array['#FAFAFA','#0A0A0A','#E5E5E5'],
 30, 'female', false),

('Vintage Wash Tee', 'vintage-wash-tee',
 'Garment-washed for that perfectly broken-in feel from day one. Slightly cropped, boxy cut.',
 590000, 420000, 'T-Shirts',
 array['https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=900&q=85&auto=format&fit=crop'],
 array['S','M','L','XL'], array['#C4B5A5','#A3A3A3'],
 15, 'unisex', false),

-- Knitwear
('Oversized Crewneck', 'oversized-crewneck',
 'Heavyweight French terry crewneck in a relaxed drop-shoulder fit. 380gsm fleece.',
 750000, null, 'Knitwear',
 array['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=900&q=85&auto=format&fit=crop'],
 array['S','M','L','XL'], array['#F5F0EB','#A3A3A3','#0A0A0A'],
 20, 'unisex', true),

('Chunky Knit Cardigan', 'chunky-knit-cardigan',
 'Open-front cardigan in a chunky rib knit. Soft wool-acrylic blend. Oversized for layering.',
 1290000, null, 'Knitwear',
 array['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L'], array['#F5F0EB','#525252'],
 8, 'female', true),

-- Pants
('Wide Leg Trousers', 'wide-leg-trousers',
 'High-waisted wide-leg trousers in a crisp woven fabric. Effortlessly elevated.',
 1290000, 890000, 'Pants',
 array['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L'], array['#525252','#0A0A0A','#F5F0EB'],
 7, 'female', true),

('Cargo Utility Pants', 'cargo-utility-pants',
 'Six-pocket cargo pants in a durable ripstop nylon. Tapered fit, adjustable drawcord hem.',
 1490000, 990000, 'Pants',
 array['https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1475178626620-a4d074967452?w=900&q=85&auto=format&fit=crop'],
 array['S','M','L','XL'], array['#525252','#171717'],
 5, 'male', false),

('Straight Denim', 'straight-denim',
 'Classic straight-leg jeans in a rigid 12oz selvedge denim. Gets better with every wash.',
 1190000, null, 'Pants',
 array['https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1604176354204-9268737828e4?w=900&q=85&auto=format&fit=crop'],
 array['26','28','30','32','34'], array['#4A5568','#2D3748'],
 15, 'unisex', false),

-- Shirts
('Relaxed Linen Shirt', 'relaxed-linen-shirt',
 '100% European linen shirt with a soft, lived-in hand feel. Open collar, chest pocket.',
 890000, null, 'Shirts',
 array['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L','XL'], array['#FAFAFA','#0A0A0A','#C4B5A5'],
 12, 'unisex', true),

('Oversized Oxford Shirt', 'oversized-oxford-shirt',
 'Dropped-shoulder Oxford shirt in a breathable cotton-polyester blend. Wear as a layer or alone.',
 790000, null, 'Shirts',
 array['https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1594938374182-a55e1b668b80?w=900&q=85&auto=format&fit=crop'],
 array['S','M','L','XL'], array['#FAFAFA','#A3A3A3'],
 18, 'unisex', false),

-- Outerwear
('Longline Blazer', 'longline-blazer',
 'Structured longline blazer with notched lapels and a single-button closure. Lined.',
 2490000, null, 'Outerwear',
 array['https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=85&auto=format&fit=crop'],
 array['XS','S','M','L'], array['#0A0A0A','#525252'],
 8, 'female', true),

('Coaches Jacket', 'coaches-jacket',
 'Lightweight woven coaches jacket with snap closures and a zippered chest pocket.',
 1890000, null, 'Outerwear',
 array['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=900&q=85&auto=format&fit=crop','https://images.unsplash.com/photo-1520975954732-35dd22299614?w=900&q=85&auto=format&fit=crop'],
 array['S','M','L','XL'], array['#0A0A0A','#171717'],
 10, 'unisex', false)

on conflict (slug) do nothing;
