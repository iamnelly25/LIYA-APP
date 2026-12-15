export const YES_NO_QUESTIONS = [
  'Did you feel like our conversations at work felt natural and easy before things seemed to shift?',
  'Did those two days after our good conversation feel noticeably different to you than how we usually talk?',
  'Was the quieter stretch mostly because of real-life busyness, stress, or workload rather than anything between us?',
  "Have you ever felt pressure from me to reply faster or match my energy when you're busy?",
  "Do you feel like I've given you mixed signals about where my head is at?",
  'Have I ever made you feel uncomfortable, cornered, or put on the spot as a coworker?',
  'Do you feel like our work dynamic has become awkward because of anything I said or did?',
  'Have I overstepped any personal or workplace boundaries with you?',
  "Do you feel like I've been reading too much into normal, friendly interactions?",
  'Is there a gap between how friendly we are in person and how distant things can feel over messages?',
  "Do you feel like we're on the same page about keeping things respectful and drama-free at work?",
  'Have you held back from saying something honest just to keep the peace or avoid making things weird?',
  'Do you feel like my tone or messages have ever come across too intense or heavy?',
  'Is there anything specific from a past chat or interaction that still feels unresolved to you?',
  'Do you feel comfortable telling me directly if you need space or a slower pace?',
  'Do you see us being able to have calm, straightforward communication going forward?',
  'Do you feel like answering these questions helps clear up potential misunderstandings between us?',
] as const

export const WRITTEN_QUESTIONS = [
  'What was going through your head during those two days after our good conversation\u2014was it purely life and being busy, or did something shift for you?',
  'How do you genuinely view me and the dynamic between us right now\u2014just honestly, in your own words?',
  'What kind of communication and boundaries between us would make you feel most comfortable moving forward?',
  'Is there anything you think I may have misread or overthought between us that you want to clear up once and for all?',
] as const

export const YES_NO_COUNT = YES_NO_QUESTIONS.length
export const WRITTEN_COUNT = WRITTEN_QUESTIONS.length
export const FINAL_STEP = YES_NO_COUNT + WRITTEN_COUNT
export const SUMMARY_STEP = FINAL_STEP + 1
export const TOTAL_STEPS = FINAL_STEP + 1

export type Choice = 'yes' | 'no' | null

export type YesNoAnswer = { choice: Choice; explanation: string }

export type Answers = {
  yesNo: YesNoAnswer[]
  written: string[]
  finalMessage: string
}

export const emptyAnswers = (): Answers => ({
  yesNo: YES_NO_QUESTIONS.map(() => ({ choice: null, explanation: '' })),
  written: WRITTEN_QUESTIONS.map(() => ''),
  finalMessage: '',
})

export type StepKind =
  | { kind: 'yesNo'; index: number }
  | { kind: 'written'; index: number }
  | { kind: 'final' }
  | { kind: 'summary' }

export function describeStep(step: number): StepKind {
  if (step < YES_NO_COUNT) return { kind: 'yesNo', index: step }
  if (step < FINAL_STEP) return { kind: 'written', index: step - YES_NO_COUNT }
  if (step === FINAL_STEP) return { kind: 'final' }
  return { kind: 'summary' }
}

export function isStepComplete(answers: Answers, step: number): boolean {
  const s = describeStep(step)
  if (s.kind === 'yesNo') {
    const a = answers.yesNo[s.index]
    return a.choice !== null && a.explanation.trim().length > 0
  }
  if (s.kind === 'written') return answers.written[s.index].trim().length > 0
  return true
}

export function stepLabel(step: number): string {
  const s = describeStep(step)
  if (s.kind === 'yesNo') return YES_NO_QUESTIONS[s.index]
  if (s.kind === 'written') return WRITTEN_QUESTIONS[s.index]
  if (s.kind === 'final') return 'Final message'
  return 'Summary'
}
