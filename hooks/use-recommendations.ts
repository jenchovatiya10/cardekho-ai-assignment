'use client'

import { useMutation } from '@tanstack/react-query'
import type { UserPrefs } from '@/types/prefs'
import type { CarWithReason } from '@/lib/claude'
import type { ApiResponse } from '@/types/api'

async function fetchRecommendations(prefs: UserPrefs): Promise<CarWithReason[]> {
  const res = await fetch('/api/recommend', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(prefs),
  })
  const json: ApiResponse<{ cars: CarWithReason[] }> = await res.json()
  if (!json.success) throw new Error(json.error)
  return json.data.cars
}

export function useRecommendations() {
  const { mutate, data, isPending, error, reset } = useMutation({
    mutationFn: fetchRecommendations,
  })

  return {
    recommend: mutate,
    cars: data ?? [],
    isLoading: isPending,
    error: error?.message ?? null,
    reset,
  }
}
