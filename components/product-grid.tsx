"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/types"
import Image from "next/image"
import Link from "next/link"

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  const { dispatch } = useCart()

  const handleAddToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", product, quantity: 1 })
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
          <CardContent className="p-0">
            <div className="relative overflow-hidden rounded-t-lg">
              <Link href={`/products/${product.id}`}>
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </Link>
              <div className="absolute top-4 left-4">
                {!product.inStock && <Badge variant="destructive">Out of Stock</Badge>}
                {product.featured && <Badge className="bg-orange-500">Featured</Badge>}
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant="secondary">{product.weight}</Badge>
              </div>
            </div>

            <div className="p-6">
              <Link href={`/products/${product.id}`}>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 font-serif hover:text-blue-600 cursor-pointer">
                  {product.name}
                </h3>
              </Link>
              <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-900">${product.price}</span>
                <Button
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold disabled:opacity-50"
                >
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
