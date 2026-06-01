import Link from 'next/link'
import { Button } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="text-center py-20 space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Page not found</h2>
      <Link href="/"><Button variant="secondary">← Go home</Button></Link>
    </div>
  )
}
