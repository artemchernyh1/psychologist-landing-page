import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <div className="flex flex-col items-center gap-6">
        <h1 className="font-serif text-[8rem] leading-none text-primary/20">404</h1>
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl text-foreground/90">Страница не найдена</h2>
          <p className="max-w-sm text-[1.1rem] text-foreground/70">
            Возможно, она была удалена или вы ввели неверный адрес.
          </p>
        </div>
        <Button asChild size="lg" className="mt-4 rounded-full px-8 h-14">
          <Link href="/">Вернуться на главную</Link>
        </Button>
      </div>
    </div>
  )
}
