-- Insert Categories
INSERT INTO public.menu_categories (id, name, slug, color, emoji, sort_order) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Cuisine Internationale', 'cuisine-internationale', '#C9963B', '🌍', 1),
  ('22222222-2222-2222-2222-222222222222', 'Sushis & Japonais', 'sushis-japonais', '#E8B86D', '🍣', 2);

-- Insert Subcategories
INSERT INTO public.menu_subcategories (id, name, slug, emoji, flag, country, category_id, sort_order) VALUES
  ('33333333-3333-3333-3333-333333333333', 'Burgers Premium', 'burgers', '🍔', '🇺🇸', 'USA', '11111111-1111-1111-1111-111111111111', 1),
  ('44444444-4444-4444-4444-444444444444', 'Sushis Traditionnels', 'sushis-traditionnels', '🍣', '🇯🇵', 'Japon', '22222222-2222-2222-2222-222222222222', 1);

-- Insert Menu Items
INSERT INTO public.menu_items (name, description, price, badge, is_available, is_featured, subcategory_id, sort_order) VALUES
  ('Classic Burger QG', 'Bœuf haché frais, cheddar affiné, sauce secrète QG.', 8000, '🔥 Populaire', true, true, '33333333-3333-3333-3333-333333333333', 1),
  ('Maki Saumon Avocat', 'Saumon frais et avocat finement coupé.', 6000, '✨ Signature', true, true, '44444444-4444-4444-4444-444444444444', 1);

-- Insert Testimonials
INSERT INTO public.testimonials (author_name, author_city, content, rating, source, avatar_initials) VALUES
  ('Konan A.', 'Abidjan', 'Un lieu chic, frais et somptueux. La cuisine internationale au meilleur de sa forme — les sushis vous transportent littéralement au Japon !', 5, 'Google', 'KA'),
  ('Marie-F.', 'Expatriée', 'Le QG, c''est vraiment le quartier général des connaisseurs. Des repas raffinés, du goût, de la délicatesse. Incontournable à Zone 4 !', 5, 'TikTok', 'MF'),
  ('Yves K.', 'Abidjan', 'Cadre instagrammable, service au top, et une variété culinaire impressionnante. Mes amis et moi adorons cet endroit.', 5, 'Instagram', 'YK');

-- Insert Gallery
INSERT INTO public.gallery (image_url, caption, category, sort_order) VALUES
  ('/images/gallery/sushi-1.jpg', 'Sushi platter', 'Sushis', 1),
  ('/images/gallery/burger-1.jpg', 'Premium burger', 'Burgers', 2),
  ('/images/gallery/cocktail-1.jpg', 'Signature cocktail', 'Cocktails', 3),
  ('/images/gallery/ambiance-1.jpg', 'Restaurant ambiance', 'Ambiance', 4),
  ('/images/gallery/pizza-1.jpg', 'Italian pizza', 'Plats', 5),
  ('/images/gallery/dessert-1.jpg', 'Signature dessert', 'Plats', 6),
  ('/images/gallery/sushi-2.jpg', 'Maki selection', 'Sushis', 7),
  ('/images/gallery/ambiance-2.jpg', 'Evening atmosphere', 'Ambiance', 8);
