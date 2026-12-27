/** Formation CIP / FPA depuis la query d’inscription. */
export function resolveInscriptionFormation(raw) {
  const value = Array.isArray(raw) ? raw[0] : raw
  const formation = String(value || '').toUpperCase()
  if (formation === 'CIP' || formation === 'FPA') return formation
  return ''
}
