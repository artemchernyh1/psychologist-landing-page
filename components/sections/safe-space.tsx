'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants } from './shared'

export function SafeSpace() {
  return (
    <section className={sectionClass}>
      <motion.div 
        variants={sectionVariants} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] shadow-sm"
      >
        <Image src="/images/nature.png" alt="Спокойная природа" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />
        
        <div className="relative z-10 grid gap-16 px-6 py-16 sm:px-12 md:px-20 md:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div className="flex flex-col gap-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <ShieldCheck className="size-6" />
            </div>
            <h2 className="font-serif text-[clamp(2rem,5vw,3rem)] leading-[1.1] text-foreground/95">{therapist.safeSpace.title}</h2>
            <p className="text-[1.15rem] leading-[1.7] text-foreground/85">{therapist.safeSpace.description}</p>
          </div>
          <div className="flex flex-col gap-10">
            {therapist.safeSpace.items.map((item) => (
              <div key={item.title} className="flex flex-col gap-2 border-l-[3px] border-primary/30 pl-6">
                <h3 className="font-serif text-2xl text-foreground/95">{item.title}</h3>
                <p className="text-foreground/85 leading-[1.7] text-[1.1rem]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
