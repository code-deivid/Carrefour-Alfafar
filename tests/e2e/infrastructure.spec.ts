import { expect, test } from '@playwright/test'

/**
 * Respuestas HTTP y cabeceras. En local las sirve `vite preview` con la emulación de
 * `vite/sitePages.ts`, que lee el mismo vercel.json. Confirman la configuración y la
 * build, no la infraestructura de Vercel: tras desplegar hay que repetir las
 * comprobaciones de SEO-AUDIT.md contra producción.
 */

const PAGES = ['/', '/historia', '/tiendas', '/servicios', '/horarios', '/como-llegar']

test('las páginas y las 37 fichas responden 200 con el noindex', async ({ page, request }) => {
  await page.goto('/tiendas')
  const storePaths = await page
    .locator('.store__link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
  expect(storePaths).toHaveLength(37)

  for (const path of [...PAGES, ...storePaths]) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    expect(response.headers()['x-robots-tag'], path).toBe('noindex, nofollow')
    expect(await response.text(), path).toContain(
      '<meta name="robots" content="noindex, nofollow" />',
    )
  }
})

test('las direcciones inexistentes responden 404 real', async ({ request }) => {
  for (const path of [
    '/pagina-inexistente',
    '/tiendas/no-existe',
    '/llms.txt',
    '/index.md',
    '/.well-known/ai-catalog.json',
    '/assets/no-existe.js',
    '/404',
  ]) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(404)
    expect(response.headers()['x-robots-tag'], path).toBe('noindex, nofollow')
  }
})

test('la página 404 conserva el diseño y la navegación', async ({ page }) => {
  const response = await page.goto('/tiendas/no-existe')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toHaveText('Esta página no está en el directorio')
  await page.locator('#main-menu').getByRole('link', { name: 'Horarios' }).click()
  await expect(page.locator('h1')).toHaveText('Horarios')
})

test('robots.txt es texto plano y no bloquea el rastreo', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('text/plain')
  const body = await response.text()
  expect(body).not.toContain('<html')
  expect(body).toMatch(/^User-agent: \*$/m)
  expect(body).toMatch(/^Allow: \/$/m)
  expect(body).not.toMatch(/^Disallow:/m)
})

test('cada página tiene una sola URL: sin barra final ni .html, y con su consulta', async ({
  request,
}) => {
  const cases: [string, string][] = [
    ['/historia/', '/historia'],
    ['/tiendas/beds/', '/tiendas/beds'],
    ['/tiendas/?q=a&categoria=fashion', '/tiendas?q=a&categoria=fashion'],
    ['/historia.html', '/historia'],
    ['/index.html', '/'],
  ]
  for (const [from, to] of cases) {
    const response = await request.get(from, { maxRedirects: 0 })
    expect(response.status(), from).toBe(308)
    const location = new URL(response.headers().location, 'http://localhost')
    expect(location.pathname + location.search, from).toBe(to)
  }
})

test('las cabeceras de seguridad están en todas las respuestas', async ({ request }) => {
  for (const path of ['/', '/tiendas/beds', '/pagina-inexistente']) {
    const headers = (await request.get(path)).headers()
    expect(headers['x-frame-options'], path).toBe('DENY')
    expect(headers['x-content-type-options'], path).toBe('nosniff')
    expect(headers['referrer-policy'], path).toBe('strict-origin-when-cross-origin')
    expect(headers['permissions-policy'], path).toContain('geolocation=()')

    const csp = headers['content-security-policy'] ?? ''
    expect(csp, path).toContain("frame-ancestors 'none'")
    expect(csp, path).toContain('frame-src https://www.openstreetmap.org')
    expect(csp, path).not.toContain('unsafe-inline')
    expect(csp, path).not.toContain('unsafe-eval')
  }
})

test('la CSP no bloquea nada al recorrer la web', async ({ page }) => {
  // El mapa no se pide a OpenStreetMap durante las pruebas.
  await page.route('https://www.openstreetmap.org/**', (route) =>
    route.fulfill({ body: '<html lang="es"><title>mapa</title></html>' }),
  )
  const violations: string[] = []
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) violations.push(message.text())
  })

  for (const path of ['/', '/historia', '/tiendas/beds', '/como-llegar']) {
    await page.goto(path)
    await expect(page.locator('#app-loader')).toHaveCount(0)
  }
  await page.getByRole('button', { name: 'Mostrar el mapa interactivo' }).click()
  await expect(page.locator('iframe')).toBeVisible()

  expect(violations).toEqual([])
})
