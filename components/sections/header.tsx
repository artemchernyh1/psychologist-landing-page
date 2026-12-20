'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { therapist } from '@/content/therapist'
import { ease } from './shared'

export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8, ease }}
      className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-8 md:px-10 lg:px-16 relative z-20"
    >
      <a href="#top" className="flex flex-col leading-tight" aria-label="На главную">
        <span className="font-serif text-2xl md:text-3xl tracking-tight text-foreground/90">{therapist.name}</span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/50">Экзистенциальный терапевт</span>
      </a>
      <nav className="hidden items-center gap-10 text-sm font-medium tracking-wide text-foreground/80 md:flex" aria-label="Основная навигация">
        <a className="transition-colors hover:text-primary" href="#approach">Подход</a>
        <a className="transition-colors hover:text-primary" href="#process">Процесс</a>
        <a className="transition-colors hover:text-primary" href="#price">Условия</a>
        <a className="transition-colors hover:text-primary" href="#faq">FAQ</a>
      </nav>
      <Button variant="outline" className="rounded-full border-primary/30 px-6 font-medium transition-all duration-300 hover:bg-primary/5 hover:text-primary hover:border-primary/50 text-foreground/90" render={<a href="#contact" />} nativeButton={false}>Написать</Button>
    </motion.header>
  )
}
