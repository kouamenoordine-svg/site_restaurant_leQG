import Link from "next/link"
import { createClient } from "@/lib/supabase-server"
import { ClientMenuGrid } from "./client-menu-grid"

export async function Menu() {
  const supabase = await createClient()

  // Plats mis en avant
  const { data: featuredItems } = await supabase
    .from("menu_items")
    .select(`
      id, name, description, price, badge, image_url,
      menu_subcategories (
        name, flag, country,
        menu_categories ( name, slug )
      )
    `)
    .eq("is_available", true)
    .eq("is_featured", true)
    .order("sort_order")
    .limit(8)

  // Catégories pour les tabs
  const { data: categories } = await supabase
    .from("menu_categories")
    .select("id, name, slug")
    .eq("is_active", true)
    .order("sort_order")

  const items = featuredItems ?? []
  const cats = categories ?? []

  return (
    <section id="menu" className="bg-[#1A1A1A] py-20 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
            Notre
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-white text-4xl lg:text-6xl font-bold mb-4">
            Menu International
          </h2>
          <p className="text-[#C9963B]/70 text-[15px]">
            🇮🇹 Italie · 🇯🇵 Japon · 🇲🇽 Mexique · 🇨🇳 Chine · et bien plus
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Link
            href="/menu"
            className="px-6 py-2.5 rounded-full text-sm font-semibold border border-[#C9963B]/30 text-[#C9963B]/70 hover:border-[#C9963B] hover:text-[#C9963B] transition-all duration-300"
          >
            Tout voir
          </Link>
          {cats.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?cat=${cat.slug}`}
              className="px-6 py-2.5 rounded-full text-sm font-semibold border border-[#C9963B]/30 text-[#C9963B]/70 hover:border-[#C9963B] hover:text-[#C9963B] transition-all duration-300"
            >
              {cat.name.replace("Cuisine ", "")}
            </Link>
          ))}
        </div>

        {/* Grille */}
        {items.length === 0 ? (
          <div className="text-center py-20 text-white/30">
            <p>Aucun plat mis en avant.</p>
            <p className="text-sm mt-2">Active des plats dans le panneau admin → Menu → bouton &quot;Mis en avant&quot;.</p>
          </div>
        ) : (
          <ClientMenuGrid items={items} />
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 px-10 py-4 border-2 border-[#C9963B] text-[#C9963B] rounded-full text-base font-bold hover:bg-[#C9963B] hover:text-[#111] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,150,59,0.35)]"
          >
            Voir le menu complet
            <span className="text-sm opacity-70">50+ plats →</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
