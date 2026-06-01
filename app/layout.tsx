import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import { Navbar } from '@/components/Navbar'
import { cn } from '@/lib/utils'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'CarDekho AI — Find Your Perfect Car',
  description:
    'Answer 3 questions. Get AI-matched car recommendations tailored to your budget and lifestyle.',
  openGraph: {
    title: 'CarDekho AI',
    description: 'Find your perfect car in under 60 seconds.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={cn(inter.className, 'bg-gray-50 dark:bg-gray-950')}>
        <Providers>
          <Navbar />
          <main className="max-w-4xl mx-auto px-4 py-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
