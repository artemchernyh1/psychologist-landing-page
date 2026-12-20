'use client'

import { motion } from 'framer-motion'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'

export function Process() {
  return (
    <section id="process" className="relative bg-card overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className={sectionClass}>
        <SectionHeading index="03" label="Процесс" title={therapist.process.title} />
        <div className="mt-20 flex flex-col gap-12 border-l border-primary/20 md:ml-6 lg:ml-24">
          {therapist.process.steps.map((step) => (
            <motion.div 
              key={step.title}
              variants={sectionVariants} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-10%" }}
              className="relative pl-10 md:pl-16"
            >
              <div className="absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary/80 outline outline-4 outline-card" />
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] tracking-[0.2em] text-primary/80">{step.step}</span>
                <h3 className="font-serif text-2xl md:text-3xl text-foreground/95">{step.title}</h3>
                <p className="max-w-xl text-[1.1rem] leading-[1.7] text-foreground/80">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
