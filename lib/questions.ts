export const WARMUP_QUESTIONS = [
  'First\u2014how are you really doing, and how\u2019s life treating you lately?',
  'Has work and everything else been okay with you lately?',
] as const

export const BRIDGE_TEXT =
  'I\u2019m asking the next questions solely because I need clarity and real answers so that moving forward I know instead of guessing. I understand you explained yourself, and I hear that\u2014still, after a talk that felt kind of great, going quiet for two days made me feel a certain way. I didn\u2019t want to come across as too much, yet the silence felt like you were pulling back, and it left me in my own head\u2014almost answering myself that I don\u2019t really matter to you. You don\u2019t owe me anything, but I\u2019d really appreciate you taking time out of your day to answer these honestly so I\u2019m not stuck in that loop.'

export const YES_NO_QUESTIONS = [
  'After that conversation that felt pretty good, did going quiet for two days\u2014even with your explanation\u2014come from you pulling back emotionally, or is there another reason behind that silence?',
  'When we talk casually at work, is it strictly friendly coworker interaction with zero romantic interest?',
  'Do you find me like the kind of person you would date?',
  'Does your current partner treat you well?',
  'Since you\u2019re seeing someone, are you completely unavailable and closed off to anything more with me?',
  'Going forward, do you want us to keep communication strictly limited to work?',
  'Do you feel like any of your past messages, friendliness, or attention gave me mixed signals\u2014even unintentionally?',
  'If I step back and keep things light and respectful from here on out, is that completely good with you?',
  'Do you feel pressured or cornered by me asking you these questions?',
  'Do you feel like I\u2019ve come across as \u2018too much\u2019 or overbearing at any point?',
  'Is there anything unsaid between us that you think I need to hear so I can stop guessing?',
  'Does knowing I\u2019m asking this purely for clarity make it easier for you to stay relaxed around me at work?',
  'If we leave things clear and respectful after this, do you feel like we\u2019re on good terms?',
] as const

export const WRITTEN_QUESTIONS = [
  'What was going through your head during those two days after our good conversation\u2014was it purely life and being busy, or did something shift for you?',
  'How do you genuinely view me and the dynamic between us right now\u2014just honestly, in your own words?',
  'What kind of communication and boundaries between us would make you feel most comfortable moving forward?',
  'Is there anything you think I may have misread or overthought between us that you want to clear up once and for all?',
] as const

export const FINAL_QUESTION =
  'Before we wrap up, do you have any final comment or message for me\u2014anything at all you want to say in your own words?'

export const WARMUP_COUNT = WARMUP_QUESTIONS.length
export const YES_NO_COUNT = YES_NO_QUESTIONS.length
export const WRITTEN_COUNT = WRITTEN_QUESTIONS.length

export const BRIDGE_STEP = WARMUP_COUNT
export const YES_NO_START = BRIDGE_STEP + 1
export const WRITTEN_START = YES_NO_START + YES_NO_COUNT
export const FINAL_STEP = WRITTEN_START + WRITTEN_COUNT
export const SUMMARY_STEP = FINAL_STEP + 1

export type Choice = 'yes' | 'no' | null

export type YesNoAnswer = { choice: Choice; explanation: string }

export type Answers = {
  warmup: string[]
  yesNo: YesNoAnswer[]
  written: string[]
  finalMessage: string
}

export const emptyAnswers = (): Answers => ({
  warmup: WARMUP_QUESTIONS.map(() => ''),
  yesNo: YES_NO_QUESTIONS.map(() => ({ choice: null, explanation: '' })),
  written: WRITTEN_QUESTIONS.map(() => ''),
  finalMessage: '',
})

export type StepKind =
  | { kind: 'warmup'; index: number }
  | { kind: 'bridge' }
  | { kind: 'yesNo'; index: number }
  | { kind: 'written'; index: number }
  | { kind: 'final' }
  | { kind: 'summary' }

export function describeStep(step: number): StepKind {
  if (step < BRIDGE_STEP) return { kind: 'warmup', index: step }
  if (step === BRIDGE_STEP) return { kind: 'bridge' }
  if (step < WRITTEN_START) return { kind: 'yesNo', index: step - YES_NO_START }
  if (step < FINAL_STEP) return { kind: 'written', index: step - WRITTEN_START }
  if (step === FINAL_STEP) return { kind: 'final' }
  return { kind: 'summary' }
}

export function isStepComplete(answers: Answers, step: number): boolean {
  const s = describeStep(step)
  if (s.kind === 'warmup') return answers.warmup[s.index].trim().length > 0
  if (s.kind === 'yesNo') {
    const a = answers.yesNo[s.index]
    return a.choice !== null && a.explanation.trim().length > 0
  }
  if (s.kind === 'written') return answers.written[s.index].trim().length > 0
  return true
}
