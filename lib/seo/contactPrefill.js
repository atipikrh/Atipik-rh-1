/**
 * Préremplissage du formulaire contact depuis la query URL.
 */

import {
  resolveContactSujet,
  withLeftoverMessage,
} from './contactSujet.js'
import { resolveFormationCourteSlug } from './professionnalisantesConfig.js'

const CONTACT_QUERY_KEYS = ['sujet', 'formule', 'message', 'formation']

export function firstQueryValue(value) {
  if (Array.isArray(value)) return String(value[0] || '')
  if (value == null) return ''
  return String(value)
}

/** Query sérialisable pour getServerSideProps. */
export function pickContactQuery(query = {}) {
  const out = {}
  for (const key of CONTACT_QUERY_KEYS) {
    const value = firstQueryValue(query[key]).trim()
    if (value) out[key] = value.slice(0, 500)
  }
  return out
}

export function emptyContactForm() {
  return {
    prenom: '',
    nom: '',
    entreprise: '',
    email: '',
    telephone: '',
    sujet: '',
    formationCourte: '',
    message: '',
  }
}

export function buildContactPrefill(query = {}) {
  const { sujet: resolvedSujet, leftover } = resolveContactSujet(firstQueryValue(query.sujet))
  const resolvedFormation = resolveFormationCourteSlug(firstQueryValue(query.formation))
  const formuleStr = firstQueryValue(query.formule)
  const messageStr = firstQueryValue(query.message)
  let nextMessage = messageStr || ''
  if (formuleStr) {
    nextMessage = `Formule : ${formuleStr}\n\n${nextMessage}`
  }
  nextMessage = withLeftoverMessage(nextMessage, leftover)

  return {
    sujet: resolvedSujet || '',
    formationCourte:
      resolvedSujet === 'formation-courte' && resolvedFormation ? resolvedFormation : '',
    message: nextMessage || '',
  }
}

export function initialContactForm(query = {}) {
  return {
    ...emptyContactForm(),
    ...buildContactPrefill(query),
  }
}
