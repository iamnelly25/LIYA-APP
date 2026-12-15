import { WARMUP_QUESTIONS } from '@/lib/questions'

type Props = { index: number; value: string; onChange: (v: string) => void }

export function WarmupStep({ index, value, onChange }: Props) {
  const id = `warmup-${index}`
  return (
    <>
      <span aria-hidden="true" className="text-2xl leading-none">
        🧸
      </span>
      <h2 className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
        <label htmlFor={id}>{WARMUP_QUESTIONS[index]}</label>
      </h2>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        required
        placeholder="Write here..."
        className="w-full resize-y rounded-lg border border-accent/50 bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-blush/50 focus:border-accent focus:outline-none"
      />
    </>
  )
}
