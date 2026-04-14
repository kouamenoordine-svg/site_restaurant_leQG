"use client"

import Link from "next/link"
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react"

export function Location() {
  return (
    <section className="bg-[#FAF7F2] py-20 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Info */}
          <div>
            <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
              Nous trouver
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[#111111] text-4xl lg:text-5xl font-bold mb-6">
              Au cœur de Zone 4
            </h2>
            <p className="text-[#666666] text-base leading-relaxed mb-8">
              {"Idéalement situé dans le quartier le plus animé d'Abidjan, au Mall Z4, Rue Paul Langevin — parking disponible, accès facile."}
            </p>

            {/* Info Items */}
            <div className="space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C9963B]/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#C9963B]" />
                </div>
                <div>
                  <p className="text-[#111111] font-semibold">Adresse</p>
                  <p className="text-[#666666] text-sm">Le Mall Z4, Rue Paul Langevin<br />Marcory Zone 4, Abidjan, Côte d&apos;Ivoire</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C9963B]/10 flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#C9963B]" />
                </div>
                <div>
                  <p className="text-[#111111] font-semibold">Horaires</p>
                  <p className="text-[#666666] text-sm">Lundi – Dimanche : 12h00 – 00h00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C9963B]/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#C9963B]" />
                </div>
                <div>
                  <p className="text-[#111111] font-semibold">Téléphone</p>
                  <p className="text-[#666666] text-sm">
                    <Link href="tel:+2250700009999" className="hover:text-[#C9963B] transition-colors">
                      +225 07 00 00 99 99
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="https://maps.google.com/?q=Le+Mall+Z4+Marcory+Zone+4+Abidjan"
              target="_blank"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#C9963B] text-[#C9963B] rounded-full font-semibold hover:bg-[#C9963B] hover:text-[#111111] transition-all duration-300"
            >
              Ouvrir dans Google Maps
              <ExternalLink size={16} />
            </Link>
          </div>

          {/* Right - Map */}
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.15)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.4877!2d-3.9967!3d5.3233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMall%20Z4%2C%20Marcory%20Zone%204!5e0!3m2!1sfr!2sci!4v1699999999999!5m2!1sfr!2sci"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Le QG Location"
              className="grayscale-[30%] contrast-[1.1]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
