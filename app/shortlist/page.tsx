'use client'

import Link from 'next/link'
import { useShortlist } from '@/hooks/use-shortlist'
import { CarCard } from '@/components/CarCard'
import { CarCardSkeleton, Button } from '@/components/ui'

export default function ShortlistPage() {
  const { cars, isLoading, isSaved, add, remove } = useShortlist()

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => <CarCardSkeleton key={i} />)}
      </div>
    )
  }

  if (cars.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <div className="text-5xl">🚗</div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Your shortlist is empty
        </h2>
        <p className="text-gray-500">Take the quiz to find cars and save your favourites.</p>
        <Link href="/"><Button size="lg">Find my perfect car →</Button></Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          My shortlist ({cars.length})
        </h1>
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">Find more cars</Link>
      </div>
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
    </div>
  )
}
