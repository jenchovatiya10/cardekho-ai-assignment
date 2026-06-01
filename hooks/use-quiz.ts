'use client'

import { useState, useCallback } from 'react'
import type { UserPrefs } from '@/types/prefs'

export type QuizStep = 1 | 2 | 3

interface QuizState {
  step: QuizStep
  budgetMax: number
  fuelType: UserPrefs['fuelType']
  useCase: UserPrefs['useCase'] | null
}

const INITIAL_STATE: QuizState = {
  step: 1,
  budgetMax: 1500000,
  fuelType: 'any',
  useCase: null,
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>(INITIAL_STATE)

  const setBudget = useCallback((budgetMax: number) => {
    setState(s => ({ ...s, budgetMax }))
  }, [])

  const setFuelType = useCallback((fuelType: UserPrefs['fuelType']) => {
    setState(s => ({ ...s, fuelType }))
  }, [])

  const setUseCase = useCallback((useCase: UserPrefs['useCase']) => {
    setState(s => ({ ...s, useCase }))
  }, [])

  const nextStep = useCallback(() => {
    setState(s => ({ ...s, step: Math.min(s.step + 1, 3) as QuizStep }))
  }, [])

  const prevStep = useCallback(() => {
    setState(s => ({ ...s, step: Math.max(s.step - 1, 1) as QuizStep }))
  }, [])

  const reset = useCallback(() => setState(INITIAL_STATE), [])

  const isComplete = state.step === 3 && state.useCase !== null

  const prefs: UserPrefs | null = isComplete
    ? { budgetMax: state.budgetMax, fuelType: state.fuelType, useCase: state.useCase! }
    : null

  return { ...state, setBudget, setFuelType, setUseCase, nextStep, prevStep, reset, isComplete, prefs }
}
