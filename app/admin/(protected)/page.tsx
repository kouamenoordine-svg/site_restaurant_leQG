import { createClient } from "@/lib/supabase-server"
import {
  UtensilsCrossed,
  CalendarCheck,
  Star,
  Images,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
} from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Récupère toutes les stats en parallèle
  const [
    { count: totalPlats },
    { count: totalReservations },
    { count: reservationsPending },
    { count: reservationsConfirmed },
    { count: totalTemoignages },
    { count: totalGalerie },
    { data: dernieresReservations },
  ] = await Promise.all([
    supabase.from("menu_items").select("*", { count: "exact", head: true }),
    supabase.from("reservations").select("*", { count: "exact", head: true }),
    supabase.from("reservations").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("reservations").select("*", { count: "exact", head: true }).eq("status", "confirmed"),
    supabase.from("testimonials").select("*", { count: "exact", head: true }),
    supabase.from("gallery").select("*", { count: "exact", head: true }),
    supabase
      .from("reservations")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ])

  const stats = [
    {
      label: "Plats au menu",
      value: totalPlats ?? 0,
      icon: UtensilsCrossed,
      color: "from-[#C9963B]/20 to-[#C9963B]/5",
      border: "border-[#C9963B]/20",
      iconColor: "text-[#C9963B]",
    },
    {
      label: "Réservations totales",
      value: totalReservations ?? 0,
      icon: CalendarCheck,
      color: "from-blue-500/20 to-blue-500/5",
      border: "border-blue-500/20",
      iconColor: "text-blue-400",
    },
    {
      label: "En attente",
      value: reservationsPending ?? 0,
      icon: Clock,
      color: "from-orange-500/20 to-orange-500/5",
      border: "border-orange-500/20",
      iconColor: "text-orange-400",
    },
    {
      label: "Confirmées",
      value: reservationsConfirmed ?? 0,
      icon: CheckCircle,
      color: "from-green-500/20 to-green-500/5",
      border: "border-green-500/20",
      iconColor: "text-green-400",
    },
    {
      label: "Témoignages",
      value: totalTemoignages ?? 0,
      icon: Star,
      color: "from-yellow-500/20 to-yellow-500/5",
      border: "border-yellow-500/20",
      iconColor: "text-yellow-400",
    },
    {
      label: "Photos galerie",
      value: totalGalerie ?? 0,
      icon: Images,
      color: "from-purple-500/20 to-purple-500/5",
      border: "border-purple-500/20",
      iconColor: "text-purple-400",
    },
  ]

  function statusBadge(status: string) {
    const map: Record<string, { label: string; className: string }> = {
      pending: { label: "En attente", className: "bg-orange-500/15 text-orange-400 border-orange-500/20" },
      confirmed: { label: "Confirmée", className: "bg-green-500/15 text-green-400 border-green-500/20" },
      cancelled: { label: "Annulée", className: "bg-red-500/15 text-red-400 border-red-500/20" },
      completed: { label: "Terminée", className: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
    }
    const s = map[status] ?? { label: status, className: "bg-white/10 text-white/50" }
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${s.className}`}>
        {s.label}
      </span>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl mb-1">
          Bonjour 👋
        </p>
        <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">
          Dashboard
        </h1>
        <p className="text-white/40 text-sm mt-2">
          Vue d&apos;ensemble de votre restaurant
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className={`bg-gradient-to-br ${stat.color} border ${stat.border} rounded-2xl p-6`}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon size={22} className={stat.iconColor} />
                <TrendingUp size={14} className="text-white/20" />
              </div>
              <p className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold mb-1">
                {stat.value}
              </p>
              <p className="text-white/50 text-xs font-medium uppercase tracking-[1px]">
                {stat.label}
              </p>
            </div>
          )
        })}
      </div>

      {/* Dernières réservations */}
      <div className="bg-white/[0.03] border border-[#C9963B]/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-white text-xl font-semibold">
            Dernières réservations
          </h2>
          <a
            href="/admin/reservations"
            className="text-[#C9963B] text-sm hover:text-[#E8B86D] transition-colors"
          >
            Voir tout →
          </a>
        </div>

        {!dernieresReservations || dernieresReservations.length === 0 ? (
          <div className="text-center py-12 text-white/30">
            <CalendarCheck size={40} className="mx-auto mb-3 opacity-30" />
            <p>Aucune réservation pour le moment</p>
          </div>
        ) : (
          <div className="space-y-3">
            {dernieresReservations.map((res) => (
              <div
                key={res.id}
                className="flex items-center justify-between bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#C9963B]/15 flex items-center justify-center text-[#C9963B] font-bold text-sm">
                    {res.full_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{res.full_name}</p>
                    <p className="text-white/40 text-xs">
                      {res.date} à {res.time?.slice(0, 5)} · {res.guests} pers.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {statusBadge(res.status)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Liens rapides */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <a
          href="/admin/menu"
          className="bg-[#C9963B]/10 border border-[#C9963B]/20 rounded-2xl p-5 hover:bg-[#C9963B]/15 transition-all group"
        >
          <UtensilsCrossed size={24} className="text-[#C9963B] mb-3" />
          <p className="text-white font-semibold text-sm">Gérer le menu</p>
          <p className="text-white/40 text-xs mt-1">Ajouter, modifier, supprimer des plats</p>
        </a>
        <a
          href="/admin/reservations"
          className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 hover:bg-blue-500/15 transition-all group"
        >
          <CalendarCheck size={24} className="text-blue-400 mb-3" />
          <p className="text-white font-semibold text-sm">Gérer les réservations</p>
          <p className="text-white/40 text-xs mt-1">Confirmer ou annuler les réservations</p>
        </a>
      </div>
    </div>
  )
}
