"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { ShoppingBag, Loader2, Eye, Check, X as XIcon, Clock, Phone } from "lucide-react"

type Order = {
  id: string
  full_name: string
  phone: string
  item_name: string
  price: number
  quantity: number
  special_instructions: string | null
  status: string
  created_at: string
}

const STATUS_MAP: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: "En attente", color: "text-yellow-400 bg-yellow-500/15 border-yellow-500/20", icon: <Clock size={12} /> },
  processing: { label: "En cours", color: "text-blue-400 bg-blue-500/15 border-blue-500/20", icon: <Loader2 size={12} /> },
  completed: { label: "Terminée", color: "text-green-400 bg-green-500/15 border-green-500/20", icon: <Check size={12} /> },
  cancelled: { label: "Annulée", color: "text-red-400 bg-red-500/15 border-red-500/20", icon: <XIcon size={12} /> },
}

export default function AdminCommandesPage() {
  const supabase = createClient()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState("all")
  const [detailOrder, setDetailOrder] = useState<Order | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null)

  useEffect(() => { fetchOrders() }, [])

  async function fetchOrders() {
    setLoading(true)
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
    setOrders(data ?? [])
    setLoading(false)
  }

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  async function updateStatus(id: string, newStatus: string) {
    const { error } = await supabase.from("orders").update({ status: newStatus }).eq("id", id)
    if (error) showToast("Erreur lors de la mise à jour", "error")
    else showToast(`Statut mis à jour → ${STATUS_MAP[newStatus]?.label} ✅`)
    fetchOrders()
    setDetailOrder(null)
  }

  const filtered = orders.filter(o => filterStatus === "all" || o.status === filterStatus)

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing").length,
    completed: orders.filter(o => o.status === "completed").length,
  }

  return (
    <div>
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg ${
          toast.type === "success"
            ? "bg-green-500/20 border border-green-500/40 text-green-400"
            : "bg-red-500/20 border border-red-500/40 text-red-400"
        }`}>{toast.msg}</div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl mb-1">Gérer</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">Commandes</h1>
          <p className="text-white/40 text-sm mt-1">{orders.length} commandes au total</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total", value: stats.total, color: "text-white", bg: "bg-white/[0.04]" },
          { label: "En attente", value: stats.pending, color: "text-yellow-400", bg: "bg-yellow-500/[0.06]" },
          { label: "En cours", value: stats.processing, color: "text-blue-400", bg: "bg-blue-500/[0.06]" },
          { label: "Terminées", value: stats.completed, color: "text-green-400", bg: "bg-green-500/[0.06]" },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} border border-white/5 rounded-2xl p-5`}>
            <p className="text-white/40 text-xs uppercase tracking-[2px] mb-2">{s.label}</p>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["all", "pending", "processing", "completed", "cancelled"].map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              filterStatus === s
                ? "bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111]"
                : "border border-[#C9963B]/25 text-white/50 hover:text-white"
            }`}
          >
            {s === "all" ? "Toutes" : STATUS_MAP[s]?.label ?? s}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="text-[#C9963B] animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 text-white/30">
          <ShoppingBag size={48} className="mx-auto mb-4 opacity-30" />
          <p>Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Client</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold hidden md:table-cell">Plat</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Prix</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold hidden lg:table-cell">Date</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Statut</th>
                <th className="text-right px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => {
                const statusInfo = STATUS_MAP[order.status] ?? STATUS_MAP.pending
                return (
                  <tr
                    key={order.id}
                    className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors ${
                      i === filtered.length - 1 ? "border-0" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <p className="text-white font-medium text-sm">{order.full_name}</p>
                      <div className="flex items-center gap-1 text-white/40 text-xs mt-0.5">
                        <Phone size={10} />
                        {order.phone}
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-white/70 text-sm">{order.item_name}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[#E8B86D] font-bold text-sm">
                        {order.price.toLocaleString()} FCFA
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-white/40 text-sm">
                        {new Date(order.created_at).toLocaleDateString("fr-FR", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusInfo.color}`}>
                        {statusInfo.icon}
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setDetailOrder(order)}
                          className="p-2 text-white/40 hover:text-[#C9963B] hover:bg-[#C9963B]/10 rounded-lg transition-all"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDetailOrder(null)} />
          <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-8 w-full max-w-md">
            <button onClick={() => setDetailOrder(null)} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
              <XIcon size={20} />
            </button>

            <h2 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold mb-6">
              Détails de la commande
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Client</span>
                <span className="text-white font-semibold text-sm">{detailOrder.full_name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Téléphone</span>
                <a href={`tel:${detailOrder.phone}`} className="text-[#C9963B] font-semibold text-sm hover:underline">{detailOrder.phone}</a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Plat</span>
                <span className="text-white font-semibold text-sm">{detailOrder.item_name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Prix</span>
                <span className="text-[#E8B86D] font-bold text-sm">{detailOrder.price.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Date</span>
                <span className="text-white/70 text-sm">{new Date(detailOrder.created_at).toLocaleString("fr-FR")}</span>
              </div>
              {detailOrder.special_instructions && (
                <div>
                  <span className="text-white/40 text-sm block mb-1">Instructions</span>
                  <p className="text-white/80 text-sm bg-white/[0.04] rounded-xl p-3 border border-white/5">{detailOrder.special_instructions}</p>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs uppercase tracking-[2px] text-[#C9963B]/70 mb-3 font-semibold">Changer le statut</p>
              <div className="grid grid-cols-2 gap-2">
                {(["pending", "processing", "completed", "cancelled"] as const).map(s => {
                  const info = STATUS_MAP[s]
                  const isActive = detailOrder.status === s
                  return (
                    <button
                      key={s}
                      onClick={() => updateStatus(detailOrder.id, s)}
                      disabled={isActive}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                        isActive
                          ? `${info.color} ring-2 ring-offset-1 ring-offset-[#1A1A1A]`
                          : "border-white/10 text-white/40 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {info.icon}
                      {info.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
