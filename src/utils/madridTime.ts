const MADRID_TIME_ZONE = 'Europe/Madrid'

export interface MadridDateTime {
  /** AAAA-MM-DD */
  date: string
  /** 0 = domingo … 6 = sábado */
  weekday: number
  minutesSinceMidnight: number
}

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: MADRID_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function toMadridDateTime(instant: Date): MadridDateTime {
  const parts = Object.fromEntries(
    formatter.formatToParts(instant).map(({ type, value }) => [type, value]),
  )
  const date = `${parts.year}-${parts.month}-${parts.day}`

  return {
    date,
    weekday: new Date(`${date}T00:00:00Z`).getUTCDay(),
    minutesSinceMidnight: Number(parts.hour) * 60 + Number(parts.minute),
  }
}

export function toMinutes(time: string): number {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  return hours * 60 + minutes
}
