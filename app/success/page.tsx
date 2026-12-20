import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Заявка успешно отправлена',
  robots: { index: false, follow: false } // Do not index success page
}

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <div className="flex max-w-lg flex-col items-center gap-8 rounded-[2.5rem] border border-primary/20 bg-card p-12 shadow-sm">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-12" />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="font-serif text-4xl text-foreground/95">Спасибо за доверие!</h1>
          <p className="text-[1.1rem] leading-[1.7] text-foreground/80">
            Я получила ваше сообщение и свяжусь с вами в течение рабочего дня (с 10:00 до 19:00), чтобы обсудить детали первой встречи.
          </p>
        </div>
        <Button asChild size="lg" className="mt-4 rounded-full px-10 h-14 w-full sm:w-auto shadow-sm">
          <Link href="/">Вернуться на главную</Link>
        </Button>
      </div>
    </div>
  )
}
