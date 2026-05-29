'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product, User } from './types'

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, size?: string) => void
  removeItem: (productId: string, size?: string) => void
  updateQuantity: (productId: string, quantity: number, size?: string) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      addItem: (product: Product, size?: string) => {
        const items = get().items
        const existingItem = items.find(
          (item) => item.product.id === product.id && item.size === size
        )

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.product.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          set({ items: [...items, { product, quantity: 1, size }] })
        }
        set({ isOpen: true })
      },
      removeItem: (productId: string, size?: string) => {
        set({
          items: get().items.filter(
            (item) => !(item.product.id === productId && item.size === size)
          ),
        })
      },
      updateQuantity: (productId: string, quantity: number, size?: string) => {
        if (quantity <= 0) {
          get().removeItem(productId, size)
          return
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        })
      },
      clearCart: () => set({ items: [] }),
      total: () =>
        get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),
      itemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'aurum-cart',
    }
  )
)

interface AuthStore {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      login: async (email: string) => {
        set({ isLoading: true })
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        // Demo: admin@aurum.com logs in as admin, others as customer
        const isAdmin = email === 'admin@aurum.com'
        set({
          user: {
            id: '1',
            email,
            name: email.split('@')[0],
            role: isAdmin ? 'admin' : 'customer',
          },
          isLoading: false,
        })
      },
      register: async (email: string, _password: string, name: string) => {
        set({ isLoading: true })
        await new Promise((resolve) => setTimeout(resolve, 1000))
        set({
          user: {
            id: Date.now().toString(),
            email,
            name,
            role: 'customer',
          },
          isLoading: false,
        })
      },
      logout: () => set({ user: null }),
    }),
    {
      name: 'aurum-auth',
    }
  )
)
