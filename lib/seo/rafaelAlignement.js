/**
 * Corrections à coller dans Rafael. Les tarifs viennent du site, pas des fiches erronées.
 * Les dates reprises sont celles de professionnalisantesConfig.js.
 */

import { MENTION_FRAIS_CERTIFICATION_INCLUS } from '../tarifs/tarifsCopy.js'
import { VAE_ADRESSE, VAE_OFFRE_CIP, VAE_OFFRE_FPA } from './vaeOffre.js'

export const FRAIS_VAE = MENTION_FRAIS_CERTIFICATION_INCLUS

export const ADRESSE_RAFAEL = VAE_ADRESSE

/** Action FPA publique. Session live encore 04/05/2027–26/11/2028 : dates verrouillées. */
export const FPA_A_PUBLIER = {
  reference: '202609425794',
  ficheUrl: 'https://www.cmaformation-na.fr/formations/view/202609425794',
  lienSite: true,
  tarif: '8 950 €, exonéré de TVA',
  duree: '850 heures',
  modalites: 'Présentiel',
  session: 'Du 4 mai 2027 au 26 novembre 2027.',
  nePasReprendre: '202507335325',
}

const COMMUN = {
  lienSite: false,
  adresse: ADRESSE_RAFAEL,
}

export const RAFAEL_ACTIONS = [
  {
    ...COMMUN,
    reference: '202609425810',
    garder: true,
    offre: 'VAE FPA',
    titre: 'Accompagnement VAE — Formateur professionnel d’adultes — RNCP 37275 — Niveau 5',
    tarif: VAE_OFFRE_FPA.tarifPublic,
    prerequis: 'Expérience en lien avec le titre FPA (formateur d’adultes, RNCP 37275).',
    consigne: 'Textes alignés le 31 déc. 2026. Lien site avec UTM vae_fpa. Contact session : contact@.',
    fraisJury: FRAIS_VAE,
    modalites: 'Présentiel à Lormont ou distanciel',
    urlSite: VAE_OFFRE_FPA.urlSite,
  },
  {
    ...COMMUN,
    reference: '202607396707',
    garder: false,
    offre: 'VAE FPA',
    motif: 'Doublon de 202609425810. Action archivée le 31 déc. 2026.',
  },
  {
    ...COMMUN,
    reference: '202607396706',
    garder: true,
    offre: 'VAE CIP',
    titre: 'Accompagnement VAE — Conseiller en insertion professionnelle — RNCP 37274 — Niveau 5',
    tarif: VAE_OFFRE_CIP.tarifPublic,
    fraisJury: FRAIS_VAE,
    modalites: 'Présentiel à Lormont ou distanciel',
    sessions: 'Une seule session d’entrée : 00723230, du 10/08/2026 au 31/12/2028.',
    consigne: 'Textes alignés le 31 déc. 2026. Lien site avec UTM vae_cip. Contact session : contact@.',
    urlSite: VAE_OFFRE_CIP.urlSite,
  },
  {
    ...COMMUN,
    reference: '202609425852',
    garder: true,
    offre: 'Essentiels du numérique',
    tarif: '970 €, exonéré de TVA',
    duree: '14 heures',
    modalites: 'Présentiel ou distanciel',
    retirer: 'Fenêtre 28/09/2026 au 30/11/2027 : dates verrouillées, demander à Cap Métiers.',
    sessions: [
      '25 et 26 janvier 2027',
      '07 et 08 février 2027',
      '13 avril au 5 mai 2027',
    ],
  },
  {
    ...COMMUN,
    reference: '202607396704',
    garder: false,
    offre: 'Essentiels du numérique',
    motif: 'Doublon. Action archivée le 31 déc. 2026. Fiche conservée : 202609425852.',
  },
  {
    ...COMMUN,
    reference: '202607396705',
    garder: true,
    offre: 'IA et accompagnement',
    tarif: '1 090 €, exonéré de TVA',
    duree: '14 heures',
    modalites: 'Présentiel ou distanciel',
    retirer: 'Sessions 2026 closes. Fenêtre 26/10/2026 au 30/11/2027 : dates verrouillées.',
    sessions: [
      '21 et 22 janvier 2027',
      '28 et 29 janvier 2027',
      '15 et 16 février 2027',
      '15 avril au 13 mai 2027',
    ],
  },
  {
    ...COMMUN,
    reference: '202508335385',
    garder: true,
    offre: 'Partenariat entreprises',
    titre: 'Renforcer le partenariat avec les entreprises : de la prospection à la valorisation de votre offre',
    tarif: '1 365 €, exonéré de TVA',
    duree: '21 heures',
    modalites: 'Présentiel',
    retirer: 'Orthographe corrigée. Plage 14/09/2026 au 31/12/2028 : dates verrouillées.',
    sessions: ['07 et 08 juin 2027', '17 juin 2027'],
  },
  {
    ...COMMUN,
    reference: '202508335387',
    garder: true,
    offre: 'Recruter en insertion',
    titre: 'Recruter en insertion avec les entreprises : méthodes et outils',
    tarif: '1 365 €, exonéré de TVA',
    duree: '21 heures',
    modalites: 'Présentiel',
    retirer: 'Sessions 2026 closes. Ne pas inventer de dates 2027. Plage jusqu’au 31/12/2028 verrouillée.',
  },
  {
    ...COMMUN,
    reference: '202508335386',
    garder: false,
    offre: 'Recruter en insertion',
    motif: 'Doublon. Action archivée le 31 déc. 2026. Fiche conservée : 202508335387.',
  },
  {
    ...COMMUN,
    reference: '202606396350',
    garder: true,
    offre: 'Prévenir les discriminations',
    tarif: '990 €, exonéré de TVA',
    duree: '11 heures',
    modalites: 'Mixte',
    retirer: 'Sessions 2026 closes. Ne pas inventer de dates 2027.',
  },
  {
    ...COMMUN,
    reference: '202507335325',
    garder: false,
    offre: 'FPA',
    motif: 'Ancienne action à 6 500 € HT. Archivée le 31 déc. 2026. Fiche conservée : 202609425794.',
  },
]

export function actionsAGarder() {
  return RAFAEL_ACTIONS.filter((action) => action.garder)
}

export function actionsACloturer() {
  return RAFAEL_ACTIONS.filter((action) => !action.garder)
}
