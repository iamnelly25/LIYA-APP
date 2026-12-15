type Props = { value: string; onChange: (v: string) => void }

export function FinalMessageStep({ value, onChange }: Props) {
  return (
    <>
      <h2 className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
        <label htmlFor="final-message">Final message</label>
      </h2>
      <textarea
        id="final-message"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={8}
        placeholder="Any final thoughts, context, or anything else you want to add..."
        className="w-full resize-y rounded-lg border bg-background p-4 text-base leading-relaxed text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none"
      />
    </>
  )
}
