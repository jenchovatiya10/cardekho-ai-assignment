import type { Car } from './car'

export interface UserPrefs {
  budgetMax: number
  fuelType: Car['fuelType'] | 'any'
  useCase: 'city' | 'highway' | 'family' | 'offroad'
}
