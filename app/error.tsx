'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <div className="text-center py-20 space-y-4">
      <p className="text-gray-500">Something went wrong. Please try again.</p>
      <Button onClick={reset} variant="secondary">Try again</Button>
    </div>
  )
}
