'use client'

import { useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useSession } from './use-session'
import type { Car } from '@/types/car'
import type { ApiResponse } from '@/types/api'

async function fetchShortlist(sessionId: string): Promise<Car[]> {
  const res = await fetch(`/api/shortlist?sessionId=${sessionId}`)
  const json: ApiResponse<{ cars: Car[] }> = await res.json()
  if (!json.success) throw new Error(json.error)
  return json.data.cars
}

async function addCar(sessionId: string, carId: string): Promise<void> {
  const res = await fetch('/api/shortlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, carId }),
  })
  const json: ApiResponse<unknown> = await res.json()
  if (!json.success) throw new Error(json.error)
}

async function removeCar(sessionId: string, carId: string): Promise<void> {
  const res = await fetch('/api/shortlist', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, carId }),
  })
  const json: ApiResponse<unknown> = await res.json()
  if (!json.success) throw new Error(json.error)
}

export function useShortlist() {
  const sessionId = useSession()
  const queryClient = useQueryClient()
  const queryKey = ['shortlist', sessionId]

  const { data: cars = [], isLoading } = useQuery({
    queryKey,
    queryFn: () => fetchShortlist(sessionId),
    enabled: !!sessionId,
    staleTime: 1000 * 60 * 5,
  })

  const addMutation = useMutation({
    mutationFn: (carId: string) => addCar(sessionId, carId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })

  const removeMutation = useMutation({
    mutationFn: (carId: string) => removeCar(sessionId, carId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })

  const isSaved = useCallback(
    (carId: string) => cars.some(c => c.id === carId),
    [cars]
  )

  return {
    cars,
    isLoading,
    count: cars.length,
    isSaved,
    add: addMutation.mutate,
    remove: removeMutation.mutate,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
  }
}
