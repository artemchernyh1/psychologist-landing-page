'use client'

import { motion } from 'framer-motion'
import { therapist } from '@/content/therapist'
import { sectionClass, sectionVariants } from './shared'
import { ContactForm } from '@/components/contact-form'
import { Separator } from '@/components/ui/separator'

export function Contact() {
  return (
    <section id="contact" className="bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-screen pointer-events-none" />
      <div className={sectionClass}>
        <motion.p variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="font-mono text-xs uppercase tracking-[0.2em] text-background/60 mt-3">07 / Запись</motion.p>
        <div className="mt-12 grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:gap-24 xl:gap-32">
          <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-10">
            <h2 className="max-w-4xl text-balance font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.95] tracking-[-0.02em] text-background/95">Сделайте первый шаг</h2>
            <p className="max-w-xl text-[1.2rem] leading-[1.7] text-background/80">
              Заполните форму, и я свяжусь с вами в течение рабочего дня, чтобы обсудить ваш запрос и найти комфортное время для первой встречи.
            </p>
            <div className="mt-6 flex flex-col gap-5 pt-8 border-t border-background/20">
              <span className="text-sm tracking-wide text-background/60">Прямые контакты:</span>
              <a className="font-serif text-[clamp(1.5rem,4vw,2.25rem)] transition-colors hover:text-primary" href={`https://t.me/${therapist.contact.telegram.slice(1)}`} target="_blank" rel="noreferrer">Telegram {therapist.contact.telegram}</a>
              <a className="font-serif text-[clamp(1.5rem,4vw,2.25rem)] transition-colors hover:text-primary" href={`mailto:${therapist.contact.email}`}>{therapist.contact.email}</a>
            </div>
          </motion.div>
          <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <ContactForm />
          </motion.div>
        </div>
        <Separator className="my-16 lg:my-24 bg-background/20" />
        <footer className="flex flex-col gap-8 text-[0.95rem] text-background/60 md:flex-row md:items-end md:justify-between relative z-10">
          <div className="flex flex-col gap-2">
            <span className="font-serif text-2xl text-background/90">{therapist.name}</span>
            <span>{therapist.role}</span>
            <span>{therapist.contact.address}</span>
          </div>
          <div className="flex flex-col gap-3 md:text-right">
            <span>© {new Date().getFullYear()}</span>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-6 md:justify-end">
              <a href="/privacy" className="transition-colors hover:text-background/90">Политика конфиденциальности</a>
              <a href="/consent" className="transition-colors hover:text-background/90">Согласие на обработку данных</a>
            </div>
            <span className="mt-4 max-w-sm text-xs leading-relaxed">{therapist.disclaimer}</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
