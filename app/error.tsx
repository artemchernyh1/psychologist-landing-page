'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <div className="flex max-w-md flex-col items-center gap-6 rounded-3xl border border-destructive/20 bg-destructive/5 p-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-8" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl text-foreground/90">Что-то пошло не так</h2>
          <p className="text-[1.05rem] text-foreground/70">
            Произошла непредвиденная ошибка. Мы уже работаем над её устранением.
          </p>
        </div>
        <Button onClick={() => reset()} size="lg" className="mt-4 rounded-full px-8 h-14 w-full">
          Попробовать снова
        </Button>
      </div>
    </div>
  )
}
