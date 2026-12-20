'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import { submitContactForm } from '@/app/actions/contact'
import { Turnstile } from '@marsidev/react-turnstile'
import { toast } from 'sonner'

export function ContactForm() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function action(formData: FormData) {
    if (formData.get('botField')) return // Honeypot trap

    setStatus('loading')
    setErrorMessage('')
    
    // Using server actions
    const response = await submitContactForm(formData)
    
    if (response?.error) {
      setStatus('error')
      setErrorMessage(response.error)
      toast.error(response.error)
    } else if (response?.success) {
      setStatus('success')
      formRef.current?.reset()
      toast.success('Сообщение успешно отправлено!')
      // Redirect to success page for analytics tracking
      router.push('/success')
    }
  }

  const ErrorMsg = ({ msg }: { msg?: string }) => (
    <AnimatePresence>
      {msg && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
          exit={{ opacity: 0, height: 0, marginTop: 0 }}
          className="text-[13px] text-amber-100/90 overflow-hidden"
        >
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div className="mx-auto w-full max-w-xl md:p-4">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center gap-6 py-16 text-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-serif text-4xl text-primary">Перенаправляем...</h3>
            <p className="text-[1.1rem] leading-[1.7] text-background/70 max-w-sm">
              Пожалуйста, подождите.
            </p>
          </motion.div>
        ) : (
          <motion.form 
            key="form"
            ref={formRef}
            action={action}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="botField">Не заполняйте это поле</label>
              <input id="botField" type="text" tabIndex={-1} name="botField" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[0.95rem] font-medium tracking-wide text-background/80">Как к вам обращаться?</label>
              <input
                id="name"
                name="name"
                required
                minLength={2}
                type="text"
                className="h-12 border-b border-background/20 bg-transparent px-0 py-2 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors"
                placeholder="Ваше имя"
                disabled={status === 'loading'}
              />
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="contactMethod" className="text-[0.95rem] font-medium tracking-wide text-background/80">Где вам удобнее общаться?</label>
                <select
                  id="contactMethod"
                  name="contactMethod"
                  required
                  className="h-12 border-b border-background/20 bg-transparent px-0 py-2 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors appearance-none"
                  disabled={status === 'loading'}
                >
                  <option value="" className="text-foreground">Выберите вариант...</option>
                  <option value="telegram" className="text-foreground">Telegram (предпочтительно)</option>
                  <option value="email" className="text-foreground">Email</option>
                  <option value="phone" className="text-foreground">Телефон</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contactValue" className="text-[0.95rem] font-medium tracking-wide text-background/80">Куда мне написать?</label>
                <input
                  id="contactValue"
                  name="contactValue"
                  required
                  minLength={3}
                  type="text"
                  className="h-12 border-b border-background/20 bg-transparent px-0 py-2 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors"
                  placeholder="@username или номер"
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="format" className="text-[0.95rem] font-medium tracking-wide text-background/80">Какой формат встреч подходит?</label>
                <select
                  id="format"
                  name="format"
                  required
                  className="h-12 border-b border-background/20 bg-transparent px-0 py-2 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors appearance-none"
                  disabled={status === 'loading'}
                >
                  <option value="" className="text-foreground">Выберите формат...</option>
                  <option value="online" className="text-foreground">Онлайн (весь мир)</option>
                  <option value="offline" className="text-foreground">Очно (Москва)</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="time" className="text-[0.95rem] font-medium tracking-wide text-background/80">Какое время обычно удобно?</label>
                <input
                  id="time"
                  name="time"
                  required
                  type="text"
                  className="h-12 border-b border-background/20 bg-transparent px-0 py-2 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors"
                  placeholder="Например, по будням вечером"
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="comment" className="text-[0.95rem] font-medium tracking-wide text-background/80">Пара слов о вашей ситуации (по желанию)</label>
              <textarea
                id="comment"
                name="comment"
                className="min-h-[100px] resize-y border-b border-background/20 bg-transparent px-0 py-3 text-[1.15rem] text-background placeholder:text-background/30 focus-visible:border-background/60 focus-visible:outline-none transition-colors"
                placeholder="Что вас сейчас тревожит? Вы можете написать коротко или подробно."
                disabled={status === 'loading'}
              />
            </div>

            <div className="flex items-start gap-4 pt-4">
              <input
                id="consent"
                name="consent"
                value="true"
                required
                type="checkbox"
                className="mt-1.5 h-5 w-5 shrink-0 rounded-sm border-background/30 bg-transparent accent-background cursor-pointer"
                disabled={status === 'loading'}
              />
              <div className="flex flex-col">
                <label htmlFor="consent" className="text-[0.95rem] leading-relaxed text-background/70 cursor-pointer">
                  Я соглашаюсь с{' '}
                  <a href="/consent" className="underline decoration-background/30 underline-offset-4 hover:text-background transition-colors" target="_blank" rel="noreferrer">
                    политикой обработки персональных данных
                  </a>
                  {' '}и понимаю, что моя информация надежно защищена.
                </label>
              </div>
            </div>
            
            {/* Cloudflare Turnstile */}
            <div className="py-2">
              <Turnstile siteKey="1x00000000000000000000AA" /> {/* Cloudflare "Always Passes" test key */}
            </div>

            {status === 'error' && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-[0.95rem] text-background mt-2" role="alert">
                Что-то пошло не так: {errorMessage}
              </div>
            )}

            <Button 
              type="submit" 
              size="lg" 
              disabled={status === 'loading'} 
              className="mt-6 h-16 w-full rounded-full bg-background text-foreground hover:bg-background/90 sm:w-auto px-10 text-[1.1rem] transition-transform duration-300 hover:scale-[1.02]"
              nativeButton={true}
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-3">
                  <Loader2 className="size-5 animate-spin opacity-70" /> Отправляю...
                </span>
              ) : (
                <span className="flex items-center gap-2">Отправить сообщение <ArrowUpRight className="size-5 opacity-70" /></span>
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
