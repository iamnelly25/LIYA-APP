import { WRITTEN_QUESTIONS } from '@/lib/questions'

type Props = { index: number; value: string; onChange: (v: string) => void }

export function WrittenStep({ index, value, onChange }: Props) {
  const id = `written-${index}`
  return (
    <>
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">In your own words</p>
        <h2 className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
          <label htmlFor={id}>{WRITTEN_QUESTIONS[index]}</label>
        </h2>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={8}
        required
        placeholder="Write freely here..."
        className="w-full resize-y rounded-lg border border-accent/50 bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-blush/50 focus:border-accent focus:outline-none"
      />
    </>
  )
}
