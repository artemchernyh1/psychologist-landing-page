'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      // Small delay before showing to not distract immediately on load
      const timer = setTimeout(() => setIsVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true')
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-max sm:bottom-8 sm:left-auto sm:right-8"
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-background/95 p-6 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:gap-8">
            <p className="max-w-[280px] text-[0.95rem] leading-relaxed text-foreground/80">
              Мы используем файлы cookie для улучшения работы сайта и аналитики.{' '}
              <Link href="/privacy" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
                Подробнее
              </Link>
            </p>
            <div className="flex gap-3">
              <Button onClick={() => setIsVisible(false)} variant="outline" size="sm" className="rounded-full px-5 h-10">
                Закрыть
              </Button>
              <Button onClick={accept} size="sm" className="rounded-full px-6 h-10">
                Понятно
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
