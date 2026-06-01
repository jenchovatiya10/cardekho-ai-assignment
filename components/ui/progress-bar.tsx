import { memo } from 'react'
import { cn } from '@/lib/utils'

interface ProgressBarProps {
  current: number
  total: number
  className?: string
}

export const ProgressBar = memo(function ProgressBar({
  current,
  total,
  className,
}: ProgressBarProps) {
  const pct = Math.round((current / total) * 100)
  return (
    <div
      className={cn('h-1.5 w-full rounded-full bg-gray-200', className)}
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div
        className="h-full rounded-full bg-blue-600 transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
})
