'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowDown } from 'lucide-react'
import Image from 'next/image'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, ease } from './shared'

export function Hero() {
  return (
    <section id="top" className={`${sectionClass} pt-12 sm:pt-16 md:pt-20 lg:pt-24`}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-24 xl:gap-32 relative z-10">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="flex flex-col gap-8 lg:pb-8"
        >
          <motion.p variants={sectionVariants} className="font-mono text-xs tracking-[0.2em] uppercase text-primary/80">{therapist.hero.eyebrow}</motion.p>
          <motion.h1 variants={sectionVariants} className="max-w-3xl text-balance font-serif text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.03em] text-foreground/95">
            Здесь вас услышат <br/><em className="font-normal italic text-primary/90">и поймут</em>
          </motion.h1>
          <motion.p variants={sectionVariants} className="max-w-xl text-pretty text-[1.15rem] leading-[1.8] text-foreground/85 md:text-xl">
            {therapist.hero.description}
          </motion.p>
          
          <motion.div variants={sectionVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center mt-4">
            <Button size="lg" className="h-14 rounded-full px-8 text-base shadow-sm transition-all duration-500 hover:shadow-md hover:-translate-y-0.5" render={<a href="#contact" />} nativeButton={false}>Записаться на встречу</Button>
            <Button size="lg" variant="ghost" className="h-14 rounded-full px-6 text-base text-foreground/80 transition-all hover:bg-transparent hover:text-primary" render={<a href="#concerns" />} nativeButton={false}>Как я работаю <ArrowDown className="ml-2 size-4" /></Button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.95 }} 
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }} 
          transition={{ duration: 1.4, ease }}
          className="relative aspect-square sm:aspect-[3/4.2] w-full max-h-[55vh] sm:max-h-none overflow-hidden rounded-[2.5rem] bg-card shadow-sm order-first lg:order-last"
        >
          <Image priority src="/images/portrait.png" alt="Портрет психолога" fill className="object-cover transition-transform duration-1000 hover:scale-[1.03]" sizes="(max-width: 1024px) 100vw, 50vw" />
          
          <div className="absolute bottom-6 left-6 right-6 hidden sm:flex flex-wrap gap-3">
            {therapist.trustIndicators.slice(0, 2).map((indicator) => (
              <div key={indicator.label} className="flex items-center gap-3 rounded-2xl bg-background/60 backdrop-blur-md px-5 py-3 shadow-sm">
                <span className="font-serif text-2xl text-foreground/95">{indicator.value}</span>
                <span className="text-[0.7rem] uppercase tracking-wider text-foreground/70 max-w-[100px] leading-tight">{indicator.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div variants={sectionVariants} initial="hidden" animate="visible" className="mt-12 flex sm:hidden flex-wrap gap-x-10 gap-y-6 pt-8">
        {therapist.trustIndicators.slice(0, 2).map((indicator) => (
          <div key={indicator.label} className="flex flex-col gap-1.5">
            <span className="font-serif text-3xl text-primary/90">{indicator.value}</span>
            <span className="text-xs text-foreground/70 max-w-[120px] leading-tight">{indicator.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
