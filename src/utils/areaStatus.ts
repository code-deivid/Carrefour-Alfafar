import { SCHEDULE_COVERAGE, specialDays } from '@/data/schedules'
import type { AreaStatus, SpecialDayReason, TimeRange } from '@/types'
import { toMadridDateTime, toMinutes } from '@/utils/madridTime'

const SUNDAY = 0

function getSpecialReason(date: string, weekday: number): SpecialDayReason | null {
  if (date < SCHEDULE_COVERAGE.from || date > SCHEDULE_COVERAGE.to) return 'outOfCoverage'

  const specialDay = specialDays.find((day) => day.date === date)
  if (specialDay) return specialDay.reason

  return weekday === SUNDAY ? 'sunday' : null
}

/** Estado de una zona del centro. Ante la duda devuelve `special`, nunca una apertura supuesta. */
export function getAreaStatus(schedule: TimeRange, now: Date): AreaStatus {
  const { date, weekday, minutesSinceMidnight } = toMadridDateTime(now)

  const reason = getSpecialReason(date, weekday)
  if (reason) return { kind: 'special', reason }

  if (minutesSinceMidnight < toMinutes(schedule.opens)) {
    return { kind: 'closed', opensToday: schedule.opens }
  }
  if (minutesSinceMidnight < toMinutes(schedule.closes)) {
    return { kind: 'open', closes: schedule.closes }
  }
  return { kind: 'closed', opensToday: null }
}

export function getUpcomingSpecialDays(now: Date) {
  const { date } = toMadridDateTime(now)
  return specialDays.filter((day) => day.date >= date)
}
