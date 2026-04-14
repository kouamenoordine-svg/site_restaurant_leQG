"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { X, CalendarCheck, Loader2 } from "lucide-react"

export function ReservationModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    date: "",
    time: "19:00",
    guests: "2",
    message: ""
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (!form.full_name || !form.phone || !form.date || !form.time || !form.guests) {
      setError("Veuillez remplir tous les champs obligatoires.")
      setLoading(false)
      return
    }

    const { error: submitError } = await supabase.from("reservations").insert({
      full_name: form.full_name,
      phone: form.phone,
      email: form.email || null,
      date: form.date,
      time: form.time + ":00", // Format to HH:MM:00 for postgres time
      guests: parseInt(form.guests),
      message: form.message || null,
      status: "pending"
    })

    setLoading(false)

    if (submitError) {
      setError("Une erreur s'est produite lors de la réservation. Veuillez réessayer.")
      console.error(submitError)
    } else {
      setSuccess(true)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-6 sm:p-8 w-full max-w-lg max-h-[95vh] overflow-y-auto animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#C9963B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CalendarCheck size={32} className="text-[#C9963B]" />
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-3xl font-bold mb-4">
              Réservation reçue !
            </h3>
            <p className="text-white/70 mb-8">
              Merci pour votre réservation. Notre équipe vous contactera très vite pour confirmer votre table.
            </p>
            <button 
              onClick={onClose}
              className="w-full bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-all font-semibold"
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="font-[family-name:var(--font-playfair)] text-white text-2xl sm:text-3xl font-bold mb-2">
                Réserver une table
              </h2>
              <p className="text-white/50 text-sm">
                Remplissez ce formulaire pour effectuer une demande de réservation.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Nom complet *</label>
                  <input type="text" value={form.full_name} onChange={e => setForm({...form, full_name: e.target.value})} required className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Téléphone *</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 border-r border-[#C9963B]/30 pr-4">
                   <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Convives *</label>
                   <select value={form.guests} onChange={e => setForm({...form, guests: e.target.value})} className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all">
                      {[1,2,3,4,5,6,7,8,9,10,15,20].map(n => <option key={n} value={n}>{n} pers.</option>)}
                   </select>
                </div>
                <div className="col-span-1 pr-4">
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Date *</label>
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required min={new Date().toISOString().split("T")[0]} className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert" />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Heure *</label>
                  <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Message (Exigences diététiques, occasion...)</label>
                <textarea rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none" />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] py-4 rounded-xl font-bold text-[15px] hover:shadow-[0_8px_32px_rgba(201,150,59,0.35)] hover:-translate-y-0.5 transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 size={20} className="animate-spin" /> : "Confirmer la demande"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
