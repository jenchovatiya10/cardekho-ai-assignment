import { memo } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  className?: string
  children: React.ReactNode
}

export const Card = memo(function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-gray-200 bg-white p-5 shadow-sm',
        'dark:border-gray-700 dark:bg-gray-900',
        className
      )}
    >
      {children}
    </div>
  )
})
