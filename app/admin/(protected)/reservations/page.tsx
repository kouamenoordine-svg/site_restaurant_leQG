"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { CalendarCheck, Loader2, Phone, Mail, Users, MessageSquare, Check, X, Clock, CheckCircle2, XCircle, Trash2 } from "lucide-react"

type Reservation = {
  id: string
  full_name: string
  phone: string
  email: string | null
  date: string
  time: string
  guests: number
  message: string | null
  status: string
  notes_admin: string | null
  created_at: string
}

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
  pending:   { label: "En attente",  color: "orange", icon: Clock },
  confirmed: { label: "Confirmée",   color: "green",  icon: CheckCircle2 },
  cancelled: { label: "Annulée",     color: "red",    icon: XCircle },
  completed: { label: "Terminée",    color: "blue",   icon: Check },
}

export default function AdminReservationsPage() {
  const supabase = createClient()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState("all")
  const [selected, setSelected] = useState<Reservation | null>(null)
  const [notes, setNotes] = useState("")
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null)

  useEffect(() => { fetchReservations() }, [])

  async function fetchReservations() {
    setLoading(true)
    const { data } = await supabase
      .from("reservations")
      .select("*")
      .order("date", { ascending: false })
      .order("time", { ascending: false })
    setReservations(data ?? [])
    setLoading(false)
  }

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from("reservations").update({ status }).eq("id", id)
    if (error) { showToast("Erreur lors de la mise à jour", "error") }
    else {
      showToast(`Statut mis à jour : ${STATUS_CONFIG[status]?.label} ✅`)
      if (selected?.id === id) setSelected({ ...selected, status })
      fetchReservations()
    }
  }

  async function saveNotes() {
    if (!selected) return
    setSaving(true)
    const { error } = await supabase
      .from("reservations")
      .update({ notes_admin: notes })
      .eq("id", selected.id)
    if (error) { showToast("Erreur lors de la sauvegarde", "error") }
    else { showToast("Notes sauvegardées ✅") }
    setSaving(false)
  }

  async function deleteReservation(id: string) {
    const { error } = await supabase.from("reservations").delete().eq("id", id)
    if (error) { showToast("Erreur lors de la suppression", "error") }
    else {
      showToast("Réservation supprimée ✅")
      setSelected(null)
      fetchReservations()
    }
  }

  const filtered = reservations.filter(r =>
    filterStatus === "all" || r.status === filterStatus
  )

  const counts = {
    all: reservations.length,
    pending: reservations.filter(r => r.status === "pending").length,
    confirmed: reservations.filter(r => r.status === "confirmed").length,
    cancelled: reservations.filter(r => r.status === "cancelled").length,
    completed: reservations.filter(r => r.status === "completed").length,
  }

  function statusBadge(status: string) {
    const cfg = STATUS_CONFIG[status]
    const colorMap: Record<string, string> = {
      orange: "bg-orange-500/15 text-orange-400 border-orange-500/20",
      green:  "bg-green-500/15 text-green-400 border-green-500/20",
      red:    "bg-red-500/15 text-red-400 border-red-500/20",
      blue:   "bg-blue-500/15 text-blue-400 border-blue-500/20",
    }
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${colorMap[cfg?.color] ?? ""}`}>
        {cfg?.label ?? status}
      </span>
    )
  }

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg ${
          toast.type === "success"
            ? "bg-green-500/20 border border-green-500/40 text-green-400"
            : "bg-red-500/20 border border-red-500/40 text-red-400"
        }`}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl mb-1">Gérer</p>
        <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">Réservations</h1>
        <p className="text-white/40 text-sm mt-1">{reservations.length} réservations au total</p>
      </div>

      {/* Filtres statut */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { key: "all", label: "Toutes" },
          { key: "pending", label: "En attente" },
          { key: "confirmed", label: "Confirmées" },
          { key: "cancelled", label: "Annulées" },
          { key: "completed", label: "Terminées" },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilterStatus(f.key)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              filterStatus === f.key
                ? "bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111]"
                : "border border-[#C9963B]/25 text-white/50 hover:text-white hover:border-[#C9963B]/50"
            }`}
          >
            {f.label} ({counts[f.key as keyof typeof counts]})
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        {/* Liste */}
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 size={32} className="text-[#C9963B] animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24 text-white/30">
              <CalendarCheck size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">Aucune réservation</p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.04]">
              {filtered.map(res => (
                <div
                  key={res.id}
                  onClick={() => { setSelected(res); setNotes(res.notes_admin ?? "") }}
                  className={`flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-white/[0.04] transition-colors ${
                    selected?.id === res.id ? "bg-[#C9963B]/5 border-l-2 border-[#C9963B]" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#C9963B]/15 flex items-center justify-center text-[#C9963B] font-bold text-sm flex-shrink-0">
                      {res.full_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{res.full_name}</p>
                      <p className="text-white/40 text-xs mt-0.5">
                        {new Date(res.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })}
                        {" · "}{res.time?.slice(0, 5)}
                        {" · "}{res.guests} pers.
                      </p>
                    </div>
                  </div>
                  {statusBadge(res.status)}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Détail */}
        {selected ? (
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-white text-xl font-bold">
                  {selected.full_name}
                </h3>
                <p className="text-white/40 text-xs mt-1">
                  Reçue le {new Date(selected.created_at).toLocaleDateString("fr-FR")}
                </p>
              </div>
              {statusBadge(selected.status)}
            </div>

            {/* Infos */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <CalendarCheck size={15} className="text-[#C9963B]" />
                {new Date(selected.date).toLocaleDateString("fr-FR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}
                {" à "}{selected.time?.slice(0, 5)}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Users size={15} className="text-[#C9963B]" />
                {selected.guests} personne{selected.guests > 1 ? "s" : ""}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Phone size={15} className="text-[#C9963B]" />
                <a href={`tel:${selected.phone}`} className="hover:text-[#C9963B] transition-colors">
                  {selected.phone}
                </a>
              </div>
              {selected.email && (
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <Mail size={15} className="text-[#C9963B]" />
                  <a href={`mailto:${selected.email}`} className="hover:text-[#C9963B] transition-colors">
                    {selected.email}
                  </a>
                </div>
              )}
              {selected.message && (
                <div className="flex items-start gap-3 text-sm text-white/70">
                  <MessageSquare size={15} className="text-[#C9963B] mt-0.5" />
                  <p className="italic">{selected.message}</p>
                </div>
              )}
            </div>

            {/* Actions statut */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[2px] text-white/30 font-semibold mb-3">
                Changer le statut
              </p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => updateStatus(selected.id, key)}
                    disabled={selected.status === key}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                      selected.status === key
                        ? "bg-white/10 text-white/30 cursor-default"
                        : "border border-white/10 text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <cfg.icon size={13} />
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes admin */}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[2px] text-white/30 font-semibold mb-3">
                Notes internes
              </p>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Ajouter des notes sur cette réservation..."
                rows={3}
                className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none mb-2"
              />
              <button
                onClick={saveNotes}
                disabled={saving}
                className="w-full py-2.5 bg-[#C9963B]/20 border border-[#C9963B]/30 text-[#C9963B] rounded-xl text-xs font-semibold hover:bg-[#C9963B]/30 transition-all flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 size={13} className="animate-spin" /> : null}
                Sauvegarder les notes
              </button>
            </div>

            {/* Supprimer */}
            <button
              onClick={() => deleteReservation(selected.id)}
              className="w-full py-2.5 border border-red-500/20 text-red-400/60 rounded-xl text-xs font-semibold hover:bg-red-500/10 hover:text-red-400 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={13} /> Supprimer cette réservation
            </button>
          </div>
        ) : (
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-center">
            <div className="text-center text-white/20 p-8">
              <CalendarCheck size={40} className="mx-auto mb-3" />
              <p className="text-sm">Sélectionne une réservation<br/>pour voir les détails</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
