import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  RAFAEL_FICHES_MANQUANTES,
  fichesACreer,
} from '../lib/seo/rafaelFichesManquantes.js'

const CERTIFIANTE = readFileSync(new URL('../lib/seo/certifiantesConfig.js', import.meta.url), 'utf8')

describe('fiches Rafael manquantes', () => {
  it('reprend les tarifs et dates du site', () => {
    const ccp1 = RAFAEL_FICHES_MANQUANTES.find((fiche) => fiche.offre === 'CCP1 CIP')
    assert.equal(ccp1.tarif, '3 701,16 €, exonéré de TVA')
    assert.equal(ccp1.duree.includes('280 h'), true)
    assert.equal(ccp1.sessions.includes('22 mars 2027'), true)
    assert.equal(CERTIFIANTE.includes(ccp1.tarif), true)
    assert.equal(CERTIFIANTE.includes(ccp1.duree), true)
    assert.equal(CERTIFIANTE.includes(ccp1.sessions), true)
    const ccp4 = RAFAEL_FICHES_MANQUANTES.find((fiche) => fiche.offre === 'CCP4 FPA')
    assert.equal(ccp4.tarif, '1 931 €, exonéré de TVA')
    assert.equal(ccp4.sessions.includes('4 mai 2027'), true)
    assert.equal(CERTIFIANTE.includes(ccp4.tarif), true)
    assert.equal(CERTIFIANTE.includes(ccp4.sessions), true)
  })

  it('enregistre les fiches CCP créées et n’en crée plus', () => {
    assert.deepEqual(fichesACreer(), [])
    const refs = RAFAEL_FICHES_MANQUANTES.filter((fiche) => fiche.reference).map(
      (fiche) => `${fiche.offre}:${fiche.reference}`
    )
    assert.deepEqual(refs, [
      'CCP1 CIP:202612442633',
      'CCP2 CIP:202612442634',
      'CCP1 FPA:202612442635',
      'CCP2 FPA:202612442636',
      'CCP3 FPA:202612442637',
      'CCP4 FPA:202612442638',
    ])
    const diversite = RAFAEL_FICHES_MANQUANTES.find((fiche) =>
      fiche.offre.includes('pratiques de recrutement')
    )
    assert.equal(diversite.creer, false)
    assert.equal(diversite.sessions.length, 0)
    const ateliers = RAFAEL_FICHES_MANQUANTES.find((fiche) => fiche.offre === 'Dynamiser ses ateliers')
    assert.equal(ateliers.creer, false)
    assert.equal(ateliers.datesFaq, 'Date à venir')
    assert.equal(RAFAEL_FICHES_MANQUANTES.every((fiche) => fiche.lienSite === false), true)
  })
})
