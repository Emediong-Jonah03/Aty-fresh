export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: "crayfish" | "smoked-fish" | "dried-fish" | "seafood-mix"
  weight: string
  inStock: boolean
  featured: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  email: string
  name: string
  address?: Address
}

export interface Address {
  street: string
  city: string
  state: string
  country: string
  postalCode: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered"
  shippingAddress: Address
  createdAt: Date
}
