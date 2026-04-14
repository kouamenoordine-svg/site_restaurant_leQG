"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase-browser"
import {
  LayoutDashboard,
  UtensilsCrossed,
  CalendarCheck,
  ShoppingBag,
  Images,
  Star,
  LogOut,
  ChevronRight,
} from "lucide-react"

const navLinks = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    href: "/admin/menu",
    label: "Menu",
    icon: UtensilsCrossed,
    exact: false,
  },
  {
    href: "/admin/reservations",
    label: "Réservations",
    icon: CalendarCheck,
    exact: false,
  },
  {
    href: "/admin/commandes",
    label: "Commandes",
    icon: ShoppingBag,
    exact: false,
  },
  {
    href: "/admin/galerie",
    label: "Galerie",
    icon: Images,
    exact: false,
  },
  {
    href: "/admin/temoignages",
    label: "Témoignages",
    icon: Star,
    exact: false,
  },
]

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/admin/login")
    router.refresh()
  }

  function isActive(href: string, exact: boolean) {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#111111] border-r border-[#C9963B]/10 flex flex-col z-40">

      {/* Logo */}
      <div className="p-6 border-b border-[#C9963B]/10">
        <Link href="/" className="flex items-baseline gap-1.5">
          <span className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl">
            Le
          </span>
          <span className="font-[family-name:var(--font-playfair)] font-extrabold text-white text-2xl">
            QG
          </span>
        </Link>
        <p className="text-[9px] uppercase tracking-[3px] text-[#C9963B]/50 mt-0.5">
          Administration
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navLinks.map((link) => {
          const Icon = link.icon
          const active = isActive(link.href, link.exact)

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
                active
                  ? "bg-[#C9963B]/15 text-[#E8B86D] border border-[#C9963B]/25"
                  : "text-white/50 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <Icon
                size={18}
                className={active ? "text-[#C9963B]" : "text-white/30 group-hover:text-white/60"}
              />
              {link.label}
              {active && (
                <ChevronRight size={14} className="ml-auto text-[#C9963B]/60" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* User info + Logout */}
      <div className="p-4 border-t border-[#C9963B]/10">
        <div className="bg-white/[0.04] rounded-xl p-3 mb-3">
          <p className="text-[10px] uppercase tracking-[2px] text-[#C9963B]/50 mb-1">
            Connecté en tant que
          </p>
          <p className="text-white/70 text-xs truncate">{userEmail}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    </aside>
  )
}
