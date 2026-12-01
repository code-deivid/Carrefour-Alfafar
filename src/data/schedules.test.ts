import { describe, expect, it } from 'vitest'
import { SCHEDULE_COVERAGE, specialDays } from './schedules'

const holidays2027 = specialDays.filter(
  ({ date, reason }) => date.startsWith('2027') && reason === 'holiday',
)

describe('festivos de 2027', () => {
  it('incluye los 12 nacionales y autonómicos y los 2 locales', () => {
    expect(holidays2027).toHaveLength(14)
    expect(holidays2027.filter(({ scope }) => scope === 'local').map(({ date }) => date)).toEqual([
      '2027-04-05',
      '2027-09-08',
    ])
  })

  it('no incluye el 24 de junio', () => {
    expect(specialDays.some(({ date }) => date === '2027-06-24')).toBe(false)
  })

  it('está en orden cronológico y cubre hasta final de año', () => {
    const dates = specialDays.map(({ date }) => date)
    expect(dates).toEqual([...dates].sort())
    expect(SCHEDULE_COVERAGE.to).toBe('2027-12-31')
  })
})
