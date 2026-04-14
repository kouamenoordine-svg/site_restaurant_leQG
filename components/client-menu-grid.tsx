"use client"

import { useState } from "react"
import Link from "next/link"
import { OrderModal } from "./order-modal"

type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  badge: string | null
  image_url: string | null
  menu_subcategories: any
}

function getFoodEmoji(slug: string): string {
  const map: Record<string, string> = {
    japonais: "🍣", italien: "🍕", mexicain: "🌮",
    burgers: "🍔", entrees: "🥗", boissons: "🍹",
    desserts: "🍨", lifestyle: "💨",
  }
  return map[slug] ?? "🍽️"
}

export function ClientMenuGrid({ items }: { items: MenuItem[] }) {
  const [selectedItem, setSelectedItem] = useState<{id: string, name: string, price: number, image_url: string | null} | null>(null)

  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => {
          const sub = item.menu_subcategories as any
          const cat = sub?.menu_categories
          const emoji = getFoodEmoji(cat?.slug ?? "")

          return (
            <div
              key={item.id}
              className="group bg-white/[0.04] border border-[#C9963B]/10 rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-[#C9963B]/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300"
            >
              <div className="relative h-52 bg-gradient-to-br from-[#2C1810] to-[#1A1A1A] flex items-center justify-center overflow-hidden">
                {item.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{emoji}</span>
                )}
                
                {item.badge && (
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
                    item.badge.includes("Populaire") ? "bg-[#C0392B] text-white" : "bg-[#C9963B]/90 text-[#111]"
                  }`}>
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-base">{sub?.flag ?? "🍽️"}</span>
                  <span className="text-[#C9963B] text-[10px] font-bold tracking-[2px] uppercase">
                    {sub?.country ?? "International"}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-white text-xl font-semibold mb-2">
                  {item.name}
                </h3>
                <p className="text-white/55 text-[13px] leading-relaxed line-clamp-2 mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[#E8B86D] text-xl font-bold">
                    {item.price.toLocaleString("fr-FR")}{" "}
                    <span className="text-sm font-normal text-white/40">FCFA</span>
                  </span>
                  <button
                    onClick={() => setSelectedItem({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image_url: item.image_url
                    })}
                    className="px-4 py-2 border border-[#C9963B]/50 text-[#C9963B] rounded-full text-xs font-semibold hover:bg-[#C9963B] hover:text-[#111] transition-all duration-300"
                  >
                    Commander
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {selectedItem && (
        <OrderModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </>
  )
}
