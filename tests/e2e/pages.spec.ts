import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PATHS = [
  '/',
  '/historia',
  '/tiendas',
  '/tiendas/belros',
  '/tiendas/hipermercado-carrefour',
  '/tiendas/nm-complementos',
  '/tiendas/beds',
  '/servicios',
  '/horarios',
  '/como-llegar',
  '/no-existe',
  '/tiendas/no-existe',
]
// Estas responden 404 de verdad: el error del propio documento es el esperado.
const NOT_FOUND_PATHS = new Set(['/no-existe', '/tiendas/no-existe'])
const WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]

for (const path of PATHS) {
  test.describe(`página ${path}`, () => {
    test('no desborda en horizontal en ninguna resolución', async ({ page }) => {
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(path)
        await expect(page.locator('h1')).toBeVisible()
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow, `${width}px`).toBeLessThanOrEqual(0)
      }
    })

    test('carga sin errores de consola ni recursos rotos', async ({ page }) => {
      const problems: string[] = []
      const expectedStatus = NOT_FOUND_PATHS.has(path) ? 404 : 200
      page.on('console', (message) => {
        const isOwnStatus =
          expectedStatus === 404 &&
          message.text().includes('status of 404') &&
          message.location().url.endsWith(path)
        if (['error', 'warning'].includes(message.type()) && !isOwnStatus) {
          problems.push(message.text())
        }
      })
      page.on('pageerror', (error) => problems.push(error.message))
      page.on('response', (response) => {
        const isDocument = response.request().isNavigationRequest()
        if (response.status() >= 400 && !isDocument) {
          problems.push(`${response.status()} ${response.url()}`)
        }
      })

      const response = await page.goto(path)
      expect(response?.status()).toBe(expectedStatus)
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await page.waitForLoadState('networkidle')
      expect(problems).toEqual([])
    })

    for (const locale of ['es', 'ca']) {
      test(`cumple las reglas WCAG 2.2 AA automatizables (${locale})`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.addInitScript(
          (code) => localStorage.setItem('carrefour-alfafar:locale', code),
          locale,
        )
        await page.goto(path)
        await expect(page.locator('.loader')).toHaveCount(0)

        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([])
      })
    }

    test('tiene un único h1, aviso de independencia y noindex', async ({ page }) => {
      await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('footer')).toContainText(
        'No es una página oficial de Carrefour ni de Carmila.',
      )
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    })
  })
}

test('todos los enlaces internos llevan a una página existente', async ({ page }) => {
  const internalPaths = new Set<string>()
  for (const path of PATHS) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
    hrefs.forEach((href) => internalPaths.add(href))
  }

  for (const href of internalPaths) {
    await page.goto(href)
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h1'), href).not.toHaveText('Esta página no está en el directorio')
    const hash = href.split('#')[1]
    if (hash) await expect(page.locator(`[id="${hash}"]`), href).toBeAttached()
  }
})

test('los enlaces externos se abren de forma segura', async ({ page }) => {
  for (const path of PATHS) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    const unsafeLinks = page.locator('a[href^="http"]:not([target="_blank"][rel~="noopener"])')
    await expect(unsafeLinks).toHaveCount(0)
  }
})
