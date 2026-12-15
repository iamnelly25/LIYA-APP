import { FINAL_QUESTION } from '@/lib/questions'

type Props = { value: string; onChange: (v: string) => void }

export function FinalMessageStep({ value, onChange }: Props) {
  return (
    <>
      <h2 className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
        <label htmlFor="final-message">{FINAL_QUESTION}</label>
      </h2>
      <textarea
        id="final-message"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={8}
        placeholder="Write your final message here..."
        className="w-full resize-y rounded-lg border border-accent/50 bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-blush/50 focus:border-accent focus:outline-none"
      />
    </>
  )
}
