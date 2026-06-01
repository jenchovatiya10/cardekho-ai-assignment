'use client'

import { Suspense, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useShortlist } from '@/hooks/use-shortlist'
import { CarCardSkeleton, Button } from '@/components/ui'
import type { CarWithReason } from '@/lib/claude'

const CarCard = dynamic(
  () => import('@/components/CarCard').then(m => m.CarCard),
  { loading: () => <CarCardSkeleton />, ssr: false }
)

export default function ResultsPage() {
  const [cars, setCars] = useState<CarWithReason[]>([])
  const [loaded, setLoaded] = useState(false)
  const { isSaved, add, remove } = useShortlist()

  useEffect(() => {
    const raw = sessionStorage.getItem('recommendations')
    if (raw) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only sessionStorage read after mount
        setCars(JSON.parse(raw))
      } catch { /* ignore */ }
    }
    setLoaded(true)
  }, [])

  if (!loaded) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }, (_, i) => <CarCardSkeleton key={i} />)}
      </div>
    )
  }

  if (cars.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-gray-500">No results found. Try adjusting your preferences.</p>
        <Link href="/"><Button variant="secondary">← Start over</Button></Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Your top {cars.length} matches
        </h1>
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">← Start over</Link>
      </div>
      <Suspense
        fallback={
          <div className="space-y-4">
            {Array.from({ length: 5 }, (_, i) => <CarCardSkeleton key={i} />)}
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {cars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isSaved={isSaved(car.id)}
              onSave={add}
              onRemove={remove}
            />
          ))}
        </div>
      </Suspense>
    </div>
  )
}
