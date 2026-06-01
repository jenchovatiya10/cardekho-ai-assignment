import Anthropic from '@anthropic-ai/sdk'
import { env } from './env'
import type { ScoredCar } from './matchCars'
import type { UserPrefs } from '@/types/prefs'

const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY })

export interface CarWithReason extends ScoredCar {
  reason: string
}

export async function explainMatches(
  cars: ScoredCar[],
  prefs: UserPrefs
): Promise<CarWithReason[]> {
  const carList = cars
    .map(
      (c, i) =>
        `${i + 1}. ${c.make} ${c.model} ${c.variant} — ₹${(c.priceMin / 100000).toFixed(1)}L, ` +
        `${c.fuelType}, ${c.seating} seats, ${c.mileage} kmpl`
    )
    .join('\n')

  const prompt = `A car buyer needs:
- Budget: up to ₹${(prefs.budgetMax / 100000).toFixed(1)} lakh
- Primary use: ${prefs.useCase}
- Fuel: ${prefs.fuelType}

Top matched cars:
${carList}

Write ONE sentence (max 15 words) for each car explaining why it fits this buyer.
Be specific — mention the feature that matches their exact use case.

Reply with ONLY this JSON array, no markdown:
[{"index": 1, "reason": "..."}, {"index": 2, "reason": "..."}, ...]`

  try {
    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    })

    const first = message.content[0]
    const raw = first?.type === 'text' ? first.text : '[]'
    const parsed: { index: number; reason: string }[] = JSON.parse(raw)

    return cars.map((car, i) => ({
      ...car,
      reason:
        parsed.find(p => p.index === i + 1)?.reason ??
        'Strong match for your requirements.',
    }))
  } catch {
    return cars.map(car => ({
      ...car,
      reason: 'Great match based on your preferences.',
    }))
  }
}
