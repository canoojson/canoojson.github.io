// GitHub Pages solo conoce los ficheros que existen: escribe un index.html en cada ruta
// de la SPA para que respondan 200, con su título, descripción y etiquetas para compartir
// (los buscadores y las vistas previas de enlaces no siempre ejecutan JavaScript).
// 404.html cubre el resto de URLs. También genera sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { projects } from '../src/data/projects.ts'
import { languages, locales } from '../src/i18n/ui.ts'
import { metaFor, site } from '../src/meta.ts'
import { sections } from '../src/sections/sections.ts'

const dist = 'dist'
const base = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// rutas sin el idioma; las secciones son la misma página que la portada, así que su URL canónica es esa
const pages = [
  '',
  'privacy',
  ...projects.map((p) => `projects/${p.slug}`),
  ...projects.filter((p) => p.detail?.manualPage).map((p) => `projects/${p.slug}/manual`),
]
const url = (lang, page) => `${site}/${lang}/${page && `${page}/`}`

function html(path, canonicalPage, lang) {
  const { title, description } = metaFor(path)
  const canonical = canonicalPage === undefined ? '' : url(lang, canonicalPage)
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${site}/compartir.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(canonical
      ? [
          `<meta property="og:url" content="${canonical}" />`,
          `<link rel="canonical" href="${canonical}" />`,
          ...languages.map((l) => `<link rel="alternate" hreflang="${l === 'val' ? 'ca' : l}" href="${url(l, canonicalPage)}" />`),
        ]
      : [`<meta name="robots" content="noindex" />`]),
  ]
  // con funciones: un «$» en un texto no se interpreta como patrón de reemplazo
  return base
    .replace('<html lang="es">', () => `<html lang="${locales[lang]}">`)
    .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
}

let count = 0
for (const lang of languages) {
  const routes = [...pages.map((p) => [p, p]), ...sections.filter((s) => s !== 'home').map((s) => [s, ''])]
  for (const [page, canonicalPage] of routes) {
    const dir = join(dist, lang, page)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html(`/${lang}${page && `/${page}`}`, canonicalPage, lang))
    count++
  }
}
writeFileSync(join(dist, 'index.html'), html('/es', '', 'es'))
writeFileSync(join(dist, '404.html'), html('/404', undefined, 'es'))
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${languages
    .flatMap((l) => pages.map((p) => `  <url><loc>${url(l, p)}</loc></url>`))
    .join('\n')}\n</urlset>\n`,
)
console.log(`spa-routes: ${count} rutas + 404.html + sitemap.xml`)
