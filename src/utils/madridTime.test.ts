import { describe, expect, it } from 'vitest'
import { toMadridDateTime } from './madridTime'

describe('toMadridDateTime', () => {
  it('respeta el horario de invierno y el de verano', () => {
    const nineOClock = 9 * 60
    expect(toMadridDateTime(new Date('2026-12-02T08:00:00Z')).minutesSinceMidnight).toBe(nineOClock)
    expect(toMadridDateTime(new Date('2027-06-01T07:00:00Z')).minutesSinceMidnight).toBe(nineOClock)
  })
})
