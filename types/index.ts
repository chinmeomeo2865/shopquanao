export interface Product {
  id: string
  name: string
  slug: string
  description?: string
  price: number
  discount_price?: number
  category: string
  images: string[]
  sizes: string[]
  colors: string[]
  stock: number
  brand?: string
  gender?: "male" | "female" | "unisex"
  featured?: boolean
  created_at: string
}

export interface CartItem {
  product: Product
  size: string
  color: string
  quantity: number
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: "user" | "admin" | "shipper"
}

export interface Order {
  id: string
  user_id: string
  items: CartItem[]
  total: number
  payment_status: "pending" | "paid" | "failed" | "refunded"
  shipping_status: "processing" | "shipped" | "delivered" | "cancelled"
  address: ShippingAddress
  stripe_payment_id?: string
  created_at: string
}

export interface ShippingAddress {
  name: string
  phone: string
  street: string
  district: string
  city: string
  country: string
  postal_code?: string
}

export interface Review {
  id: string
  user_id: string
  product_id: string
  rating: 1 | 2 | 3 | 4 | 5
  comment: string
  user?: Pick<User, "name" | "avatar">
  created_at: string
}
