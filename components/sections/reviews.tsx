'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CheckCircle2, User } from 'lucide-react'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'

export function Reviews() {
  return (
    <section className={sectionClass}>
      <SectionHeading index="05" label="Отзывы" title="Истории трансформации" />
      <div className="mt-20 flex flex-col gap-16 md:gap-24">
        {therapist.reviews.map((review) => (
          <motion.figure 
            key={review.author} 
            variants={sectionVariants} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-10%" }}
            className="group grid gap-8 border-t border-border/80 pt-10 md:grid-cols-[1fr_3.5fr] md:gap-16 md:pt-16"
          >
            <div className="flex flex-col gap-5">
              <div className="relative h-24 w-24 overflow-hidden rounded-full bg-secondary shadow-sm">
                {review.avatar ? (
                  <Image src={review.avatar} alt={review.author} fill className="object-cover" sizes="96px" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-card text-muted-foreground"><User className="size-10 opacity-40" /></div>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="block font-serif text-2xl text-foreground/95">{review.author}</span>
                <span className="block text-[0.95rem] text-foreground/60">{review.context}</span>
              </div>
              {review.verified && (
                <div className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary/90 font-medium">
                  <CheckCircle2 className="size-3.5" />
                  <span>Верифицировано</span>
                </div>
              )}
            </div>
            <blockquote className="relative pt-2 md:pt-0">
              <span className="absolute -left-4 -top-8 font-serif text-[6rem] leading-none text-primary/15 md:-left-12 md:-top-16 md:text-[9rem]">«</span>
              <p className="relative z-10 text-pretty font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.4] text-foreground/90">{review.quote}</p>
            </blockquote>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
