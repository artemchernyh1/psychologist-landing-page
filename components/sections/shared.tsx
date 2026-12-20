'use client'

import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } }
}

export const sectionClass = 'relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-7 md:px-10 md:py-32 lg:px-16 lg:py-40'

export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} className="grid gap-6 md:grid-cols-[1fr_3fr] md:gap-16 lg:grid-cols-[0.8fr_3.2fr]">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mt-3">{index} / {label}</p>
      <h2 className="max-w-4xl text-balance font-serif text-[clamp(2.5rem,5vw,2.75rem)] leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-7xl text-foreground/95">{title}</h2>
    </motion.div>
  )
}
