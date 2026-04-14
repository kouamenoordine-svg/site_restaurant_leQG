"use client"

import Link from "next/link"
import Image from "next/image"
import { MapPin, Clock, Phone } from "lucide-react"
import { useState } from "react"
import { ReservationModal } from "@/components/reservation-modal"

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 60%, #2C1810 0%, transparent 55%),
            radial-gradient(ellipse at 80% 20%, #1A0A04 0%, transparent 50%),
            #0D0D0D
          `
        }}
      />
      
      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-12 pt-24 lg:pt-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            {/* Overline */}
            <p className="text-[#C9963B] text-[10px] sm:text-[11px] font-semibold tracking-[3px] uppercase mb-6 animate-fade-in-up">
              Cuisine Internationale · Zone 4 · Abidjan
            </p>

            {/* Main Heading */}
            <h1 className="mb-6">
              <span className="block font-[family-name:var(--font-playfair)] text-white text-[clamp(42px,7vw,80px)] font-extrabold italic leading-[1.05] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Le goût de
              </span>
              <span className="block font-[family-name:var(--font-playfair)] text-[#E8B86D] text-[clamp(42px,7vw,80px)] font-extrabold italic leading-[1.05] animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {"l'excellence."}
              </span>
              <span className="block font-[family-name:var(--font-playfair)] text-white text-[clamp(28px,4vw,48px)] font-semibold leading-[1.2] mt-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                À chaque bouchée.
              </span>
            </h1>

            {/* Description */}
            <p className="text-white/70 text-base sm:text-[17px] leading-relaxed max-w-md mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Votre QG de la gastronomie internationale au Mall Z4, Marcory. Des saveurs du monde entier dans un cadre chic et somptueux.
            </p>

            {/* Price */}
            <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <span className="text-gray-400 text-sm">À partir de </span>
              <span className="text-[#C9963B] text-2xl sm:text-3xl font-bold">6 000 FCFA</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111111] rounded-full text-[15px] font-bold shadow-[0_8px_32px_rgba(201,150,59,0.35)] hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(201,150,59,0.45)] transition-all duration-300"
              >
                Réserver une table
              </button>
              <Link
                href="#menu"
                className="inline-flex items-center justify-center px-8 py-4 border-[1.5px] border-white/40 text-white rounded-full text-[15px] font-semibold hover:border-[#C9963B] hover:text-[#C9963B] hover:-translate-y-0.5 transition-all duration-300"
              >
                Voir le menu →
              </Link>
            </div>
          </div>

          {/* Right - Food Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px] animate-float">
              <Image
                src="/images/hero-food.jpg"
                alt="Sushi platter Le QG"
                fill
                className="object-cover rounded-full shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
                style={{ filter: 'brightness(1.05) saturate(1.1)' }}
                priority
              />
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#C9963B]/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Info Badge */}
        <div className="absolute bottom-8 left-6 right-6 lg:left-auto lg:right-12 lg:bottom-12 max-w-md animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 px-6 py-4 bg-[#C9963B]/10 backdrop-blur-xl border border-[#C9963B]/30 rounded-2xl">
            <div className="flex items-center gap-2 text-white text-sm">
              <MapPin size={16} className="text-[#C9963B]" />
              <span>Mall Z4, Zone 4</span>
            </div>
            <div className="w-px h-4 bg-[#C9963B]/40 hidden sm:block" />
            <div className="flex items-center gap-2 text-white text-sm">
              <Clock size={16} className="text-[#C9963B]" />
              <span>Lun-Dim 12h-00h</span>
            </div>
            <div className="w-px h-4 bg-[#C9963B]/40 hidden sm:block" />
            <div className="flex items-center gap-2 text-white text-sm">
              <Phone size={16} className="text-[#C9963B]" />
              <span>07 00 00 99 99</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-24 lg:bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#C9963B]/50 text-[9px] tracking-[4px] uppercase">Explorer</span>
        <div className="w-px h-12 bg-[#C9963B]/40 animate-pulse-scroll origin-top" />
      </div>
      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  )
}
