import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { locales } from '@/locales'

function setMetaContent(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute('content', content)
}

/** Mantiene título, descripción, Open Graph e idioma del documento al día. */
export function usePageMetadata() {
  const route = useRoute()
  const { t, locale } = useI18n()

  watchEffect(() => {
    const activeLocale = locales.find(({ code }) => code === locale.value)
    if (activeLocale) {
      document.documentElement.lang = activeLocale.htmlLang
      setMetaContent('meta[property="og:locale"]', activeLocale.ogLocale)
    }

    // Hasta que se resuelve la primera ruta se conservan los metadatos de index.html.
    const { page } = route.meta
    if (!page) return

    const pageTitle = t(`meta.${page}.title`)
    const title = page === 'home' ? pageTitle : `${pageTitle} · ${t('site.name')}`
    const description = t(`meta.${page}.description`)

    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', `${description} ${t('site.disclaimer')}`)
  })
}
