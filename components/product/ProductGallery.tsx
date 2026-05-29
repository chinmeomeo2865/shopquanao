"use client"

import Image from "next/image"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/utils/cn"

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex gap-3 md:gap-4">
      {/* Thumbnail strip — left on desktop */}
      {images.length > 1 && (
        <div className="hidden md:flex flex-col gap-2 w-16 shrink-0">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative w-16 aspect-[3/4] overflow-hidden bg-surface transition-opacity duration-200",
                active === i ? "opacity-100 ring-1 ring-foreground" : "opacity-50 hover:opacity-80"
              )}
            >
              <Image src={img} alt={`${name} ${i + 1}`} fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}

      {/* Main image */}
      <div className="flex-1 relative aspect-[3/4] overflow-hidden bg-surface group">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={images[active]}
              alt={name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Mobile dot navigation */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 md:hidden">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-colors duration-200",
                  active === i ? "bg-white" : "bg-white/40"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
