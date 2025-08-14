"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

export function CartSummary() {
  const { state: cartState } = useCart()
  const { state: authState } = useAuth()

  const subtotal = cartState.total
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="font-serif">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {subtotal < 50 && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">Add ${(50 - subtotal).toFixed(2)} more for free shipping!</p>
          </div>
        )}

        {authState.isAuthenticated ? (
          <Link href="/checkout" className="block">
            <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold">
              Proceed to Checkout
            </Button>
          </Link>
        ) : (
          <Link href="/login?redirect=/checkout" className="block">
            <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold">
              Sign In to Checkout
            </Button>
          </Link>
        )}

        <Link href="/products" className="block">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Continue Shopping
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
