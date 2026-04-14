"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ReservationModal } from "@/components/reservation-modal"

const navLinks = [
  { name: "Accueil", href: "#accueil" },
  { name: "Menu", href: "#menu" },
  { name: "À propos", href: "#apropos" },
  { name: "Galerie", href: "#galerie" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#0D0D0D]/95 backdrop-blur-2xl border-b border-[#C9963B]/15 shadow-[0_4px_40px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-3xl">Le</span>
            <span className="font-[family-name:var(--font-playfair)] font-extrabold text-white text-2xl tracking-tight">QG</span>
            <span className="hidden sm:block ml-2 text-[9px] uppercase tracking-[3px] text-[#C9963B]/60 font-medium">Restaurant & Café</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-white text-[15px] font-medium hover:text-[#C9963B] transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-[#C9963B] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center px-7 py-3 border-[1.5px] border-[#C9963B] text-[#C9963B] rounded-full text-[15px] font-semibold hover:bg-[#C9963B] hover:text-[#111111] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,150,59,0.35)]"
            >
              Réserver une table
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-[#0D0D0D]/98 backdrop-blur-xl z-40">
          <div className="flex flex-col items-center justify-center h-full gap-8 pb-20">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-[family-name:var(--font-playfair)] text-white text-3xl font-semibold hover:text-[#C9963B] transition-colors animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }}
              className="mt-8 inline-flex items-center px-10 py-4 bg-gradient-to-r from-[#C9963B] to-[#E8B86D] text-[#111111] rounded-full text-lg font-bold hover:shadow-[0_8px_32px_rgba(201,150,59,0.35)] transition-all"
            >
              Réserver une table
            </button>
          </div>
        </div>
      )}
      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </nav>
  )
}
