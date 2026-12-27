/**
 * Champs lead des formulaires articles : sujet API, slug formation courte, entreprise B2B.
 */

import {
  CONTACT_FORMATION_COURTE_INCONNUE,
  CONTACT_SUJET_VALUES,
  isEntrepriseRequired,
  sanitizeEntreprise,
} from './contactSujet.js'
import { resolveFormationCourteSlug } from './professionnalisantesConfig.js'

function queryFromHref(href) {
  const raw = String(href || '')
  const index = raw.indexOf('?')
  return new URLSearchParams(index >= 0 ? raw.slice(index + 1) : '')
}

function slugFromFicheHref(href) {
  const path = String(href || '').split('?')[0]
  const match = path.match(/\/formations\/professionnalisantes\/([^/]+)/)
  return match ? match[1] : ''
}

/**
 * Déduit le payload contact à partir d'un objet conversion d'article.
 * @param {Record<string, unknown>} [conversion]
 */
export function resolveArticleLeadFields(conversion = {}) {
  const contactQuery = queryFromHref(conversion.contactHref)
  const formationHref = String(conversion.formationHref || '')

  let sujet = String(conversion.sujet || contactQuery.get('sujet') || '').trim()
  if (!CONTACT_SUJET_VALUES.includes(sujet)) {
    if (formationHref.includes('/formations/cip')) sujet = 'formation-cip'
    else if (formationHref.includes('/formations/fpa')) sujet = 'formation-fpa'
    else sujet = 'formation-courte'
  }

  let formationCourte = ''
  if (sujet === 'formation-courte') {
    formationCourte =
      resolveFormationCourteSlug(conversion.formationCourte) ||
      resolveFormationCourteSlug(contactQuery.get('formation')) ||
      resolveFormationCourteSlug(slugFromFicheHref(formationHref)) ||
      CONTACT_FORMATION_COURTE_INCONNUE
  }

  return {
    sujet,
    formationCourte,
    entrepriseRequired: isEntrepriseRequired(sujet),
  }
}

/**
 * Construit le corps POST /api/contact pour un lead article.
 */
export function buildArticleLeadPayload({
  conversion,
  prenom,
  email,
  telephone,
  entreprise,
  honeypot,
  timestamp,
  recaptchaToken,
}) {
  const fields = resolveArticleLeadFields(conversion)
  return {
    prenom,
    nom: prenom,
    email,
    telephone,
    sujet: fields.sujet,
    formationCourte: fields.formationCourte,
    entreprise: fields.entrepriseRequired ? sanitizeEntreprise(entreprise) : '',
    message: conversion?.message,
    honeypot,
    timestamp,
    recaptchaToken,
  }
}
