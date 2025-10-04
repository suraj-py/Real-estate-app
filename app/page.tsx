import { Hero } from "@/components/hero"
import { TrustedExperts } from "@/components/trusted-experts"
import { Stats } from "@/components/stats"
import { PropertyListings } from "@/components/property-listings"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { BlogSection } from "@/components/blog-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <TrustedExperts />
      <Stats />
      <PropertyListings />
      <Testimonials />
      <FAQ />
      <BlogSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
