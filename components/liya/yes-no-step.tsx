import { type Choice, type YesNoAnswer, YES_NO_QUESTIONS } from '@/lib/questions'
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
      <h2 id={qId} className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
        {YES_NO_QUESTIONS[index]}
      </h2>

      <div className="flex flex-col gap-3">
        <p id={`${qId}-prompt`} className="text-sm font-medium text-blush">
          Yes or no, and please explain:
        </p>
        <div role="radiogroup" aria-labelledby={`${qId} ${qId}-prompt`} className="grid grid-cols-2 gap-3">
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
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-accent/50 bg-background text-blush hover:border-accent',
                )}
              >
                {c}
              </button>
            )
          })}
        </div>
        <textarea
          id={`${qId}-explain`}
          aria-labelledby={`${qId}-prompt`}
          value={answer.explanation}
          onChange={(e) => onExplanation(e.target.value)}
          rows={5}
          required
          placeholder="Please explain..."
          className="w-full resize-y rounded-lg border border-accent/50 bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-blush/50 focus:border-accent focus:outline-none"
        />
      </div>
    </>
  )
}
