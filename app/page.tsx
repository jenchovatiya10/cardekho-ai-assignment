'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useQuiz } from '@/hooks/use-quiz'
import { useRecommendations } from '@/hooks/use-recommendations'
import { Button, ProgressBar } from '@/components/ui'
import { cn } from '@/lib/utils'
import type { UserPrefs } from '@/types/prefs'

const BUDGET_MIN = 300000
const BUDGET_MAX = 6000000
const BUDGET_STEP = 50000

const USE_CASES: { value: UserPrefs['useCase']; label: string; desc: string }[] = [
  { value: 'city',    label: 'City commute',  desc: 'Daily office & local errands' },
  { value: 'highway', label: 'Highway trips', desc: 'Long drives & intercity travel' },
  { value: 'family',  label: 'Family car',    desc: 'Space, safety & comfort' },
  { value: 'offroad', label: 'Off-road',      desc: 'Rough terrain & adventure' },
]

const FUEL_TYPES: { value: UserPrefs['fuelType']; label: string }[] = [
  { value: 'any',      label: 'No preference' },
  { value: 'petrol',   label: 'Petrol' },
  { value: 'diesel',   label: 'Diesel' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid',   label: 'Hybrid' },
  { value: 'cng',      label: 'CNG' },
]

export default function QuizPage() {
  const router = useRouter()
  const quiz = useQuiz()
  const { recommend, isLoading, error } = useRecommendations()

  const handleSubmit = useCallback(() => {
    if (!quiz.prefs) return
    recommend(quiz.prefs, {
      onSuccess: (data) => {
        sessionStorage.setItem('recommendations', JSON.stringify(data))
        router.push('/results')
      },
    })
  }, [quiz.prefs, recommend, router])

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Find your perfect car
        </h1>
        <p className="mt-2 text-gray-500">3 questions. 5 matches. AI-powered reasons.</p>
      </div>

      <ProgressBar current={quiz.step} total={3} className="mb-8" />

      {quiz.step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              What&apos;s your budget?
            </h2>
            <p className="text-sm text-gray-500 mt-1">Slide to set your maximum budget</p>
          </div>
          <div className="space-y-3">
            <div className="text-center">
              <span className="text-3xl font-bold text-blue-600">
                ₹{(quiz.budgetMax / 100000).toFixed(1)}L
              </span>
            </div>
            <input
              type="range"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step={BUDGET_STEP}
              value={quiz.budgetMax}
              onChange={e => quiz.setBudget(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>₹3L</span>
              <span>₹60L</span>
            </div>
          </div>
          <Button onClick={quiz.nextStep} size="lg" className="w-full">
            Next →
          </Button>
        </div>
      )}

      {quiz.step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              How will you primarily use it?
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {USE_CASES.map(uc => (
              <button
                key={uc.value}
                onClick={() => quiz.setUseCase(uc.value)}
                className={cn(
                  'rounded-xl border-2 p-4 text-left transition-all',
                  quiz.useCase === uc.value
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950'
                    : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
                )}
              >
                <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{uc.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{uc.desc}</p>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={quiz.prevStep} size="lg" className="flex-1">
              ← Back
            </Button>
            <Button
              onClick={quiz.nextStep}
              disabled={!quiz.useCase}
              size="lg"
              className="flex-1"
            >
              Next →
            </Button>
          </div>
        </div>
      )}

      {quiz.step === 3 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Fuel type preference?
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {FUEL_TYPES.map(ft => (
              <button
                key={ft.value}
                onClick={() => quiz.setFuelType(ft.value)}
                className={cn(
                  'rounded-xl border-2 p-3 text-sm font-medium transition-all',
                  quiz.fuelType === ft.value
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300 dark:border-gray-700 dark:text-gray-300'
                )}
              >
                {ft.label}
              </button>
            ))}
          </div>
          {error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
          )}
          <div className="flex gap-3">
            <Button variant="ghost" onClick={quiz.prevStep} size="lg" className="flex-1">
              ← Back
            </Button>
            <Button
              onClick={handleSubmit}
              loading={isLoading}
              disabled={!quiz.prefs}
              size="lg"
              className="flex-1"
            >
              {isLoading ? 'Finding matches…' : 'Find my cars →'}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
