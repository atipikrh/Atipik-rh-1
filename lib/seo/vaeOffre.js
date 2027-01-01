/**
 * Source unique de l’offre VAE publiée sur le site.
 * Tarifs, promesse, durée et URL : pages, briefs, Rafael, SEA et supports lisent ici.
 */

import { MENTION_EXONERATION_TVA } from '../tarifs/tarifsCopy.js'

const BASE_URL = 'https://www.atipikrh.com'

export const VAE_H1 = 'Accompagnement VAE complet, de la faisabilité au jury, chez Atipik RH'
export const VAE_PROMESSE =
  'Un accompagnement VAE complet pour clarifier votre projet, sécuriser votre démarche et préparer la suite de votre parcours.'
export const VAE_PROMESSE_COURTE = 'Un accompagnement VAE complet, de la faisabilité au jury.'
export const VAE_DUREE = 'Jusqu’à 30 heures de face à face'
export const VAE_ADRESSE = '8 rue du Courant, 33310 Lormont'
export const VAE_PARCOURS = 'De la faisabilité au jury, y compris en cas de validation partielle'

function formatMontant(montant) {
  return `${String(montant).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} €`
}

function creerOffre({ id, titreCourt, titreLong, rncp, montant, path, publicVise }) {
  const tarifCourt = formatMontant(montant)
  return {
    id,
    titreCourt,
    titreLong,
    rncp,
    montant,
    prixAffiche: tarifCourt.replace(' €', ''),
    tarifCourt,
    tarifPublic: `${tarifCourt}, ${MENTION_EXONERATION_TVA}`,
    path,
    urlSite: `${BASE_URL}${path}`,
    publicVise,
    metaTitle: `VAE titre ${titreCourt} à Lormont | ${tarifCourt} | Atipik RH`,
    metaDescription: `Accompagnement VAE ${titreCourt} à Lormont : faisabilité, dossiers, jury. ${tarifCourt}, ${MENTION_EXONERATION_TVA}, frais de certification inclus.`,
    h1: `Accompagnement VAE du titre ${titreCourt} à Lormont`,
  }
}

export const VAE_OFFRE_CIP = creerOffre({
  id: 'cip',
  titreCourt: 'CIP',
  titreLong: 'Conseiller en insertion professionnelle (CIP)',
  rncp: 'RNCP 37274, niveau 5',
  montant: 2950,
  path: '/vae/titre-cip',
  publicVise:
    'Professionnels de l’insertion : salarié, demandeur d’emploi, indépendant, bénévole ou volontaire, avec une expérience en lien avec le titre CIP.',
})

export const VAE_OFFRE_FPA = creerOffre({
  id: 'fpa',
  titreCourt: 'FPA',
  titreLong: 'Formateur professionnel d’adultes (FPA)',
  rncp: 'RNCP 37275, niveau 5',
  montant: 2850,
  path: '/vae/titre-fpa',
  publicVise:
    'Professionnels de la formation d’adultes : salarié, demandeur d’emploi, indépendant, bénévole ou volontaire, avec une expérience en lien avec le titre FPA.',
})

export const VAE_TARIF_DES = [VAE_OFFRE_CIP, VAE_OFFRE_FPA]
  .map((offre) => offre.montant)
  .sort((a, b) => a - b)
  .map(formatMontant)[0]

export const VAE_URLS = {
  pilier: `${BASE_URL}/vae`,
  cip: VAE_OFFRE_CIP.urlSite,
  fpa: VAE_OFFRE_FPA.urlSite,
  contact: `${BASE_URL}/contact?sujet=vae`,
}
