"use client"

import { Star, Instagram, Facebook } from "lucide-react"
import { TestimonialModal } from "./testimonial-modal"

export function Testimonials({ initialData = [] }: { initialData?: any[] }) {
  const testimonials = initialData


  return (
    <section className="bg-[#FAF7F2] py-20 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
            {"Ce qu'ils disent"}
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-[#111111] text-4xl lg:text-5xl font-bold mb-8">
            {"L'excellence confirmée"}
          </h2>

          {/* Rating */}
          <div className="flex flex-col items-center gap-3">
            <span className="font-[family-name:var(--font-playfair)] text-[#C9963B] text-7xl lg:text-8xl font-extrabold">
              4.9
            </span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="fill-[#C9963B] text-[#C9963B]" />
              ))}
            </div>
            <p className="text-[#666666] text-sm">
              11 000+ fans Instagram · 12 000+ sur Facebook
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        {testimonials.length === 0 ? (
          <div className="text-center py-12 text-[#888]">
            <p className="font-[family-name:var(--font-playfair)] text-lg">Aucun avis pour le moment.</p>
            <p className="text-sm mt-2">Soyez le premier à partager votre expérience !</p>
          </div>
        ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < (testimonial.rating || 5) ? "fill-[#C9963B] text-[#C9963B]" : "text-white/20"} />
                ))}
              </div>

              {/* Decorative quote */}
              <span className="absolute top-4 right-6 font-[family-name:var(--font-playfair)] text-[#C9963B]/10 text-8xl font-bold leading-none">
                {'"'}
              </span>

              {/* Text */}
              <p className="font-[family-name:var(--font-playfair)] italic text-[#2C1810] text-[17px] leading-relaxed mb-6 relative z-10">
                {`"${testimonial.content}"`}
              </p>

              {/* Divider */}
              <div className="w-8 h-px bg-[#C9963B] mb-4" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9963B] to-[#E8B86D] flex items-center justify-center">
                  <span className="text-[#111111] font-bold text-sm">{testimonial.avatar_initials}</span>
                </div>
                <div>
                  <p className="text-[#111111] font-bold text-[15px]">{testimonial.author_name}</p>
                  <p className="text-[#888888] text-xs">{testimonial.author_city} · {testimonial.source}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {/* CTA Laisser un avis */}
        <div className="text-center mt-10">
          <TestimonialModal />
        </div>

        {/* Social Proof */}
        <div className="flex justify-center items-center gap-8 mt-12">
          <a
            href="https://www.instagram.com/leqg.ci"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#888888] hover:text-[#C9963B] transition-colors"
          >
            <Instagram size={20} />
            <span className="text-sm">@leqg.ci</span>
          </a>
          <a
            href="https://www.facebook.com/LeQGZ4"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#888888] hover:text-[#C9963B] transition-colors"
          >
            <Facebook size={20} />
            <span className="text-sm">LeQGZ4</span>
          </a>
        </div>
      </div>
    </section>
  )
}
