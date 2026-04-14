import { Suspense } from "react"
import { createClient } from "@/lib/supabase-server"
import Link from "next/link"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import MenuClient from "./menu-client"

export const revalidate = 60

export default async function MenuPage() {
  const supabase = await createClient()

  const [{ data: sections }, { data: allItems }] = await Promise.all([
    supabase
      .from("menu_categories")
      .select(`
        id, name, slug, script_label, color, emoji,
        menu_subcategories (
          id, name, slug, emoji, flag, country, sort_order,
          menu_items (
            id, name, description, price, badge, is_available, sort_order
          )
        )
      `)
      .eq("is_active", true)
      .order("sort_order"),
    supabase
      .from("menu_items")
      .select("id")
      .eq("is_available", true),
  ])

  const totalItems = allItems?.length ?? 0

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">

      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-2xl border-b border-[#C9963B]/15">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12">
          <div className="flex items-center gap-4 h-16 lg:h-20">
            <Link href="/" className="flex items-center gap-2 text-[#C9963B] hover:text-[#E8B86D] transition-colors shrink-0">
              <ArrowLeft size={18} />
              <span className="text-sm font-medium hidden sm:block">Retour</span>
            </Link>
            <div className="w-px h-6 bg-[#C9963B]/20 shrink-0" />
            <Link href="/" className="flex items-baseline gap-1 shrink-0">
              <span className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-2xl">Le</span>
              <span className="font-[family-name:var(--font-playfair)] font-extrabold text-white text-xl">QG</span>
            </Link>
            <div className="w-px h-6 bg-[#C9963B]/20 shrink-0 hidden sm:block" />
            <span className="font-[family-name:var(--font-playfair)] text-white/60 text-sm hidden sm:block">
              Menu Complet
            </span>
            <a
              href="https://wa.me/2250700009999"
              target="_blank"
              className="ml-auto hidden lg:flex items-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] px-5 py-2.5 rounded-full text-sm font-bold shrink-0 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] transition-all"
            >
              <ShoppingBag size={15} />
              Commander
            </a>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-16 lg:pt-20 bg-gradient-to-b from-[#2C1810]/40 to-[#0D0D0D]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12 py-12 lg:py-16 text-center">
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">Notre</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl lg:text-6xl font-bold text-white mb-4">
            Menu Complet
          </h1>
          <p className="text-white/50 text-base lg:text-lg max-w-xl mx-auto">
            🇮🇹 Italie · 🇯🇵 Japon · 🇲🇽 Mexique · 🇨🇳 Chine · et bien plus —{" "}
            <span className="text-[#C9963B]">{totalItems}+ plats</span>
          </p>
        </div>
      </div>

      {/* Menu client interactif */}
      <Suspense fallback={
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="w-10 h-10 border-2 border-[#C9963B] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-white/40">Chargement du menu...</p>
          </div>
        </div>
      }>
        <MenuClient sections={sections ?? []} />
      </Suspense>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-xl border-t border-[#C9963B]/15 p-4">
        <div className="max-w-lg mx-auto flex gap-3">
          <a
            href="https://wa.me/2250700009999"
            target="_blank"
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] py-3 rounded-full font-bold text-sm hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] transition-all"
          >
            💬 Commander sur WhatsApp
          </a>
          <a
            href="tel:+2250700009999"
            className="flex items-center justify-center gap-2 border border-[#C9963B]/50 text-[#C9963B] px-5 py-3 rounded-full font-semibold text-sm hover:bg-[#C9963B]/10 transition-all"
          >
            📞 Appeler
          </a>
        </div>
      </div>
    </div>
  )
}
