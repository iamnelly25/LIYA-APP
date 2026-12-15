import Image from 'next/image'
import { ArrowRight, RotateCcw } from 'lucide-react'

type Props = {
  hasProgress: boolean
  onStart: () => void
  onRestart: () => void
}

export function Welcome({ hasProgress, onStart, onRestart }: Props) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 py-10">
      <div className="flex w-full max-w-md flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="relative size-40 [mask-image:radial-gradient(circle,black_55%,transparent_72%)]">
          <Image
            src="/images/bear.png"
            alt="A soft pink teddy bear holding a small heart"
            fill
            priority
            sizes="160px"
            className="object-cover scale-150"
          />
        </div>

        <header className="flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">A quiet space</p>
          <h1 className="font-serif text-5xl font-medium text-balance text-foreground">
            For Liya <span aria-hidden="true">🧸</span>
          </h1>
        </header>

        <section className="flex flex-col gap-4 rounded-xl border bg-card p-6 text-base leading-relaxed text-muted-foreground">
          <p className="text-pretty">
            This is a low-pressure space for honest clarity between us as coworkers. No guessing, no
            looping in uncertainty.
          </p>
          <p className="text-pretty">
            It covers communication gaps, mixed signals, boundaries, and anything that might have
            been misread or overthought. Answer at your own pace&mdash;your progress saves on this
            device as you go.
          </p>
          <p className="text-pretty text-blush">
            There are no wrong answers. Just honest ones.
          </p>
        </section>

        <div className="flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={onStart}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {hasProgress ? 'Continue where I left off' : 'Start'}
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
          {hasProgress && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Clear all answers and start over?')) onRestart()
              }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Start over
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
