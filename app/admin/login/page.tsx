"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase-browser"

export default function AdminLoginPage() {
  const router = useRouter()
  const supabase = createClient()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError("Email ou mot de passe incorrect.")
      setLoading(false)
      return
    }

    router.push("/admin")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4">
      {/* Fond décoratif */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-[#2C1810]/40 to-transparent" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="flex items-baseline justify-center gap-2 mb-2">
            <span className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-5xl">
              Le
            </span>
            <span className="font-[family-name:var(--font-playfair)] font-extrabold text-white text-4xl">
              QG
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[4px] text-[#C9963B]/60">
            Panneau d&apos;administration
          </p>
        </div>

        {/* Card de connexion */}
        <div className="bg-white/[0.04] border border-[#C9963B]/20 rounded-3xl p-8 backdrop-blur-xl">
          <h1 className="font-[family-name:var(--font-playfair)] text-white text-2xl font-bold mb-2">
            Connexion
          </h1>
          <p className="text-white/40 text-sm mb-8">
            Accès réservé aux administrateurs
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@leqg.ci"
                required
                className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#C9963B]/60 focus:bg-white/[0.08] transition-all"
              />
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[2px] text-[#C9963B]/70 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#C9963B]/60 focus:bg-white/[0.08] transition-all"
              />
            </div>

            {/* Erreur */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
                ⚠️ {error}
              </div>
            )}

            {/* Bouton */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111] font-bold py-3.5 rounded-xl text-sm hover:shadow-[0_8px_24px_rgba(201,150,59,0.4)] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? "Connexion en cours..." : "Se connecter →"}
            </button>
          </form>
        </div>

        {/* Lien retour site */}
        <p className="text-center mt-6 text-white/30 text-xs">
          <a href="/" className="hover:text-[#C9963B] transition-colors">
            ← Retour au site
          </a>
        </p>
      </div>
    </div>
  )
}
