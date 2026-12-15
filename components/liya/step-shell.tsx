import Image from 'next/image'
import { ArrowLeft, ArrowRight, Home, PencilLine } from 'lucide-react'
import { TOTAL_STEPS } from '@/lib/questions'

type Props = {
  step: number
  onBack: () => void
  onHome: () => void
  onEdit: () => void
  onNext: () => void
  canNext: boolean
  nextLabel: string
  children: React.ReactNode
}

export function TopBar({
  onBack,
  onHome,
  onEdit,
}: {
  onBack: () => void
  onHome: () => void
  onEdit?: () => void
}) {
  const btn =
    'flex h-10 items-center gap-1.5 rounded-full border bg-card px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground'
  return (
    <nav aria-label="Step navigation" className="flex items-center justify-between gap-2">
      <button type="button" onClick={onBack} className={btn}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back
      </button>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onHome} className={btn}>
          <Home className="size-4" aria-hidden="true" />
          <span>Go to home</span>
        </button>
        {onEdit && (
          <button type="button" onClick={onEdit} className={btn}>
            <PencilLine className="size-4" aria-hidden="true" />
            Edit
          </button>
        )}
      </div>
    </nav>
  )
}

export function StepShell({ step, onBack, onHome, onEdit, onNext, canNext, nextLabel, children }: Props) {
  const position = step + 1
  const pct = (position / TOTAL_STEPS) * 100

  return (
    <main className="flex min-h-dvh flex-col items-center px-4 py-5">
      <div className="flex w-full max-w-md flex-1 flex-col gap-5">
        <TopBar onBack={onBack} onHome={onHome} onEdit={onEdit} />

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Image src="/images/bear.png" alt="" width={20} height={20} className="scale-150 rounded-full" />
              For Liya
            </span>
            <span aria-live="polite">
              {position} of {TOTAL_STEPS}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
            aria-valuenow={position}
            aria-label="Progress"
            className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <section
          key={step}
          className="flex flex-col gap-6 rounded-xl border bg-card p-5 shadow-[0_20px_60px_-30px_rgba(225,29,72,0.35)] animate-in fade-in slide-in-from-right-4 duration-300"
        >
          {children}
        </section>

        <div className="mt-auto flex flex-col gap-2 pb-2">
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground"
          >
            {nextLabel}
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
          {!canNext && (
            <p className="text-center text-xs text-muted-foreground">
              Please answer fully to continue.
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
