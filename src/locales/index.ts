import { createI18n } from 'vue-i18n'
import type { LocaleCode } from '@/types'
import ca from './ca'
import es, { type MessageSchema } from './es'

const STORAGE_KEY = 'carrefour-alfafar:locale'

export const locales: { code: LocaleCode; label: string; htmlLang: string; ogLocale: string }[] = [
  { code: 'es', label: 'Castellano', htmlLang: 'es', ogLocale: 'es_ES' },
  { code: 'ca', label: 'Valencià', htmlLang: 'ca-valencia', ogLocale: 'ca_ES' },
]

const isLocaleCode = (value: string | null): value is LocaleCode =>
  locales.some(({ code }) => code === value)

// localStorage puede lanzar una excepción si el navegador bloquea el almacenamiento.
export function readStoredLocale(): LocaleCode {
  try {
    const storedLocale = localStorage.getItem(STORAGE_KEY)
    return isLocaleCode(storedLocale) ? storedLocale : 'es'
  } catch {
    return 'es'
  }
}

export function storeLocale(locale: LocaleCode) {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Sin almacenamiento, el idioma solo dura lo que la visita.
  }
}

export const i18n = createI18n<[MessageSchema], LocaleCode, false>({
  legacy: false,
  locale: readStoredLocale(),
  fallbackLocale: 'es',
  messages: { es, ca },
})
