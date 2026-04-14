-- ================================================================
-- LE QG RESTAURANT — MISES À JOUR (Commandes, Avis, Images)
-- À exécuter dans Supabase SQL Editor
-- ================================================================

-- 1. CREATION DE LA TABLE ORDERS (Commandes)
CREATE TABLE IF NOT EXISTS public.orders (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       TEXT NOT NULL,
  phone           TEXT NOT NULL,
  item_name       TEXT NOT NULL,
  price           INTEGER NOT NULL,
  quantity        INTEGER DEFAULT 1,
  special_instructions TEXT,
  status          TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index et Triggers pour Orders
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);

CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 2. SECURITE (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Autorisation admin toutes les actions sur les Commandes
CREATE POLICY "admin_full_access_orders"
  ON public.orders FOR ALL USING (auth.role() = 'authenticated');

-- Autorisation client (anonyme) à inserer une Commande
CREATE POLICY "orders_public_insert"
  ON public.orders FOR INSERT WITH CHECK (true);

-- Autorisation pour permettre au client de laisser un Avis
CREATE POLICY "testimonials_public_insert"
  ON public.testimonials FOR INSERT WITH CHECK (true);


-- 3. IMAGES GÉNÉRIQUES POUR PLATS EXISTANTS (Menu Items)
UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND name ILIKE '%sushi%';

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND (name ILIKE '%maki%' OR name ILIKE '%sashimi%' OR name ILIKE '%dragon%');

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND name ILIKE '%burger%';

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND name ILIKE '%pizza%';

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1626082895617-2c6b4122d4f2?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND (name ILIKE '%pasta%' OR name ILIKE '%nouilles%' OR name ILIKE '%noodles%');

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND (name ILIKE '%cocktail%' OR name ILIKE '%mojito%' OR name ILIKE '%boisson%');

UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL AND (name ILIKE '%dessert%' OR name ILIKE '%glace%' OR name ILIKE '%cornet%' OR name ILIKE '%sundae%');

-- Image générique pour le reste des plats qui n'ont pas encore matché
UPDATE public.menu_items
SET image_url = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop'
WHERE image_url IS NULL;

-- 4. AUTORISATION UPLOAD RLS SUR STORAGE (au cas où il n'existe pas)
-- Pour permettre à l'administrateur d'uploader ses images depuis le panel
DO $$
BEGIN
    if not exists (select 1 from pg_policies where policyname = 'Admin full access storage images') then
        CREATE POLICY "Admin full access storage images" ON storage.objects FOR ALL USING (auth.role() = 'authenticated');
    end if;
END
$$;
