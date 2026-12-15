'use client'

import { useState } from 'react'
import { describeStep, FINAL_STEP, isStepComplete, SUMMARY_STEP } from '@/lib/questions'
import { useLiyaState } from '@/lib/use-liya-state'
import { EditPanel } from './edit-panel'
import { FinalMessageStep } from './final-message-step'
import { StepShell } from './step-shell'
import { Summary } from './summary'
import { Welcome } from './welcome'
import { WrittenStep } from './written-step'
import { YesNoStep } from './yes-no-step'

export function LiyaApp() {
  const state = useLiyaState()
  const { answers, step, setStep, started, setStarted, hydrated } = state
  const [view, setView] = useState<'home' | 'flow'>('home')
  const [returnTo, setReturnTo] = useState<number | null>(null)
  const [editOpen, setEditOpen] = useState(false)

  const go = (next: number) => {
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const jumpTo = (target: number) => {
    if (target !== step) setReturnTo((prev) => prev ?? step)
    setEditOpen(false)
    setView('flow')
    go(target)
  }

  const handleNext = () => {
    if (!isStepComplete(answers, step)) return
    if (returnTo !== null && returnTo !== step) {
      const target = returnTo
      setReturnTo(null)
      go(target)
      return
    }
    setReturnTo(null)
    go(Math.min(step + 1, SUMMARY_STEP))
  }

  const handleBack = () => {
    if (step === 0) {
      setView('home')
      return
    }
    go(step - 1)
  }

  const goHome = () => {
    setEditOpen(false)
    setView('home')
  }

  if (!hydrated) {
    return <main className="min-h-dvh bg-background" aria-busy="true" />
  }

  if (view === 'home') {
    return (
      <Welcome
        hasProgress={started}
        onStart={() => {
          setStarted(true)
          setView('flow')
        }}
        onRestart={() => {
          state.reset()
          setReturnTo(null)
          setStarted(true)
          setView('flow')
        }}
      />
    )
  }

  const current = describeStep(step)
  const returning = returnTo !== null && returnTo !== step
  const returnLabel = returnTo === SUMMARY_STEP ? 'Save & back to summary' : 'Save & return'

  return (
    <>
      {current.kind === 'summary' ? (
        <Summary
          answers={answers}
          onEdit={jumpTo}
          onHome={goHome}
          onBack={() => go(FINAL_STEP)}
        />
      ) : (
        <StepShell
          step={step}
          onBack={handleBack}
          onHome={goHome}
          onEdit={() => setEditOpen(true)}
          onNext={handleNext}
          canNext={isStepComplete(answers, step)}
          nextLabel={returning ? returnLabel : step === FINAL_STEP ? 'Review my answers' : 'Next'}
        >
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
          {current.kind === 'final' && (
            <FinalMessageStep value={answers.finalMessage} onChange={state.setFinalMessage} />
          )}
        </StepShell>
      )}
      <EditPanel
        open={editOpen}
        onClose={() => setEditOpen(false)}
        answers={answers}
        currentStep={step}
        onJump={jumpTo}
      />
    </>
  )
}
