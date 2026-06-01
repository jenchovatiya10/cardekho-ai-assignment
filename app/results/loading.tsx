import { CarCardSkeleton } from '@/components/ui'

export default function Loading() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }, (_, i) => <CarCardSkeleton key={i} />)}
    </div>
  )
}
