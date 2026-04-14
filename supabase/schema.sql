-- Create Tables
CREATE TABLE public.menu_categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  script_label text,
  color text,
  emoji text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.menu_subcategories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  emoji text,
  flag text,
  country text,
  sort_order integer DEFAULT 0,
  category_id uuid REFERENCES public.menu_categories(id) ON DELETE CASCADE,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.menu_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  badge text,
  is_available boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  subcategory_id uuid REFERENCES public.menu_subcategories(id) ON DELETE CASCADE,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.reservations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  date date NOT NULL,
  time time NOT NULL,
  guests integer NOT NULL,
  message text,
  status text DEFAULT 'pending',
  notes_admin text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.testimonials (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  author_name text NOT NULL,
  author_city text,
  content text NOT NULL,
  rating integer DEFAULT 5,
  source text,
  avatar_initials text,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE public.gallery (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url text NOT NULL,
  caption text,
  category text NOT NULL,
  is_active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on Row Level Security
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;

-- Create Policies

-- Admin has full access to everything
CREATE POLICY "Admin full access" ON public.menu_categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON public.menu_subcategories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON public.menu_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON public.reservations FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON public.testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON public.gallery FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access" ON storage.objects FOR ALL USING (auth.role() = 'authenticated');

-- Public users can view active items
CREATE POLICY "Public can view active categories" ON public.menu_categories FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view subcategories" ON public.menu_subcategories FOR SELECT USING (true);
CREATE POLICY "Public can view available items" ON public.menu_items FOR SELECT USING (is_available = true);
CREATE POLICY "Public can view active testimonials" ON public.testimonials FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view active gallery items" ON public.gallery FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view gallery images" ON storage.objects FOR SELECT USING (bucket_id = 'leqg-images');

-- Public users can insert reservations
CREATE POLICY "Public can create reservations" ON public.reservations FOR INSERT WITH CHECK (true);

-- Create storage bucket for gallery if not exists
INSERT INTO storage.buckets (id, name, public) VALUES ('leqg-images', 'leqg-images', true) ON CONFLICT (id) DO NOTHING;

-- Initial Seed Data Category
INSERT INTO public.menu_categories (name, slug, color, emoji) VALUES ('Nos Spécialités', 'specialites', '#C9963B', '✨') ON CONFLICT DO NOTHING;
