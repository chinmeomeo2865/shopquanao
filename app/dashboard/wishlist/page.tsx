import { WishlistClient } from "./WishlistClient"

export default function WishlistPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-base font-light tracking-tight text-foreground-muted">Sản phẩm yêu thích</h2>
      <WishlistClient />
    </div>
  )
}
