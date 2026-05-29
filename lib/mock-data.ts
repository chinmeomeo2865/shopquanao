import type { Product, Review } from "@/types"

export const mockProducts: Product[] = [
  // ── T-SHIRTS ──────────────────────────────────────
  {
    id: "1", name: "Boxy Cotton Tee", slug: "boxy-cotton-tee",
    description: "A premium heavyweight cotton tee cut slightly oversized. 220gsm combed cotton. The kind of shirt you wear every day without thinking about it.",
    price: 490000, category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L","XL","XXL"], colors: ["#FAFAFA","#0A0A0A","#A3A3A3","#C4B5A5"],
    stock: 50, gender: "unisex", featured: true,
    created_at: new Date(Date.now() - 1*86400000).toISOString(),
  },
  {
    id: "2", name: "Slim Ribbed Tank", slug: "slim-ribbed-tank",
    description: "Fitted ribbed tank in a soft cotton-modal blend. Goes with everything.",
    price: 390000, category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L"], colors: ["#FAFAFA","#0A0A0A","#E5E5E5"],
    stock: 30, gender: "female", featured: false,
    created_at: new Date(Date.now() - 2*86400000).toISOString(),
  },
  {
    id: "3", name: "Vintage Wash Tee", slug: "vintage-wash-tee",
    description: "Garment-washed for that perfectly broken-in feel from day one. Slightly cropped, boxy cut.",
    price: 590000, discount_price: 420000, category: "T-Shirts",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["S","M","L","XL"], colors: ["#C4B5A5","#A3A3A3"],
    stock: 15, gender: "unisex", featured: false,
    created_at: new Date(Date.now() - 18*86400000).toISOString(),
  },

  // ── KNITWEAR ──────────────────────────────────────
  {
    id: "4", name: "Oversized Crewneck", slug: "oversized-crewneck",
    description: "Heavyweight French terry crewneck in a relaxed drop-shoulder fit. 380gsm fleece.",
    price: 750000, category: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["S","M","L","XL"], colors: ["#F5F0EB","#A3A3A3","#0A0A0A"],
    stock: 20, gender: "unisex", featured: true,
    created_at: new Date(Date.now() - 5*86400000).toISOString(),
  },
  {
    id: "5", name: "Chunky Knit Cardigan", slug: "chunky-knit-cardigan",
    description: "Open-front cardigan in a chunky rib knit. Soft wool-acrylic blend. Oversized for layering.",
    price: 1290000, category: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L"], colors: ["#F5F0EB","#525252"],
    stock: 8, gender: "female", featured: true,
    created_at: new Date(Date.now() - 3*86400000).toISOString(),
  },

  // ── PANTS ──────────────────────────────────────
  {
    id: "6", name: "Wide Leg Trousers", slug: "wide-leg-trousers",
    description: "High-waisted wide-leg trousers in a crisp woven fabric. Effortlessly elevated.",
    price: 1290000, discount_price: 890000, category: "Pants",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L"], colors: ["#525252","#0A0A0A","#F5F0EB"],
    stock: 7, gender: "female", featured: true,
    created_at: new Date(Date.now() - 10*86400000).toISOString(),
  },
  {
    id: "7", name: "Cargo Utility Pants", slug: "cargo-utility-pants",
    description: "Six-pocket cargo pants in a durable ripstop nylon. Tapered fit, adjustable drawcord hem.",
    price: 1490000, discount_price: 990000, category: "Pants",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["S","M","L","XL"], colors: ["#525252","#171717"],
    stock: 5, gender: "male", featured: false,
    created_at: new Date(Date.now() - 20*86400000).toISOString(),
  },
  {
    id: "8", name: "Straight Denim", slug: "straight-denim",
    description: "Classic straight-leg jeans in a rigid 12oz selvedge denim. Gets better with every wash.",
    price: 1190000, category: "Pants",
    images: [
      "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["26","28","30","32","34"], colors: ["#4A5568","#2D3748"],
    stock: 15, gender: "unisex", featured: false,
    created_at: new Date(Date.now() - 14*86400000).toISOString(),
  },

  // ── SHIRTS ──────────────────────────────────────
  {
    id: "9", name: "Relaxed Linen Shirt", slug: "relaxed-linen-shirt",
    description: "100% European linen shirt with a soft, lived-in hand feel. Open collar, chest pocket.",
    price: 890000, category: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L","XL"], colors: ["#FAFAFA","#0A0A0A","#C4B5A5"],
    stock: 12, gender: "unisex", featured: true,
    created_at: new Date(Date.now() - 3*86400000).toISOString(),
  },
  {
    id: "10", name: "Oversized Oxford Shirt", slug: "oversized-oxford-shirt",
    description: "Dropped-shoulder Oxford shirt in a breathable cotton-polyester blend. Wear as a layer or alone.",
    price: 790000, category: "Shirts",
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594938374182-a55e1b668b80?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["S","M","L","XL"], colors: ["#FAFAFA","#A3A3A3"],
    stock: 18, gender: "unisex", featured: false,
    created_at: new Date(Date.now() - 8*86400000).toISOString(),
  },

  // ── OUTERWEAR ──────────────────────────────────────
  {
    id: "11", name: "Longline Blazer", slug: "longline-blazer",
    description: "Structured longline blazer with notched lapels and a single-button closure. Lined.",
    price: 2490000, category: "Outerwear",
    images: [
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["XS","S","M","L"], colors: ["#0A0A0A","#525252"],
    stock: 8, gender: "female", featured: true,
    created_at: new Date(Date.now() - 7*86400000).toISOString(),
  },
  {
    id: "12", name: "Coaches Jacket", slug: "coaches-jacket",
    description: "Lightweight woven coaches jacket with snap closures and a zippered chest pocket.",
    price: 1890000, category: "Outerwear",
    images: [
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=900&q=85&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=900&q=85&auto=format&fit=crop",
    ],
    sizes: ["S","M","L","XL"], colors: ["#0A0A0A","#171717"],
    stock: 10, gender: "unisex", featured: false,
    created_at: new Date(Date.now() - 4*86400000).toISOString(),
  },
]

export const mockReviews: Review[] = [
  {
    id: "r1", user_id: "u1", product_id: "1", rating: 5,
    comment: "Chất vải rất tốt, màu đẹp, đúng với ảnh. Mình order size M, vừa vặn.",
    user: { name: "Minh Anh", avatar: undefined },
    created_at: new Date(Date.now() - 5*86400000).toISOString(),
  },
  {
    id: "r2", user_id: "u2", product_id: "1", rating: 4,
    comment: "Áo oversize đúng nghĩa, fabric dày dặn. Chỉ cần thêm một xíu là hoàn hảo.",
    user: { name: "Tuấn Kiệt", avatar: undefined },
    created_at: new Date(Date.now() - 12*86400000).toISOString(),
  },
  {
    id: "r3", user_id: "u3", product_id: "1", rating: 5,
    comment: "Mua lần 2 rồi. Quá xứng đáng với giá tiền.",
    user: { name: "Bảo Châu", avatar: undefined },
    created_at: new Date(Date.now() - 20*86400000).toISOString(),
  },
]

export const CATEGORIES = ["T-Shirts", "Knitwear", "Pants", "Shirts", "Outerwear"]
export const SIZES = ["XS","S","M","L","XL","XXL","26","28","30","32","34"]
export const GENDERS: { label: string; value: string }[] = [
  { label: "Tất cả", value: "" },
  { label: "Nam", value: "male" },
  { label: "Nữ", value: "female" },
  { label: "Unisex", value: "unisex" },
]

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find(p => p.slug === slug)
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return mockProducts
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
}

export function getProductReviews(productId: string): Review[] {
  return mockReviews.filter(r => r.product_id === productId)
}
