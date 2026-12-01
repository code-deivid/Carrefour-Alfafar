import type { AreaSchedule, HolidayScope, SpecialDayReason } from '@/types'

/** Última comprobación de los horarios contra las fuentes oficiales. */
export const SCHEDULES_VERIFIED_ON = '2026-12-01'

/**
 * Horario habitual de lunes a sábado.
 *
 * La web del centro publica «todos los días», pero la ficha oficial del hipermercado
 * y las de las tiendas dicen «de lunes a sábado» y «algunos festivos». Por eso los
 * domingos y festivos nunca se dan por abiertos: se muestran como horario especial.
 */
export const areaSchedules: AreaSchedule[] = [
  { id: 'hypermarket', opens: '09:00', closes: '22:00' },
  { id: 'gallery', opens: '10:00', closes: '22:00' },
  { id: 'restaurants', opens: '09:00', closes: '22:00' },
]

export interface SpecialDay {
  /** Fecha ISO (AAAA-MM-DD) en Europe/Madrid. */
  date: string
  /** Clave de `schedule.specialDays` en los archivos de traducción. */
  nameKey: string
  reason: Extract<SpecialDayReason, 'holiday' | 'reducedHours'>
  /** Solo en festivos laborales. Un festivo laboral puede tener apertura comercial autorizada. */
  scope?: HolidayScope
}

const holiday = (date: string, nameKey: string, scope: HolidayScope): SpecialDay => ({
  date,
  nameKey,
  reason: 'holiday',
  scope,
})

/** Víspera sin horario publicado: es una precaución propia, no un festivo. */
const eve = (date: string, nameKey: string): SpecialDay => ({
  date,
  nameKey,
  reason: 'reducedHours',
})

/**
 * Días en los que el horario habitual puede no aplicarse, en orden cronológico.
 * 2027: BOE-A-2026-21254 (nacionales y autonómicos) y fiestas locales de Alfafar.
 */
export const specialDays: SpecialDay[] = [
  holiday('2026-12-08', 'immaculate', 'national'),
  eve('2026-12-24', 'christmasEve'),
  holiday('2026-12-25', 'christmas', 'national'),
  eve('2026-12-31', 'newYearsEve'),
  holiday('2027-01-01', 'newYear', 'national'),
  eve('2027-01-05', 'epiphanyEve'),
  holiday('2027-01-06', 'epiphany', 'national'),
  holiday('2027-03-19', 'saintJoseph', 'national'),
  holiday('2027-03-26', 'goodFriday', 'national'),
  holiday('2027-03-29', 'easterMonday', 'regional'),
  holiday('2027-04-05', 'saintVincent', 'local'),
  holiday('2027-05-01', 'labourDay', 'national'),
  holiday('2027-09-08', 'ourLadyOfTheGift', 'local'),
  holiday('2027-10-09', 'regionalDay', 'regional'),
  holiday('2027-10-12', 'nationalDay', 'national'),
  holiday('2027-11-01', 'allSaints', 'national'),
  holiday('2027-12-06', 'constitutionDay', 'national'),
  holiday('2027-12-08', 'immaculate', 'national'),
  eve('2027-12-24', 'christmasEve'),
  holiday('2027-12-25', 'christmas', 'national'),
  eve('2027-12-31', 'newYearsEve'),
]

/** Tramo con días especiales revisados. Fuera de él no se afirma ningún estado. */
export const SCHEDULE_COVERAGE = { from: '2026-12-01', to: '2027-12-31' }
