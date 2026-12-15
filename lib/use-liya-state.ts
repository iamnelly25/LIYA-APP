'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  type Answers,
  type Choice,
  emptyAnswers,
  SUMMARY_STEP,
  WARMUP_COUNT,
  WRITTEN_COUNT,
  YES_NO_COUNT,
} from './questions'

const STORAGE_KEY = 'for-liya:v2'

type Persisted = { answers: Answers; step: number; started: boolean }

function isValid(data: unknown): data is Persisted {
  if (!data || typeof data !== 'object') return false
  const d = data as Persisted
  return (
    Array.isArray(d.answers?.warmup) &&
    d.answers.warmup.length === WARMUP_COUNT &&
    Array.isArray(d.answers?.yesNo) &&
    d.answers.yesNo.length === YES_NO_COUNT &&
    Array.isArray(d.answers?.written) &&
    d.answers.written.length === WRITTEN_COUNT &&
    typeof d.answers.finalMessage === 'string' &&
    typeof d.step === 'number'
  )
}

export function useLiyaState() {
  const [answers, setAnswers] = useState<Answers>(emptyAnswers)
  const [step, setStep] = useState(0)
  const [started, setStarted] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (isValid(parsed)) {
          setAnswers(parsed.answers)
          setStep(Math.min(Math.max(0, parsed.step), SUMMARY_STEP))
          setStarted(Boolean(parsed.started))
        }
      }
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step, started }))
    } catch {}
  }, [answers, step, started, hydrated])

  const setWarmup = useCallback((index: number, value: string) => {
    setAnswers((prev) => ({ ...prev, warmup: prev.warmup.map((w, i) => (i === index ? value : w)) }))
  }, [])

  const setChoice = useCallback((index: number, choice: Choice) => {
    setAnswers((prev) => ({
      ...prev,
      yesNo: prev.yesNo.map((a, i) => (i === index ? { ...a, choice } : a)),
    }))
  }, [])

  const setExplanation = useCallback((index: number, explanation: string) => {
    setAnswers((prev) => ({
      ...prev,
      yesNo: prev.yesNo.map((a, i) => (i === index ? { ...a, explanation } : a)),
    }))
  }, [])

  const setWritten = useCallback((index: number, value: string) => {
    setAnswers((prev) => ({ ...prev, written: prev.written.map((w, i) => (i === index ? value : w)) }))
  }, [])

  const setFinalMessage = useCallback((finalMessage: string) => {
    setAnswers((prev) => ({ ...prev, finalMessage }))
  }, [])

  return {
    answers,
    step,
    setStep,
    started,
    setStarted,
    hydrated,
    setWarmup,
    setChoice,
    setExplanation,
    setWritten,
    setFinalMessage,
  }
}
