import { ArrowLeft, Home } from 'lucide-react'

export function TopBar({ onBack, onHome }: { onBack: () => void; onHome: () => void }) {
  const btn =
    'flex h-10 items-center gap-1.5 rounded-full border border-accent/50 bg-card px-3.5 text-sm font-medium text-blush transition-colors hover:border-accent hover:text-foreground'
  return (
    <nav aria-label="Navigation" className="flex items-center justify-between gap-2">
      <button type="button" onClick={onBack} className={btn}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back
      </button>
      <button type="button" onClick={onHome} className={btn}>
        <Home className="size-4" aria-hidden="true" />
        Go to home
      </button>
    </nav>
  )
}

type Props = {
  stepKey: number
  onBack: () => void
  onHome: () => void
  onNext: () => void
  canNext: boolean
  nextLabel: string
  children: React.ReactNode
}

export function StepShell({ stepKey, onBack, onHome, onNext, canNext, nextLabel, children }: Props) {
  return (
    <main className="flex min-h-dvh flex-col items-center px-4 py-5">
      <div className="flex w-full max-w-md flex-1 flex-col gap-6">
        <TopBar onBack={onBack} onHome={onHome} />

        <section
          key={stepKey}
          className="flex flex-col gap-6 rounded-xl border border-accent bg-card p-5 animate-in fade-in slide-in-from-right-4 duration-300"
        >
          {children}
        </section>

        <div className="mt-auto pb-2">
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {nextLabel}
          </button>
        </div>
      </div>
    </main>
  )
}
