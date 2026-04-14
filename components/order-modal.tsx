"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { ShoppingBag, X, Loader2, Check } from "lucide-react"

type OrderModalProps = {
  item: {
    id: string
    name: string
    price: number
    image_url?: string | null
  }
  onClose: () => void
}

export function OrderModal({ item, onClose }: OrderModalProps) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    instructions: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.fullName || !form.phone) return

    setLoading(true)
    const supabase = createClient()

    // Enregistrer dans Supabase
    const { error } = await supabase.from("orders").insert({
      full_name: form.fullName,
      phone: form.phone,
      item_name: item.name,
      price: item.price,
      special_instructions: form.instructions || null,
      status: "pending",
    })

    if (error) {
      alert("Une erreur est survenue lors de l'enregistrement de votre commande.")
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)

    // Rediriger vers WhatsApp avec le texte pré-formaté
    const text = `Bonjour Le QG, je souhaite passer une commande :
- Plat : *${item.name}*
- Prix unitaire : ${item.price.toLocaleString("fr-FR")} FCFA
${form.instructions ? `- Recommandations : ${form.instructions}\n` : ""}
Voici mes informations :
- Nom : ${form.fullName}
- Contact : ${form.phone}`

    const whatsappUrl = `https://wa.me/2250700009999?text=${encodeURIComponent(text)}`
    
    // Attendre un peu puis rediriger pour que l'utilisateur voie le message de succès
    setTimeout(() => {
      window.open(whatsappUrl, "_blank")
      onClose()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#C9963B]/10 flex items-center justify-center text-[#C9963B]">
            <ShoppingBag size={20} />
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-xl font-bold">
              Commander
            </h3>
            <p className="text-white/40 text-sm">{item.name}</p>
          </div>
        </div>

        {success ? (
          <div className="py-8 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-4">
              <Check size={32} />
            </div>
            <h4 className="text-white text-lg font-bold mb-2">Commande enregistrée !</h4>
            <p className="text-white/60 text-sm">Transfert vers WhatsApp en cours...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                Nom complet *
              </label>
              <input
                required
                type="text"
                value={form.fullName}
                onChange={e => setForm({ ...form, fullName: e.target.value })}
                placeholder="Ex: Amadou K."
                className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                Numéro de téléphone *
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                placeholder="Ex: 07 00 00 99 99"
                className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                Instructions (Optionnel)
              </label>
              <textarea
                value={form.instructions}
                onChange={e => setForm({ ...form, instructions: e.target.value })}
                placeholder="Ex: Pas de piment, sauce à part..."
                rows={3}
                className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 mt-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] rounded-xl text-[14px] font-bold hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Valider la commande"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
