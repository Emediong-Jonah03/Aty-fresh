"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"
import { mockProducts } from "@/lib/mock-data"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import type { Product } from "@/lib/types"

export default function ProductsPage() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("name")

  const handleFilterChange = (category: string, sort: string) => {
    setSelectedCategory(category)
    setSortBy(sort)

    let filtered = mockProducts

    // Filter by category
    if (category !== "all") {
      filtered = filtered.filter((product) => product.category === category)
    }

    // Sort products
    filtered = [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Our Products</h1>
              <p className="text-lg text-gray-600">
                Discover our complete collection of premium dried seafood products from Africa.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="lg:w-64">
                <ProductFilters
                  selectedCategory={selectedCategory}
                  sortBy={sortBy}
                  onFilterChange={handleFilterChange}
                />
              </aside>

              <div className="flex-1">
                <div className="mb-6 flex justify-between items-center">
                  <p className="text-gray-600">
                    Showing {filteredProducts.length} of {mockProducts.length} products
                  </p>
                </div>
                <ProductGrid products={filteredProducts} />
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
