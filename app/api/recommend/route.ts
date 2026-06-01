import { z } from 'zod'
import { ok, err } from '@/lib/api'
import { matchCars } from '@/lib/matchCars'
import { explainMatches } from '@/lib/claude'
import cars from '@/data/cars.json'
import type { Car } from '@/types/car'

const schema = z.object({
  budgetMax: z.number().min(100000).max(10000000),
  fuelType: z.enum(['petrol', 'diesel', 'electric', 'hybrid', 'cng', 'any']),
  useCase: z.enum(['city', 'highway', 'family', 'offroad']),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) return err(parsed.error.message)

    const matched = matchCars(cars as Car[], parsed.data)
    if (matched.length === 0) {
      const response = ok({ cars: [], message: 'No cars match your criteria.' })
      response.headers.set('Cache-Control', 'no-store')
      return response
    }

    const withReasons = await explainMatches(matched, parsed.data)
    const response = ok({ cars: withReasons })
    response.headers.set('Cache-Control', 'no-store')
    return response
  } catch (e) {
    console.error('[recommend]', e)
    return err('Internal server error', 500)
  }
}
