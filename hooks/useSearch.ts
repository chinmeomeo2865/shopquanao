"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase"
import type { Product } from "@/types"

export function useSearch() {
  const [query, setQuery]     = useState("")
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const supabase = createClient()
        const { data } = await supabase
          .from("products")
          .select("id, name, slug, price, discount_price, images, category")
          .or(`name.ilike.%${query}%,category.ilike.%${query}%`)
          .limit(6)
        setResults((data ?? []) as Product[])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  function clear() {
    setQuery("")
    setResults([])
  }

  return { query, setQuery, results, loading, clear }
}
