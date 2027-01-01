const APEX_HOST = 'atipikrh.com'
const CANONICAL_HOST = 'www.atipikrh.com'

/**
 * URL canonique en un seul saut : hôte www + HTTPS, sans slash final.
 * @param {{ host?: string, pathname?: string, search?: string, protocol?: string }} input
 * @returns {string | null}
 */
export function getCanonicalRedirectUrl({ host, pathname, search = '', protocol = 'https:' } = {}) {
  const rawHost = String(host || '')
  const hostname = rawHost.split(':')[0].toLowerCase()
  const path = pathname || '/'
  const stripped = path.length > 1 ? path.replace(/\/+$/, '') : path
  const isApex = hostname === APEX_HOST
  if (!isApex && stripped === path) return null

  const nextHost = isApex ? CANONICAL_HOST : rawHost
  const nextProtocol = isApex ? 'https:' : protocol.endsWith(':') ? protocol : `${protocol}:`
  return `${nextProtocol}//${nextHost}${stripped}${search || ''}`
}
