const STORAGE_KEY = 'cookieConsent'
const CHANGE_EVENT = 'cookieConsentChanged'
const PENDING = '__pending__'

function emitChange() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

/** Abonnement au consentement (même onglet + autres onglets). */
export function subscribeCookieConsent(onStoreChange) {
  if (typeof window === 'undefined') return () => {}
  const onStorage = (event) => {
    if (!event.key || event.key === STORAGE_KEY) onStoreChange()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(CHANGE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(CHANGE_EVENT, onStoreChange)
  }
}

export function getCookieConsentSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

/** Snapshot serveur : bandeau masqué jusqu’à l’hydratation. */
export function getCookieConsentServerSnapshot() {
  return PENDING
}

export function isCookieConsentPending(raw) {
  return raw === PENDING
}

/** @returns {{ necessary: boolean, analytics: boolean, marketing: boolean } | null} */
export function parseCookieConsent(raw) {
  if (!raw || raw === PENDING) return null
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
    }
  } catch {
    return null
  }
}

export function saveCookieConsent(consent) {
  const payload = {
    necessary: true,
    analytics: consent?.analytics === true,
    marketing: consent?.marketing === true,
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  emitChange()
  return payload
}
