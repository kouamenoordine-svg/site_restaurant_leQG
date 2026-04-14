"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase-browser"
import { Plus, Pencil, Trash2, Search, X, Check, Loader2, Upload } from "lucide-react"

type Category = { id: string; name: string; slug: string }
type Subcategory = { id: string; name: string; category_id: string }
type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image_url: string | null
  is_available: boolean
  is_featured: boolean
  subcategory_id: string
  menu_subcategories: { name: string; menu_categories: { name: string } }
}

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image_url: "",
  subcategory_id: "",
  is_available: true,
  is_featured: false,
}

export default function AdminMenuPage() {
  const supabase = createClient()

  const [items, setItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<Subcategory[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterCat, setFilterCat] = useState("all")
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState<MenuItem | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null)

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    setLoading(true)
    const [{ data: itemsData }, { data: catsData }, { data: subsData }] = await Promise.all([
      supabase
        .from("menu_items")
        .select("*, menu_subcategories(name, menu_categories(name))")
        .order("name"),
      supabase.from("menu_categories").select("*").order("sort_order"),
      supabase.from("menu_subcategories").select("*").order("name"),
    ])
    setItems(itemsData ?? [])
    setCategories(catsData ?? [])
    setSubcategories(subsData ?? [])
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

  function openEdit(item: MenuItem) {
    setEditItem(item)
    setForm({
      name: item.name,
      description: item.description ?? "",
      price: String(item.price),
      image_url: item.image_url ?? "",
      subcategory_id: item.subcategory_id,
      is_available: item.is_available,
      is_featured: item.is_featured,
    })
    setShowModal(true)
  }

  async function handleSave() {
    if (!form.name || !form.price || !form.subcategory_id) {
      showToast("Remplis tous les champs obligatoires", "error")
      return
    }
    setSaving(true)
    const payload = {
      name: form.name,
      description: form.description,
      price: parseInt(form.price),
      image_url: form.image_url || null,
      subcategory_id: form.subcategory_id,
      is_available: form.is_available,
      is_featured: form.is_featured,
    }

    if (editItem) {
      const { error } = await supabase.from("menu_items").update(payload).eq("id", editItem.id)
      if (error) { showToast("Erreur lors de la modification", "error") }
      else { showToast("Plat modifié avec succès ✅") }
    } else {
      const { error } = await supabase.from("menu_items").insert(payload)
      if (error) { showToast("Erreur lors de l'ajout", "error") }
      else { showToast("Plat ajouté avec succès ✅") }
    }
    setSaving(false)
    setShowModal(false)
    fetchAll()
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const ext = file.name.split(".").pop()
    const fileName = `menu/${Date.now()}.${ext}`
    const { data, error } = await supabase.storage
      .from("leqg-images")
      .upload(fileName, file, { upsert: true })
    if (error) {
      showToast("Erreur lors de l'upload.", "error")
      setUploading(false)
      return
    }
    const { data: urlData } = supabase.storage.from("leqg-images").getPublicUrl(fileName)
    setForm({ ...form, image_url: urlData.publicUrl })
    setUploading(false)
    showToast("Image uploadée ✅")
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from("menu_items").delete().eq("id", id)
    if (error) { showToast("Erreur lors de la suppression", "error") }
    else { showToast("Plat supprimé ✅") }
    setDeleteId(null)
    fetchAll()
  }

  async function toggleAvailable(item: MenuItem) {
    await supabase.from("menu_items").update({ is_available: !item.is_available }).eq("id", item.id)
    fetchAll()
  }

  const filteredItems = items.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = filterCat === "all" ||
      (item.menu_subcategories as any)?.menu_categories?.name === filterCat
    return matchSearch && matchCat
  })

  const filteredSubs = subcategories.filter(s => {
    if (!form.subcategory_id) return true
    const cat = categories.find(c => c.id === s.category_id)
    return true
  })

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
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl mb-1">Gérer</p>
          <h1 className="font-[family-name:var(--font-playfair)] text-white text-4xl font-bold">Le Menu</h1>
          <p className="text-white/40 text-sm mt-1">{items.length} plats au total</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] px-5 py-3 rounded-xl font-bold text-sm hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all"
        >
          <Plus size={18} /> Ajouter un plat
        </button>
      </div>

      {/* Filtres */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Rechercher un plat..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/[0.05] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#C9963B]/50 transition-all"
          />
        </div>
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          className="bg-white/[0.05] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C9963B]/50 transition-all"
        >
          <option value="all" className="bg-[#1A1A1A] text-white">Toutes les catégories</option>
          {categories.map(c => (
            <option key={c.id} value={c.name} className="bg-[#1A1A1A] text-white">{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={32} className="text-[#C9963B] animate-spin" />
        </div>
      ) : (
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Plat</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold hidden lg:table-cell">Catégorie</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Prix</th>
                <th className="text-left px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold hidden md:table-cell">Statut</th>
                <th className="text-right px-5 py-4 text-xs uppercase tracking-[2px] text-white/40 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-white/30 text-sm">
                    Aucun plat trouvé
                  </td>
                </tr>
              ) : (
                filteredItems.map((item, i) => (
                  <tr
                    key={item.id}
                    className={`border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors ${
                      i === filteredItems.length - 1 ? "border-0" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {item.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.image_url} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-white/5" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/30">
                            Sans img
                          </div>
                        )}
                        <div>
                          <p className="text-white font-medium text-sm">{item.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-white/50 text-sm">
                        {(item.menu_subcategories as any)?.menu_categories?.name ?? "—"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[#E8B86D] font-bold text-sm">
                        {item.price.toLocaleString()} FCFA
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <button
                        onClick={() => toggleAvailable(item)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                          item.is_available
                            ? "bg-green-500/15 text-green-400 border-green-500/20 hover:bg-green-500/25"
                            : "bg-red-500/15 text-red-400 border-red-500/20 hover:bg-red-500/25"
                        }`}
                      >
                        {item.is_available ? "✅ Disponible" : "❌ Indisponible"}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          className="p-2 text-white/40 hover:text-[#C9963B] hover:bg-[#C9963B]/10 rounded-lg transition-all"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-2 text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Ajouter/Modifier */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-[#1A1A1A] border border-[#C9963B]/20 rounded-3xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold">
                {editItem ? "Modifier le plat" : "Ajouter un plat"}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Nom */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Nom du plat *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="ex: Sushi Saumon"
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Description du plat..."
                  rows={3}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all resize-none"
                />
              </div>

              {/* Prix */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Prix (FCFA) *
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={e => setForm({ ...form, price: e.target.value })}
                  placeholder="ex: 8000"
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all"
                />
              </div>

              {/* Sous-catégorie */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Sous-catégorie *
                </label>
                <select
                  value={form.subcategory_id}
                  onChange={e => setForm({ ...form, subcategory_id: e.target.value })}
                  className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9963B]/60 transition-all"
                >
                  <option value="" className="bg-[#1A1A1A] text-white">Choisir une sous-catégorie</option>
                  {categories.map(cat => (
                    <optgroup key={cat.id} label={cat.name} className="bg-[#1A1A1A] text-white font-bold text-[#C9963B]">
                      {subcategories
                        .filter(s => s.category_id === cat.id)
                        .map(sub => (
                          <option key={sub.id} value={sub.id} className="bg-[#1A1A1A] text-white font-normal">{sub.name}</option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* Upload Image à la place du Badge */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                  Image du plat (Upload ou URL)
                </label>
                {form.image_url ? (
                  <div className="relative group w-full h-32 rounded-xl overflow-hidden bg-white/5 border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.image_url} alt="Aperçu" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setForm({ ...form, image_url: "" })}
                      className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-lg text-white hover:bg-black/90 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-3 w-full h-20 border-2 border-dashed border-[#C9963B]/20 rounded-xl cursor-pointer hover:border-[#C9963B]/50 transition-all bg-white/[0.02]">
                    {uploading ? (
                      <Loader2 size={18} className="text-[#C9963B] animate-spin" />
                    ) : (
                      <>
                        <Upload size={18} className="text-[#C9963B]/60" />
                        <span className="text-white/40 text-sm">Clique pour uploader une image</span>
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                  </label>
                )}
                {!form.image_url && (
                  <input
                    type="url"
                    value={form.image_url}
                    onChange={e => setForm({ ...form, image_url: e.target.value })}
                    placeholder="Ou colle une URL directe https://..."
                    className="w-full mt-2 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-[13px] focus:outline-none focus:border-[#C9963B]/60 transition-all"
                  />
                )}
              </div>

              {/* Toggles */}
              <div className="flex gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setForm({ ...form, is_available: !form.is_available })}
                    className={`w-11 h-6 rounded-full transition-all relative ${
                      form.is_available ? "bg-green-500" : "bg-white/20"
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                      form.is_available ? "left-6" : "left-1"
                    }`} />
                  </div>
                  <span className="text-white/70 text-sm">Disponible</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setForm({ ...form, is_featured: !form.is_featured })}
                    className={`w-11 h-6 rounded-full transition-all relative ${
                      form.is_featured ? "bg-[#C9963B]" : "bg-white/20"
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                      form.is_featured ? "left-6" : "left-1"
                    }`} />
                  </div>
                  <span className="text-white/70 text-sm">Mis en avant</span>
                </label>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border border-white/10 text-white/60 rounded-xl text-sm font-medium hover:bg-white/5 transition-all"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-3 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] rounded-xl text-sm font-bold hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                {saving ? "Enregistrement..." : editItem ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Confirmation suppression */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative bg-[#1A1A1A] border border-red-500/20 rounded-2xl p-8 w-full max-w-sm text-center">
            <Trash2 size={40} className="text-red-400 mx-auto mb-4" />
            <h3 className="font-[family-name:var(--font-playfair)] text-white text-xl font-bold mb-2">
              Supprimer ce plat ?
            </h3>
            <p className="text-white/40 text-sm mb-8">Cette action est irréversible.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-3 border border-white/10 text-white/60 rounded-xl text-sm font-medium hover:bg-white/5 transition-all"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-all"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
