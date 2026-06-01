'use client'

import Link from 'next/link'
import { useShortlist } from '@/hooks/use-shortlist'

export function Navbar() {
  const { count } = useShortlist()

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur dark:bg-gray-950/90 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 transition-colors">
          CarDekho AI
        </Link>
        <Link href="/shortlist" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
          My Shortlist
          {count > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white font-medium">
              {count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}
