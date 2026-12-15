'use client'

import { useState } from 'react'
import { describeStep, FINAL_STEP, isStepComplete, SUMMARY_STEP } from '@/lib/questions'
import { useLiyaState } from '@/lib/use-liya-state'
import { BridgeStep } from './bridge-step'
import { FinalMessageStep } from './final-message-step'
import { StepShell } from './step-shell'
import { Summary } from './summary'
import { Welcome } from './welcome'
import { WarmupStep } from './warmup-step'
import { WrittenStep } from './written-step'
import { YesNoStep } from './yes-no-step'

export function LiyaApp() {
  const state = useLiyaState()
  const { answers, step, setStep, setStarted, hydrated } = state
  const [view, setView] = useState<'home' | 'flow'>('home')
  const [editingFromSummary, setEditingFromSummary] = useState(false)

  const go = (next: number) => {
    setStep(next)
    window.scrollTo({ top: 0 })
  }

  const editFromSummary = (target: number) => {
    setEditingFromSummary(true)
    go(target)
  }

  const handleNext = () => {
    if (!isStepComplete(answers, step)) return
    if (editingFromSummary) {
      setEditingFromSummary(false)
      go(SUMMARY_STEP)
      return
    }
    go(Math.min(step + 1, SUMMARY_STEP))
  }

  const handleBack = () => {
    if (editingFromSummary) {
      setEditingFromSummary(false)
      go(SUMMARY_STEP)
      return
    }
    if (step === 0) {
      setView('home')
      return
    }
    go(step - 1)
  }

  const goHome = () => {
    setEditingFromSummary(false)
    setView('home')
    window.scrollTo({ top: 0 })
  }

  if (!hydrated) {
    return <main className="min-h-dvh bg-background" aria-busy="true" />
  }

  if (view === 'home') {
    return (
      <Welcome
        onContinue={() => {
          setStarted(true)
          setView('flow')
        }}
      />
    )
  }

  const current = describeStep(step)

  if (current.kind === 'summary') {
    return <Summary answers={answers} onEdit={editFromSummary} onHome={goHome} onBack={() => go(FINAL_STEP)} />
  }

  const nextLabel =
    current.kind === 'bridge' ? 'I understand, continue' : current.kind === 'final' ? 'Finish' : 'Next'

  return (
    <StepShell
      stepKey={step}
      onBack={handleBack}
      onHome={goHome}
      onNext={handleNext}
      canNext={isStepComplete(answers, step)}
      nextLabel={nextLabel}
    >
      {current.kind === 'warmup' && (
        <WarmupStep
          index={current.index}
          value={answers.warmup[current.index]}
          onChange={(v) => state.setWarmup(current.index, v)}
        />
      )}
      {current.kind === 'bridge' && <BridgeStep />}
      {current.kind === 'yesNo' && (
        <YesNoStep
          index={current.index}
          answer={answers.yesNo[current.index]}
          onChoice={(c) => state.setChoice(current.index, c)}
          onExplanation={(v) => state.setExplanation(current.index, v)}
        />
      )}
      {current.kind === 'written' && (
        <WrittenStep
          index={current.index}
          value={answers.written[current.index]}
          onChange={(v) => state.setWritten(current.index, v)}
        />
      )}
      {current.kind === 'final' && <FinalMessageStep value={answers.finalMessage} onChange={state.setFinalMessage} />}
    </StepShell>
  )
}
