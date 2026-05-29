"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface WishlistStore {
  ids: string[]
  toggle: (id: string) => void
  isWishlisted: (id: string) => boolean
  clear: () => void
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle(id) {
        set(state => ({
          ids: state.ids.includes(id)
            ? state.ids.filter(i => i !== id)
            : [...state.ids, id],
        }))
      },

      isWishlisted(id) {
        return get().ids.includes(id)
      },

      clear() {
        set({ ids: [] })
      },
    }),
    { name: "chin-wishlist" }
  )
)
