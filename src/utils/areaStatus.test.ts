import { describe, expect, it } from 'vitest'
import { getAreaStatus, getUpcomingSpecialDays } from './areaStatus'

const hypermarket = { opens: '09:00', closes: '22:00' }

describe('getAreaStatus', () => {
  it('abre y cierra en punto, en hora de Madrid', () => {
    // Miércoles 2 de diciembre de 2026, UTC+1.
    expect(getAreaStatus(hypermarket, new Date('2026-12-02T07:59:00Z'))).toEqual({
      kind: 'closed',
      opensToday: '09:00',
    })
    expect(getAreaStatus(hypermarket, new Date('2026-12-02T08:00:00Z'))).toEqual({
      kind: 'open',
      closes: '22:00',
    })
    expect(getAreaStatus(hypermarket, new Date('2026-12-02T21:00:00Z'))).toEqual({
      kind: 'closed',
      opensToday: null,
    })
  })

  it('respeta el horario de verano', () => {
    // Martes 1 de junio de 2027, UTC+2.
    expect(getAreaStatus(hypermarket, new Date('2027-06-01T07:00:00Z')).kind).toBe('open')
    expect(getAreaStatus(hypermarket, new Date('2027-06-01T06:59:00Z')).kind).toBe('closed')
  })

  it('no trata San Juan como festivo en 2027', () => {
    expect(getAreaStatus(hypermarket, new Date('2027-06-24T10:00:00Z')).kind).toBe('open')
  })

  it('usa la fecha de Madrid cuando en UTC todavía es el día anterior', () => {
    // 23:30 UTC del sábado 5 ya es domingo 6 en Madrid.
    expect(getAreaStatus(hypermarket, new Date('2026-12-05T23:30:00Z'))).toEqual({
      kind: 'special',
      reason: 'sunday',
    })
  })

  it.each([
    ['2026-12-06T11:00:00Z', 'sunday'],
    ['2026-12-08T11:00:00Z', 'holiday'],
    ['2026-12-24T11:00:00Z', 'reducedHours'],
    ['2027-01-05T11:00:00Z', 'reducedHours'],
    ['2027-04-05T10:00:00Z', 'holiday'],
    ['2027-09-08T10:00:00Z', 'holiday'],
    ['2027-10-09T10:00:00Z', 'holiday'],
    ['2027-12-31T11:00:00Z', 'reducedHours'],
    ['2028-01-03T11:00:00Z', 'outOfCoverage'],
  ])('no supone apertura en %s (%s)', (instant, reason) => {
    expect(getAreaStatus(hypermarket, new Date(instant))).toEqual({ kind: 'special', reason })
  })
})

describe('getUpcomingSpecialDays', () => {
  it('incluye el día actual y descarta los pasados', () => {
    const upcoming = getUpcomingSpecialDays(new Date('2026-12-25T10:00:00Z'))
    expect(upcoming.slice(0, 2).map(({ date }) => date)).toEqual(['2026-12-25', '2026-12-31'])
  })
})
