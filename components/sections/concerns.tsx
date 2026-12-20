'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'

export function Concerns() {
  return (
    <section id="concerns" className="relative bg-card">
      <div className={sectionClass}>
        <SectionHeading index="01" label="Запросы" title="С чем я могу помочь" />
        
        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24 xl:gap-32 items-center">
          <motion.div 
            variants={sectionVariants} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="relative aspect-square sm:aspect-[4/5] max-h-[55vh] sm:max-h-none w-full overflow-hidden rounded-[2rem] shadow-sm"
          >
            <Image src="/images/office.png" alt="Уютный кабинет" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </motion.div>

          <div className="flex flex-col gap-12">
            {therapist.concerns.map((item, index) => (
              <motion.article 
                key={item.title} 
                variants={sectionVariants} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, margin: "-10%" }}
                className="group relative flex flex-col gap-3 pl-8 md:pl-12 border-l border-primary/30 transition-colors hover:border-primary/70"
              >
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-card outline outline-4 outline-card text-[10px] font-mono text-primary/60">0{index + 1}</span>
                <h3 className="font-serif text-2xl leading-tight md:text-3xl text-foreground/95">{item.title}</h3>
                <p className="text-[1.1rem] leading-[1.7] text-foreground/80">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
