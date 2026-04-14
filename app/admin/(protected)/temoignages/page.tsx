"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { Plus, Pencil, Trash2, Star, X, Check, Loader2 } from "lucide-react"

type Testimonial = {
  id: string
  author_name: string
  author_city: string
  content: string
  rating: number
  source: string
  avatar_initials: string | null
  is_active: boolean
  sort_order: number
}

const emptyForm = {
  author_name: "",
  author_city: "Abidjan",
  content: "",
  rating: 5,
  source: "Google",
  avatar_initials: "",
  is_active: true,
}

export default function AdminTemoignagesPage() {
  const supabase = createClient()
  const [items, setItems] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState<Testimonial | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null)

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    setLoading(true)
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .order("sort_order")
    setItems(data ?? [])
    setLoading(false)
  }

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  function openAdd() {
    setEditItem(null)
    setForm(emptyForm)
    setShowModal(true)
  }

  function openEdit(item: Testimonial) {
    setEditItem(item)
    setForm({
      author_name: item.author_name,
      author_city: item.author_city,
      content: item.content,
      rating: item.rating,
      source: item.source,
      avatar_initials: item.avatar_initials ?? "",
      is_active: item.is_active,
    })
    setShowModal(true)
  }

  async function handleSave() {
    if (!form.author_name || !form.content) {
      showToast("Remplis tous les champs obligatoires", "error")
      return
    }
    setSaving(true)
    const payload = {
      author_name: form.author_name,
      author_city: form.author_city,
      content: form.content,
      rating: form.rating,
      source: form.source,
      avatar_initials: form.avatar_initials ||
        form.author_name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
      is_active: form.is_active,
    }

    if (editItem) {
      const { error } = await supabase.from("testimonials").update(payload).eq("id", editItem.id)
      if (error) showToast("Erreur lors de la modification", "error")
      else showToast("Témoignage modifié ✅")
    } else {
      const { error } = await supabase.from("testimonials").insert(payload)
      if (error) showToast("Erreur lors de l'ajout", "error")
      else showToast("Témoignage ajouté ✅")
    }
    setSaving(false)
    setShowModal(false)
    fetchItems()
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from("testimonials").delete().eq("id", id)
    if (error) showToast("Erreur lors de la suppression", "error")
    else showToast("Témoignage supprimé ✅")
    setDeleteId(null)
    fetchItems()
  }

  async function toggleActive(item: Testimonial) {
    await supabase.from("testimonials").update({ is_active: !item.is_active }).eq("id", item.id)
    fetchItems()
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

      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl mb-1">Gérer</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">Témoignages</h1>
          <p className="text-white/40 text-sm mt-1">{items.length} avis clients</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] px-5 py-3 rounded-xl font-bold text-sm hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all"
        >
          <Plus size={18} /> Ajouter un avis
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="text-[#C9963B] animate-spin" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map(item => (
            <div
              key={item.id}
              className={`bg-white/[0.03] border rounded-2xl p-6 transition-all ${
                item.is_active ? "border-white/5" : "border-white/[0.02] opacity-50"
              }`}
            >
              {/* Étoiles */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < item.rating ? "fill-[#C9963B] text-[#C9963B]" : "text-white/20"} />
                ))}
              </div>

              {/* Contenu */}
              <p className="font-[family-name:var(--font-playfair)] italic text-white/80 text-sm leading-relaxed mb-4 line-clamp-3">
                &ldquo;{item.content}&rdquo;
              </p>

              {/* Auteur */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9963B] to-[#E8B86D] flex items-center justify-center text-[#111] font-bold text-xs flex-shrink-0">
                  {item.avatar_initials ?? item.author_name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{item.author_name}</p>
                  <p className="text-white/40 text-xs">{item.author_city} · {item.source}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <button
                  onClick={() => toggleActive(item)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                    item.is_active
                      ? "bg-green-500/15 text-green-400 border-green-500/20"
                      : "bg-white/5 text-white/30 border-white/10"
                  }`}
                >
                  {item.is_active ? "✅ Visible" : "🙈 Masqué"}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-2 text-white/40 hover:text-[#C9963B] hover:bg-[#C9963B]/10 rounded-lg transition-all"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteId(item.id)}
                    className="p-2 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold">
                {editItem ? "Modifier l'avis" : "Ajouter un avis"}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Nom *</label>
                <input type="text" value={form.author_name} onChange={e => setForm({ ...form, author_name: e.target.value })}
                  placeholder="ex: Konan A." className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Ville</label>
                <input type="text" value={form.author_city} onChange={e => setForm({ ...form, author_city: e.target.value })}
                  placeholder="Abidjan" className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Avis *</label>
                <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}
                  rows={4} placeholder="Contenu de l'avis client..."
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Note</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button key={n} onClick={() => setForm({ ...form, rating: n })}>
                      <Star size={24} className={n <= form.rating ? "fill-[#C9963B] text-[#C9963B]" : "text-white/20"} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Source</label>
                <select value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all">
                  <option className="bg-[#1A1A1A] text-white">Google</option>
                  <option className="bg-[#1A1A1A] text-white">Instagram</option>
                  <option className="bg-[#1A1A1A] text-white">Facebook</option>
                  <option className="bg-[#1A1A1A] text-white">TikTok</option>
                  <option className="bg-[#1A1A1A] text-white">Direct</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => setShowModal(false)} className="flex-1 py-3 border border-white/10 text-white/60 rounded-xl text-sm font-medium hover:bg-white/5 transition-all">
                Annuler
              </button>
              <button onClick={handleSave} disabled={saving}
                className="flex-1 py-3 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] rounded-xl text-sm font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                {saving ? "Enregistrement..." : editItem ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm suppression */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative bg-[#1A1A1A] border border-red-500/20 rounded-2xl p-8 w-full max-w-sm text-center">
            <Trash2 size={40} className="text-red-400 mx-auto mb-4" />
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-xl font-bold mb-2">Supprimer ?</h3>
            <p className="text-white/40 text-sm mb-8">Cette action est irréversible.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 border border-white/10 text-white/60 rounded-xl text-sm font-medium hover:bg-white/5 transition-all">Annuler</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-all">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
