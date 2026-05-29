"use server"

import { createOrder } from "@/services/orders"
import type { CartItem, ShippingAddress } from "@/types"

export async function placeOrderAction(params: {
  items: CartItem[]
  total: number
  address: ShippingAddress
}) {
  const order = await createOrder({
    items: params.items,
    total: params.total,
    address: params.address,
  })
  return { orderId: order.id }
}
