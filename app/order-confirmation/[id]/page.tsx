"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AuthProvider } from "@/lib/auth-context"
import { CartProvider } from "@/lib/cart-context"
import type { Order } from "@/lib/types"
import Link from "next/link"
import { CheckCircle, Package, Truck, Mail } from "lucide-react"
import Image from "next/image"

interface OrderConfirmationPageProps {
  params: {
    id: string
  }
}

export default function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("aquafresh_orders") || "[]")
    const foundOrder = orders.find((o: Order) => o.id === params.id)
    setOrder(foundOrder || null)
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center">
                <p className="text-gray-600">Loading order details...</p>
              </div>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    )
  }

  if (!order) {
    return (
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
                <p className="text-gray-600 mb-8">The order you're looking for doesn't exist.</p>
                <Link href="/products">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white">Continue Shopping</Button>
                </Link>
              </div>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    )
  }

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Success Header */}
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-serif">Order Confirmed!</h1>
              <p className="text-lg text-gray-600">Thank you for your purchase. Your order has been received.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Order Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Package className="h-5 w-5" />
                    Order Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600">Order Number</p>
                    <p className="font-medium">#{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Order Date</p>
                    <p className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge className="capitalize bg-blue-100 text-blue-800">{order.status}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <Truck className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    <p>{order.shippingAddress.street}</p>
                    <p>
                      {order.shippingAddress.city}, {order.shippingAddress.state}
                    </p>
                    <p>
                      {order.shippingAddress.country} {order.shippingAddress.postalCode}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Items */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="font-serif">Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        width={80}
                        height={80}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.product.name}</h3>
                        <p className="text-gray-600">{item.product.weight}</p>
                        <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-600">${item.product.price} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-serif">
                  <Mail className="h-5 w-5" />
                  What's Next?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4">
                    <Mail className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Email Confirmation</h4>
                    <p className="text-sm text-gray-600">You'll receive an email confirmation shortly</p>
                  </div>
                  <div className="text-center p-4">
                    <Package className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Processing</h4>
                    <p className="text-sm text-gray-600">We'll prepare your order within 1-2 business days</p>
                  </div>
                  <div className="text-center p-4">
                    <Truck className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Shipping</h4>
                    <p className="text-sm text-gray-600">Delivery within 5-7 business days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
              <Link href="/products">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white">Continue Shopping</Button>
              </Link>
              <Link href="/account">
                <Button variant="outline">View Account</Button>
              </Link>
            </div>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
