'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'

export function Approach() {
  return (
    <section id="approach" className={sectionClass}>
      <SectionHeading index="02" label="Подход" title={therapist.approach.title} />
      <div className="mt-20 grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24 items-start">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-10">
          <p className="font-serif text-[clamp(1.75rem,4vw,2.25rem)] italic leading-snug text-primary/90 lg:leading-[1.4] pr-8 border-b border-border/60 pb-10">
            «Человеку нужен не тот, кто знает ответ, а тот, рядом с кем можно услышать свой собственный.»
          </p>
          <div className="flex flex-col gap-8">
            {therapist.approach.paragraphs.map((text) => <p key={text} className="max-w-2xl text-pretty text-[1.15rem] leading-[1.8] text-foreground/85 md:text-xl md:leading-[1.8]">{text}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            {therapist.approach.principles.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-border/80 px-5 py-2.5 text-[0.95rem] text-foreground/85 bg-background/50 backdrop-blur-sm">
                <CheckCircle2 className="size-4 text-primary/70" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          variants={sectionVariants} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          className="relative aspect-square sm:aspect-[3/4] max-h-[50vh] sm:max-h-none w-full overflow-hidden rounded-[2rem] shadow-sm mt-10 lg:mt-32"
        >
          <Image src="/images/tea.png" alt="Детали кабинета" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
        </motion.div>
      </div>
    </section>
  )
}
