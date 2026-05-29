export interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets'
  sizes?: string[]
  inStock: boolean
  featured?: boolean
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
  size?: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  customerEmail: string
  customerName: string
  shippingAddress: string
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
}
