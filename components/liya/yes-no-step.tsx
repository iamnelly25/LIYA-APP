import { type Choice, type YesNoAnswer, YES_NO_COUNT, YES_NO_QUESTIONS } from '@/lib/questions'
import { cn } from '@/lib/utils'

type Props = {
  index: number
  answer: YesNoAnswer
  onChoice: (c: Choice) => void
  onExplanation: (v: string) => void
}

export function YesNoStep({ index, answer, onChoice, onExplanation }: Props) {
  const qId = `q-${index}`
  return (
    <>
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Question {index + 1} of {YES_NO_COUNT}
        </p>
        <h2 id={qId} className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
          {YES_NO_QUESTIONS[index]}
        </h2>
      </div>

      <div role="radiogroup" aria-labelledby={qId} className="grid grid-cols-2 gap-3">
        {(['yes', 'no'] as const).map((c) => {
          const selected = answer.choice === c
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChoice(c)}
              className={cn(
                'h-14 rounded-lg border text-base font-semibold capitalize transition-all active:scale-[0.97]',
                selected
                  ? 'border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_rgba(225,29,72,0.7)]'
                  : 'bg-secondary text-blush hover:border-accent',
              )}
            >
              {c}
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${qId}-explain`} className="text-sm font-medium text-blush">
          Explain your answer <span className="text-muted-foreground">(required)</span>
        </label>
        <textarea
          id={`${qId}-explain`}
          value={answer.explanation}
          onChange={(e) => onExplanation(e.target.value)}
          rows={5}
          placeholder="A few honest words..."
          className="w-full resize-y rounded-lg border bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
        />
      </div>
    </>
  )
}
