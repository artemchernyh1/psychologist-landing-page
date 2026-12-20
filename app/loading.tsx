import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 text-primary">
        <Loader2 className="size-10 animate-spin opacity-70" />
        <span className="font-serif text-xl opacity-80">Загрузка...</span>
      </div>
    </div>
  )
}
