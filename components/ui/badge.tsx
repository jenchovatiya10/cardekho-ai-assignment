import { memo } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  petrol:   'bg-orange-100 text-orange-800',
  diesel:   'bg-gray-100 text-gray-800',
  electric: 'bg-green-100 text-green-800',
  hybrid:   'bg-teal-100 text-teal-800',
  cng:      'bg-blue-100 text-blue-800',
  default:  'bg-gray-100 text-gray-700',
} as const

type BadgeVariant = keyof typeof variants

interface BadgeProps {
  label: string
  variant?: BadgeVariant
  className?: string
}

export const Badge = memo(function Badge({ label, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {label}
    </span>
  )
})
