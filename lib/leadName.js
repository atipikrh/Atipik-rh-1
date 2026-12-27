/**
 * Découpe un nom saisi (souvent un prénom seul) pour Brevo.
 * @param {string} raw
 * @returns {{ prenom: string, nom: string }}
 */
export function splitLeadName(raw) {
  const parts = String(raw || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return { prenom: '', nom: '' }
  if (parts.length === 1) return { prenom: parts[0], nom: parts[0] }
  return { prenom: parts[0], nom: parts.slice(1).join(' ') }
}
