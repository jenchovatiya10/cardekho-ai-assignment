import { z } from 'zod'
import { ok, err } from '@/lib/api'
import { connectDB } from '@/lib/db'
import { Shortlist } from '@/models/Shortlist'
import cars from '@/data/cars.json'
import type { Car } from '@/types/car'

const addSchema = z.object({
  sessionId: z.string().uuid(),
  carId: z.string().min(1),
})

const deleteSchema = z.object({
  sessionId: z.string().uuid(),
  carId: z.string().min(1),
})

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const sessionId = searchParams.get('sessionId')
    if (!sessionId) return err('sessionId is required')

    await connectDB()
    const entries = await Shortlist.find({ sessionId }).lean()
    const carMap = new Map((cars as Car[]).map(c => [c.id, c]))
    const result = entries
      .map(e => carMap.get(e.carId))
      .filter((c): c is Car => c !== undefined)

    return ok({ cars: result })
  } catch (e) {
    console.error('[shortlist GET]', e)
    return err('Internal server error', 500)
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = addSchema.safeParse(body)
    if (!parsed.success) return err(parsed.error.message)

    await connectDB()
    await Shortlist.findOneAndUpdate(
      { sessionId: parsed.data.sessionId, carId: parsed.data.carId },
      { $setOnInsert: { addedAt: new Date() } },
      { upsert: true }
    )
    return ok({ added: true })
  } catch (e) {
    console.error('[shortlist POST]', e)
    return err('Internal server error', 500)
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json()
    const parsed = deleteSchema.safeParse(body)
    if (!parsed.success) return err(parsed.error.message)

    await connectDB()
    await Shortlist.deleteOne({
      sessionId: parsed.data.sessionId,
      carId: parsed.data.carId,
    })
    return ok({ removed: true })
  } catch (e) {
    console.error('[shortlist DELETE]', e)
    return err('Internal server error', 500)
  }
}
