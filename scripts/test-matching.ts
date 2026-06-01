import carsData from '../data/cars.json'
import { matchCars } from '../lib/matchCars'
import type { Car } from '../types/car'
import type { UserPrefs } from '../types/prefs'

const cars = carsData as Car[]

const testCases: { label: string; prefs: UserPrefs }[] = [
  {
    label: 'City budget buyer',
    prefs: { budgetMax: 800000, fuelType: 'petrol', useCase: 'city' },
  },
  {
    label: 'Family SUV buyer',
    prefs: { budgetMax: 2500000, fuelType: 'any', useCase: 'family' },
  },
  {
    label: 'EV highway buyer',
    prefs: { budgetMax: 3500000, fuelType: 'electric', useCase: 'highway' },
  },
]

for (const tc of testCases) {
  const results = matchCars(cars, tc.prefs)
  console.log(`\n--- ${tc.label} ---`)
  if (results.length === 0) {
    console.error('FAIL: no results returned')
    process.exit(1)
  }
  results.forEach((c, i) =>
    console.log(`  ${i + 1}. ${c.make} ${c.model} — score: ${c.score} — ₹${(c.priceMin / 100000).toFixed(1)}L`)
  )
}

console.log('\nAll matching tests passed.')
