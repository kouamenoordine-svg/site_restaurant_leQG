"use client"

import Link from "next/link"
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/restaurant-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/85" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Glass Card */}
        <div className="max-w-2xl mx-auto bg-[#0D0D0D]/70 backdrop-blur-3xl border border-[#C9963B]/30 rounded-[32px] p-8 lg:p-14">
          {/* Header */}
          <div className="text-center mb-10">
            <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
              Réservez
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-white text-4xl lg:text-5xl font-bold mb-4">
              Votre table
            </h2>
            <p className="text-[#C9963B]/70 text-[15px]">
              Appelez-nous ou écrivez sur WhatsApp pour réserver
            </p>
          </div>

          {/* Contact Buttons */}
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {/* Call */}
            <Link
              href="tel:+2250700009999"
              className="flex items-center justify-center gap-2 px-6 py-4 border-[1.5px] border-[#C9963B] text-[#C9963B] rounded-full font-semibold hover:bg-[#C9963B] hover:text-[#111111] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(201,150,59,0.35)] transition-all duration-300"
            >
              <Phone size={18} />
              Appeler
            </Link>

            {/* WhatsApp */}
            <Link
              href="https://wa.me/2250700009999"
              target="_blank"
              className="flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20BA5A] hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(37,211,102,0.35)] transition-all duration-300"
            >
              <MessageCircle size={18} />
              WhatsApp
            </Link>

            {/* Email */}
            <Link
              href="mailto:contact@leqg.ci"
              className="flex items-center justify-center gap-2 px-6 py-4 border-[1.5px] border-white/40 text-white rounded-full font-semibold hover:border-white hover:-translate-y-1 transition-all duration-300"
            >
              <Mail size={18} />
              Email
            </Link>
          </div>

          {/* Info Grid */}
          <div className="space-y-4 text-white">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[#C9963B] mt-1 shrink-0" />
              <div>
                <p className="font-medium">Le Mall Z4, Rue Paul Langevin</p>
                <p className="text-white/60 text-sm">Marcory Zone 4, Abidjan, Côte d&apos;Ivoire</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={18} className="text-[#C9963B] mt-1 shrink-0" />
              <div>
                <p className="font-medium">Lundi – Dimanche</p>
                <p className="text-white/60 text-sm">12h00 – 00h00 (minuit)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} className="text-[#C9963B] mt-1 shrink-0" />
              <div>
                <p className="font-medium">+225 07 00 00 99 99</p>
                <p className="text-white/60 text-sm">+225 07 00 00 66 66</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
