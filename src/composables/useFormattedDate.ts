import { useI18n } from 'vue-i18n'

/** Da formato a fechas ISO (AAAA-MM-DD) en el idioma activo, sin desfase horario. */
export function useFormattedDate() {
  const { locale } = useI18n()

  return (isoDate: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) =>
    new Intl.DateTimeFormat(`${locale.value}-ES`, { ...options, timeZone: 'UTC' }).format(
      new Date(`${isoDate}T00:00:00Z`),
    )
}
