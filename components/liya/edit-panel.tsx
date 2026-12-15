'use client'

import { useEffect, useRef } from 'react'
import { Circle, CircleDot, X } from 'lucide-react'
import { type Answers, describeStep, isStepComplete, SUMMARY_STEP, stepLabel } from '@/lib/questions'
import { cn } from '@/lib/utils'

type Props = {
  open: boolean
  onClose: () => void
  answers: Answers
  currentStep: number
  onJump: (step: number) => void
}

function prefix(step: number) {
  const s = describeStep(step)
  if (s.kind === 'yesNo') return `Q${s.index + 1}`
  if (s.kind === 'written') return String.fromCharCode(65 + s.index)
  return 'End'
}

export function EditPanel({ open, onClose, answers, currentStep, onJump }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const steps = Array.from({ length: SUMMARY_STEP }, (_, i) => i)

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="edit-title"
      className="m-auto mb-0 w-full max-w-md rounded-t-2xl border bg-card p-0 text-foreground backdrop:bg-background/80 backdrop:backdrop-blur-sm sm:mb-auto sm:rounded-2xl"
    >
      <div className="flex max-h-[80dvh] flex-col">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 id="edit-title" className="font-serif text-xl font-medium">
            Edit an answer
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="flex flex-col gap-1 overflow-y-auto p-3">
          {steps.map((s) => {
            const done = isStepComplete(answers, s) && describeStep(s).kind !== 'final'
            const isCurrent = s === currentStep
            return (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => onJump(s)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors hover:bg-secondary',
                    isCurrent && 'bg-secondary',
                  )}
                >
                  {done ? (
                    <CircleDot className="mt-0.5 size-4 shrink-0 text-primary" aria-label="Answered" />
                  ) : (
                    <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-label="Not answered" />
                  )}
                  <span className="w-8 shrink-0 font-semibold text-accent">{prefix(s)}</span>
                  <span className="line-clamp-2 leading-relaxed text-muted-foreground">{stepLabel(s)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </dialog>
  )
}
