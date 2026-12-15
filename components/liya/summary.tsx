'use client'

import { useState } from 'react'
import { Check, Copy, Download, Loader2, PencilLine } from 'lucide-react'
import { buildPlainText, copyToClipboard, downloadPdf, printFallback } from '@/lib/export'
import {
  type Answers,
  FINAL_QUESTION,
  FINAL_STEP,
  WARMUP_QUESTIONS,
  WRITTEN_QUESTIONS,
  WRITTEN_START,
  YES_NO_QUESTIONS,
  YES_NO_START,
} from '@/lib/questions'
import { cn } from '@/lib/utils'
import { TopBar } from './step-shell'

type Props = {
  answers: Answers
  onEdit: (step: number) => void
  onHome: () => void
  onBack: () => void
}

function Item({
  question,
  onEdit,
  children,
}: {
  question: string
  onEdit: () => void
  children: React.ReactNode
}) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-accent bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium leading-relaxed text-foreground">{question}</p>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit answer to: ${question}`}
          className="flex h-8 shrink-0 items-center gap-1 rounded-full border border-accent/50 px-3 text-xs font-medium text-accent transition-colors hover:border-accent hover:text-foreground"
        >
          <PencilLine className="size-3.5" aria-hidden="true" />
          Edit
        </button>
      </div>
      {children}
    </li>
  )
}

function AnswerText({ text }: { text: string }) {
  return <p className="whitespace-pre-wrap text-sm leading-relaxed text-blush">{text.trim()}</p>
}

export function Summary({ answers, onEdit, onHome, onBack }: Props) {
  const [copied, setCopied] = useState(false)
  const [pdfBusy, setPdfBusy] = useState(false)

  const handleCopy = async () => {
    const ok = await copyToClipboard(buildPlainText(answers))
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handlePdf = async () => {
    setPdfBusy(true)
    try {
      await downloadPdf(answers)
    } catch {
      printFallback()
    } finally {
      setPdfBusy(false)
    }
  }

  return (
    <main className="flex min-h-dvh flex-col items-center px-4 py-5">
      <div className="flex w-full max-w-md flex-col gap-6 animate-in fade-in duration-500">
        <div className="print:hidden">
          <TopBar onBack={onBack} onHome={onHome} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-serif text-2xl font-medium leading-snug text-balance text-foreground">
            Thank you for taking the time to answer this, Liya. I don&apos;t hold anything against you at all, and
            I genuinely wish you well.
          </p>
          <p className="rounded-xl border border-accent bg-card p-4 text-sm leading-relaxed text-blush">
            Please download your answers as a PDF and send it to me.
          </p>
        </div>

        <ol className="flex flex-col gap-3">
          {WARMUP_QUESTIONS.map((q, i) => (
            <Item key={`w-${i}`} question={q} onEdit={() => onEdit(i)}>
              <AnswerText text={answers.warmup[i]} />
            </Item>
          ))}
          {YES_NO_QUESTIONS.map((q, i) => {
            const a = answers.yesNo[i]
            return (
              <Item key={`q-${i}`} question={`Q${i + 1}: ${q}`} onEdit={() => onEdit(YES_NO_START + i)}>
                {a.choice && (
                  <span
                    className={cn(
                      'w-fit rounded-full px-3 py-1 text-xs font-semibold',
                      a.choice === 'yes' ? 'bg-primary text-primary-foreground' : 'border border-accent text-blush',
                    )}
                  >
                    {a.choice === 'yes' ? 'Yes' : 'No'}
                  </span>
                )}
                <AnswerText text={a.explanation} />
              </Item>
            )
          })}
          {WRITTEN_QUESTIONS.map((q, i) => (
            <Item key={`r-${i}`} question={q} onEdit={() => onEdit(WRITTEN_START + i)}>
              <AnswerText text={answers.written[i]} />
            </Item>
          ))}
          <Item question={FINAL_QUESTION} onEdit={() => onEdit(FINAL_STEP)}>
            <AnswerText text={answers.finalMessage} />
          </Item>
        </ol>

        <div className="sticky bottom-0 -mx-4 flex flex-col gap-2 border-t border-accent/30 bg-background/95 px-4 pt-4 pb-5 backdrop-blur print:hidden">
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
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-accent text-sm font-medium text-blush transition-colors hover:text-foreground"
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy text'}</span>
          </button>
        </div>
      </div>
    </main>
  )
}
