/**
 * Textes VAE à coller dans Digiforma, Rafael et France VAE.
 * Les tarifs, la promesse et les URL viennent de vaeOffre.js.
 * Après un changement de tarif ou de promesse : npm run seo:vae-supports
 */

import { MENTION_FRAIS_CERTIFICATION_INCLUS } from '../tarifs/tarifsCopy.js'
import {
  VAE_ADRESSE,
  VAE_DUREE,
  VAE_OFFRE_CIP,
  VAE_OFFRE_FPA,
  VAE_PROMESSE,
  VAE_URLS,
} from './vaeOffre.js'

export { VAE_ADRESSE, VAE_DUREE, VAE_PROMESSE, VAE_URLS }

const ETAPES = `1. Analyse de la situation et du projet professionnel
2. Vérification de la faisabilité de la démarche VAE
3. Confirmation de la certification visée
4. Constitution du dossier de faisabilité
5. Accompagnement à la rédaction du dossier de validation
6. Préparation à l’entretien devant le jury
7. Analyse des suites en cas de validation partielle
8. Orientation vers une formation complémentaire si besoin`

function ficheVae(offre) {
  return {
    titre: offre.titreLong,
    urlSite: offre.urlSite,
    tarif: offre.tarifPublic,
    duree: VAE_DUREE,
    adresse: VAE_ADRESSE,
    resume: `${VAE_PROMESSE} ATIPIK RH accompagne la VAE du titre ${offre.titreLong} (${offre.rncp}) à Lormont, près de Bordeaux : faisabilité, dossier de faisabilité, dossier de validation, préparation au jury et suites en cas de validation partielle. Tarif public : ${offre.tarifPublic}, ${MENTION_FRAIS_CERTIFICATION_INCLUS.toLowerCase()} ${VAE_DUREE}. Présentiel ou distanciel.`,
    objectifs: `Clarifier le projet VAE.
Vérifier la faisabilité et confirmer le titre visé.
Constituer le dossier de faisabilité puis le dossier de validation.
Préparer l’entretien devant le jury.
Analyser les suites en cas de validation partielle.`,
    public: offre.publicVise,
    prerequis: `Expérience en lien avec le titre visé. Aucun diplôme n’est requis. Aucune durée minimale d’expérience n’est exigée par ATIPIK RH : la faisabilité se vérifie au regard du référentiel.`,
    contenu: ETAPES,
    lieu: VAE_ADRESSE,
    aCorriger: [
      'Rafael : remplacer « rédaction du dossier professionnel » par l’accompagnement complet, de la faisabilité au jury.',
      'Rafael : remplacer « TTC » et les anciens montants par le tarif public exonéré de TVA.',
      'Rafael : retirer « frais de jurys hors tarif » ; les frais de certification sont inclus.',
      'Rafael : remplacer la modalité « Sans objet » par « Présentiel à Lormont ou distanciel ».',
      'Rafael : retirer toute durée minimale d’expérience (1 an ou 3 ans).',
      `Ne pas publier l’URL ${offre.urlSite} tant que lienSite reste false.`,
    ],
  }
}

export const VAE_SUPPORT_CIP = ficheVae(VAE_OFFRE_CIP)
export const VAE_SUPPORT_FPA = ficheVae(VAE_OFFRE_FPA)
export const VAE_SUPPORTS = [VAE_SUPPORT_CIP, VAE_SUPPORT_FPA]
