import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { getStoreById } from '@/data/stores'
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

    // Las fichas llevan el nombre de su tienda; el router ya ha comprobado que existe.
    const store = page === 'storeDetail' ? getStoreById(String(route.params.slug)) : undefined
    const values = store ? { name: store.name } : {}

    const pageTitle = t(`meta.${page}.title`, values)
    const title = page === 'home' ? pageTitle : `${pageTitle} · ${t('site.name')}`
    const description = t(`meta.${page}.description`, values)

    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', `${description} ${t('site.disclaimer')}`)
  })
}
