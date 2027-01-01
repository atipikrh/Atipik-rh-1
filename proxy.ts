import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { rewriteLegacyContactSujet } from './lib/seo/contactSujet'

/** Paramètres WordPress legacy à retirer. */
const LEGACY_QUERY_PARAMS = ['page_id', 'mailpoet_page', 's', 'trk']

/** PDFs wp-content migrés vers de nouvelles destinations. */
const WP_CONTENT_REDIRECTS: Record<string, string> = {
  '/wp-content/uploads/2021/03/Cadre-legal-du-Bilan-de-competences.pdf':
    '/documents/Cadre-legal-du-Bilan-de-competences.pdf',
  '/wp-content/uploads/2022/02/Programme-de-formation-VAE-ATIPIK-RH.pdf': '/vae',
}

function hostnameWithoutPort(host: string) {
  return host.split(':')[0].toLowerCase()
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  let changed = false

  // Canonique www (vercel.json couvre aussi l’apex, y compris /documents hors matcher).
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? ''
  if (hostnameWithoutPort(host) === 'atipikrh.com') {
    url.protocol = 'https:'
    url.hostname = 'www.atipikrh.com'
    url.port = ''
    changed = true
  }

  const pathname = url.pathname
  const specificRedirect = WP_CONTENT_REDIRECTS[pathname]
  if (specificRedirect) {
    return NextResponse.redirect(new URL(specificRedirect, request.url), 301)
  }

  if (pathname.startsWith('/wp-content/')) {
    return NextResponse.redirect(new URL('/', request.url), 301)
  }

  if (pathname.length > 1 && pathname.endsWith('/')) {
    url.pathname = pathname.replace(/\/+$/, '')
    changed = true
  }

  const hasLegacyParam = LEGACY_QUERY_PARAMS.some((p) => url.searchParams.has(p))
  if (hasLegacyParam) {
    LEGACY_QUERY_PARAMS.forEach((p) => url.searchParams.delete(p))
    changed = true
  }

  if (pathname.replace(/\/+$/, '') === '/contact' && rewriteLegacyContactSujet(url.searchParams)) {
    changed = true
  }

  if (changed) {
    // NextURL.href peut conserver le slash même après mutation de pathname.
    const path =
      url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname
    const dest = new URL(`${path}${url.search}`, `${url.protocol}//${url.host}`)
    return NextResponse.redirect(dest, 301)
  }

  if (pathname === '/contact' && url.search) {
    const res = NextResponse.next()
    res.headers.set('X-Robots-Tag', 'noindex, follow')
    return res
  }

  return NextResponse.next()
}

export const config = {
  // sitemap.xml et robots.txt restent hors proxy : une réécriture ou une
  // exception ici renvoyait 500 sur la route metadata, alors que le CDN
  // servait encore l’ancien fichier.
  matcher: ['/((?!_next|api|images|documents|fonts|sitemap\\.xml|robots\\.txt).*)'],
}
