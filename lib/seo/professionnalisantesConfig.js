/**
 * Source unique pour les formations courtes professionnalisantes (SEO, cartes, CTA).
 * Aligné avec pages/_document.js (LocalBusiness) : même origine et coordonnées Lormont.
 */

import { getUpcomingSessions } from '../reunions/dates.js'
import { formatTarifPublicDisplay } from '../tarifs/tarifsCopy.js'
import { CONTACT_FORMATION_COURTE_INCONNUE } from './contactSujet.js'

const TELEPHONE_DISPLAY = '07 83 01 99 55'
const TELEPHONE_E164 = '+33783019955'

export const BASE_URL = 'https://www.atipikrh.com'

/** Coordonnées du centre (identiques au JSON-LD LocalBusiness global). */
const SITE_GEO = {
  '@type': 'GeoCoordinates',
  latitude: 44.8806821,
  longitude: -0.514707,
}

/** Suffixe tarif public des formations inter-entreprises (affichage FormationTarifSection). */
export const PROFESSIONNALISANTE_PRICE_SUFFIX = '/ stagiaire'

/** Réponse SEO / bloc « Quelles dates ? » des fiches courtes. */
export const COURTE_DATES_FAQ = 'Sessions inter-entreprises'

/**
 * Libellé GEO de la prochaine session encore ouverte.
 * @param {Array<{ dates?: string, startIso?: string, endIso?: string, date?: string }>} [sessions]
 * @param {Date} [now]
 */
export function formatCourteDatesFaq(sessions, now = new Date()) {
  const upcoming = getUpcomingSessions(sessions, now)
  if (!upcoming.length) return 'Date à venir'
  return upcoming[0].dates || COURTE_DATES_FAQ
}

const LIEU_COURS = {
  '@type': 'Place',
  name: 'Atipik RH',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '8 Rue du Courant',
    addressLocality: 'Lormont',
    postalCode: '33310',
    addressRegion: 'Nouvelle-Aquitaine',
    addressCountry: 'FR',
  },
}

/** Sessions inter-entreprises — essentiels du numérique. */
const SESSIONS_ESSENTIELS_NUMERIQUE = [
  { titre: 'Session 1 de septembre', dates: '07 et 08 septembre 2026', startIso: '2026-09-07', endIso: '2026-09-08' },
  { titre: 'Session 2 de septembre', dates: '14 et 15 septembre 2026', startIso: '2026-09-14', endIso: '2026-09-15' },
  { titre: "Session 1 d'octobre", dates: '12 et 13 octobre 2026', startIso: '2026-10-12', endIso: '2026-10-13' },
  { titre: "Session 2 d'octobre", dates: '28 et 29 octobre 2026', startIso: '2026-10-28', endIso: '2026-10-29' },
  { titre: 'Session 1 de décembre', dates: '03 et 04 décembre 2026', startIso: '2026-12-03', endIso: '2026-12-04' },
  { titre: 'Session 1 de janvier 2027', dates: '25 et 26 janvier 2027', startIso: '2027-01-25', endIso: '2027-01-26' },
  { titre: 'Session 1 de février 2027', dates: '07 et 08 février 2027', startIso: '2027-02-07', endIso: '2027-02-08' },
  {
    titre: 'Session de 4 jours',
    dates: '13 avril au 5 mai 2027',
    startIso: '2027-04-13',
    endIso: '2027-05-05',
    modalite: 'Distanciel',
    lignes: [
      'Mardi 13 avril 2027, 9h00–12h30',
      'Mardi 20 avril 2027, 9h00–12h30',
      'Mercredi 28 avril 2027, 9h00–12h30',
      'Mercredi 5 mai 2027, 9h00–12h30',
    ],
  },
]

/** Sessions inter-entreprises — IA au service de l'accompagnement. */
const SESSIONS_IA_ACCOMPAGNEMENT = [
  { titre: 'Session 1 de septembre', dates: '21 et 22 septembre 2026', startIso: '2026-09-21', endIso: '2026-09-22' },
  { titre: 'Session 2 de septembre', dates: '28 et 29 septembre 2026', startIso: '2026-09-28', endIso: '2026-09-29' },
  { titre: "Session 1 d'octobre", dates: '26 et 27 octobre 2026', startIso: '2026-10-26', endIso: '2026-10-27' },
  { titre: 'Session 1 de novembre', dates: '09 et 10 novembre 2026', startIso: '2026-11-09', endIso: '2026-11-10' },
  { titre: 'Session 1 de janvier 2027', dates: '21 et 22 janvier 2027', startIso: '2027-01-21', endIso: '2027-01-22' },
  { titre: 'Session 2 de janvier 2027', dates: '28 et 29 janvier 2027', startIso: '2027-01-28', endIso: '2027-01-29' },
  { titre: 'Session 2 de février 2027', dates: '15 et 16 février 2027', startIso: '2027-02-15', endIso: '2027-02-16' },
  {
    titre: 'Session de 2 jours',
    dates: '15 avril au 13 mai 2027',
    startIso: '2027-04-15',
    endIso: '2027-05-13',
    modalite: 'Distanciel',
    lignes: [
      'Jeudi 15 avril 2027, 9h00–12h30',
      'Jeudi 22 avril 2027, 9h00–12h30',
      'Jeudi 29 avril 2027, 9h00–12h30',
      'Jeudi 13 mai 2027, 9h00–12h30',
    ],
  },
]

/** Sessions inter-entreprises — Premiers secours en santé mentale. */
const SESSIONS_PSSM = [
  { titre: 'Session 1 de décembre', dates: '8 et 11 décembre 2026', startIso: '2026-12-08', endIso: '2026-12-11' },
  { titre: 'Session 2 de décembre', dates: '15 et 16 décembre 2026', startIso: '2026-12-15', endIso: '2026-12-16' },
  { titre: 'Session 3 de décembre', dates: '14 et 17 décembre 2026', startIso: '2026-12-14', endIso: '2026-12-17' },
  { titre: 'Session 1 de janvier 2027', dates: '11 et 12 janvier 2027', startIso: '2027-01-11', endIso: '2027-01-12' },
  { titre: 'Session 2 de janvier 2027', dates: '11 et 14 janvier 2027', startIso: '2027-01-11', endIso: '2027-01-14' },
  { titre: 'Session 3 de janvier 2027', dates: '18 et 19 janvier 2027', startIso: '2027-01-18', endIso: '2027-01-19' },
  { titre: 'Session 4 de janvier 2027', dates: '26 et 27 janvier 2027', startIso: '2027-01-26', endIso: '2027-01-27' },
  { titre: 'Session 1 de février 2027', dates: '1er et 4 février 2027', startIso: '2027-02-01', endIso: '2027-02-04' },
  { titre: 'Session 2 de février 2027', dates: '8 et 9 février 2027', startIso: '2027-02-08', endIso: '2027-02-09' },
  { titre: 'Session 3 de février 2027', dates: '16 et 17 février 2027', startIso: '2027-02-16', endIso: '2027-02-17' },
  { titre: 'Session 4 de février 2027', dates: '22 et 25 février 2027', startIso: '2027-02-22', endIso: '2027-02-25' },
  { titre: 'Session 1 de mars 2027', dates: '2 et 3 mars 2027', startIso: '2027-03-02', endIso: '2027-03-03' },
  { titre: 'Session 2 de mars 2027', dates: '8 et 11 mars 2027', startIso: '2027-03-08', endIso: '2027-03-11' },
]

function sessionPresentielDistanciel(titre, presentiel, distanciel, startIso, endIso) {
  return {
    titre,
    dates: `${presentiel} / ${distanciel}`,
    startIso,
    endIso,
    blocs: [
      { modalite: 'Présentiel', dates: presentiel },
      { modalite: 'Distanciel', dates: distanciel },
    ],
  }
}

const SESSIONS_DEVELOPPER_RELATION = [
  sessionPresentielDistanciel(
    'Session de septembre',
    '07 et 08 septembre 2026',
    '14 septembre 2026',
    '2026-09-07',
    '2026-09-14'
  ),
  sessionPresentielDistanciel(
    'Session de décembre',
    '07 et 08 décembre 2026',
    '14 décembre 2026',
    '2026-12-07',
    '2026-12-14'
  ),
  sessionPresentielDistanciel(
    "Session d'avril 2027",
    '08 et 09 avril 2027',
    '26 avril 2027',
    '2027-04-08',
    '2027-04-26'
  ),
]

const SESSIONS_RENFORCER_RELATION = [
  sessionPresentielDistanciel(
    'Session de septembre 2026',
    '14 et 15 septembre 2026',
    '21 septembre 2026',
    '2026-09-14',
    '2026-09-21'
  ),
  sessionPresentielDistanciel(
    'Session de décembre 2026',
    '07 et 08 décembre 2026',
    '14 décembre 2026',
    '2026-12-07',
    '2026-12-14'
  ),
  sessionPresentielDistanciel(
    'Session de juin 2027',
    '07 et 08 juin 2027',
    '17 juin 2027',
    '2027-06-07',
    '2027-06-17'
  ),
]

const SESSIONS_RECRUTER_INSERTION = [
  sessionPresentielDistanciel(
    'Session septembre 2026',
    '14 et 15 septembre 2026',
    '21 septembre 2026',
    '2026-09-14',
    '2026-09-21'
  ),
  sessionPresentielDistanciel(
    'Session de décembre 2026',
    '07 et 08 décembre 2026',
    '14 décembre 2026',
    '2026-12-07',
    '2026-12-14'
  ),
]

const SESSIONS_RECRUTEMENT_INCLUSIF = [
  sessionPresentielDistanciel(
    'Session de septembre',
    '10 septembre 2026',
    '17 septembre 2026 matin',
    '2026-09-10',
    '2026-09-17'
  ),
  sessionPresentielDistanciel(
    'Session de novembre',
    '5 novembre 2026',
    '26 novembre 2026 matin',
    '2026-11-05',
    '2026-11-26'
  ),
  sessionPresentielDistanciel(
    'Session de décembre',
    '3 décembre 2026',
    '10 décembre 2026 matin',
    '2026-12-03',
    '2026-12-10'
  ),
]

const SESSIONS_RECRUTEMENT_DIVERSITE = [
  sessionPresentielDistanciel(
    'Session de novembre',
    '19 novembre 2026',
    '26 novembre 2026 matin',
    '2026-11-19',
    '2026-11-26'
  ),
  sessionPresentielDistanciel(
    'Session de décembre',
    '3 décembre 2026',
    '10 décembre 2026 matin',
    '2026-12-03',
    '2026-12-10'
  ),
]

export const PDF_PSSM_PROGRAMME = '/documents/plaquettes/programme-premiers-secours-sante-mentale.pdf'
export const PDF_ATELIERS_PROGRAMME = '/documents/plaquettes/programme-dynamiser-ses-ateliers.pdf'

export const PROFESSIONNALISANTES_SLUGS = [
  'developper-relation-entreprise',
  'renforcer-relation-entreprise',
  'recruter-insertion-entreprises',
  'renforcer-pratique-recrutement-inclusif',
  'renforcer-pratique-recrutement-diversite',
  'essentiels-du-numerique',
  'intelligence-artificielle-accompagnement',
  'premiers-secours-sante-mentale',
  'dynamiser-ses-ateliers',
]

/** Valeur du <select> de pages/contact.js pour les formations courtes. */
export const CONTACT_SUJET_COURTE = 'formation-courte'

export const professionnalisantesBySlug = {
  'developper-relation-entreprise': {
    slug: 'developper-relation-entreprise',
    path: '/formations/professionnalisantes/developper-relation-entreprise',
    titreAffichage: 'Développer la relation entreprise en insertion professionnelle',
    titreCarte: 'DÉVELOPPER LA RELATION ENTREPRISE EN INSERTION PROFESSIONNELLE',
    titreMenu: 'Développer la relation entreprise en insertion professionnelle',
    sousTitreCarte: 'Apprendre à contacter les entreprises pour proposer des candidats.',
    metaTitle:
      'Formation relation entreprise en insertion professionnelle | Atipik RH Lormont',
    description:
      "Pour les personnes qui accompagnent vers l'emploi. Vous apprenez à contacter les entreprises et à leur proposer des candidats. 21 heures, à Lormont, près de Bordeaux.",
    keywords:
      'formation relation entreprise, insertion professionnelle, conseiller insertion, CIP, accompagnement employeur, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Relation entreprise & insertion professionnelle | Atipik RH',
    courseCode: 'REL-ENT-INS-PRO',
    timeRequired: 'PT21H',
    price: '1365',
    jsonLdDescription:
      "Apprendre à contacter les entreprises pour proposer des candidats. 21 heures, à Lormont, près de Bordeaux.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_DEVELOPPER_RELATION,
  },
  'renforcer-relation-entreprise': {
    slug: 'renforcer-relation-entreprise',
    path: '/formations/professionnalisantes/renforcer-relation-entreprise',
    titreAffichage: 'Renforcer le partenariat avec les entreprises',
    titreCarte: 'RENFORCER LE PARTENARIAT AVEC LES ENTREPRISES',
    titreMenu: 'Renforcer le partenariat avec les entreprises',
    sousTitreCarte: 'Garder le lien avec les entreprises et présenter clairement ce que vous proposez.',
    metaTitle:
      'Formation partenariat avec les entreprises | Atipik RH Lormont',
    description:
      "Pour les personnes qui travaillent déjà avec les entreprises. Vous apprenez à garder le contact et à présenter votre offre. 21 heures, à Lormont, près de Bordeaux.",
    keywords:
      'formation relation entreprise, partenariat entreprise, prospection insertion, valorisation offre, CIP, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Partenariat avec les entreprises | Atipik RH',
    courseCode: 'PART-ENT-INS',
    timeRequired: 'PT21H',
    price: '1365',
    jsonLdDescription:
      "Garder le lien avec les entreprises et présenter clairement son offre. 21 heures, à Lormont.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_RENFORCER_RELATION,
  },
  'recruter-insertion-entreprises': {
    slug: 'recruter-insertion-entreprises',
    path: '/formations/professionnalisantes/recruter-insertion-entreprises',
    titreAffichage:
      'Recruter en insertion avec les entreprises : méthodes et outils',
    titreCarte:
      'RECRUTER EN INSERTION AVEC LES ENTREPRISES : méthodes et outils',
    titreMenu:
      'Recruter en insertion avec les entreprises : méthodes et outils',
    sousTitreCarte: "Aider une entreprise à embaucher une personne en parcours d'insertion.",
    metaTitle:
      'Formation recruter en insertion avec les entreprises | Atipik RH Lormont',
    description:
      "Pour les équipes qui recrutent et les personnes qui accompagnent. Vous apprenez comment une entreprise embauche quelqu'un en parcours d'insertion. 21 heures, à Lormont, près de Bordeaux.",
    keywords:
      'formation recrutement insertion, méthodes recrutement, entreprises, accompagnement RH, CIP, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Recruter en insertion avec les entreprises | Atipik RH',
    courseCode: 'REC-INS-ENT',
    timeRequired: 'PT21H',
    price: '1365',
    jsonLdDescription:
      "Aider une entreprise à embaucher une personne en parcours d'insertion. 21 heures, à Lormont.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_RECRUTER_INSERTION,
  },
  'renforcer-pratique-recrutement-inclusif': {
    slug: 'renforcer-pratique-recrutement-inclusif',
    path: '/formations/professionnalisantes/renforcer-pratique-recrutement-inclusif',
    titreAffichage:
      'Prévenir les discriminations dans le recrutement',
    titreCarte:
      'PRÉVENIR LES DISCRIMINATIONS DANS LE RECRUTEMENT',
    titreMenu:
      'Prévenir les discriminations dans le recrutement',
    sousTitreCarte:
      "Ce qui est interdit à l'embauche, et comment recruter sans écarter des candidats.",
    carteBadge: 'Formation obligatoire',
    metaTitle:
      'Formation prévenir discriminations au recrutement (obligatoire) | Atipik RH',
    description:
      "Formation obligatoire de 11 heures pour les personnes qui recrutent. Vous voyez ce qui est interdit à l'embauche et comment ne pas écarter des candidats. En salle et à distance, à Lormont, près de Bordeaux.",
    keywords:
      'formation discriminations recrutement, formation obligatoire RH, non-discrimination, recrutement équitable, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Prévenir les discriminations au recrutement | Atipik RH',
    courseCode: 'PREC-DISC-REC',
    timeRequired: 'PT11H',
    price: '990',
    jsonLdDescription:
      "Formation obligatoire de 11 heures : ce qui est interdit à l'embauche, et comment recruter sans écarter des candidats.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_RECRUTEMENT_INCLUSIF,
  },
  'renforcer-pratique-recrutement-diversite': {
    slug: 'renforcer-pratique-recrutement-diversite',
    path: '/formations/professionnalisantes/renforcer-pratique-recrutement-diversite',
    titreAffichage: 'Renforcer ses pratiques de recrutement',
    titreCarte: 'RENFORCER SES PRATIQUES DE RECRUTEMENT',
    titreMenu: 'Renforcer ses pratiques de recrutement',
    sousTitreCarte: 'Recruter sur ce que la personne sait faire, pas sur le diplôme ou l’impression.',
    metaTitle:
      'Formation renforcer ses pratiques de recrutement — insertion & RH | Atipik RH',
    description:
      "Pour les équipes qui recrutent. Vous apprenez à choisir sur les compétences, pas sur le diplôme ou la première impression. 11 heures, en salle et à distance, à Lormont, près de Bordeaux.",
    keywords:
      'formation recrutement, pratique recrutements, insertion professionnelle, diversité RH, recrutement inclusif, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Renforcer ses pratiques de recrutement | Atipik RH',
    courseCode: 'RECRUT-DIVERSITE',
    timeRequired: 'PT11H',
    price: '715',
    jsonLdDescription:
      'Recruter sur ce que la personne sait faire, pas sur le diplôme ou la première impression. 11 heures, à Lormont.',
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_RECRUTEMENT_DIVERSITE,
  },
  'essentiels-du-numerique': {
    slug: 'essentiels-du-numerique',
    path: '/formations/professionnalisantes/essentiels-du-numerique',
    titreAffichage: 'Les essentiels du numérique',
    titreCarte: 'LES ESSENTIELS DU NUMÉRIQUE',
    titreMenu: 'Les essentiels du numérique',
    sousTitreCarte: 'Mails, fichiers et outils du quotidien, en salle.',
    groupeSection: 'numerique',
    metaTitle:
      'Formation essentiels du numérique professionnel | Atipik RH Lormont',
    description:
      "Pour les personnes qui accompagnent vers l'emploi. Vous rangez vos mails, vos fichiers et les outils que vous utilisez chaque jour. 14 heures en salle, à Lormont, près de Bordeaux.",
    keywords:
      'formation numérique professionnel, outils collaboratifs, environnement numérique, accompagnement professionnel, CIP, Bordeaux, Lormont, Atipik RH',
    twitterTitle: 'Les essentiels du numérique | Atipik RH',
    courseCode: 'ESS-NUM-PRO',
    timeRequired: 'PT14H',
    dureeLabel: '14 heures (présentiel ou distanciel)',
    price: '970',
    jsonLdDescription:
      'Mails, fichiers et outils du quotidien. 14 heures en salle, à Lormont.',
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_ESSENTIELS_NUMERIQUE,
  },
  'intelligence-artificielle-accompagnement': {
    slug: 'intelligence-artificielle-accompagnement',
    path: '/formations/professionnalisantes/intelligence-artificielle-accompagnement',
    titreAffichage:
      "L'intelligence artificielle au service de l'accompagnement",
    titreCarte:
      "L'INTELLIGENCE ARTIFICIELLE AU SERVICE DE L'ACCOMPAGNEMENT",
    titreMenu:
      "L'intelligence artificielle au service de l'accompagnement",
    sousTitreCarte: "S'en servir dans l'accompagnement, sans remplacer le jugement humain.",
    groupeSection: 'numerique',
    metaTitle:
      "Formation IA et accompagnement professionnel | Atipik RH Lormont",
    description:
      "Pour les personnes qui accompagnent vers l'emploi. Vous apprenez à utiliser l'intelligence artificielle sans qu'elle décide à votre place. 14 heures en salle, à Lormont, près de Bordeaux.",
    keywords:
      'formation intelligence artificielle, IA accompagnement, outils IA professionnels, insertion professionnelle, CIP, Bordeaux, Lormont, Atipik RH',
    twitterTitle: "L'IA au service de l'accompagnement | Atipik RH",
    courseCode: 'IA-ACCOMP-PRO',
    timeRequired: 'PT14H',
    price: '1090',
    jsonLdDescription:
      "Utiliser l'intelligence artificielle dans l'accompagnement, sans remplacer le jugement humain. 14 heures en salle, à Lormont.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_IA_ACCOMPAGNEMENT,
  },
  'premiers-secours-sante-mentale': {
    slug: 'premiers-secours-sante-mentale',
    path: '/formations/professionnalisantes/premiers-secours-sante-mentale',
    titreAffichage: 'Les Premiers Secours en Santé Mentale',
    titreCarte: 'LES PREMIERS SECOURS EN SANTÉ MENTALE',
    titreMenu: 'Les Premiers Secours en Santé Mentale',
    sousTitreCarte: 'Repérer une crise, écouter sans juger, orienter vers l’aide adaptée.',
    groupeSection: 'sante',
    metaTitle: 'Formation Premiers Secours en Santé Mentale | Atipik RH Lormont',
    description:
      'Formation PSSM à Lormont : 14 heures en salle. Repérer les signes de fragilité, adopter une écoute adaptée et orienter, sans poser de diagnostic. 250 €, exonéré de TVA par stagiaire.',
    keywords:
      'premiers secours en santé mentale, formation PSSM Lormont, PSSM Bordeaux, santé mentale au travail, formation QVCT, Atipik RH',
    twitterTitle: 'Premiers Secours en Santé Mentale | Atipik RH',
    courseCode: 'PSSM-PRO',
    timeRequired: 'PT14H',
    price: '250',
    jsonLdDescription:
      'Aide de premiers secours en santé mentale jusqu’à une aide professionnelle. 14 heures en salle, à Lormont.',
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: COURTE_DATES_FAQ,
    sessions: SESSIONS_PSSM,
    pdfProgramme: PDF_PSSM_PROGRAMME,
  },
  'dynamiser-ses-ateliers': {
    slug: 'dynamiser-ses-ateliers',
    path: '/formations/professionnalisantes/dynamiser-ses-ateliers',
    titreAffichage: 'Dynamiser ses ateliers',
    titreCarte: 'DYNAMISER SES ATELIERS',
    titreMenu: 'Dynamiser ses ateliers',
    sousTitreCarte: "De la participation à l'engagement de vos publics.",
    groupeSection: 'ateliers',
    metaTitle: 'Formation dynamiser ses ateliers | Atipik RH Lormont',
    description:
      "Pour les personnes qui animent déjà des ateliers. Deux formats, 14 heures plus un retour d'expérience, à Lormont. Tarif inter : 910 €, exonéré de TVA. Intra sur étude.",
    keywords:
      "dynamiser ses ateliers, formation animation participative, ludopédagogie, outils numériques animation, IA ateliers, Bordeaux, Lormont, Atipik RH",
    twitterTitle: 'Dynamiser ses ateliers | Atipik RH',
    courseCode: 'DYN-ATELIERS',
    timeRequired: 'PT14H',
    dureeLabel: "14 heures + retour d'expérience",
    price: '910',
    jsonLdDescription:
      "Rendre ses ateliers plus participatifs et plus engageants. 14 heures plus un retour d'expérience, à Lormont. Tarif inter 910 €, exonéré de TVA.",
    sujetContact: CONTACT_SUJET_COURTE,
    datesFaq: 'Date à venir',
    pdfProgramme: PDF_ATELIERS_PROGRAMME,
  },
}

/**
 * @param {string} slug
 */
export function getProfessionnelleConfigBySlug(slug) {
  const config = professionnalisantesBySlug[slug]
  if (!config) return null
  if (!config.sessions?.length) return config
  return { ...config, datesFaq: formatCourteDatesFaq(config.sessions) }
}

/**
 * @param {string} timeRequired
 */
function libelleDureeCourte(timeRequired) {
  const m = /^PT(\d+)H$/i.exec(timeRequired || '')
  if (!m) return 'Durée indiquée sur la fiche'
  const h = parseInt(m[1], 10)
  if (h === 11) return '11 h (mixed learning)'
  if (h === 14) return '14 h (présentiel)'
  if (h === 21) return '21 h (mixed learning)'
  return `${h} h`
}

/**
 * Réponses immédiates d’une fiche courte, source unique UI + JSON-LD.
 * @param {string} slug
 */
export function getCourteQuickAnswers(slug) {
  const c = getProfessionnelleConfigBySlug(slug)
  if (!c) return []
  const display = formatTarifPublicDisplay(c.price, { suffix: PROFESSIONNALISANTE_PRICE_SUFFIX })
  return [
    { question: 'Quelle formation ?', answer: c.titreAffichage },
    { question: 'Pour quel public ?', answer: "Professionnels de l'accompagnement, de l'insertion et du recrutement." },
    { question: 'Quels prérequis ?', answer: 'Aucun diplôme requis — formation continue professionnelle.' },
    { question: 'Quelle durée ?', answer: c.dureeLabel || libelleDureeCourte(c.timeRequired) },
    { question: 'Où ?', answer: 'Atipik RH — 8 rue du Courant, 33310 Lormont.' },
    { question: 'Quel programme ?', answer: 'Voir le programme détaillé.', href: '#programme' },
    { question: 'Quelle certification ?', answer: 'Attestation de formation (hors titre RNCP).' },
    { question: 'Quels débouchés ?', answer: 'Montée en compétences dans votre pratique professionnelle.' },
    {
      question: 'Quel tarif public ?',
      answer: `${display.amount} €, exonéré de TVA ${display.suffix}`.trim(),
      href: '#tarifs',
    },
    {
      question: 'Quelles dates ?',
      answer: c.datesFaq || 'Sessions inter-entreprises',
      href: c.sessions?.length ? '#dates' : undefined,
    },
    { question: 'Comment candidater ?', answer: 'Contactez-nous — pas de dossier titre CIP/FPA.' },
    {
      question: 'Comment nous joindre ?',
      answer: `${TELEPHONE_DISPLAY} ou formulaire contact.`,
      href: `tel:${TELEPHONE_E164}`,
      external: true,
    },
  ]
}

/** JSON-LD FAQPage aligné sur les réponses visibles de la fiche courte. */
export function buildCourteFaqJsonLd(slug) {
  const items = getCourteQuickAnswers(slug)
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * Valide le slug d'une formation courte (query `formation` ou select contact).
 * @param {string} [raw]
 * @returns {string}
 */
export function resolveFormationCourteSlug(raw) {
  const slug = typeof raw === 'string' ? raw.trim() : ''
  if (!slug) return ''
  if (slug === CONTACT_FORMATION_COURTE_INCONNUE) return slug
  if (PROFESSIONNALISANTES_SLUGS.includes(slug)) return slug
  return ''
}

/**
 * Lien contact avec sujet du select, slug module et intitulé dans le message.
 * @param {string} slug
 */
export function getFormationContactHref(slug) {
  const c = professionnalisantesBySlug[slug]
  if (!c) return `/contact?sujet=${CONTACT_SUJET_COURTE}`
  const params = new URLSearchParams()
  params.set('sujet', CONTACT_SUJET_COURTE)
  params.set('formation', c.slug)
  params.set('message', `Demande d'information : ${c.titreAffichage}`)
  return `/contact?${params.toString()}`
}

/**
 * Lien « être rappelé » pour une fiche courte.
 * @param {string} [slug]
 */
export function getCourteRappelHref(slug) {
  const c = slug ? professionnalisantesBySlug[slug] : null
  const params = new URLSearchParams()
  params.set('sujet', CONTACT_SUJET_COURTE)
  if (c) params.set('formation', c.slug)
  params.set(
    'message',
    c
      ? `Je souhaite être rappelé au sujet de la formation « ${c.titreAffichage} ».`
      : 'Je souhaite être rappelé au sujet des formations courtes professionnalisantes.'
  )
  return `/contact?${params.toString()}`
}

/**
 * Lien contact du hub formations courtes.
 */
export function getCourteHubContactHref() {
  const params = new URLSearchParams()
  params.set('sujet', CONTACT_SUJET_COURTE)
  return `/contact?${params.toString()}`
}

function sessionIsDistanciel(session) {
  if (session.blocs?.length) {
    return session.blocs.every((bloc) => bloc.modalite === 'Distanciel')
  }
  return session.modalite === 'Distanciel'
}

function buildCourseInstances(c) {
  const sessions = getUpcomingSessions(c.sessions)
  if (!sessions.length) return undefined
  return sessions.map((session) => {
    const distanciel = sessionIsDistanciel(session)
    return {
      '@type': 'CourseInstance',
      name: session.titre,
      courseMode: distanciel ? 'Online' : 'Onsite',
      startDate: session.startIso,
      endDate: session.endIso,
      ...(distanciel ? {} : { location: LIEU_COURS }),
    }
  })
}

/** Objet JSON-LD Course pour schema.org */
export function buildJsonLdCourse(c) {
  const url = `${BASE_URL}${c.path}`
  const hasCourseInstance = buildCourseInstances(c)
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.titreAffichage,
    description: c.jsonLdDescription,
    provider: {
      '@type': 'Organization',
      name: 'Atipik RH',
      url: BASE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '8 Rue du Courant',
        addressLocality: 'Lormont',
        postalCode: '33310',
        addressRegion: 'Nouvelle-Aquitaine',
        addressCountry: 'FR',
      },
      geo: SITE_GEO,
    },
    courseCode: c.courseCode,
    educationalLevel: 'Formation continue',
    timeRequired: c.timeRequired,
    offers: {
      '@type': 'Offer',
      price: Number(c.price).toFixed(2),
      priceCurrency: 'EUR',
      description: 'Tarif Inter, exonéré de TVA / stagiaire',
      availability: 'https://schema.org/InStock',
    },
    url,
    ...(hasCourseInstance ? { hasCourseInstance } : {}),
  }
}

export const FORMATION_PRO_LIST = PROFESSIONNALISANTES_SLUGS.map((slug) => ({
  slug,
  ...professionnalisantesBySlug[slug],
}))

/**
 * Mots-clés agrégés pour la page hub (évite les doublons grossiers).
 */
export function buildFormationProHubKeywords() {
  const seen = new Set()
  const out = []
  for (const slug of PROFESSIONNALISANTES_SLUGS) {
    const raw = professionnalisantesBySlug[slug].keywords || ''
    for (const part of raw.split(',')) {
      const k = part.trim().toLowerCase()
      if (!k || seen.has(k)) continue
      seen.add(k)
      out.push(part.trim())
    }
  }
  return out.join(', ')
}

/**
 * JSON-LD hub : CollectionPage + ItemList pointant vers les fiches (cohérent géo / organisme).
 * @param {{ title: string, description: string }} pageMeta
 */
export function buildJsonLdFormationProHub(pageMeta) {
  const hubPath = '/formations/courtes-professionnalisantes'
  const pageUrl = `${BASE_URL}${hubPath}`
  const itemListElement = PROFESSIONNALISANTES_SLUGS.map((slug, index) => {
    const c = professionnalisantesBySlug[slug]
    return {
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: c.titreAffichage,
        url: `${BASE_URL}${c.path}`,
        description: c.jsonLdDescription || c.description,
      },
    }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageMeta.title,
        description: pageMeta.description,
        inLanguage: 'fr-FR',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          name: 'Atipik RH',
          url: BASE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Atipik RH',
          url: BASE_URL,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '8 Rue du Courant',
            addressLocality: 'Lormont',
            postalCode: '33310',
            addressRegion: 'Nouvelle-Aquitaine',
            addressCountry: 'FR',
          },
          geo: SITE_GEO,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: itemListElement.length,
          itemListElement,
        },
      },
    ],
  }
}
