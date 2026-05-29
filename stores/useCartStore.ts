"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types"

export interface CartItem {
  product: Product
  size: string
  color: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, size: string, color: string, qty?: number) => void
  removeItem: (productId: string, size: string, color: string) => void
  updateQty: (productId: string, size: string, color: string, qty: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

function itemKey(productId: string, size: string, color: string) {
  return `${productId}__${size}__${color}`
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem(product, size, color, qty = 1) {
        set(state => {
          const existing = state.items.find(
            i => itemKey(i.product.id, i.size, i.color) === itemKey(product.id, size, color)
          )
          if (existing) {
            return {
              items: state.items.map(i =>
                itemKey(i.product.id, i.size, i.color) === itemKey(product.id, size, color)
                  ? { ...i, quantity: Math.min(i.quantity + qty, 10) }
                  : i
              ),
            }
          }
          return { items: [...state.items, { product, size, color, quantity: qty }] }
        })
      },

      removeItem(productId, size, color) {
        set(state => ({
          items: state.items.filter(
            i => itemKey(i.product.id, i.size, i.color) !== itemKey(productId, size, color)
          ),
        }))
      },

      updateQty(productId, size, color, qty) {
        if (qty < 1) {
          get().removeItem(productId, size, color)
          return
        }
        set(state => ({
          items: state.items.map(i =>
            itemKey(i.product.id, i.size, i.color) === itemKey(productId, size, color)
              ? { ...i, quantity: Math.min(qty, 10) }
              : i
          ),
        }))
      },

      clearCart() {
        set({ items: [] })
      },

      totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0)
      },

      totalPrice() {
        return get().items.reduce((sum, i) => {
          const price = i.product.discount_price ?? i.product.price
          return sum + price * i.quantity
        }, 0)
      },
    }),
    { name: "chin-cart" }
  )
)
