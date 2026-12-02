import type { App } from 'vue'
import { expect, test, type Page } from '@playwright/test'

const MOBILE = { width: 390, height: 844 }

/** En escritorio el idioma se elige en un desplegable de la cabecera. */
async function chooseLanguage(page: Page, name: string) {
  await page.getByRole('button', { name: /^Idioma/ }).click()
  await page.locator('#language-list').getByRole('button', { name }).click()
}

test.describe('menú móvil', () => {
  test.use({ viewport: MOBILE })

  test('se abre, se cierra con Escape y devuelve el foco', async ({ page }) => {
    await page.goto('/')
    const menuButton = page.getByRole('button', { name: 'Abrir menú' })
    await menuButton.click()

    const menu = page.locator('#main-menu')
    await expect(menu).toBeVisible()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(menuButton).toBeFocused()
  })

  test('navega y se cierra al elegir una sección', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    await page.locator('#main-menu').getByRole('link', { name: 'Tiendas' }).click()

    await expect(page).toHaveURL('/tiendas')
    await expect(page.locator('#main-menu')).toBeHidden()
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden')
  })
})

test('la navegación marca la página activa y lleva el foco al contenido', async ({ page }) => {
  await page.goto('/')
  await page.locator('#main-menu').getByRole('link', { name: 'Servicios' }).click()

  await expect(page.locator('#main-menu [aria-current="page"]')).toHaveText('Servicios')
  await expect(page).toHaveTitle('Servicios · Carrefour Alfafar')
  await expect(page.locator('main')).toBeFocused()
})

test('el enlace de salto es el primer elemento con foco', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByText('Saltar al contenido principal')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('el loader viene en el HTML, se retira al montar y no vuelve al navegar', async ({ page }) => {
  const response = await page.goto('/')
  expect(await response?.text()).toContain('id="app-loader"')
  await expect(page.locator('.loader')).toHaveCount(0)

  await page.evaluate(() => {
    const state = window as unknown as { loaderAdded: boolean }
    state.loaderAdded = false
    new MutationObserver(() => {
      if (document.querySelector('.loader')) state.loaderAdded = true
    }).observe(document.body, { childList: true, subtree: true })
  })

  await page.locator('#main-menu').getByRole('link', { name: 'Horarios' }).click()
  await expect(page.locator('h1')).toHaveText('Horarios')
  expect(
    await page.evaluate(() => (window as unknown as { loaderAdded: boolean }).loaderAdded),
  ).toBe(false)
})

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('el loader no tapa el aviso de noscript', async ({ page }) => {
    await page.goto('/tiendas/beds')
    await expect(page.locator('#app-loader')).toBeHidden()
    await expect(page.getByRole('link', { name: 'cc-carrefour-alfafar.com' })).toBeVisible()
  })
})

test('el idioma cambia toda la interfaz y se conserva', async ({ page }) => {
  await page.goto('/tiendas')
  await chooseLanguage(page, 'Valencià')

  await expect(page.locator('h1')).toHaveText('Tendes')
  await expect(page.locator('#language-list')).toBeHidden()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ca-valencia')
  await expect(page).toHaveTitle('Tendes · Carrefour Alfafar')

  await page.reload()
  await expect(page.locator('h1')).toHaveText('Tendes')
})

test('el desplegable de idioma se cierra con Escape y devuelve el foco', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: /^Idioma/ })
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(page.locator('#language-list')).toBeHidden()
  await expect(toggle).toBeFocused()
})

test('en móvil el idioma se elige en el menú, con las dos opciones a la vista', async ({
  page,
}) => {
  await page.setViewportSize(MOBILE)
  await page.goto('/historia')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  const group = page.getByRole('group', { name: 'Idioma' })
  await expect(group.getByRole('button', { name: 'Castellano' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await group.getByRole('button', { name: 'Valencià' }).click()
  await expect(page).toHaveURL('/historia')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ca-valencia')
})

test('las miniaturas de los vuelos cambian la vista aérea', async ({ page }) => {
  await page.goto('/historia')
  const thumbs = page.getByRole('group', { name: 'Elige un año' }).getByRole('button')
  await expect(thumbs).toHaveCount(5)
  await thumbs.filter({ hasText: '1956–57' }).click()
  await expect(thumbs.filter({ hasText: '1956–57' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.aerial__caption')).toContainText('Vuelo americano')
})

test.describe('directorio de tiendas', () => {
  test('busca sin acentos y muestra el recuento', async ({ page }) => {
    await page.goto('/tiendas')
    await page.getByLabel('Buscar por nombre').fill('fosters')
    await expect(page.getByRole('status').filter({ hasText: '1 establecimiento' })).toBeVisible()
    await expect(page.locator('.store')).toHaveCount(1)
    await expect(page.locator('.store')).toHaveText(/Foster’s Hollywood/)
    await expect(page).toHaveURL(/q=fosters/)
  })

  test('filtra por categoría y la guarda en la URL', async ({ page }) => {
    await page.goto('/tiendas')
    await page.getByRole('button', { name: 'Tecnología' }).click()
    await expect(page.locator('.store')).toHaveCount(3)
    await page.reload()
    await expect(page.getByRole('button', { name: 'Tecnología' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  test('limpia la búsqueda y la categoría a la vez', async ({ page }) => {
    await page.goto('/tiendas?q=o&categoria=technology')
    await page.getByRole('button', { name: 'Limpiar filtros' }).click()
    await expect(page.locator('.store')).toHaveCount(37)
    await expect(page).toHaveURL('/tiendas')
    await expect(page.getByRole('button', { name: 'Limpiar filtros' })).toBeHidden()
  })

  test('cada tienda tiene logotipo sin deformar o rótulo con su nombre', async ({ page }) => {
    await page.goto('/tiendas')
    await expect(page.locator('.store')).toHaveCount(37)
    await expect(page.locator('.sign__logo, .sign__name')).toHaveCount(37)
    const logos = page.locator('.sign__logo')
    for (const logo of await logos.all()) {
      await logo.scrollIntoViewIfNeeded()
      await expect(logo).toHaveCSS('object-fit', 'contain')
      await expect
        .poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth))
        .toBeGreaterThan(0)
    }
    const cutNames = await page
      .locator('.sign__name')
      .evaluateAll((names) =>
        names
          .filter((name) => name.scrollWidth > (name.parentElement?.clientWidth ?? 0))
          .map((name) => name.textContent),
      )
    expect(cutNames).toEqual([])
  })

  test('ofrece ver todas las tiendas cuando no hay resultados', async ({ page }) => {
    await page.goto('/tiendas?q=zzz')
    await page.getByRole('button', { name: 'Ver todas las tiendas' }).click()
    await expect(page.locator('.store')).toHaveCount(37)
  })
})

test.describe('horarios', () => {
  const cases = [
    { name: 'día laborable', instant: '2026-12-02T10:00:00Z', text: 'Abierto hasta las 22:00' },
    { name: 'domingo', instant: '2026-12-06T10:00:00Z', text: 'Consultar horario especial' },
    { name: 'festivo', instant: '2026-12-08T10:00:00Z', text: 'Consultar horario especial' },
    {
      name: 'festivo local de 2027',
      instant: '2027-09-08T10:00:00Z',
      text: 'Consultar horario especial',
    },
    {
      name: 'San Juan de 2027',
      instant: '2027-06-24T10:00:00Z',
      text: 'Abierto hasta las 22:00',
    },
    { name: 'noche', instant: '2026-12-02T22:30:00Z', text: 'Cerrado por hoy' },
  ]

  for (const { name, instant, text } of cases) {
    test(`muestra el estado en ${name}`, async ({ page }) => {
      await page.clock.setFixedTime(instant)
      await page.goto('/horarios')
      await expect(page.locator('.hours__status')).toHaveText([
        new RegExp(text),
        new RegExp(text),
        new RegExp(text),
      ])
    })
  }
})

test('el calendario completo incluye los festivos locales de 2027', async ({ page }) => {
  await page.clock.setFixedTime('2026-12-02T10:00:00Z')
  await page.goto('/horarios')
  await expect(page.locator('time')).toHaveCount(6)
  await page.getByRole('button', { name: 'Ver todo el calendario' }).click()
  await expect(page.getByText('San Vicente Ferrer')).toBeVisible()
  await expect(page.getByText('Nuestra Señora del Don')).toBeVisible()
  await expect(page.getByText('Festivo local')).toHaveCount(2)
  await expect(page.locator('time').last()).toHaveAttribute('datetime', '2027-12-31')
})

test('el logotipo se muestra sin deformar en cabecera y pie', async ({ page }) => {
  await page.goto('/')
  for (const region of ['header', 'footer']) {
    const logo = page.locator(`${region} img[src="/images/logo-mark.png"]`)
    await logo.scrollIntoViewIfNeeded()
    const box = await logo.boundingBox()
    expect((box?.width ?? 0) / (box?.height ?? 1)).toBeCloseTo(435 / 288, 1)
  }
})

test('los años de la portada llevan a su capítulo', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '2016', exact: true }).click()
  await expect(page).toHaveURL('/historia#hito-fortyYears')
  await expect(page.getByText('235', { exact: true })).toBeVisible()
  await expect(page.locator('#hito-fortyYears')).toBeInViewport()
})

for (const width of [390, 1440]) {
  test(`la cronología marca un único año a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/historia')
    const activeYear = page.locator('.years__link[aria-current]')
    await expect(activeYear).toHaveText('1976')

    // Al elegir un año.
    for (const year of ['2000', '2016', '2024', '2025', '2026']) {
      await page.locator('.years__link', { hasText: year }).click()
      await expect(activeYear).toHaveText(year)
      await expect(page.locator('.milestone--active .milestone__year')).toHaveText(year)
      // El título queda visible por debajo de la cronología fija.
      const bar = await page.locator('.years').boundingBox()
      const title = await page.locator('.milestone--active .milestone__title').boundingBox()
      expect(title?.y ?? 0).toBeGreaterThanOrEqual((bar?.y ?? 0) + (bar?.height ?? 0))
      await expect(page.locator('.milestone--active .milestone__title')).toBeInViewport()
    }

    // Al desplazarse justo después, sin saltos ni años repetidos.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.mouse.wheel(0, 1)
    const seen: string[] = []
    const height = await page.evaluate(() => document.body.scrollHeight)
    for (let top = 0; top < height; top += 300) {
      await page.mouse.wheel(0, 300)
      await page.waitForTimeout(60)
      await expect(activeYear).toHaveCount(1)
      const year = (await activeYear.innerText()).trim()
      if (seen.at(-1) !== year) seen.push(year)
    }
    expect(seen).toEqual(['1976', '2000', '2016', '2024', '2025', '2026'])
  })
}

test('copia la dirección', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/como-llegar')
  await page.getByRole('button', { name: 'Copiar dirección' }).click()
  await expect(page.getByText('Dirección copiada')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('46910 Alfafar')
})

test('el mapa no hace peticiones hasta que se pide', async ({ page }) => {
  const mapRequests: string[] = []
  await page.route('**://www.openstreetmap.org/**', (route) => {
    mapRequests.push(route.request().url())
    return route.fulfill({ body: '<html lang="es"><title>mapa</title></html>' })
  })

  await page.goto('/como-llegar')
  await page.waitForLoadState('networkidle')
  expect(mapRequests).toHaveLength(0)

  await page.getByRole('button', { name: 'Mostrar el mapa interactivo' }).click()
  await expect(page.locator('iframe')).toBeVisible()
  expect(mapRequests.length).toBeGreaterThan(0)
})

test('el comparador aéreo se maneja con teclado', async ({ page }) => {
  await page.goto('/historia')
  const slider = page.getByRole('slider')
  await slider.focus()
  await page.keyboard.press('Home')
  await expect(slider).toHaveValue('0')
  await page.keyboard.press('ArrowRight')
  await expect(slider).toHaveValue('1')
})

test('la historia permite cambiar de año', async ({ page }) => {
  await page.goto('/historia')
  await page.getByRole('button', { name: '2024' }).click()
  await expect(page.getByRole('button', { name: '2024' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Ortofoto PNOA de 2024')).toBeVisible()
})

test.describe('fichas de tienda', () => {
  test('la tarjeta abre la ficha en otra pestaña y el directorio conserva su estado', async ({
    page,
    context,
  }) => {
    await page.goto('/tiendas?q=a&categoria=fashion')
    await page.evaluate(() => window.scrollTo(0, 300))
    const card = page.locator('.store__link', { hasText: 'Misako' })
    await expect(card).toHaveAttribute('target', '_blank')
    await expect(card).toHaveAttribute('rel', 'noopener noreferrer')

    const [detail] = await Promise.all([context.waitForEvent('page'), card.click()])
    await expect(detail).toHaveURL('/tiendas/misako')
    await expect(detail.locator('h1')).toHaveText('Misako')
    await expect(detail).toHaveTitle('Misako · Tiendas · Carrefour Alfafar')

    await expect(page).toHaveURL('/tiendas?q=a&categoria=fashion')
    expect(await page.evaluate(() => window.scrollY)).toBe(300)
  })

  test('el acceso directo y la recarga muestran la ficha', async ({ page }) => {
    await page.goto('/tiendas/belros')
    await expect(page.locator('h1')).toHaveText('Belros')
    await page.reload()
    await expect(page.locator('h1')).toHaveText('Belros')
    await expect(page.getByRole('navigation', { name: 'Estás en' })).toContainText('Tiendas')
  })

  test('muestra el horario y los contactos publicados en la ficha oficial', async ({ page }) => {
    await page.goto('/tiendas/belros')
    const schedule = page.locator('.schedule')
    await expect(schedule).toContainText('Lunes a sábado')
    await expect(schedule).toContainText('Festivos de apertura')
    await expect(schedule.locator('.schedule__time')).toHaveText(['10:00–22:00', '10:00–22:00'])
    await expect(page.getByRole('link', { name: '963 761 386' })).toHaveAttribute(
      'href',
      'tel:+34963761386',
    )
    await expect(page.getByRole('link', { name: 'info@belros.com' })).toHaveAttribute(
      'href',
      'mailto:info@belros.com',
    )
    const website = page.getByRole('link', { name: /Visitar web/ })
    await expect(website).toHaveAttribute('href', 'http://www.belros.com')
    await expect(website).toHaveAttribute('target', '_blank')
  })

  test('una ficha sin contacto ni descripción lo indica sin inventar datos', async ({ page }) => {
    await page.goto('/tiendas/nm-complementos')
    await expect(page.locator('.contact')).toContainText('no publica datos de contacto')
    await expect(page.locator('.detail__about')).toHaveCount(0)
    await expect(page.locator('.schedule')).toContainText('No publicado')
  })

  test('las 37 fichas muestran su foto y su logotipo, sin créditos heredados', async ({ page }) => {
    await page.goto('/tiendas')
    const hrefs = await page
      .locator('.store__link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
    expect(hrefs).toHaveLength(37)

    for (const href of hrefs) {
      const id = href.split('/').pop() ?? ''
      await page.goto(href)
      const photo = page.locator('.detail__image')
      await expect(photo, id).toHaveAttribute('src', new RegExp(`/${id}[-.]`))
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth), { message: id })
        .toBeGreaterThan(0)
      await expect
        .poll(
          () =>
            page.locator('.detail__logo img').evaluate((img: HTMLImageElement) => img.naturalWidth),
          { message: id },
        )
        .toBeGreaterThan(0)
      // Las fotos aportadas no tienen autor ni fecha documentados: no llevan pie.
      await expect(page.locator('.detail__caption'), id).toHaveCount(0)
    }
  })

  test('navegar dentro de la web a una tienda inexistente muestra la 404', async ({ page }) => {
    await page.goto('/tiendas/belros')
    await expect(page.locator('h1')).toHaveText('Belros')
    // Solo cambia el parámetro de la misma ruta, como haría un enlace interno.
    await page.evaluate(() => {
      type AppElement = HTMLElement & { __vue_app__?: App }
      const app = document.querySelector<AppElement>('#app')?.__vue_app__
      return app?.config.globalProperties.$router.push('/tiendas/no-existe')
    })
    await expect(page).toHaveURL('/tiendas/no-existe')
    await expect(page).toHaveTitle(/Página no encontrada/)
    await expect(page.locator('h1')).toHaveText('Esta página no está en el directorio')
  })

  test('cambiar de idioma mantiene la tienda', async ({ page }) => {
    await page.goto('/tiendas/game')
    await chooseLanguage(page, 'Valencià')
    await expect(page).toHaveURL('/tiendas/game')
    await expect(page.locator('h1')).toHaveText('Game')
    await expect(page).toHaveTitle('Game · Tendes · Carrefour Alfafar')
    await expect(page.getByRole('heading', { name: 'Horari', exact: true })).toBeVisible()
  })

  test('las tiendas relacionadas llevan a su ficha', async ({ page }) => {
    await page.goto('/tiendas/misako')
    const related = page.locator('.related .store__link')
    await expect(related).toHaveCount(4)
    const href = await related.first().getAttribute('href')
    await related.first().click()
    await expect(page).toHaveURL(href ?? '')
    await expect(page.locator('.related .store__link')).toHaveCount(4)
  })

  test('un identificador inexistente muestra la página 404', async ({ page }) => {
    await page.goto('/tiendas/no-existe')
    await expect(page).toHaveTitle('Página no encontrada · Carrefour Alfafar')
    await expect(page).toHaveURL('/tiendas/no-existe')
  })

  test('los destacados de la portada abren la ficha en otra pestaña', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('.directory__store').first()
    await expect(link).toHaveAttribute('href', '/tiendas/hipermercado-carrefour')
    await expect(link).toHaveAttribute('target', '_blank')
  })
})
