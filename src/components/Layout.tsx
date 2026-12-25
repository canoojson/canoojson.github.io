import { useEffect, type ReactNode } from 'react'
import { Link, Outlet, useLocation, useParams } from 'react-router'
import { isLang } from '../i18n/ui'
import { useLang } from '../i18n/useLang'
import { metaFor } from '../meta'
import { NotFound } from '../pages/NotFound'
import { DotNav } from './DotNav'
import { Settings } from './Settings'

export function Layout() {
  const { pathname } = useLocation()
  const { lang } = useParams()
  useEffect(() => {
    document.title = metaFor(pathname).title
  }, [pathname])

  return (
    <>
      <Settings />
      <DotNav />
      <main className="container">
        {isLang(lang) ? <Outlet /> : <NotFound />}
      </main>
    </>
  )
}

/** Enlace de vuelta que encabeza las páginas interiores. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  const { lang } = useLang()
  return (
    <Link to={`/${lang}${to}`} className="back-link">
      ← {children}
    </Link>
  )
}
