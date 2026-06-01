import { memo } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary:   'bg-blue-600 text-white hover:bg-blue-700 active:scale-95',
  secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 active:scale-95',
  ghost:     'bg-transparent text-gray-600 hover:bg-gray-100 active:scale-95',
  danger:    'bg-red-500 text-white hover:bg-red-600 active:scale-95',
} as const

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
} as const

type Variant = keyof typeof variants
type Size = keyof typeof sizes

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

export const Button = memo(function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      )}
      {children}
    </button>
  )
})
