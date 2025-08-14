import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/seafood-waves.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-6 leading-tight">
            Premium Dried Seafood
            <span className="block text-teal-300">From Ocean to Table</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">
            Authentic African seafood products including premium dried crayfish and smoked fish. Fresh, natural, and
            delivered worldwide to bring the taste of home to your kitchen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 text-lg"
              >
                Shop Now
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-3 text-lg bg-transparent"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
