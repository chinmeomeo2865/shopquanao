"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Banknote, MapPin, Truck } from "lucide-react"
import { useCartStore } from "@/stores/useCartStore"
import { Container } from "@/components/layout/Container"
import { cn } from "@/utils/cn"
import { placeOrderAction } from "./actions"

function formatPrice(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n)
}

type Step = "address" | "shipping" | "payment"

const STEPS: { id: Step; label: string }[] = [
  { id: "address",  label: "Địa chỉ" },
  { id: "shipping", label: "Vận chuyển" },
  { id: "payment",  label: "Thanh toán" },
]

const SHIPPING_METHODS = [
  { id: "standard", label: "Tiêu chuẩn",  time: "3–5 ngày",  price: 35000 },
  { id: "express",  label: "Nhanh",        time: "1–2 ngày",  price: 75000 },
]

interface AddressData {
  name: string; phone: string; street: string; district: string; city: string
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase tracking-[0.2em] text-foreground-subtle">{label}</label>
      <input {...props}
        className="border-b border-border py-2.5 text-sm bg-transparent focus:outline-none focus:border-border-focus transition-colors placeholder:text-foreground-subtle" />
    </div>
  )
}

export default function CheckoutPage() {
  const router  = useRouter()
  const items   = useCartStore(s => s.items)
  const total   = useCartStore(s => s.totalPrice())
  const clear   = useCartStore(s => s.clearCart)

  const [mounted, setMounted]     = useState(false)
  const [step, setStep]           = useState<Step>("address")
  const [address, setAddress]     = useState<AddressData>({ name:"",phone:"",street:"",district:"",city:"" })
  const [shipping, setShipping]   = useState(SHIPPING_METHODS[0].id)
  const [loading, setLoading]     = useState(false)

  useEffect(() => setMounted(true), [])

  const shippingFee = SHIPPING_METHODS.find(s => s.id === shipping)?.price ?? 35000
  const grandTotal  = total + shippingFee

  if (!mounted) return <div className="min-h-screen" />

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-foreground-muted">Giỏ hàng trống</p>
        <Link href="/shop" className="text-[10px] uppercase tracking-widest underline underline-offset-4">Mua sắm ngay</Link>
      </div>
    )
  }

  const handleAddress = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("shipping")
  }

  const handlePlaceOrder = async () => {
    setLoading(true)
    try {
      await placeOrderAction({
        items,
        total: grandTotal,
        address: {
          name:       address.name,
          phone:      address.phone,
          street:     address.street,
          district:   address.district,
          city:       address.city,
          country:    "Việt Nam",
        },
      })
      clear()
      router.push("/checkout/success")
    } catch {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen">
      <div className="border-b border-border">
        <Container>
          <div className="py-6 flex items-center gap-6">
            <Link href="/" className="font-logo text-2xl font-black tracking-tight italic leading-none">CHIN</Link>
            <span className="text-border">|</span>
            <div className="flex items-center gap-4">
              {STEPS.map((s, i) => (
                <div key={s.id} className="flex items-center gap-2">
                  {i > 0 && <span className="text-border-strong text-xs">›</span>}
                  <span className={cn(
                    "text-[10px] uppercase tracking-widest",
                    step === s.id ? "text-foreground" : "text-foreground-subtle"
                  )}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="py-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">

          {/* Left: form steps */}
          <div>
            {/* Step 1: Address */}
            {step === "address" && (
              <form onSubmit={handleAddress} className="flex flex-col gap-5">
                <h2 className="text-lg font-light tracking-tight mb-2">Địa chỉ giao hàng</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <Field label="Họ tên" required value={address.name}
                      onChange={e => setAddress(p => ({...p, name: e.target.value}))} placeholder="Nguyễn Văn A" />
                  </div>
                  <Field label="Số điện thoại" required value={address.phone} type="tel"
                    onChange={e => setAddress(p => ({...p, phone: e.target.value}))} placeholder="0912 345 678" />
                  <div className="sm:col-span-2">
                    <Field label="Địa chỉ" required value={address.street}
                      onChange={e => setAddress(p => ({...p, street: e.target.value}))} placeholder="Số nhà, tên đường, phường/xã" />
                  </div>
                  <Field label="Quận/Huyện" required value={address.district}
                    onChange={e => setAddress(p => ({...p, district: e.target.value}))} placeholder="Quận 1" />
                  <Field label="Tỉnh/Thành phố" required value={address.city}
                    onChange={e => setAddress(p => ({...p, city: e.target.value}))} placeholder="TP. Hồ Chí Minh" />
                </div>
                <button type="submit"
                  className="mt-2 h-11 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors">
                  Tiếp tục
                </button>
              </form>
            )}

            {/* Step 2: Shipping */}
            {step === "shipping" && (
              <div className="flex flex-col gap-5">
                <h2 className="text-lg font-light tracking-tight mb-2">Phương thức vận chuyển</h2>
                {SHIPPING_METHODS.map(m => (
                  <label key={m.id}
                    className={cn(
                      "flex items-center justify-between p-4 border cursor-pointer transition-colors",
                      shipping === m.id ? "border-foreground" : "border-border hover:border-border-strong"
                    )}>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                        shipping === m.id ? "border-foreground" : "border-border-strong"
                      )}>
                        {shipping === m.id && <div className="w-2 h-2 rounded-full bg-foreground" />}
                      </div>
                      <input type="radio" className="sr-only" checked={shipping === m.id}
                        onChange={() => setShipping(m.id)} />
                      <div>
                        <p className="text-sm">{m.label}</p>
                        <p className="text-xs text-foreground-muted">{m.time}</p>
                      </div>
                    </div>
                    <span className="text-sm tabular-nums">{formatPrice(m.price)}</span>
                  </label>
                ))}
                <div className="flex gap-3 mt-2">
                  <button onClick={() => setStep("address")}
                    className="h-11 px-6 border border-border text-[10px] uppercase tracking-widest hover:bg-surface transition-colors">
                    Quay lại
                  </button>
                  <button onClick={() => setStep("payment")}
                    className="flex-1 h-11 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors">
                    Tiếp tục
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: COD Confirmation */}
            {step === "payment" && (
              <div className="flex flex-col gap-6">
                <h2 className="text-lg font-light tracking-tight">Xác nhận đơn hàng</h2>

                {/* COD badge */}
                <div className="border border-border p-5 flex items-start gap-4">
                  <Banknote strokeWidth={1.5} className="w-5 h-5 text-foreground-subtle shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Thanh toán khi nhận hàng (COD)</p>
                    <p className="text-xs text-foreground-muted mt-1 leading-relaxed">
                      Bạn thanh toán bằng tiền mặt khi nhận được hàng. Không cần thẻ hay tài khoản ngân hàng.
                    </p>
                  </div>
                </div>

                {/* Address summary */}
                <div className="border border-border p-5 flex items-start gap-4">
                  <MapPin strokeWidth={1.5} className="w-5 h-5 text-foreground-subtle shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-2">Giao đến</p>
                    <p className="text-sm">{address.name} · {address.phone}</p>
                    <p className="text-xs text-foreground-muted mt-0.5">
                      {address.street}, {address.district}, {address.city}
                    </p>
                  </div>
                  <button onClick={() => setStep("address")}
                    className="text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground underline underline-offset-4 transition-colors shrink-0">
                    Sửa
                  </button>
                </div>

                {/* Shipping summary */}
                <div className="border border-border p-5 flex items-start gap-4">
                  <Truck strokeWidth={1.5} className="w-5 h-5 text-foreground-subtle shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-foreground-subtle mb-2">Vận chuyển</p>
                    <p className="text-sm">
                      {SHIPPING_METHODS.find(m => m.id === shipping)?.label} · {SHIPPING_METHODS.find(m => m.id === shipping)?.time}
                    </p>
                  </div>
                  <button onClick={() => setStep("shipping")}
                    className="text-[10px] uppercase tracking-widest text-foreground-subtle hover:text-foreground underline underline-offset-4 transition-colors shrink-0">
                    Sửa
                  </button>
                </div>

                <div className="flex gap-3 pt-2">
                  <button onClick={() => setStep("shipping")}
                    className="h-11 px-6 border border-border text-[10px] uppercase tracking-widest hover:bg-surface transition-colors">
                    Quay lại
                  </button>
                  <button onClick={handlePlaceOrder} disabled={loading}
                    className="flex-1 h-11 bg-foreground text-background text-[10px] uppercase tracking-[0.22em] hover:bg-primary-hover transition-colors disabled:opacity-50">
                    {loading ? "Đang đặt hàng..." : `Đặt hàng · ${formatPrice(grandTotal)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: order summary */}
          <div className="bg-surface p-6">
            <p className="text-[10px] uppercase tracking-[0.2em] mb-5">Đơn hàng của bạn</p>
            <div className="flex flex-col gap-4 mb-6">
              {items.map(item => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                  <div className="relative w-14 aspect-[3/4] bg-background shrink-0 overflow-hidden">
                    <Image src={item.product.images[0]} alt={item.product.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-foreground text-background text-[8px] flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs truncate">{item.product.name}</p>
                    <p className="text-[10px] text-foreground-muted">Size: {item.size}</p>
                    <p className="text-xs tabular-nums mt-0.5">
                      {formatPrice((item.product.discount_price ?? item.product.price) * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-foreground-muted">
                <span>Tạm tính</span><span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-foreground-muted">
                <span>Vận chuyển</span><span className="tabular-nums">{formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between font-medium border-t border-border pt-3 mt-1">
                <span>Tổng</span><span className="tabular-nums">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}
