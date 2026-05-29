# CLAUDE.md — CHIN Fashion

## Tổng quan dự án

**Tên thương hiệu: CHIN** — website bán quần áo cao cấp, hiện đại. Đối tượng: Gen Z, sinh viên, người trẻ thích thời trang.

---

## Brand Identity

**Tên:** CHIN
**Feeling:** Zara + SSStutter + Apple — calm, smooth, high-end, fashion magazine vibe.

**Aesthetic:**
- Minimal fashion — black & white dominant
- Soft luxury, premium but youthful
- Modern streetwear với clean typography
- Khoảng trắng lớn, focus vào sản phẩm và ảnh

**Tuyệt đối không:**
- Không dùng gradient (trừ subtle overlay trên ảnh)
- Không dùng màu nổi, màu chói
- Không dùng shadow nặng hoặc glow effect
- Không dùng nhiều màu trong cùng một section
- Không làm UI bận rộn — mọi element phải có lý do tồn tại

---

## Tech Stack

| Layer | Công nghệ |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS + Shadcn/ui |
| Animation | Framer Motion |
| Auth + DB | Supabase |
| Payments | Stripe |
| Images | Cloudinary + Next.js Image |
| State | Zustand (cart, wishlist) |
| Deploy | Vercel |

---

## Folder Structure

```
/app
  /(store)          — storefront routes
    /page.tsx       — homepage
    /shop           — product listing
    /shop/[slug]    — product detail
    /cart
    /checkout
  /(auth)
    /login
    /register
  /dashboard        — user dashboard
  /admin            — admin dashboard
/components
  /ui               — Shadcn base components
  /layout           — Header, Footer, Nav, MobileMenu
  /product          — ProductCard, ProductGallery, ProductFilters, SizeSelector
  /cart             — CartDrawer, CartItem, CartSummary
  /checkout         — CheckoutForm, OrderSummary, PaymentForm
  /admin            — AdminSidebar, ProductForm, OrderTable
/lib
  /supabase.ts      — Supabase client (server + browser)
  /stripe.ts        — Stripe config
  /cloudinary.ts    — Upload helpers
/hooks
  /useCart.ts
  /useWishlist.ts
  /useAuth.ts
/services
  /products.ts      — fetch products, single product
  /orders.ts        — create, fetch orders
  /users.ts
/types
  /index.ts         — Product, Order, User, CartItem interfaces
/utils
  /format.ts        — formatPrice, formatDate
  /cn.ts            — className merge util
```

---

## Design System

> Full implementation: [`styles/globals.css`](styles/globals.css) + [`tailwind.config.ts`](tailwind.config.ts)

### Color Tokens

Toàn bộ màu dùng CSS variables → Tailwind classes. Hỗ trợ dark mode qua `.dark` class.

| Token | Light | Dark | Dùng cho |
|-------|-------|------|----------|
| `bg-background` | #FFFFFF | #0D0D0D | Nền trang chính |
| `bg-background-subtle` | #FAFAFA | #121212 | Alternate sections |
| `bg-surface` | #F5F5F5 | #1A1A1A | Cards, inputs |
| `bg-surface-hover` | #EDEDED | #242424 | Card hover state |
| `text-foreground` | #0A0A0A | #F5F2EE | Text chính |
| `text-foreground-muted` | #737373 | #A3A3A3 | Text phụ |
| `text-foreground-subtle` | #A3A3A3 | #666666 | Placeholder |
| `border-border` | #E5E5E5 | #262626 | Dividers, lines |
| `border-border-strong` | #D4D4D4 | #404040 | Emphasized borders |
| `bg-primary` | #0A0A0A | #F5F2EE | Buttons chính |
| `text-primary-foreground` | #FAFAFA | #0D0D0D | Text trên button |
| `bg-primary-hover` | #262626 | #D9D9D9 | Button hover |

**Quy tắc:** Chỉ dùng tokens trên — không hardcode hex, không dùng `gray-*` Tailwind mặc định.

### Hover States

```tsx
// Card hover — image zoom
<div className="img-hover">          // định nghĩa trong globals.css
  <img ... />                        // tự scale(1.05) khi hover
</div>

// Link underline slide
<span className="link-underline">Shop Now</span>

// Button states (từ globals.css)
<button className="btn-primary">Add to Cart</button>
<button className="btn-secondary">View Details</button>
<button className="btn-ghost">Wishlist</button>
```

### Typography
> Full scale định nghĩa trong [styles/globals.css](styles/globals.css) — dùng utility classes

| CSS class | Dùng cho | Size (mobile→desktop) |
|-----------|----------|----------------------|
| `.type-display-xl` | Hero headline | 60→96px, leading 0.88 |
| `.type-display-lg` | Campaign heading | 48→72px, leading 0.90 |
| `.type-display-md` | Section hero | 36→60px, leading 0.92 |
| `.type-display-sm` | Large section heading | 30→48px |
| `.type-heading` | Standard section heading | 24→36px |
| `.type-subheading` | Supporting heading | 20→24px |
| `.type-eyebrow` | Label above heading | 10px, tracking 0.3em |
| `.type-body-lg` | Comfortable reading | 16px, leading 1.85 |
| `.type-body` | Standard body | 14px, leading 1.80 |
| `.type-body-sm` | Captions, footnotes | 12px, leading 1.70 |
| `.type-ui` | Nav links, buttons, tags | 10px, tracking 0.22em |
| `.type-price` | Product prices | 14px, tabular-nums |

**Rules:**
- Headings: always `font-light`, never `font-bold`
- Body: always `text-foreground-muted`, never plain `text-foreground`
- Labels/eyebrows: always `uppercase tracking-[0.3em]`
- Price: always `tabular-nums` for alignment
- **Logo CHIN:** `font-logo font-black italic` — **ngoại lệ duy nhất**, không dùng `font-logo` ở bất kỳ chỗ nào khác

### Spacing & Layout
> Implementation: [components/layout/](components/layout/) — dùng component approach thay vì hardcode classes

```tsx
// Section với đúng padding
import { Section, SectionHeader, Container, Stack } from "@/components/layout/..."

<Section size="md">           {/* py-24 md:py-36 */}
  <Container>
    <SectionHeader
      eyebrow="New Arrivals"
      heading="The Latest Drop"
      align="split"
      cta={<Button variant="ghost">View All</Button>}
    />
    <ProductGrid products={products} />
  </Container>
</Section>
```

**Section size guide (vertical padding):**
| Size | Mobile | Desktop | Dùng cho |
|------|--------|---------|---------|
| `xs` | 64px | 96px | Compact banners |
| `sm` | 80px | 112px | Secondary sections |
| `md` | 96px | 144px | **Standard** — product grids |
| `lg` | 112px | 176px | Feature sections |
| `xl` | 128px | 256px | Editorial layouts |
| `2xl` | 160px | 320px | Campaign sections |

**Page rhythm rule:** Không đặt 2 sections cùng size liền nhau. Alternate: `lg → md → sm → md → lg`

**Container gutter:** `px-5 sm:px-8 lg:px-12 xl:px-16` (20→64px — không bao giờ dùng px-4)

### Editorial Grid Patterns
> File: [components/layout/Grid.tsx](components/layout/Grid.tsx)

| Component | Layout | Dùng cho |
|-----------|--------|---------|
| `<EditorialSplit>` | Image 60% + Text 40% | Campaign, collection highlight |
| `<EditorialTrio>` | 3 equal columns | Categories, brand values |
| `<BentoGrid>` | Asymmetric mosaic | Lookbook, shop by mood |
| `<FeatureRow>` | Full-width image + text overlay | Promo banners |
| `<MasonryGrid>` | CSS columns stagger | Lookbook, editorial photos |

### Components (đã implement)

| Component | File | Variants |
|-----------|------|---------|
| `<Button>` | [components/ui/button.tsx](components/ui/button.tsx) | `primary` `secondary` `outline` `ghost` `link` `inverse` |
| `<Badge>` | [components/ui/badge.tsx](components/ui/badge.tsx) | `default` `sale` `outline` `ghost` `muted` |
| `<Input>` | [components/ui/input.tsx](components/ui/input.tsx) | `underline` `bordered` |
| `<Textarea>` | [components/ui/input.tsx](components/ui/input.tsx) | — |
| `<Select>` | [components/ui/input.tsx](components/ui/input.tsx) | — |
| `<NewsletterInput>` | [components/ui/input.tsx](components/ui/input.tsx) | inline email form |
| `<ProductCard>` | [components/product/ProductCard.tsx](components/product/ProductCard.tsx) | image swap hover, wishlist, add-to-cart slide |
| `<ProductGrid>` | [components/product/ProductCard.tsx](components/product/ProductCard.tsx) | stagger animation |
| `<ProductCardSkeleton>` | [components/product/ProductCard.tsx](components/product/ProductCard.tsx) | loading state |
| `<HeroSection>` | [components/layout/HeroSection.tsx](components/layout/HeroSection.tsx) | crossfade slideshow, Ken Burns, grain, progress bars, scroll indicator |
| `<Navbar>` | [components/layout/Navbar.tsx](components/layout/Navbar.tsx) | scroll-aware, mobile drawer, search overlay |
| `<Footer>` | [components/layout/Footer.tsx](components/layout/Footer.tsx) | 4-col grid, newsletter |
| `<Section>` | [components/layout/Section.tsx](components/layout/Section.tsx) | `xs` `sm` `md` `lg` `xl` `2xl` padding presets |
| `<SectionHeader>` | [components/layout/Section.tsx](components/layout/Section.tsx) | eyebrow + heading + subheading, `left` `center` `split` |
| `<Divider>` | [components/layout/Section.tsx](components/layout/Section.tsx) | thin rule, optional label |
| `<Stack>` | [components/layout/Section.tsx](components/layout/Section.tsx) | vertical stack với luxury gaps |
| `<Container>` | [components/layout/Container.tsx](components/layout/Container.tsx) | `prose` `narrow` `default` `wide` `full` |
| `<Bleed>` | [components/layout/Container.tsx](components/layout/Container.tsx) | escape container padding (full-bleed images) |
| `<EditorialSplit>` | [components/layout/Grid.tsx](components/layout/Grid.tsx) | image + text, 3 ratio variants |
| `<EditorialTrio>` | [components/layout/Grid.tsx](components/layout/Grid.tsx) | 3-col editorial |
| `<BentoGrid>` | [components/layout/Grid.tsx](components/layout/Grid.tsx) | asymmetric mosaic |
| `<FeatureRow>` | [components/layout/Grid.tsx](components/layout/Grid.tsx) | full-width image + text |
| `<MasonryGrid>` | [components/layout/Grid.tsx](components/layout/Grid.tsx) | CSS columns lookbook |
| `<FadeIn>` | [components/motion/FadeIn.tsx](components/motion/FadeIn.tsx) | fade+slide on viewport entry, 4 directions |
| `<Stagger>` + `<StaggerItem>` | [components/motion/Stagger.tsx](components/motion/Stagger.tsx) | stagger children sequence |
| `<TextReveal>` | [components/motion/TextReveal.tsx](components/motion/TextReveal.tsx) | word/char mask reveal, CountUp |
| `<Marquee>` + `<MarqueeBand>` | [components/motion/Marquee.tsx](components/motion/Marquee.tsx) | infinite scroll band |
| `<Magnetic>` | [components/motion/Magnetic.tsx](components/motion/Magnetic.tsx) | cursor attraction hover |
| Page transition | [app/template.tsx](app/template.tsx) | opacity+y fade on each navigation |

### Component rules
- **Buttons:** `rounded-none` — tuyệt đối không dùng `rounded-full` trừ CountBadge
- **Inputs:** underline style mặc định — editorial feel
- **Icons:** Lucide React, `strokeWidth={1.5}` — mảnh hơn default
- **Shadow:** dùng CSS variable `var(--shadow-sm)` hoặc utility `.shadow-sm` — không hardcode
- **Border radius:** `0px` mặc định, `2px` max cho cards

### Animation (Framer Motion + tokens)

Import từ `@/design-system/tokens`:
```ts
import { variants, duration, ease } from "@/design-system/tokens"

// Page section scroll reveal
<motion.div variants={variants.stagger} initial="hidden" whileInView="visible">
  <motion.div variants={variants.slideUp}>...</motion.div>
</motion.div>

// Modal
<motion.div variants={variants.scaleIn} initial="hidden" animate="visible" />
```

| Interaction | Duration | Easing | Transform |
|-------------|----------|--------|-----------|
| Hover color | 200ms | ease-out | — |
| Image zoom | 500ms | ease-out | scale(1.04) |
| Button press | 150ms | ease-out | — |
| Cart drawer | 400ms | outExpo | x: 100%→0 |
| Modal open | 300ms | outExpo | scale(0.97→1) |
| Scroll reveal | 400ms | outExpo | y: 16→0 |
| Stagger | — | — | 70ms per child |
| Page transition | 300ms | ease-out | opacity |

**Không dùng:** spring, bounce, keyframe màu sắc, shadow animation

---

## Database Schema (Supabase)

```sql
-- products
id uuid, name text, slug text UNIQUE, description text,
price numeric, discount_price numeric, category text,
images text[], sizes text[], colors text[], stock int,
brand text, gender text, featured bool, created_at timestamptz

-- users (extends auth.users)
id uuid, email text, name text, avatar text, role text DEFAULT 'user', created_at timestamptz

-- orders
id uuid, user_id uuid, items jsonb, total numeric,
payment_status text, shipping_status text, address jsonb,
stripe_payment_id text, created_at timestamptz

-- wishlist
id uuid, user_id uuid, product_id uuid

-- reviews
id uuid, user_id uuid, product_id uuid, rating int, comment text, created_at timestamptz

-- store_settings (⚠️ cần chạy migration SQL một lần — xem mục Chưa làm)
key text PRIMARY KEY, value text NOT NULL DEFAULT ''
```

---

## Routes & Pages

| Route | Mô tả |
|-------|-------|
| `/` | Homepage: hero, new arrivals + best sellers từ Supabase, editorial split, category trio |
| `/shop` | Listing: Server Component fetch all, client filter/sort, mobile drawer. Nhận `?q=` từ search overlay |
| `/shop/[slug]` | Detail: Server fetch + generateMetadata, client UI (cart, wishlist, size/color) |
| `/collections` | Bento grid 5 categories + quick links (New In, Sale, Men, Women, Unisex) |
| `/cart` | Cart: Zustand + mounted hydration fix, qty, remove, promo code, CartSummary |
| `/checkout` | COD flow: address → shipping → xác nhận → tạo order Supabase |
| `/checkout/success` | Success page sau khi đặt hàng |
| `/auth/login` | Login (Supabase Auth email/password + Google OAuth) |
| `/auth/register` | Register |
| `/dashboard` | User: real stats, orders thật, wishlist Supabase, profile save |
| `/dashboard/orders` | Danh sách orders thật từ Supabase |
| `/dashboard/wishlist` | Wishlist từ bảng `wishlist` Supabase |
| `/dashboard/profile` | Profile form — save về bảng `users` |
| `/admin` | Admin: real stats (doanh thu tháng, tổng đơn, khách hàng), 5 đơn gần nhất thật |
| `/admin/products` | Products từ Supabase, delete thật qua Server Action |
| `/admin/orders` | Orders từ Supabase qua service_role, cập nhật trạng thái |
| `/admin/staff` | Quản lý tài khoản nội bộ: danh sách admin/shipper, đổi role, cấp quyền qua email |
| `/admin/customers` | Danh sách khách hàng: tên, email, ngày đăng ký, số đơn, tổng chi tiêu. Tìm kiếm real-time |
| `/admin/reports` | Báo cáo: KPI cards, bar chart CSS doanh thu 6 tháng, status breakdown, top 5 sản phẩm |
| `/admin/categories` | Danh mục từ products table: stats, inline rename → batch update toàn bộ sản phẩm |
| `/admin/settings` | Thông tin cửa hàng, social links, phí vận chuyển — lưu vào `store_settings` Supabase |
| `/admin/visibility` | Toggle featured + ẩn/hiện sản phẩm (stock=0), batch theo danh mục |
| `/admin/promotions` | Bulk discount theo danh mục (%), xem/sửa/xoá discount inline từng sản phẩm |
| `/shipper` | Shipper portal: xem + cập nhật trạng thái giao hàng. Role guard: `shipper` hoặc `admin` |
| `/about` | Brand story, sustainability (`#sustainability`), press (`#press`) |
| `/faq` | Câu hỏi thường gặp, size guide (`#size-guide`), contact (`#contact`) |
| `/shipping` | Phương thức vận chuyển, bảng thời gian theo khu vực, quy trình 4 bước |
| `/returns` | Chính sách 7 ngày đổi size / 14 ngày hoàn tiền, điều kiện và quy trình |

---

## Code Conventions

- **TypeScript strict** — không dùng `any`, không bỏ types
- **Server Components mặc định** — chỉ thêm `"use client"` khi cần interactivity
- **Data fetching** — dùng RSC + Supabase server client, không fetch ở client nếu không cần
- **Styling** — chỉ Tailwind classes, không inline style, không CSS modules
- **File naming** — pages: `page.tsx`, components: `PascalCase.tsx`, hooks: `camelCase.ts`
- **Cart state** — Zustand store + localStorage sync
- **Images** — luôn dùng `next/image`, Cloudinary URL với transform params
- **Không duplicate** — extract logic thành hooks, extract UI thành components

---

## Trạng thái dự án

> Cập nhật lần cuối: 2026-05-29 (Phiên 3)

### ✅ Đã hoàn thành

| Phần | File | Ghi chú |
|------|------|---------|
| Design system đầy đủ | `styles/globals.css`, `tailwind.config.ts`, `design-system/tokens.ts` | Color tokens, typography scale, shadow, animation |
| Component library | `components/ui/`, `components/layout/`, `components/motion/` | Button, Badge, Input, Navbar, Footer, Section, Grid, FadeIn, Stagger, TextReveal, Marquee, Magnetic |
| Homepage | `app/page.tsx` | Hero slideshow, MarqueeBand, product grids từ Supabase, editorial split, category trio |
| Shop page `/shop` | `app/shop/page.tsx` + `app/shop/ShopContent.tsx` | Server Component fetch Supabase, client filtering/sort, mobile drawer. Title compact, canh hàng với sidebar |
| Product detail `/shop/[slug]` | `app/shop/[slug]/page.tsx` + `ProductDetailClient.tsx` | Server fetch + generateMetadata, client interactive UI |
| Collections `/collections` | `app/collections/page.tsx` | Bento grid 5 categories, quick links bar |
| Cart `/cart` | `app/cart/page.tsx` | Zustand + hydration fix (mounted gate) |
| Checkout `/checkout` | `app/checkout/page.tsx` | COD flow: address → shipping → xác nhận → tạo order Supabase thật |
| Auth `/auth/login` | `app/auth/login/` | Supabase email/password + Google OAuth. **Link "Admin Portal" + "Shipper Portal"** ở dưới cùng |
| Auth `/auth/register` | `app/auth/register/` | Đăng ký xong redirect thẳng `/dashboard`, không hiện màn hình xác nhận email |
| Admin login `/admin/login` | `app/admin/login/page.tsx` | Trang login riêng — nền đen, validate role admin, sai role → signOut + báo lỗi |
| Shipper login `/shipper/login` | `app/shipper/login/page.tsx` | Trang login riêng — nền đen, validate role shipper/admin |
| Dashboard profile `/dashboard/profile` | `app/dashboard/profile/ProfileForm.tsx` | **Thêm PasswordForm**: verify mật khẩu cũ qua re-auth → updateUser |
| Dashboard wishlist `/dashboard/wishlist` | `app/dashboard/wishlist/WishlistClient.tsx` | **Fix hiển thị**: đọc IDs từ Zustand → gọi server action `getProductsByIds` → render ProductGrid |
| Dashboard orders `/dashboard/orders` | `app/dashboard/orders/page.tsx` | **Mở rộng**: ảnh thumbnail từng item, size/màu/qty, giá theo dòng, địa chỉ giao hàng |
| Admin Dashboard `/admin` | `app/admin/` | Real stats từ Supabase. Sidebar nhóm 4 section, logo CHIN → trang chủ `/` |
| Admin Staff `/admin/staff` | `app/admin/staff/` | Danh sách admin/shipper, đổi role inline, cấp quyền qua email |
| Admin Customers `/admin/customers` | `app/admin/customers/` | Danh sách khách hàng với số đơn + tổng chi tiêu, tìm kiếm real-time |
| Admin Reports `/admin/reports` | `app/admin/reports/` | KPI cards, bar chart CSS 6 tháng, status breakdown, top 5 sản phẩm |
| Admin Categories `/admin/categories` | `app/admin/categories/` | Danh mục từ products table, stats, inline rename (batch update) |
| Admin Settings `/admin/settings` | `app/admin/settings/` | Store info, social links, shipping fees — lưu vào `store_settings` table |
| Admin Visibility `/admin/visibility` | `app/admin/visibility/` | Toggle featured + ẩn/hiện (stock=0) từng sản phẩm, batch theo danh mục |
| Admin Promotions `/admin/promotions` | `app/admin/promotions/` | Xem on-sale, bulk discount theo danh mục (%), sửa/xoá discount inline |
| Shipper Portal `/shipper` | `app/shipper/` | Xem + cập nhật trạng thái giao hàng. Logo → trang chủ `/` |
| Middleware role routing | `middleware.ts` | `/admin/*` → `/admin/login`, `/shipper/*` → `/shipper/login`, `/dashboard` + `/checkout` → `/auth/login` |
| Navbar search | `components/layout/Navbar.tsx` + `hooks/useSearch.ts` | Kết nối Supabase, loading skeleton, Escape để đóng |
| Navbar dashboard routing | `components/layout/Navbar.tsx` + `hooks/useAuth.ts` | **Admin/Shipper click Dashboard → đúng portal** (dashboardHref theo role) |
| Footer | `components/layout/Footer.tsx` | Newsletter centered, shop links đúng categories |
| Info pages | `app/about/`, `app/faq/`, `app/shipping/`, `app/returns/` | Đầy đủ nội dung, anchor links |
| Supabase connected | `.env.local`, `supabase/schema.sql` | DB live tại `idcoxqmdyduhyyeplljl.supabase.co` |
| 62 sản phẩm | Supabase DB | 12 gốc + 50 bổ sung — đủ 5 categories |
| Service layer | `services/products.ts`, `services/orders.ts`, `services/wishlist.ts`, `services/users.ts`, `services/reports.ts`, `services/categories.ts`, `services/settings.ts` | Toàn bộ queries Supabase |
| Server actions | `app/actions/products.ts` | `getProductsByIds` cho wishlist client |
| Admin client | `lib/supabase-admin.ts` | Service role key, bypass RLS cho admin |
| Auth hook | `hooks/useAuth.ts` | User state + **fetch role từ users table** + `dashboardHref` theo role |
| SEO | `app/shop/[slug]/page.tsx`, `app/shop/page.tsx` | generateMetadata đầy đủ |
| Page transition | `app/template.tsx` | Fade + y:8 trên mỗi navigation |

### ❌ Chưa làm — cần cho production

| Phần | Việc cần làm | Ưu tiên |
|------|-------------|---------|
| **Stripe payment** | Tích hợp `@stripe/react-stripe-js`, thay COD bằng thanh toán thật | 🔴 Trước khi bán |
| **Stripe credentials** | Điền `STRIPE_SECRET_KEY` + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` vào `.env.local` | 🔴 Cùng lúc Stripe |
| **Regenerate service_role key** | Key đã share trong chat — regenerate trong Supabase dashboard | 🔴 Ngay bây giờ |
| **store_settings migration** | Chạy SQL 1 lần trong Supabase Dashboard để tính năng `/admin/settings` hoạt động: `CREATE TABLE store_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT '')` | 🔴 Trước khi dùng Settings |
| **Cloudinary** | Upload ảnh sản phẩm thật, cấu hình `CLOUDINARY_CLOUD_NAME` | 🟡 Khi có ảnh thật |
| **Vercel deploy** | Set tất cả env vars trên Vercel dashboard (bao gồm `SUPABASE_SERVICE_ROLE_KEY` mới sau khi regenerate), test production build | 🟢 Khi sẵn sàng |
| **Email confirm** | Supabase đang tắt confirm email cho dev — bật lại trước production + khôi phục màn hình confirm ở `/auth/register` | 🟢 Trước deploy |
| **Wishlist sync cross-device** | Hiện tại wishlist chỉ lưu localStorage (Zustand) — không sync giữa các thiết bị. Cần server action gọi `toggleWishlist` từ ProductCard để sync lên Supabase | 🟢 Nice-to-have |

### Nice-to-have (session sau)
Dark mode, quick view modal, email notifications (Resend), infinite scroll thay pagination, review form cho user, order tracking page chi tiết, wishlist sync Supabase.

---

## Quyết định quan trọng đã đưa ra

### 1. Mock data trước, Supabase sau (đã hoàn thành migration)
**Quyết định:** Ban đầu dùng `lib/mock-data.ts`, sau đó migrate toàn bộ sang Supabase service layer.
**Kết quả:** `services/products.ts`, `services/orders.ts`, `services/wishlist.ts` — function signatures giữ nguyên, chỉ thay implementation. Không cần đổi component nào.

### 2. Tách Supabase thành 3 clients
**Quyết định:** `lib/supabase.ts` (browser), `lib/supabase-server.ts` (server/SSR), `lib/supabase-admin.ts` (service role).
**Lý do:** `next/headers` chỉ dùng được trong Server Components. Admin client dùng `service_role` key để bypass RLS cho các queries toàn bộ data (admin orders, admin products delete).
**Rule:** Không bao giờ import `supabase-server` hay `supabase-admin` trong `"use client"` components.

### 3. Server/Client Component split cho interactive pages
**Quyết định:** Pages có data fetching (shop, product detail, dashboard) = Server Component. Pages có interactivity (cart, filter UI, product detail client) = extract ra `*Client.tsx` riêng.
**Pattern:** `page.tsx` (server, async, fetch data) → `XxxClient.tsx` (client, nhận data qua props).
**Lý do:** Giữ được SEO + server-side data fetching, không hy sinh interactivity.

### 4. Logo CHIN dùng Playfair Display — ngoại lệ duy nhất với serif
**Quyết định:** Logo dùng `font-logo` (Playfair Display), `font-black`, `italic`.
**Rule:** Chỉ `font-logo` cho logo. Không dùng Playfair ở bất kỳ chỗ nào khác.

### 5. Zustand + mounted gate cho cart/checkout
**Quyết định:** Cart và Wishlist persist localStorage (`chin-cart`, `chin-wishlist`). Các page dùng Zustand phải có `mounted` state — chỉ render sau `useEffect`.
**Lý do:** Zustand persist dùng localStorage không có trên server → hydration mismatch → cart hiện "trống" dù có items. `mounted` gate fix hoàn toàn vấn đề này.

### 6. COD thay vì Stripe (tạm thời)
**Quyết định:** Checkout step 3 dùng Cash on Delivery — tạo order trong Supabase với `payment_status: "pending"`. Stripe để sau.
**Lý do:** Cho phép test toàn bộ order flow (address → shipping → order creation → dashboard) mà không cần Stripe credentials. Khi có Stripe, chỉ thay step 3 UI + thêm payment confirmation — không cần đổi order model.

### 7. Category URL format dùng slug lowercase
**Quyết định:** Category trong URL dùng slug lowercase: `t-shirts`, `knitwear`, `pants`, `shirts`, `outerwear`.
**Lý do:** FilterSidebar và ShopContent đều dùng `.toLowerCase().replace(/\s+/g, "-")`. Footer và nav links phải match format này — không dùng "T-Shirts" hay "Knitwear" raw trong href.

### 8. Admin dùng service_role key — không dùng anon
**Quyết định:** `lib/supabase-admin.ts` dùng `SUPABASE_SERVICE_ROLE_KEY` để bypass RLS.
**Lý do:** RLS policy `orders_own` chỉ cho user thấy order của mình. Admin cần xem ALL orders → cần service role. **Chỉ dùng trong Server Components/Route Handlers** — không bao giờ expose ra client.

### 9. Admin và Shipper có trang login riêng, tách hoàn toàn khỏi /auth/login
**Quyết định:** Tạo `/admin/login` và `/shipper/login` riêng biệt. Middleware redirect đúng portal khi chưa đăng nhập.
**Lý do:** Tách biệt UX giữa customer và internal staff. Admin/shipper không nên thấy form đăng nhập customer (có Google OAuth, link đăng ký). Ngoài ra bảo mật tốt hơn — sau khi login xong vẫn validate role phía client, nếu sai role thì `signOut()` ngay và báo lỗi rõ ràng thay vì redirect âm thầm.
**Rule:** `/auth/login` chỉ dành cho customer. `/admin/login` validate `role = 'admin'`. `/shipper/login` validate `role = 'shipper' || 'admin'`.

### 10. Page title đặt trong Container, không dùng header block riêng biệt
**Quyết định:** Bỏ block `<div class="border-b"><Container><div class="py-10 md:py-14">` kiểu cũ. Thay bằng title nằm trực tiếp trong Container cùng layout với sidebar/content.
**Lý do:** Block header riêng tạo ra 2 vấn đề: (1) padding `py-10 md:py-14` quá lớn gây khoảng trống thừa, (2) title không canh hàng với sidebar bên dưới vì nằm ở context khác. Khi đưa title vào cùng Container, cùng gutter, title tự canh hàng với cột trái của layout.
**Áp dụng cho:** `/shop` (title trong `ShopContent`), `/dashboard` (title trong layout). Dùng `pt-5 pb-4 md:pt-6 md:pb-5 border-b border-border` thay cho `py-10 md:py-14`.

### 11. Đăng ký không cần xác nhận email (dev mode)
**Quyết định:** Sau `signUp()` thành công, redirect thẳng `/dashboard` — bỏ màn hình "Kiểm tra email".
**Lý do:** Supabase đang tắt email confirm cho môi trường dev. Hiện màn hình confirm vừa thừa vừa gây nhầm lẫn vì email không được gửi. **Trước khi deploy production: bật lại email confirm trong Supabase Auth settings và khôi phục màn hình này.**

### 12. Wishlist dùng Zustand (localStorage) làm source of truth — không phải Supabase table
**Quyết định:** `WishlistClient` đọc IDs từ Zustand store → gọi server action `getProductsByIds` → render ProductGrid. Không đọc từ bảng `wishlist` Supabase nữa.
**Lý do:** ProductCard toggle wishlist chỉ ghi vào Zustand (localStorage), không ghi vào Supabase. Bảng `wishlist` trong Supabase luôn trống → trang wishlist luôn hiện empty state. Fix nhanh nhất và đúng nhất là dùng Zustand làm nguồn dữ liệu.
**Trade-off:** Wishlist không sync cross-device — mỗi browser có wishlist riêng. Để fix hoàn toàn cần thêm server action sync vào Supabase khi toggle (việc chưa làm).
**Rule:** Bảng `wishlist` trong Supabase hiện không được dùng — nếu cần cross-device wishlist sau này, phải wire ProductCard.onWishlistToggle → server action → insert/delete vào bảng đó.

### 13. store_settings dùng key-value table trong Supabase
**Quyết định:** Trang `/admin/settings` lưu store info vào bảng `store_settings (key TEXT PRIMARY KEY, value TEXT)` trong Supabase.
**Lý do:** Settings cần persist qua mỗi lần deploy. Filesystem không dùng được trên Vercel (mỗi deploy là fresh container). Environment variables không editable lúc runtime.
**Fallback:** Service `getSettings()` trả về `SETTINGS_DEFAULTS` nếu bảng chưa tồn tại — trang vẫn render, chỉ không lưu được. Banner SQL migration hiện ngay trong trang để nhắc admin chạy một lần.

### 14. Visibility management dùng stock=0 làm proxy cho "ẩn" — không cần migration
**Quyết định:** Nút "Ẩn" trên trang `/admin/visibility` set `stock = 0`. Nút "Hiển thị" restore `stock = 10`. Không thêm field `active boolean` vào DB.
**Lý do:** Thêm field `active` cần migration Supabase. Dùng stock=0 là semantic đã tồn tại (sản phẩm hết hàng = không bán được), không cần migration, đủ để ẩn sản phẩm khỏi shop logic (shop filter theo in-stock).
**Hạn chế:** Không phân biệt được "ẩn có chủ đích" vs "thực sự hết hàng". Nếu cần phân biệt sau này → thêm field `active` và migration thật sự.

### 15. Admin sidebar nhóm theo chức năng thay vì flat list
**Quyết định:** Sidebar admin dùng 4 nhóm: **Tổng quan** (Dashboard, Báo cáo) / **Sản phẩm** (Sản phẩm, Danh mục, Hiển thị, Khuyến mãi) / **Vận hành** (Đơn hàng, Khách hàng, Nội bộ) / **Cài đặt** (Thông tin).
**Lý do:** 10+ nav items flat list quá khó scan và không có hierarchy rõ ràng. Nhóm theo context giúp admin tìm đúng mục nhanh hơn.

### 16. useAuth fetch role từ bảng users — Navbar redirect theo role
**Quyết định:** `hooks/useAuth.ts` sau khi lấy session, query thêm `role` từ bảng `users`. Tính sẵn `dashboardHref` (admin→`/admin`, shipper→`/shipper`, user→`/dashboard`). Navbar dùng `dashboardHref` thay vì hardcode `/dashboard`.
**Lý do:** Admin đăng nhập qua customer portal, click icon user → bị dẫn vào `/dashboard` (customer dashboard) thay vì `/admin`. Fix bằng cách đọc role client-side và route đúng portal.
**Cost:** Mỗi lần mount Navbar thêm 1 query nhỏ vào bảng `users`. Chấp nhận được vì query đơn giản (select 1 row by PK).

---

## Lưu ý kỹ thuật & Known Issues

### TypeScript errors có sẵn (pre-existing, không blocking)
Các lỗi này tồn tại trước session 2026-05-26 — **không phải do code mới gây ra**, build vẫn chạy được:

| File | Lỗi | Ghi chú |
|------|-----|---------|
| `app/api/checkout/route.ts:5` | Stripe API version mismatch `"2025-04-30.basil"` | Cần cập nhật khi tích hợp Stripe thật |
| `app/page.tsx:131` | `TrioItem[]` không assignable to `[TrioItem, TrioItem, TrioItem]` | Fix bằng `as [TrioItem, TrioItem, TrioItem]` hoặc loosen type |
| `components/layout/HeroSection.tsx:59` | Expected 1 argument, got 0 | Function call thiếu argument |
| `hooks/useParallax.ts` | Framer Motion offset type mismatch, RefObject null | Framer Motion version breaking change |
| `.next/types/` | Duplicate identifiers (cache-life, routes) | Next.js generated files conflict — `rm -rf .next` fix |

### Dev server port
Port 3000 thường bị chiếm bởi process khác. Dev server tự chuyển sang **port 3004** (`http://localhost:3004`). Nếu muốn cố định: `next dev -p 3000` sau khi kill process kia.

### Folder Structure thực tế (khác so với plan ban đầu)
```
/app
  /page.tsx              — homepage
  /shop/                 — listing + [slug] detail
  /collections/
  /cart/
  /checkout/             — + /success
  /auth/login, /register, /callback   — customer only
  /dashboard/            — + /orders, /wishlist (WishlistClient), /profile (ProfileForm + PasswordForm)
  /admin/                — + /login, /products, /orders,
  |                            /staff, /customers, /reports,
  |                            /categories, /settings, /visibility, /promotions
  /shipper/              — + /login (portal riêng), portal giao hàng
  /about/
  /faq/
  /shipping/
  /returns/
  /api/checkout/         — route handler (Stripe stub)
  /actions/
    products.ts          — getProductsByIds server action
/services
  products.ts, orders.ts, wishlist.ts   — queries Supabase
  users.ts               — customer + staff management
  reports.ts             — monthly revenue, status breakdown, top products
  categories.ts          — derived categories từ products table
  settings.ts            — store_settings key-value + SETTINGS_DEFAULTS
```

### Roles trong hệ thống
```
user    — khách hàng mặc định
admin   — toàn quyền: /admin, /shipper
shipper — chỉ /shipper (xem + cập nhật trạng thái giao hàng)
```
Set role thủ công trong Supabase Dashboard → Table Editor → `users` → cột `role`.

---

## Nguyên tắc UI (không được vi phạm)

**Về thẩm mỹ:**
- Palette chỉ black/white/gray — không thêm màu khác
- Khoảng trắng là ưu tiên số 1 — đừng sợ để trống
- Ảnh sản phẩm phải chiếm không gian lớn — đó là focal point
- Mỗi trang phải có cảm giác "intentional" — không có gì thừa

**Về nhất quán:**
- Tất cả trang dùng chung design system — không mix style
- Component dùng đúng một lần — không viết lại cùng UI ở chỗ khác
- Spacing, typography, border radius phải đồng nhất toàn site

**Về kỹ thuật:**
- Mobile-first — thiết kế từ `sm` lên, test trên 375px trước
- Performance: `next/image` bắt buộc, lazy load, dynamic import heavy components
- SEO: `generateMetadata()` cho mọi page, đặc biệt `/shop/[slug]`
- Không để layout shift khi load — dùng skeleton hoặc fixed dimensions cho ảnh

**Về cảm giác tổng thể:**
- Scroll phải smooth — không có element "giật"
- Hover phải có feedback rõ ràng nhưng không flashy
- Loading state phải elegant — skeleton, không spinner mặc định
- Empty state phải được design — không để trống trơn

---

## Changelog

### Session 2026-05-29 — Phiên 3

**Dashboard — Cải thiện 3 mục**
- `app/dashboard/profile/ProfileForm.tsx`: thêm `PasswordForm` — verify mật khẩu cũ bằng `signInWithPassword` trước khi gọi `updateUser`. Validate client-side: min 6 ký tự, confirm match
- `app/dashboard/wishlist/`: refactor thành `WishlistClient` (client component). Đọc IDs từ Zustand → server action `getProductsByIds` → render ProductGrid. Fix hoàn toàn trường hợp wishlist hiển thị trống dù đã tim sản phẩm
- `app/dashboard/orders/page.tsx`: mở rộng mỗi order card — ảnh thumbnail 64×80px, tên/size/màu/qty/giá từng item, địa chỉ giao hàng + trạng thái thanh toán

**Admin — 7 trang mới**
- `app/admin/staff/`: danh sách admin/shipper, đổi role inline (confirm trước), bảo vệ không tự xoá chính mình, form cấp quyền qua email
- `app/admin/customers/`: bảng khách hàng với order count + total spent (join orders trong JS), tìm kiếm real-time client-side
- `app/admin/reports/`: KPI cards (tổng doanh thu, AOV, delivered count, cancelled count), CSS bar chart doanh thu 6 tháng, status breakdown với progress bars, top 5 sản phẩm từ JSONB items
- `app/admin/categories/`: derived từ products table (không có DB riêng), inline rename → batch update toàn bộ sản phẩm, stats per category
- `app/admin/settings/`: form 4 section, lưu vào `store_settings` Supabase (key-value), graceful fallback + banner SQL migration nếu table chưa tồn tại
- `app/admin/visibility/`: toggle featured + stock=0 toggle, batch featured theo danh mục, filter "Featured" / "Đã ẩn"
- `app/admin/promotions/`: KPI on-sale stats, bulk discount % theo danh mục (tính discount_price tự động), tab on-sale/chưa-sale, sửa giá sale inline, xoá discount

**Admin Sidebar — nhóm theo chức năng**
- `app/admin/layout.tsx`: đổi flat list → 4 nhóm: Tổng quan / Sản phẩm / Vận hành / Cài đặt. Active state dùng `startsWith` thay vì exact match. Logo CHIN → `/` (trang chủ)

**New services**
- `services/users.ts`: `getAllCustomers()`, `getAllStaff()`, `findUserByEmail()`, `setUserRole()`
- `services/reports.ts`: `getMonthlyRevenue()`, `getOrderStatusBreakdown()`, `getTopProducts()`, `getSummaryStats()`
- `services/categories.ts`: `getCategories()` (aggregate từ products), `renameCategory()`
- `services/settings.ts`: `getSettings()`, `saveSettings()`, `SETTINGS_DEFAULTS`
- `app/actions/products.ts`: `getProductsByIds()` server action cho wishlist client

**UX fixes nhỏ**
- `app/auth/login/`: thêm link "Admin Portal" + "Shipper Portal" ở dưới form — nhỏ, mờ, không tranh với form chính
- `app/shipper/layout.tsx`: logo CHIN → `/` (trang chủ)
- `hooks/useAuth.ts`: fetch `role` từ bảng `users` sau khi session load, tính `dashboardHref` theo role
- `components/layout/Navbar.tsx`: dùng `dashboardHref` từ useAuth — admin/shipper click Dashboard → đúng portal

---

### Session 2026-05-29 — Phiên 2

**Auth — Tách login portal cho admin và shipper**
- Tạo `app/admin/login/page.tsx` — nền đen, badge "Admin Portal", validate `role = 'admin'` sau khi login. Sai role → `signOut()` + hiện lỗi "Tài khoản này không có quyền truy cập admin"
- Tạo `app/shipper/login/page.tsx` — nền đen, badge "Shipper Portal", validate `role = 'shipper' || 'admin'`. Sai role → `signOut()` + hiện lỗi
- Cập nhật `middleware.ts`: `/admin/*` chưa đăng nhập → `/admin/login`, `/shipper/*` chưa đăng nhập → `/shipper/login`. Bổ sung `PUBLIC_EXCEPTIONS` để middleware không chặn chính `/admin/login` và `/shipper/login`
- `StoreShell` tự động ẩn Navbar/Footer cho cả `/admin/login` và `/shipper/login` vì đã check `pathname.startsWith("/admin") || pathname.startsWith("/shipper")`

**Sidebar admin + shipper — thêm Logout**
- `app/admin/layout.tsx`: bỏ import `Users` thừa, logo link đổi từ `/` → `/admin`, thêm nút "Đăng xuất" ở bottom sidebar → `signOut()` + redirect `/admin/login`
- `app/shipper/layout.tsx`: logo link đổi từ `/` → `/shipper`, bỏ link "← Trang chủ", thêm nút "Đăng xuất" → `signOut()` + redirect `/shipper/login`

**Register — bỏ màn hình xác nhận email**
- `app/auth/register/page.tsx`: xóa `success` state và toàn bộ màn hình "Kiểm tra email của bạn". Sau `signUp()` thành công redirect thẳng `/dashboard`
- Lý do: Supabase tắt email confirm trong dev — màn hình confirm gây nhầm lẫn

**UI — Compact page headers (Shop + Dashboard)**
- `app/shop/page.tsx` + `app/shop/ShopContent.tsx`: xóa block header riêng biệt, đưa title vào trong `ShopContent` cùng Container với sidebar. Padding giảm từ `py-10 md:py-14` → `pt-5 pb-4 md:pt-6 md:pb-5`. Xóa eyebrow "CHIN" nổi phía trên. Nhận thêm prop `title` từ `page.tsx`
- `app/dashboard/layout.tsx`: áp dụng cùng pattern — xóa block header riêng, đưa title "Dashboard" vào trong Container. Padding giảm từ `py-10 md:py-14` → `pt-5 pb-4 md:pt-6 md:pb-5`. Xóa eyebrow "Tài khoản". Content padding giảm `py-8 md:py-12` → `py-6 md:py-8`
- `app/dashboard/orders/page.tsx`, `wishlist/page.tsx`, `profile/page.tsx`: h2 giảm xuống `text-base text-foreground-muted` để đóng vai phụ đề, không tranh với h1 "Dashboard" của layout

**Phát hiện trong session này**
- `ChunkLoadError` trên `/dashboard/orders` do chunk JS cũ bị cache sau khi sửa code → fix bằng `rm -rf .next` + restart dev server + hard reload Chrome

---

### Session 2026-05-26

**Admin Dashboard real data**
- Thêm `getAdminStats()` vào `services/orders.ts` — query song song 4 nguồn: doanh thu tháng (orders không cancelled), tổng đơn (count), khách hàng (users role=user count), 5 đơn gần nhất kèm tên user
- Rewrite `app/admin/page.tsx` — bỏ toàn bộ mock data, dùng `getAdminStats()` + `getProductCount()`. Thêm link "Xem tất cả" → `/admin/orders`

**Navbar Search hoàn thiện**
- Xác nhận `useSearch.ts` đã kết nối Supabase (query `products` với `ilike` trên name + category)
- Thêm `Escape` key handler để đóng search overlay
- Thêm link "Xem tất cả kết quả cho..." ở cuối results → `/shop?q=...` (ShopContent đã xử lý `?q=` sẵn)

**Info pages tạo mới**
- `app/about/page.tsx` — brand story, số liệu, sustainability, press quotes, CTA
- `app/faq/page.tsx` — 4 sections (đơn hàng, thanh toán, size guide, sản phẩm), sticky jump nav, accordion `<details>`, contact cards
- `app/shipping/page.tsx` — 2 phương thức (tiêu chuẩn 35k / nhanh 75k), bảng thời gian theo khu vực, quy trình 4 bước
- `app/returns/page.tsx` — chính sách 3 loại (đổi size 7 ngày / đổi hàng 7 ngày / hoàn tiền 14 ngày), điều kiện, quy trình 4 bước

**Phát hiện trong session này**
- Shipper portal `/shipper` đã tồn tại từ trước nhưng không được ghi trong CLAUDE.md — đã bổ sung
- Search **đã kết nối Supabase** từ trước — CLAUDE.md cũ ghi sai là "UI only"
- Port 3000 bị chiếm — dev server chạy tại **http://localhost:3004**
