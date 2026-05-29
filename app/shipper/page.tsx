import { getShipperOrders } from "@/services/orders"
import { ShipperClient } from "./ShipperClient"

export const metadata = { title: "Giao hàng — CHIN" }

export default async function ShipperPage() {
  const orders = await getShipperOrders()
  return <ShipperClient initialOrders={orders} />
}
