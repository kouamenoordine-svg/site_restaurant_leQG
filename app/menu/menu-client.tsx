"use client"

import { useState, useMemo } from "react"
import { Search } from "lucide-react"

type MenuItemData = {
  id: string
  name: string
  description: string
  price: number
  badge: string | null
  is_available: boolean
  sort_order: number
}

type SubcategoryData = {
  id: string
  name: string
  slug: string
  emoji: string
  flag: string
  country: string
  sort_order: number
  menu_items: MenuItemData[]
}

type SectionData = {
  id: string
  name: string
  slug: string
  script_label: string
  color: string
  emoji: string
  menu_subcategories: SubcategoryData[]
}

export default function MenuClient({ sections }: { sections: SectionData[] }) {
  const [activeSection, setActiveSection] = useState("all")
  const [search, setSearch] = useState("")

  const filteredSections = useMemo(() => {
    return sections
      .filter(s => activeSection === "all" || s.slug === activeSection)
      .map(section => ({
        ...section,
        menu_subcategories: (section.menu_subcategories ?? [])
          .filter(sub => sub.menu_items && sub.menu_items.length > 0)
          .map(sub => ({
            ...sub,
            menu_items: (sub.menu_items ?? [])
              .filter(item =>
                item.is_available &&
                (search === "" ||
                  item.name.toLowerCase().includes(search.toLowerCase()) ||
                  item.description?.toLowerCase().includes(search.toLowerCase()))
              )
              .sort((a, b) => a.sort_order - b.sort_order),
          }))
          .filter(sub => sub.menu_items.length > 0)
          .sort((a, b) => a.sort_order - b.sort_order),
      }))
      .filter(s => s.menu_subcategories.length > 0)
  }, [sections, activeSection, search])

  return (
    <>
      {/* Section nav + search */}
      <div className="sticky top-16 lg:top-20 z-40 bg-[#1A1A1A]/95 backdrop-blur-xl border-b border-[#C9963B]/10">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-12 py-3 flex gap-3 items-center">
          {/* Search */}
          <div className="relative shrink-0 w-48 lg:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9963B]/50" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/[0.06] border border-[#C9963B]/20 rounded-full pl-8 pr-4 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#C9963B]/50 transition-colors"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-0.5 scrollbar-hide flex-1">
            <button
              onClick={() => setActiveSection("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                activeSection === "all"
                  ? "bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111]"
                  : "border border-[#C9963B]/25 text-[#C9963B]/70 hover:border-[#C9963B] hover:text-[#C9963B]"
              }`}
            >
              Tout le menu
            </button>
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
                  activeSection === s.slug
                    ? "bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111]"
                    : "border border-[#C9963B]/25 text-[#C9963B]/70 hover:border-[#C9963B] hover:text-[#C9963B]"
                }`}
              >
                {s.emoji} {s.name.replace("Cuisine ", "")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <main className="max-w-[1440px] mx-auto px-4 lg:px-12 py-12 pb-32">
        {filteredSections.length === 0 ? (
          <div className="text-center py-24 text-white/40">
            <p className="text-4xl mb-4">🔍</p>
            <p>Aucun résultat pour &ldquo;{search}&rdquo;</p>
          </div>
        ) : (
          filteredSections.map(section => (
            <div key={section.id} className="mb-20">
              {/* Titre section */}
              <div className="flex items-center gap-6 mb-10">
                <div>
                  <p
                    className="font-[family-name:var(--font-great-vibes)] text-3xl mb-1"
                    style={{ color: section.color ?? "#C9963B" }}
                  >
                    {section.script_label}
                  </p>
                  <h2 className="font-[family-name:var(--font-playfair)] text-2xl lg:text-4xl font-bold text-white">
                    {section.name}
                  </h2>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-[#C9963B]/30 to-transparent" />
              </div>

              {/* Sous-catégories */}
              <div className="space-y-10">
                {section.menu_subcategories.map(sub => (
                  <div key={sub.id}>
                    {/* Titre sous-catégorie */}
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-2xl">{sub.emoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          {sub.flag && <span className="text-base">{sub.flag}</span>}
                          <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white">
                            {sub.name}
                          </h3>
                        </div>
                        {sub.country && (
                          <p className="text-[10px] font-bold tracking-[2px] uppercase text-[#C9963B]/60">
                            {sub.country}
                          </p>
                        )}
                      </div>
                      <div className="flex-1 h-px bg-white/[0.06]" />
                    </div>

                    {/* Plats */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {sub.menu_items.map(item => (
                        <div
                          key={item.id}
                          className="group bg-white/[0.04] border border-[#C9963B]/10 rounded-2xl p-5 hover:-translate-y-1 hover:border-[#C9963B]/35 hover:bg-white/[0.07] hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-300"
                        >
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h4 className="font-[family-name:var(--font-playfair)] text-white font-semibold text-base leading-snug">
                              {item.name}
                            </h4>
                            {item.badge && (
                              <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
                                item.badge.includes("🔥")
                                  ? "bg-[#C9963B]/20 text-[#E8B86D]"
                                  : "bg-[#C9963B]/15 text-[#C9963B]"
                              }`}>
                                {item.badge}
                              </span>
                            )}
                          </div>

                          <p className="text-white/45 text-xs leading-relaxed mb-4 line-clamp-2">
                            {item.description}
                          </p>

                          <div className="flex items-center justify-between">
                            <span className="text-[#E8B86D] font-bold text-lg">
                              {item.price.toLocaleString("fr-FR")}{" "}
                              <span className="text-xs font-normal text-white/40">FCFA</span>
                            </span>
                            <a
                              href={`https://wa.me/2250700009999?text=Bonjour, je voudrais commander ${encodeURIComponent(item.name)} (${item.price.toLocaleString()} FCFA) s'il vous plaît.`}
                              target="_blank"
                              className="px-3 py-1.5 border border-[#C9963B]/40 text-[#C9963B] rounded-full text-[11px] font-semibold hover:bg-[#C9963B] hover:text-[#111] transition-all duration-300"
                            >
                              Commander →
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>
    </>
  )
}
