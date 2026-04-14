"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const stats = [
  { value: 7, suffix: "j/7", label: "Jours ouverts" },
  { value: 12, suffix: "h", label: "Heures par jour" },
  { value: 50, suffix: "+", label: "Plats au menu" },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1800
          const start = performance.now()
          
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="apropos" className="bg-[#FAF7F2] py-20 lg:py-32 relative overflow-hidden">
      {/* Decorative hexagon pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
            <polygon fill="#C9963B" points="24.8,22 37.3,29.2 37.3,43.4 24.8,50.6 12.3,43.4 12.3,29.2"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#hexagons)"/>
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Images */}
          <div className="relative">
            <div className="grid grid-cols-5 gap-3">
              {/* Main large image */}
              <div className="col-span-3 row-span-2 relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/interior.jpg"
                  alt="Intérieur Le QG Restaurant"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Top small image */}
              <div className="col-span-2 relative h-[195px] lg:h-[245px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/dish-1.jpg"
                  alt="Plat signature Le QG"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Bottom small image */}
              <div className="col-span-2 relative h-[195px] lg:h-[245px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/ambiance.jpg"
                  alt="Ambiance Le QG"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-4 lg:-left-8 z-20 px-6 py-4 bg-[#0D0D0D]/90 backdrop-blur-xl border border-[#C9963B]/30 rounded-xl">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <span className="text-[#C9963B] text-lg">⭐</span>
                  <p className="text-white text-xs mt-1">11 000+</p>
                  <p className="text-white/60 text-[10px]">Fans Instagram</p>
                </div>
                <div className="w-px h-10 bg-[#C9963B]/30" />
                <div className="text-center">
                  <span className="text-lg">🌍</span>
                  <p className="text-white text-xs mt-1">Internationale</p>
                  <p className="text-white/60 text-[10px]">Cuisine</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            {/* Labels */}
            <p className="text-[#C9963B] text-[11px] font-semibold tracking-[3px] uppercase mb-2">
              Notre Histoire
            </p>
            <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
              Le QG de
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[#111111] text-4xl lg:text-5xl font-bold mb-8">
              {"l'excellence culinaire"}
            </h2>

            {/* Decorative separator */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-[#C9963B]" />
              <svg className="w-5 h-5 text-[#C9963B]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11 3V7H9V3H11ZM13 3V7H15V3H13ZM12 8C14.67 8 20 9.34 20 12V14H4V12C4 9.34 9.33 8 12 8ZM4 15H20V21H4V15Z"/>
              </svg>
              <div className="h-px w-12 bg-[#C9963B]" />
            </div>

            {/* Quote */}
            <p className="font-[family-name:var(--font-playfair)] italic text-[#2C1810] text-lg mb-6">
              {'"Au QG, nous avons fait du monde notre cuisine."'}
            </p>

            {/* Description */}
            <div className="space-y-4 text-[#666666] text-[15px] leading-relaxed mb-8">
              <p>
                {"Installés au cœur du Mall Z4, en plein Marcory Zone 4, nous avons imaginé un espace où les cultures culinaires du monde entier se rencontrent. Du sushi japonais à la pizza napolitaine, du burger américain aux enchiladas mexicaines — chaque repas est un voyage."}
              </p>
              <p>
                {"Notre engagement : des recettes authentiques, des produits de qualité, une présentation artistique. Parce que manger, c'est vivre une expérience."}
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-12 mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-[family-name:var(--font-playfair)] text-[#111111] text-4xl lg:text-5xl font-bold">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-[#888888] text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="#menu"
              className="inline-flex items-center text-[#C9963B] text-[15px] font-semibold hover:translate-x-2 transition-transform duration-300 group"
            >
              Commander maintenant
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
