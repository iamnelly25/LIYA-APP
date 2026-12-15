type Props = { value: string; onChange: (v: string) => void }

export function FinalMessageStep({ value, onChange }: Props) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Final message</p>
        <h2 className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
          <label htmlFor="final-message">Anything else you&apos;d like to say?</label>
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Optional. This is your space for anything the questions didn&apos;t cover.
        </p>
      </div>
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
