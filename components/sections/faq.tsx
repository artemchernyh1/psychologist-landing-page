'use client'

import { motion } from 'framer-motion'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants, SectionHeading } from './shared'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function Faq() {
  return (
    <section id="faq" className="bg-card">
      <div className={sectionClass}>
        <SectionHeading index="06" label="FAQ" title="Частые вопросы" />
        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
          <motion.p variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-sm text-[1.15rem] leading-[1.7] text-foreground/80">
            Здесь я собрала ответы на частые организационные вопросы. Если вы не нашли нужного ответа, просто напишите мне напрямую.
          </motion.p>
          <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Accordion type="single" collapsible className="space-y-4">
              {therapist.faq.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`} className="border-none rounded-2xl px-6 py-2 transition-colors hover:bg-background/50 data-[state=open]:bg-background/80 shadow-sm">
                  <AccordionTrigger className="py-6 text-left font-serif text-[clamp(1.25rem,2.5vw,1.875rem)] hover:no-underline text-foreground/95">{item.question}</AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-8 text-[1.1rem] leading-[1.7] text-foreground/80">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
