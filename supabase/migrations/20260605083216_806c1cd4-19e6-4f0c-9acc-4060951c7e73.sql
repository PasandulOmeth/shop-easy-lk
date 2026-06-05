
-- Roles enum and table
CREATE TYPE public.app_role AS ENUM ('admin', 'customer');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'customer',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "users can view their roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Profiles
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles select own" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles update own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles insert own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name) VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'customer');
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Categories
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "categories public read" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins manage categories" ON public.categories FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Products
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  price numeric(12,2) NOT NULL CHECK (price >= 0),
  discount_price numeric(12,2) CHECK (discount_price IS NULL OR discount_price >= 0),
  stock int NOT NULL DEFAULT 0 CHECK (stock >= 0),
  image_url text,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  rating numeric(2,1) NOT NULL DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
  rating_count int NOT NULL DEFAULT 0,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon, authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products public read" ON public.products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "admins manage products" ON public.products FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Orders
CREATE TYPE public.order_status AS ENUM ('pending','processing','shipped','delivered','cancelled');
CREATE TYPE public.payment_method AS ENUM ('cod','bank_transfer');

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text NOT NULL,
  city text NOT NULL,
  notes text,
  payment_method payment_method NOT NULL DEFAULT 'cod',
  subtotal numeric(12,2) NOT NULL,
  delivery_fee numeric(12,2) NOT NULL DEFAULT 0,
  total numeric(12,2) NOT NULL,
  status order_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "orders select own" ON public.orders FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "orders insert own" ON public.orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "admins update orders" ON public.orders FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Order items
CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  unit_price numeric(12,2) NOT NULL,
  quantity int NOT NULL CHECK (quantity > 0),
  line_total numeric(12,2) NOT NULL
);
GRANT SELECT, INSERT ON public.order_items TO authenticated;
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "order items select own" ON public.order_items FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND (o.user_id = auth.uid() OR public.has_role(auth.uid(),'admin')))
);
CREATE POLICY "order items insert own" ON public.order_items FOR INSERT TO authenticated WITH CHECK (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.user_id = auth.uid())
);

-- Seed categories
INSERT INTO public.categories (name, slug, image_url) VALUES
  ('Electronics','electronics','https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600'),
  ('Fashion','fashion','https://images.unsplash.com/photo-1445205170230-053b83016050?w=600'),
  ('Home & Living','home-living','https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600'),
  ('Beauty','beauty','https://images.unsplash.com/photo-1522335789203-aaa48aa7e2c0?w=600'),
  ('Groceries','groceries','https://images.unsplash.com/photo-1542838132-92c53300491e?w=600'),
  ('Sports','sports','https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600');

-- Seed products
WITH c AS (SELECT id, slug FROM public.categories)
INSERT INTO public.products (name, slug, description, price, discount_price, stock, image_url, category_id, rating, rating_count, featured) VALUES
  ('Wireless Bluetooth Headphones','wireless-bluetooth-headphones','Premium over-ear headphones with active noise cancellation and 30-hour battery life.', 18500, 14990, 24, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', (SELECT id FROM c WHERE slug='electronics'), 4.6, 128, true),
  ('Smart Fitness Watch','smart-fitness-watch','Track heart rate, sleep, steps and 50+ workouts. Water resistant up to 50m.', 12500, 9990, 40, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', (SELECT id FROM c WHERE slug='electronics'), 4.4, 86, true),
  ('Portable Bluetooth Speaker','portable-bluetooth-speaker','Compact speaker with deep bass and 12-hour playtime. IPX7 waterproof.', 7500, NULL, 60, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800', (SELECT id FROM c WHERE slug='electronics'), 4.3, 54, false),
  ('Classic Cotton T-Shirt','classic-cotton-tshirt','Soft 100% cotton tee with a relaxed fit. Available in multiple sizes.', 2200, 1790, 120, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', (SELECT id FROM c WHERE slug='fashion'), 4.5, 210, true),
  ('Leather Handbag','leather-handbag','Genuine leather handbag with adjustable strap and elegant gold hardware.', 14500, 11500, 18, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', (SELECT id FROM c WHERE slug='fashion'), 4.7, 64, true),
  ('Running Sneakers','running-sneakers','Lightweight breathable mesh sneakers with cushioned soles.', 9800, NULL, 35, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', (SELECT id FROM c WHERE slug='sports'), 4.5, 99, true),
  ('Scented Soy Candle','scented-soy-candle','Hand-poured soy wax candle with calming lavender and vanilla aroma. 45-hour burn.', 1850, 1490, 80, 'https://images.unsplash.com/photo-1602874801006-94fb22be9f96?w=800', (SELECT id FROM c WHERE slug='home-living'), 4.8, 42, false),
  ('Ceramic Coffee Mug Set','ceramic-coffee-mug-set','Set of 4 minimalist ceramic mugs. Dishwasher and microwave safe.', 3200, NULL, 50, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800', (SELECT id FROM c WHERE slug='home-living'), 4.4, 31, false),
  ('Natural Face Serum','natural-face-serum','Vitamin C brightening serum for radiant glowing skin. 30ml.', 4500, 3690, 70, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', (SELECT id FROM c WHERE slug='beauty'), 4.6, 73, true),
  ('Yoga Mat Premium','yoga-mat-premium','Non-slip eco-friendly TPE yoga mat with carry strap. 6mm thickness.', 5400, 4290, 28, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800', (SELECT id FROM c WHERE slug='sports'), 4.5, 58, false),
  ('Organic Ceylon Tea Pack','organic-ceylon-tea-pack','Premium hand-picked Ceylon black tea, 250g loose leaf.', 1450, NULL, 200, 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800', (SELECT id FROM c WHERE slug='groceries'), 4.9, 312, true),
  ('Stainless Water Bottle','stainless-water-bottle','Insulated 750ml bottle keeps drinks cold 24h / hot 12h.', 2800, 2290, 90, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', (SELECT id FROM c WHERE slug='sports'), 4.6, 47, false);
