import { type Answers, FINAL_QUESTION, WARMUP_QUESTIONS, WRITTEN_QUESTIONS, YES_NO_QUESTIONS } from './questions'

const formatChoice = (c: 'yes' | 'no' | null) => (c === 'yes' ? 'Yes' : c === 'no' ? 'No' : '')

type Entry = { question: string; choice?: string; answer: string }

function entries(answers: Answers): Entry[] {
  return [
    ...WARMUP_QUESTIONS.map((q, i) => ({ question: q, answer: answers.warmup[i].trim() })),
    ...YES_NO_QUESTIONS.map((q, i) => ({
      question: `Q${i + 1}: ${q}`,
      choice: formatChoice(answers.yesNo[i].choice),
      answer: answers.yesNo[i].explanation.trim(),
    })),
    ...WRITTEN_QUESTIONS.map((q, i) => ({ question: q, answer: answers.written[i].trim() })),
    { question: FINAL_QUESTION, answer: answers.finalMessage.trim() },
  ]
}

export function buildPlainText(answers: Answers): string {
  const lines: string[] = ['For Liya', '']
  for (const e of entries(answers)) {
    lines.push(e.question)
    if (e.choice) lines.push(e.choice)
    lines.push(e.answer, '')
  }
  return lines.join('\n').trimEnd()
}

export async function downloadPdf(answers: Answers) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 48
  const width = pageW - margin * 2
  let y = margin

  const write = (
    text: string,
    opts: { size?: number; bold?: boolean; color?: [number, number, number]; gap?: number } = {},
  ) => {
    const size = opts.size ?? 11
    doc.setFont('helvetica', opts.bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    doc.setTextColor(...(opts.color ?? [30, 30, 34]))
    const lineH = size * 1.45
    for (const line of doc.splitTextToSize(text, width) as string[]) {
      if (y + lineH > pageH - margin) {
        doc.addPage()
        y = margin
      }
      doc.text(line, margin, y + size)
      y += lineH
    }
    y += opts.gap ?? 0
  }

  const rose: [number, number, number] = [225, 29, 72]

  write('For Liya', { size: 24, bold: true, color: rose, gap: 14 })
  for (const e of entries(answers)) {
    write(e.question, { bold: true, gap: 4 })
    if (e.choice) write(e.choice, { bold: true, color: rose, gap: 2 })
    write(e.answer, { gap: 14 })
  }

  const blob = doc.output('blob')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'For-Liya.pdf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

export function printFallback() {
  window.print()
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}
