"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Instagram, ZoomIn } from "lucide-react"

export function Gallery({ initialData = [] }: { initialData?: any[] }) {
  const galleryImages = initialData


const categories = ["Tous", "Plats", "Sushis", "Burgers", "Cocktails", "Ambiance"]


  const [activeCategory, setActiveCategory] = useState("Tous")

  const filteredImages = activeCategory === "Tous"
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory)

  return (
    <section id="galerie" className="bg-[#0D0D0D] py-20 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-[family-name:var(--font-great-vibes)] text-[#C9963B] text-4xl mb-2">
            Notre univers
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-white text-4xl lg:text-5xl font-bold">
            En images
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#C9963B] text-[#111111]"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className={`relative h-64 sm:h-72 md:h-80 rounded-2xl overflow-hidden group break-inside-avoid`}
            >
              <Image
                src={image.image_url}
                alt={image.caption || "Image from Le QG Gallery"}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0D0D0D]/0 group-hover:bg-[#0D0D0D]/70 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex flex-col items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn size={24} className="text-[#C9963B]" />
                  <span className="text-white text-sm font-medium">{image.category}</span>
                </div>
              </div>
              {/* Border on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#C9963B]/40 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <Link
            href="https://www.instagram.com/leqg.ci"
            target="_blank"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#C9963B]/50 text-[#C9963B] rounded-full text-base font-semibold hover:bg-[#C9963B] hover:text-[#111111] transition-all duration-300"
          >
            <Instagram size={20} />
            Suivre @leqg.ci sur Instagram
          </Link>
        </div>
      </div>
    </section>
  )
}
