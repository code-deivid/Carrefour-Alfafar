import { useI18n } from 'vue-i18n'

/** Da formato a números enteros en el idioma activo, con punto de millar también en 5.400. */
export function useFormattedNumber() {
  const { locale } = useI18n()

  return (value: number) =>
    new Intl.NumberFormat(`${locale.value}-ES`, { useGrouping: true }).format(value)
}
