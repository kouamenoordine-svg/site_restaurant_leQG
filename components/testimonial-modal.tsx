"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { Star, X, Loader2, Check, MessageSquarePlus } from "lucide-react"

export function TestimonialModal() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    author_name: "",
    author_city: "Abidjan",
    content: "",
    rating: 5,
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.author_name || !form.content) return

    setLoading(true)
    const supabase = createClient()

    const { error } = await supabase.from("testimonials").insert({
      author_name: form.author_name,
      author_city: form.author_city,
      content: form.content,
      rating: form.rating,
      source: "Site Web",
      avatar_initials: form.author_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
      is_active: false, // Doit être validé par l'admin
    })

    setLoading(false)

    if (error) {
      alert("Erreur lors de l'envoi. Veuillez réessayer.")
      return
    }

    setSuccess(true)
    setTimeout(() => {
      setOpen(false)
      setSuccess(false)
      setForm({ author_name: "", author_city: "Abidjan", content: "", rating: 5 })
    }, 3000)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] rounded-full text-sm font-bold hover:shadow-[0_8px_24px_rgba(201,150,59,0.35)] hover:-translate-y-0.5 transition-all duration-300"
      >
        <MessageSquarePlus size={18} />
        Laisser un avis
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-6 w-full max-w-md shadow-2xl">
            <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
              <X size={20} />
            </button>

            <div className="mb-6">
              <h3 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold">
                Votre avis compte
              </h3>
              <p className="text-white/40 text-sm mt-1">Partagez votre expérience au QG</p>
            </div>

            {success ? (
              <div className="py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-4">
                  <Check size={32} />
                </div>
                <h4 className="text-white text-lg font-bold mb-2">Merci pour votre avis !</h4>
                <p className="text-white/60 text-sm">Il sera publié après validation par notre équipe.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                    Votre nom *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.author_name}
                    onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                    placeholder="Ex: Amadou K."
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                    Ville
                  </label>
                  <input
                    type="text"
                    value={form.author_city}
                    onChange={(e) => setForm({ ...form, author_city: e.target.value })}
                    placeholder="Abidjan"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                    Note
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setForm({ ...form, rating: n })}>
                        <Star size={28} className={n <= form.rating ? "fill-[#C9963B] text-[#C9963B]" : "text-white/20"} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                    Votre avis *
                  </label>
                  <textarea
                    required
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    placeholder="Racontez votre expérience au QG..."
                    rows={4}
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 mt-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] rounded-xl text-[14px] font-bold hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 size={18} className="animate-spin" /> : "Envoyer mon avis"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
