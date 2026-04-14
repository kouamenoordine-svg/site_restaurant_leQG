"use client"

import Link from "next/link"
import { Instagram, Facebook, MessageCircle } from "lucide-react"

const menuLinks = [
  { name: "Sushis & Maki", href: "#menu" },
  { name: "Burgers", href: "#menu" },
  { name: "Pizzas", href: "#menu" },
  { name: "Cocktails", href: "#menu" },
  { name: "Desserts", href: "#menu" },
  { name: "Kids Meal", href: "#menu" },
]

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/leqg.ci" },
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/LeQGZ4" },
  { name: "WhatsApp", icon: MessageCircle, href: "https://wa.me/2250700009999" },
]

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D]">
      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-1 mb-4">
              <span className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl">Le</span>
              <span className="font-[family-name:var(--font-playfair)] font-extrabold text-white text-3xl tracking-tight">QG</span>
            </Link>
            <p className="text-[#C9963B] text-sm mb-4">Restaurant & Café</p>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Le Mall Z4, Rue Paul Langevin<br />
              Marcory Zone 4<br />
              Abidjan, Côte d&apos;Ivoire
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  aria-label={social.name}
                  className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-[#C9963B] hover:bg-[#C9963B]/10 hover:text-[#C9963B] hover:-translate-y-1 transition-all duration-300"
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Menu Column */}
          <div>
            <h4 className="text-[#C9963B] text-[13px] font-semibold tracking-[2px] uppercase mb-6">
              Menu
            </h4>
            <ul className="space-y-3">
              {menuLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/55 text-sm hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-[#C9963B] text-[13px] font-semibold tracking-[2px] uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li>
                <Link href="tel:+2250700009999" className="hover:text-white transition-colors">
                  📞 07 00 00 99 99
                </Link>
              </li>
              <li>
                <Link href="tel:+2250700006666" className="hover:text-white transition-colors">
                  📞 07 00 00 66 66
                </Link>
              </li>
              <li>
                <Link href="mailto:contact@leqg.ci" className="hover:text-white transition-colors">
                  📧 contact@leqg.ci
                </Link>
              </li>
              <li className="pt-2">
                <span>📍 Mall Z4, Zone 4</span>
              </li>
              <li>
                <span>📍 Abidjan, CI</span>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div>
            <h4 className="text-[#C9963B] text-[13px] font-semibold tracking-[2px] uppercase mb-6">
              Suivez-nous
            </h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li>
                <Link href="https://www.instagram.com/leqg.ci" target="_blank" className="hover:text-white transition-colors">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="https://www.facebook.com/LeQGZ4" target="_blank" className="hover:text-white transition-colors">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="https://wa.me/2250700009999" target="_blank" className="hover:text-white transition-colors">
                  WhatsApp
                </Link>
              </li>
              <li>
                <Link href="https://www.tiktok.com/@leqg.ci" target="_blank" className="hover:text-white transition-colors">
                  TikTok
                </Link>
              </li>
            </ul>

            {/* Newsletter teaser */}
            <div className="mt-8">
              <p className="text-white/70 text-sm mb-3">Restez informé de nos promotions 🔥</p>
              <Link
                href="https://wa.me/2250700009999"
                target="_blank"
                className="inline-flex items-center gap-2 text-[#C9963B] text-sm font-medium hover:underline"
              >
                Rejoindre WhatsApp →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#C9963B]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-white/40 text-xs">
              © 2025 Le QG Restaurant & Café — Tous droits réservés
            </p>
            <p className="text-white/40 text-xs">
              📍 Abidjan, Côte d&apos;Ivoire 🇨🇮 · Fait avec ❤️ à Abidjan
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
