import { useI18n } from 'vue-i18n'
import type { LocaleCode } from '@/types'

/** Elige la versión del idioma activo de un dato con traducción ({ es, ca }). */
export function useLocalized() {
  const { locale } = useI18n()
  return <T>(value: Record<LocaleCode, T>): T => value[locale.value as LocaleCode] ?? value.es
}
