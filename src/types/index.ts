export type LocaleCode = 'es' | 'ca'

export type StoreCategory =
  'food' | 'fashion' | 'restaurants' | 'technology' | 'home' | 'health' | 'leisure' | 'services'

/** Franja horaria en formato "HH:mm", hora local de Europe/Madrid. */
export interface TimeRange {
  opens: string
  closes: string
}

export type DayGroup = 'mondayToSaturday' | 'mondayToFriday' | 'saturday'

export interface StoreHours {
  days: DayGroup
  ranges: TimeRange[]
}

export interface Store {
  /** Coincide con el slug de la ficha en el directorio oficial. */
  id: string
  name: string
  category: StoreCategory
  /** Solo horarios publicados en la ficha oficial del establecimiento. */
  hours?: StoreHours[]
  website?: string
}

export type CenterAreaId = 'hypermarket' | 'gallery' | 'restaurants'

export interface AreaSchedule extends TimeRange {
  id: CenterAreaId
}

export type SpecialDayReason = 'sunday' | 'holiday' | 'reducedHours' | 'outOfCoverage'

export type HolidayScope = 'national' | 'regional' | 'local'

export type AreaStatus =
  | { kind: 'open'; closes: string }
  | { kind: 'closed'; opensToday: string | null }
  | { kind: 'special'; reason: SpecialDayReason }

export type ServiceGroupId = 'mobility' | 'errands' | 'family' | 'care'

export type MilestoneId =
  'opening' | 'carrefour' | 'fortyYears' | 'dana' | 'reopening' | 'energy' | 'fiftyYears'

/** Composición de cada capítulo de la historia. */
export type MilestoneLayout = 'split' | 'opening' | 'quiet' | 'headline' | 'title' | 'closing'

export interface Milestone {
  id: MilestoneId
  year: number
  sourceIds: string[]
}

export interface Source {
  id: string
  label: string
  url: string
}

export interface ImageAsset {
  src: string
  srcset: string
  width: number
  height: number
}
