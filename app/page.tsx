import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { TrustBadges } from "@/components/trust-badges"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"

export default function HomePage() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main>
            <HeroSection />
            <TrustBadges />
            <FeaturedProducts />
            <AboutSection />
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
