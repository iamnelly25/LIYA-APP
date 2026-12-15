'use client'

import { useState } from 'react'
import { Check, Copy, Download, FileText, Loader2, PencilLine } from 'lucide-react'
import { buildPlainText, copyToClipboard, downloadPdf } from '@/lib/export'
import { type Answers, FINAL_STEP, WRITTEN_QUESTIONS, YES_NO_COUNT, YES_NO_QUESTIONS } from '@/lib/questions'
import { cn } from '@/lib/utils'
import { TopBar } from './step-shell'

type Props = {
  answers: Answers
  onEdit: (step: number) => void
  onHome: () => void
  onBack: () => void
}

function EditButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Edit ${label}`}
      className="flex h-8 shrink-0 items-center gap-1 rounded-full border px-3 text-xs font-medium text-accent transition-colors hover:border-accent hover:text-foreground"
    >
      <PencilLine className="size-3.5" aria-hidden="true" />
      Edit
    </button>
  )
}

export function Summary({ answers, onEdit, onHome, onBack }: Props) {
  const [copied, setCopied] = useState(false)
  const [pdfBusy, setPdfBusy] = useState(false)
  const [pdfError, setPdfError] = useState(false)

  const handleCopy = async () => {
    const ok = await copyToClipboard(buildPlainText(answers))
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handlePdf = async () => {
    setPdfBusy(true)
    setPdfError(false)
    try {
      await downloadPdf(answers)
    } catch {
      setPdfError(true)
    } finally {
      setPdfBusy(false)
    }
  }

  return (
    <main className="flex min-h-dvh flex-col items-center px-4 py-5">
      <div className="flex w-full max-w-md flex-col gap-6 animate-in fade-in duration-500">
        <TopBar onBack={onBack} onHome={onHome} />

        <header className="flex flex-col gap-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">All done</p>
          <h1 className="font-serif text-3xl font-medium text-balance">
            Thank you, Liya <span aria-hidden="true">🧸</span>
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Review everything below. Tap Edit on anything you want to change.
          </p>
        </header>

        <div className="flex items-start gap-3 rounded-xl border border-accent/40 bg-primary/10 p-4">
          <FileText className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-blush">
            <strong className="font-semibold text-foreground">Next step:</strong> download your answers as a
            PDF, then send that PDF to me directly.
          </p>
        </div>

        <section aria-labelledby="part-1" className="flex flex-col gap-3">
          <h2 id="part-1" className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            Yes / No questions
          </h2>
          <ol className="flex flex-col gap-3">
            {YES_NO_QUESTIONS.map((q, i) => {
              const a = answers.yesNo[i]
              return (
                <li key={i} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium leading-relaxed text-foreground">
                      <span className="text-accent">{i + 1}.</span> {q}
                    </p>
                    <EditButton onClick={() => onEdit(i)} label={`question ${i + 1}`} />
                  </div>
                  <span
                    className={cn(
                      'w-fit rounded-full px-3 py-1 text-xs font-semibold',
                      a.choice === 'yes' ? 'bg-primary text-primary-foreground' : 'border border-accent text-blush',
                    )}
                  >
                    {a.choice === 'yes' ? 'Yes' : a.choice === 'no' ? 'No' : 'Not answered'}
                  </span>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {a.explanation.trim() || 'No explanation yet.'}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>

        <section aria-labelledby="part-2" className="flex flex-col gap-3">
          <h2 id="part-2" className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            In your own words
          </h2>
          <ol className="flex flex-col gap-3">
            {WRITTEN_QUESTIONS.map((q, i) => (
              <li key={i} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium leading-relaxed text-foreground">{q}</p>
                  <EditButton onClick={() => onEdit(YES_NO_COUNT + i)} label={`written answer ${i + 1}`} />
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                  {answers.written[i].trim() || 'Not answered yet.'}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="part-3" className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 id="part-3" className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Final message
            </h2>
            <EditButton onClick={() => onEdit(FINAL_STEP)} label="final message" />
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
            {answers.finalMessage.trim() || 'No final message.'}
          </p>
        </section>

        <div className="sticky bottom-0 -mx-4 flex flex-col gap-2 border-t bg-background/95 px-4 pt-4 pb-5 backdrop-blur">
          <button
            type="button"
            onClick={handlePdf}
            disabled={pdfBusy}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-70"
          >
            {pdfBusy ? (
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="size-5" aria-hidden="true" />
            )}
            Download PDF
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-medium text-blush transition-colors hover:border-accent hover:text-foreground"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy text'}</span>
          </button>
          {pdfError && (
            <p role="alert" className="text-center text-xs text-accent">
              {"Couldn't create the PDF. Try again, or use Copy text instead."}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
