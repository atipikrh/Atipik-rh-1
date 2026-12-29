/**
 * Liens CTA de la page pilier VAE.
 * Pas d’UTM internes : le canonique /contact suffit.
 */

import { buildContactHref } from './landingHrefs.js'

export const VAE_CONTACT_SUJET = 'vae'

export const VAE_CTA_PRINCIPAL = 'Parler de mon projet VAE'

export const VAE_MESSAGE_FAISABILITE =
  'Je souhaite vérifier la faisabilité de ma VAE.'

export const VAE_MESSAGE_RAPPEL =
  'Je souhaite être rappelé par un conseiller au sujet de mon projet VAE.'

/** CTA principal : parler du projet VAE. */
export function getVaeContactHref() {
  return buildContactHref({ sujetContact: VAE_CONTACT_SUJET })
}

/** CTA secondaire : vérifier la faisabilité. */
export function getVaeFaisabiliteHref() {
  return buildContactHref({
    sujetContact: VAE_CONTACT_SUJET,
    message: VAE_MESSAGE_FAISABILITE,
  })
}

/** CTA secondaire : être rappelé par un conseiller. */
export function getVaeRappelHref() {
  return buildContactHref({
    sujetContact: VAE_CONTACT_SUJET,
    message: VAE_MESSAGE_RAPPEL,
  })
}
