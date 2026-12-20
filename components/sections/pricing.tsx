'use client'

import { motion } from 'framer-motion'
import { Clock3, MapPin } from 'lucide-react'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'

export function Pricing() {
  return (
    <section id="price" className="bg-card">
      <div className={sectionClass}>
        <SectionHeading index="04" label="Формат" title="Прозрачные условия" />
        <div className="mt-20 flex flex-col gap-6">
          {therapist.formats.map((item) => (
            <motion.div 
              key={item.format} 
              variants={sectionVariants} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-10%" }}
              className="grid gap-6 rounded-[2rem] border border-border/60 bg-background/50 p-8 shadow-sm sm:grid-cols-2 md:grid-cols-[2.5fr_1.5fr_1fr_1fr] md:items-center md:p-10 lg:gap-10 hover:border-border/80 transition-colors"
            >
              <h3 className="font-serif text-3xl text-foreground/95">{item.name}</h3>
              <span className="flex items-center gap-3 text-[1.1rem] text-foreground/85"><MapPin className="size-5 text-primary/70" />{item.format}</span>
              <span className="flex items-center gap-3 text-[1.1rem] text-foreground/85"><Clock3 className="size-5 text-primary/70" />{item.duration}</span>
              <strong className="font-serif text-3xl font-normal text-primary md:text-right">{item.price}</strong>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
