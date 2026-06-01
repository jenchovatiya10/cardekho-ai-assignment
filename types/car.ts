export interface Car {
  id: string
  make: string
  model: string
  variant: string
  year: number
  priceMin: number
  priceMax: number
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid' | 'cng'
  transmission: 'manual' | 'automatic'
  segment: 'hatchback' | 'sedan' | 'compact-suv' | 'suv' | 'muv' | 'luxury'
  seating: number
  mileage: number
  engineCC: number
  safetyRating: number
  tags: string[]
  highlights: string[]
}
