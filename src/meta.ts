import { findProject } from './data/projects.ts'
import { isLang, ui, type Lang } from './i18n/ui.ts'
import { isSection } from './sections/sections.ts'

export const site = 'https://canoojson.dev'

/** Título y descripción de cada ruta. Los usan la web al navegar y scripts/spa-routes.mjs al compilar. */
export function metaFor(pathname: string): { title: string; description: string } {
  const [, first, section, slug, manual] = pathname.split('/')
  const lang: Lang = isLang(first) ? first : 'es'
  const t = ui[lang]
  const page = (title: string, description: string = t['meta.description']) => ({ title: `${title} · Sergio Cano`, description })

  if (!isLang(first) && first) return page(t['notFound.title'])
  if (!section) return { title: `Sergio Cano · ${t['hero.role']}`, description: t['meta.description'] }
  if (section === 'privacy') return page(t['privacy.title'], t['privacy.description'])
  const project = section === 'projects' ? findProject(slug) : undefined
  if (project) return page(manual ? `${t['project.manual']} · ${project.name}` : project.name, project.summary[lang])
  if (isSection(section) && section !== 'home' && !slug) return page(t[`nav.${section}`])
  return page(t['notFound.title'])
}
