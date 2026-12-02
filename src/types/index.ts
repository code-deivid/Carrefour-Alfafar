export type LocaleCode = 'es' | 'ca'

export type StoreCategory =
  'food' | 'fashion' | 'restaurants' | 'technology' | 'home' | 'health' | 'leisure' | 'services'

/** Franja horaria en formato "HH:mm", hora local de Europe/Madrid. */
export interface TimeRange {
  opens: string
  closes: string
}

/** Texto que cambia con el idioma. */
export type LocalizedText = Record<LocaleCode, string>

/** `openingHolidays`: los «festivos de apertura» que publica alguna ficha oficial. */
export type DayGroup = 'mondayToSaturday' | 'mondayToFriday' | 'saturday' | 'openingHolidays'

export interface StoreHours {
  days: DayGroup
  ranges: TimeRange[]
}

export type SocialNetwork = 'facebook' | 'instagram' | 'x' | 'tiktok' | 'youtube' | 'linkedin'

export interface SocialProfile {
  network: SocialNetwork
  url: string
}

export interface Store {
  /** Coincide con el slug de la ficha en el directorio oficial y con la ruta /tiendas/:id. */
  id: string
  name: string
  category: StoreCategory
  /** Solo horarios publicados en la ficha oficial del establecimiento. */
  hours?: StoreHours[]
  /** Horarios especiales publicados (rebajas, campañas…), tal como los da la ficha. */
  specialHours?: LocalizedText[]
  /** Nueve cifras, sin espacios, tal como figuran en la ficha. */
  phone?: string
  whatsapp?: string
  email?: string
  website?: string
  social?: SocialProfile[]
  /** Aclaración sobre los datos de contacto, cuando las fuentes no coinciden. */
  contactNote?: LocalizedText
}

/** Un párrafo, o una lista si es un array. */
export type DescriptionBlock = string | string[]

export type StoreDescription = Record<LocaleCode, DescriptionBlock[]>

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
export type MilestoneLayout = 'split' | 'opening' | 'quiet' | 'headline' | 'closing'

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
