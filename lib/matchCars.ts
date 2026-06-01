import type { Car } from '@/types/car'
import type { UserPrefs } from '@/types/prefs'

export interface ScoredCar extends Car {
  score: number
}

export function matchCars(cars: Car[], prefs: UserPrefs): ScoredCar[] {
  return cars
    .filter(car => car.priceMin <= prefs.budgetMax)
    .filter(car => prefs.fuelType === 'any' || car.fuelType === prefs.fuelType)
    .map(car => ({ ...car, score: scoreCard(car, prefs) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
}

function scoreCard(car: Car, prefs: UserPrefs): number {
  let score = 0

  if (prefs.useCase === 'city') {
    if (car.tags.includes('city')) score += 25
    if (car.mileage >= 18) score += 15
    if (car.segment === 'hatchback' || car.segment === 'sedan') score += 10
  }
  if (prefs.useCase === 'highway') {
    if (car.tags.includes('highway')) score += 25
    if (car.engineCC >= 1200 || car.engineCC === 0) score += 15
    if (car.transmission === 'automatic') score += 10
  }
  if (prefs.useCase === 'family') {
    if (car.seating >= 6) score += 30
    if (car.tags.includes('family')) score += 20
    if (car.safetyRating >= 4) score += 15
  }
  if (prefs.useCase === 'offroad') {
    if (car.tags.includes('offroad')) score += 35
    if (car.segment === 'suv') score += 20
    if (car.engineCC >= 1500) score += 10
  }

  score += car.safetyRating * 5
  const headroom = prefs.budgetMax - car.priceMin
  score += Math.min(Math.floor(headroom / 50000) * 2, 20)

  return score
}
