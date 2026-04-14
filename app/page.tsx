import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Menu } from "@/components/menu"
import { Testimonials } from "@/components/testimonials"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Location } from "@/components/location"
import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase-server"

export const revalidate = 60

export default async function Home() {
  const supabase = await createClient()

  const [{ data: testimonials }, { data: galleryImages }] = await Promise.all([
    supabase.from("testimonials").select("*").eq("is_active", true).order("sort_order"),
    supabase.from("gallery").select("*").eq("is_active", true).order("sort_order")
  ])

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Testimonials initialData={testimonials ?? []} />
      <Gallery initialData={galleryImages ?? []} />
      <Contact />
      <Location />
      <Footer />
    </main>
  )
}
