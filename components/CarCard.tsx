import { memo, useCallback } from 'react'
import { Card, Badge, StarRating, Button } from '@/components/ui'
import type { Car } from '@/types/car'

interface CarCardProps {
  car: Car & { reason?: string }
  isSaved: boolean
  onSave: (carId: string) => void
  onRemove: (carId: string) => void
  isLoading?: boolean
}

export const CarCard = memo(function CarCard({
  car,
  isSaved,
  onSave,
  onRemove,
  isLoading = false,
}: CarCardProps) {
  const handleToggle = useCallback(() => {
    if (isSaved) onRemove(car.id)
    else onSave(car.id)
  }, [isSaved, onSave, onRemove, car.id])

  return (
    <Card className="flex min-h-[420px] flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-gray-500">{car.variant}</p>
        </div>
        <Badge
          label={car.fuelType.charAt(0).toUpperCase() + car.fuelType.slice(1)}
          variant={car.fuelType}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
        <span className="font-medium text-gray-900">
          ₹{(car.priceMin / 100000).toFixed(1)}L – ₹{(car.priceMax / 100000).toFixed(1)}L
        </span>
        <span>·</span>
        <span>{car.mileage} {car.fuelType === 'electric' ? 'km/charge' : 'kmpl'}</span>
        <span>·</span>
        <span>{car.seating} seats</span>
        <span>·</span>
        <StarRating rating={car.safetyRating} />
      </div>

      {'reason' in car && car.reason && (
        <p className="text-sm text-blue-700 bg-blue-50 rounded-lg px-3 py-2 dark:bg-blue-950 dark:text-blue-300">
          {car.reason}
        </p>
      )}

      <ul className="space-y-1">
        {car.highlights.map((h, i) => (
          <li key={i} className="text-xs text-gray-500 flex gap-1.5">
            <span className="text-green-500 flex-shrink-0">✓</span>
            {h}
          </li>
        ))}
      </ul>

      <Button
        variant={isSaved ? 'secondary' : 'primary'}
        size="md"
        loading={isLoading}
        onClick={handleToggle}
        className="w-full mt-auto"
      >
        {isSaved ? 'Saved to shortlist ✓' : 'Save to shortlist'}
      </Button>
    </Card>
  )
})
