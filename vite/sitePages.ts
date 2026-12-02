import { createHash } from 'node:crypto'
import { existsSync, statSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { runnerImport, type Plugin } from 'vite'

/**
 * Páginas estáticas para Vercel, sin reescrituras.
 *
 * La build copia `index.html` en un HTML por cada URL válida (`/historia.html`,
 * `/tiendas/beds.html`…) y en `404.html`. Vercel sirve los primeros con `cleanUrls`
 * y responde 404 real con el último a cualquier otra dirección. La app es la misma
 * en todos: Vue Router decide qué pintar, también la página 404.
 *
 * `vite preview` reproduce ese comportamiento y las cabeceras de `vercel.json`,
 * para poder probarlo en local. Es una emulación de lo que usamos, no de Vercel entero.
 */

interface VercelHeaderRule {
  source: string
  headers: { key: string; value: string }[]
}

interface VercelConfig {
  headers: VercelHeaderRule[]
}

const readVercelConfig = async (root: string): Promise<VercelConfig> =>
  JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8')) as VercelConfig

const sha256 = (content: string) =>
  `'sha256-${createHash('sha256').update(content, 'utf8').digest('base64')}'`

/** Hashes CSP de los <script> y <style> en línea de index.html (loader inicial). */
export function inlineHashes(html: string) {
  const collect = (pattern: RegExp) => [...html.matchAll(pattern)].map(([, body]) => sha256(body))
  return {
    scripts: collect(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g),
    styles: collect(/<style[^>]*>([\s\S]*?)<\/style>/g),
  }
}

const findCsp = (config: VercelConfig) =>
  config.headers
    .flatMap(({ headers }) => headers)
    .find(({ key }) => key.startsWith('Content-Security-Policy'))?.value ?? ''

export function sitePages(): Plugin {
  let root = ''
  let outDir = ''

  return {
    name: 'site-pages',

    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },

    async closeBundle() {
      if (!existsSync(join(outDir, 'index.html'))) return
      const html = await readFile(join(outDir, 'index.html'), 'utf8')

      // Si cambia el loader de index.html, su hash debe actualizarse en la CSP.
      const csp = findCsp(await readVercelConfig(root))
      const { scripts, styles } = inlineHashes(html)
      const missing = [...scripts, ...styles].filter((hash) => !csp.includes(hash))
      if (missing.length > 0) {
        throw new Error(`Actualiza la CSP de vercel.json con estos hashes: ${missing.join(' ')}`)
      }

      // Las URL válidas salen de src/data, igual que en la app.
      const { module } = await runnerImport<{ getSitePaths: () => string[] }>(
        join(root, 'src/data/sitePaths.ts'),
        { configFile: false, resolve: { alias: { '@': join(root, 'src') } } },
      )
      const files = [...module.getSitePaths().filter((path) => path !== '/'), '/404']
      for (const path of files) {
        const file = join(outDir, `${path}.html`)
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
      }
    },

    configurePreviewServer(server) {
      const distDir = resolve(server.config.root, server.config.build.outDir)
      const isFile = (path: string) => existsSync(path) && statSync(path).isFile()

      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost')
        const { pathname, search } = url

        // Cabeceras de vercel.json: solo los patrones `/(.*)` y `/prefijo/(.*)` que usamos.
        for (const rule of (await readVercelConfig(server.config.root)).headers) {
          const pattern = new RegExp(`^${rule.source.replace('(.*)', '.*')}$`)
          if (pattern.test(pathname)) {
            for (const { key, value } of rule.headers) res.setHeader(key, value)
          }
        }

        // trailingSlash: false y cleanUrls: una sola URL por página, con su consulta.
        const clean = pathname.replace(/\/index\.html$|\.html$|\/+$/, '') || '/'
        if (clean !== pathname) {
          res.statusCode = 308
          res.setHeader('Location', clean + search)
          return res.end()
        }

        if (pathname === '/' || isFile(join(distDir, pathname))) return next()
        if (pathname !== '/404' && isFile(join(distDir, `${pathname}.html`))) {
          req.url = `${pathname}.html${search}`
          return next()
        }

        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(await readFile(join(distDir, '404.html')))
      })
    },
  }
}
