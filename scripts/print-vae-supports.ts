/**
 * Affiche les textes VAE à coller dans Digiforma, Rafael et France VAE.
 * Usage : npm run seo:vae-supports
 */
import { VAE_PROMESSE, VAE_SUPPORTS, VAE_URLS } from '../lib/seo/vaeSupports.js'

function bloc(titre: string, corps: string): void {
  console.log(`\n${'─'.repeat(72)}\n${titre}\n\n${corps}`)
}

function main(): void {
  console.log('Supports VAE ATIPIK RH — textes à coller, sans publication automatique.')
  console.log('Source unique : lib/seo/vaeOffre.js. Relancer après chaque changement de tarif ou de promesse.\n')
  console.log(`Promesse : ${VAE_PROMESSE}`)
  console.log(`Pilier : ${VAE_URLS.pilier}`)
  console.log(`Contact : ${VAE_URLS.contact}`)

  for (const fiche of VAE_SUPPORTS) {
    bloc(fiche.titre, [
      `URL site : ${fiche.urlSite}`,
      `Tarif : ${fiche.tarif}`,
      `Durée : ${fiche.duree}`,
      `Lieu : ${fiche.lieu}`,
      '',
      'Résumé',
      fiche.resume,
      '',
      'Objectifs',
      fiche.objectifs,
      '',
      'Public',
      fiche.public,
      '',
      'Prérequis',
      fiche.prerequis,
      '',
      'Contenu',
      fiche.contenu,
      '',
      'À corriger sur la fiche actuelle',
      ...fiche.aCorriger.map((ligne) => `- ${ligne}`),
    ].join('\n'))
  }
}

main()
