/**
 * Fiches Rafael CCP et formations courtes. Tarifs, durées et dates : site uniquement.
 * Aucun lien site tant que la fiche publique n’existe pas.
 */
import { FPA_CCP_MODULES } from '../formations/fpaCcpModules.js'
import { getUpcomingSessions } from '../reunions/dates.js'
import { getProfessionnelleConfigBySlug } from './professionnalisantesConfig.js'

const SITE = 'https://www.atipikrh.com'
const CIP_SESSIONS = 'Du 22 mars 2027 au 22 oct. 2027 (candidatures dès le 3 oct. 2026)'
const FPA_SESSIONS = 'Du 4 mai 2027 au 26 nov. 2027 (candidatures depuis septembre 2026)'
const ATTENTE = 'Attente de validation par les gestionnaires'
const MOTIF_ATTENTE =
  'Fiche créée le 31 déc. 2026. Publication CMaFormation sous 5 jours ouvrés. Ne pas lier le site tant que la fiche publique n’existe pas.'

const CCP_CREEES = {
  'CCP1 CIP': '202612442633',
  'CCP2 CIP': '202612442634',
  'CCP1 FPA': '202612442635',
  'CCP2 FPA': '202612442636',
  'CCP3 FPA': '202612442637',
  'CCP4 FPA': '202612442638',
}

function ficheCreee(fiche) {
  const reference = CCP_CREEES[fiche.offre]
  if (!reference) return fiche
  return {
    ...fiche,
    reference,
    etat: ATTENTE,
    creer: false,
    motif: MOTIF_ATTENTE,
    lienSite: false,
  }
}

function ficheCcpCip(offre, titre, tarif, duree, url) {
  return ficheCreee({
    offre,
    titre,
    tarif,
    duree,
    modalites: 'Présentiel',
    sessions: CIP_SESSIONS,
    urlSite: `${SITE}${url}`,
    lienSite: false,
    creer: true,
    motif: '',
  })
}

function ficheCcpFpa(module) {
  return ficheCreee({
    offre: `CCP${module.id} FPA`,
    titre: module.titreOfficiel,
    tarif: `${Number(module.tarifTtc).toLocaleString('fr-FR').replace(/\u202f/g, ' ')} €, exonéré de TVA`,
    duree: `${module.heuresTotal} h — ${module.heuresCentre} h centre + ${module.heuresStage} h stage`,
    modalites: 'Présentiel',
    sessions: FPA_SESSIONS,
    urlSite: `${SITE}${module.path}`,
    lienSite: false,
    creer: true,
    motif: '',
  })
}

function ficheCourte(slug, modalites) {
  const config = getProfessionnelleConfigBySlug(slug)
  const sessions = getUpcomingSessions(config.sessions)
  return {
    offre: config.titreAffichage,
    titre: config.titreAffichage,
    tarif: `${Number(config.price).toLocaleString('fr-FR').replace(/\u202f/g, ' ')} €, exonéré de TVA`,
    duree: config.dureeLabel || config.timeRequired.replace('PT', '').replace('H', ' heures'),
    modalites,
    sessions: sessions.map((session) => session.dates),
    datesFaq: config.datesFaq,
    urlSite: `${SITE}${config.path}`,
    lienSite: false,
    creer: sessions.length > 0,
    motif: sessions.length
      ? ''
      : 'Ne pas créer : le site n’a plus de session à venir. Ne pas inventer de dates.',
  }
}

export const RAFAEL_FICHES_MANQUANTES = [
  ficheCcpCip(
    'CCP1 CIP',
    'Accueillir pour analyser la demande des personnes et poser les bases d’un diagnostic',
    '3 701,16 €, exonéré de TVA',
    '280 h — 210 h centre + 70 h stage',
    '/formations/ccp1'
  ),
  ficheCcpCip(
    'CCP2 CIP',
    'Accompagner les personnes dans leur parcours d’insertion sociale et professionnelle',
    '2 449,56 €, exonéré de TVA',
    '315 h — 140 h centre + 175 h stage',
    '/formations/ccp2'
  ),
  ...FPA_CCP_MODULES.map(ficheCcpFpa),
  ficheCourte('renforcer-pratique-recrutement-diversite', 'Mixte'),
  ficheCourte('dynamiser-ses-ateliers', 'Présentiel ou distanciel'),
]

export function fichesACreer() {
  return RAFAEL_FICHES_MANQUANTES.filter((fiche) => fiche.creer)
}
