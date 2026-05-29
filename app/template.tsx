"use client"

import { motion } from "framer-motion"

/* ============================================================
   PAGE TRANSITION

   Next.js App Router re-mounts `template.tsx` on every
   navigation — this gives us entry animation per-page
   without needing AnimatePresence at the layout level.

   Luxury rule: fade + 8px lift. Nothing more.
   Duration: 400ms (perceivable but not dramatic).
   ============================================================ */

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
