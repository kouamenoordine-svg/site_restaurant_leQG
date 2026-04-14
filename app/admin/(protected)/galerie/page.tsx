"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { Plus, Trash2, X, Check, Loader2, Images, Upload } from "lucide-react"

type GalleryItem = {
  id: string
  image_url: string
  caption: string | null
  category: string
  is_active: boolean
  sort_order: number
}

const CATEGORIES = ["general", "plats", "sushis", "burgers", "cocktails", "ambiance"]

const emptyForm = {
  image_url: "",
  caption: "",
  category: "general",
  is_active: true,
}

export default function AdminGaleriePage() {
  const supabase = createClient()
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filterCat, setFilterCat] = useState("all")
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    setLoading(true)
    const { data } = await supabase.from("gallery").select("*").order("sort_order")
    setItems(data ?? [])
    setLoading(false)
  }

  function showToast(msg: string, type: "success" | "error" = "success") {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const ext = file.name.split(".").pop()
    const fileName = `gallery/${Date.now()}.${ext}`
    const { data, error } = await supabase.storage
      .from("leqg-images")
      .upload(fileName, file, { upsert: true })
    if (error) {
      showToast("Erreur lors de l'upload. Vérifie le bucket Supabase.", "error")
      setUploading(false)
      return
    }
    const { data: urlData } = supabase.storage.from("leqg-images").getPublicUrl(fileName)
    setForm({ ...form, image_url: urlData.publicUrl })
    setUploading(false)
    showToast("Image uploadée ✅")
  }

  async function handleSave() {
    if (!form.image_url) {
      showToast("Ajoute une image ou une URL", "error")
      return
    }
    setSaving(true)
    const { error } = await supabase.from("gallery").insert({
      image_url: form.image_url,
      caption: form.caption || null,
      category: form.category,
      is_active: form.is_active,
    })
    if (error) showToast("Erreur lors de l'ajout", "error")
    else showToast("Photo ajoutée ✅")
    setSaving(false)
    setShowModal(false)
    setForm(emptyForm)
    fetchItems()
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from("gallery").delete().eq("id", id)
    if (error) showToast("Erreur lors de la suppression", "error")
    else showToast("Photo supprimée ✅")
    setDeleteId(null)
    fetchItems()
  }

  async function toggleActive(item: GalleryItem) {
    await supabase.from("gallery").update({ is_active: !item.is_active }).eq("id", item.id)
    fetchItems()
  }

  const filtered = items.filter(i => filterCat === "all" || i.category === filterCat)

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
          <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">Galerie</h1>
          <p className="text-white/40 text-sm mt-1">{items.length} photos</p>
        </div>
        <button
          onClick={() => { setForm(emptyForm); setShowModal(true) }}
          className="flex items-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] px-5 py-3 rounded-xl font-bold text-sm hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all"
        >
          <Plus size={18} /> Ajouter une photo
        </button>
      </div>

      {/* Filtres */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["all", ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-all ${
              filterCat === cat
                ? "bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111]"
                : "border border-[#C9963B]/25 text-white/50 hover:text-white"
            }`}
          >
            {cat === "all" ? "Toutes" : cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="text-[#C9963B] animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 text-white/30">
          <Images size={48} className="mx-auto mb-4 opacity-30" />
          <p>Aucune photo dans la galerie</p>
          <p className="text-sm mt-2">Clique sur &ldquo;Ajouter une photo&rdquo; pour commencer</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(item => (
            <div key={item.id} className={`group relative rounded-2xl overflow-hidden border transition-all ${
              item.is_active ? "border-white/5" : "border-white/[0.02] opacity-50"
            }`}>
              <div className="aspect-square bg-white/5 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image_url}
                  alt={item.caption ?? ""}
                  className="w-full h-full object-cover"
                  onError={e => {
                    (e.target as HTMLImageElement).style.display = "none"
                  }}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => toggleActive(item)}
                  className="p-2.5 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/40 transition-all"
                  title={item.is_active ? "Masquer" : "Afficher"}
                >
                  {item.is_active ? "🙈" : "👁️"}
                </button>
                <button
                  onClick={() => setDeleteId(item.id)}
                  className="p-2.5 bg-red-500/80 backdrop-blur-sm rounded-full text-white hover:bg-red-600 transition-all"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              {/* Caption */}
              {item.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                  <p className="text-white text-xs font-medium truncate">{item.caption}</p>
                </div>
              )}

              {/* Badge catégorie */}
              <div className="absolute top-2 left-2">
                <span className="px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white/70 text-[10px] rounded-full capitalize">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal ajout */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-8 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold">
                Ajouter une photo
              </h2>
              <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Upload */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Upload une image
                </label>
                <label className="flex items-center justify-center gap-3 w-full h-28 border-2 border-dashed border-[#C9963B]/20 rounded-xl cursor-pointer hover:border-[#C9963B]/50 transition-all bg-white/[0.02]">
                  {uploading ? (
                    <Loader2 size={20} className="text-[#C9963B] animate-spin" />
                  ) : (
                    <>
                      <Upload size={20} className="text-[#C9963B]/60" />
                      <span className="text-white/40 text-sm">Clique pour uploader</span>
                    </>
                  )}
                  <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                </label>
              </div>

              {/* Ou URL */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Ou colle une URL d&apos;image
                </label>
                <input
                  type="url"
                  value={form.image_url}
                  onChange={e => setForm({ ...form, image_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all"
                />
              </div>

              {/* Aperçu */}
              {form.image_url && (
                <div className="h-32 rounded-xl overflow-hidden bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.image_url} alt="Aperçu" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Caption */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Légende</label>
                <input
                  type="text"
                  value={form.caption}
                  onChange={e => setForm({ ...form, caption: e.target.value })}
                  placeholder="ex: Sushis premium du chef"
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all"
                />
              </div>

              {/* Catégorie */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">Catégorie</label>
                <select
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all capitalize"
                >
                  {CATEGORIES.map(c => <option key={c} value={c} className="capitalize bg-[#1A1A1A] text-white">{c}</option>)}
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
                {saving ? "Ajout en cours..." : "Ajouter"}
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
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 border border-white/10 text-white/60 rounded-xl text-sm hover:bg-white/5 transition-all">Annuler</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-all">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
