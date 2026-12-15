import { type Answers, WRITTEN_QUESTIONS, YES_NO_QUESTIONS } from './questions'

const formatChoice = (c: 'yes' | 'no' | null) => (c === 'yes' ? 'Yes' : c === 'no' ? 'No' : '\u2014')

export function buildPlainText(answers: Answers): string {
  const lines: string[] = ['For Liya \u2014 Clarity answers', '']
  lines.push('PART 1: YES / NO QUESTIONS', '')
  YES_NO_QUESTIONS.forEach((q, i) => {
    const a = answers.yesNo[i]
    lines.push(`${i + 1}. ${q}`, `Answer: ${formatChoice(a.choice)}`, `Explanation: ${a.explanation.trim()}`, '')
  })
  lines.push('PART 2: IN YOUR OWN WORDS', '')
  WRITTEN_QUESTIONS.forEach((q, i) => {
    lines.push(`${String.fromCharCode(65 + i)}. ${q}`, answers.written[i].trim(), '')
  })
  lines.push('FINAL MESSAGE', answers.finalMessage.trim() || '(none)')
  return lines.join('\n')
}

export async function downloadPdf(answers: Answers) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()
  const margin = 48
  const width = pageW - margin * 2
  let y = margin

  const ensure = (h: number) => {
    if (y + h > pageH - margin) {
      doc.addPage()
      y = margin
    }
  }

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
      ensure(lineH)
      doc.text(line, margin, y + size)
      y += lineH
    }
    y += opts.gap ?? 0
  }

  const rule = () => {
    ensure(16)
    doc.setDrawColor(255, 194, 209)
    doc.setLineWidth(0.8)
    doc.line(margin, y + 6, pageW - margin, y + 6)
    y += 18
  }

  const rose: [number, number, number] = [225, 29, 72]
  const muted: [number, number, number] = [110, 96, 102]

  write('For Liya', { size: 24, bold: true, color: rose, gap: 2 })
  write('Clarity answers', { size: 12, color: muted, gap: 6 })
  rule()

  write('Part 1 \u2014 Yes / No questions', { size: 14, bold: true, color: rose, gap: 8 })
  YES_NO_QUESTIONS.forEach((q, i) => {
    const a = answers.yesNo[i]
    write(`${i + 1}. ${q}`, { bold: true, gap: 4 })
    write(`Answer: ${formatChoice(a.choice)}`, { color: rose, bold: true, gap: 2 })
    write(a.explanation.trim(), { gap: 12 })
  })
  rule()

  write('Part 2 \u2014 In your own words', { size: 14, bold: true, color: rose, gap: 8 })
  WRITTEN_QUESTIONS.forEach((q, i) => {
    write(`${String.fromCharCode(65 + i)}. ${q}`, { bold: true, gap: 4 })
    write(answers.written[i].trim(), { gap: 12 })
  })
  rule()

  write('Final message', { size: 14, bold: true, color: rose, gap: 6 })
  write(answers.finalMessage.trim() || '(none)')

  const filename = 'For-Liya-answers.pdf'
  try {
    doc.save(filename)
  } catch {
    const url = URL.createObjectURL(doc.output('blob'))
    window.open(url, '_blank')
  }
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
