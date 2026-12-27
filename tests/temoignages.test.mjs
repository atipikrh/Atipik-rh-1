import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  GOOGLE_AVIS_CHECKED_AT,
  GOOGLE_AVIS_COUNT,
  GOOGLE_NOTE,
  TEMOIGNAGES_BILAN,
  TEMOIGNAGES_PAR_OFFRE,
  TEMOIGNAGES_PAR_PAGE,
  getTemoignagesOffre,
  getTemoignagesPage,
} from '../lib/seo/temoignages.js'

const OFFRES = ['bilan', 'cip', 'fpa', 'vae', 'formation']
const PAGES_AVEC_CARTES = [
  'bilan',
  'cip',
  'ccp1',
  'ccp2',
  'ccp3',
  'fpa',
  'vae',
  'formations-hub',
]
const PAGES_SANS_CARTES = [
  'fpa-ccp',
  'vae-titre-cip',
  'vae-titre-fpa',
  'courtes-hub',
  'courte-dynamiser-ses-ateliers',
  'courte-developper-relation-entreprise',
  'courte-premiers-secours-sante-mentale',
  'courte-intelligence-artificielle-accompagnement',
  'courte-essentiels-du-numerique',
  'courte-recruter-insertion-entreprises',
  'courte-renforcer-pratique-recrutement-diversite',
  'courte-renforcer-pratique-recrutement-inclusif',
  'courte-renforcer-relation-entreprise',
]

describe('témoignages publiés', () => {
  it('fige la note Google relue sur la fiche', () => {
    assert.equal(GOOGLE_NOTE, 4.9)
    assert.equal(GOOGLE_AVIS_COUNT, 61)
    assert.equal(GOOGLE_AVIS_CHECKED_AT, '2026-12-27')
  })

  it('expose un sous-titre pour chaque offre', () => {
    for (const offre of OFFRES) {
      const pack = getTemoignagesOffre(offre)
      assert.equal(Boolean(pack.subtitle), true)
    }
  })

  it('aligne les avis bilan, CIP et VAE sur l’offre', () => {
    assert.equal(TEMOIGNAGES_BILAN.length, 3)
    for (const avis of TEMOIGNAGES_PAR_OFFRE.bilan.items) {
      assert.match(avis.citation, /bilan de compétences/i)
    }
    for (const avis of TEMOIGNAGES_PAR_OFFRE.cip.items) {
      assert.match(avis.citation, /CIP|Conseiller en insertion professionnelle/i)
    }
    assert.equal(TEMOIGNAGES_PAR_OFFRE.vae.items.length, 2)
    for (const avis of TEMOIGNAGES_PAR_OFFRE.vae.items) {
      assert.match(avis.citation, /VAE/)
    }
  })

  it('n’attribue pas les avis formation à une courte ou au titre FPA', () => {
    assert.match(TEMOIGNAGES_PAR_OFFRE.fpa.subtitle, /centre Atipik RH/)
    assert.doesNotMatch(TEMOIGNAGES_PAR_OFFRE.formation.subtitle, /courte/i)
    assert.doesNotMatch(TEMOIGNAGES_PAR_OFFRE.fpa.subtitle, /FPA/)
    assert.doesNotMatch(getTemoignagesPage('fpa-ccp').subtitle, /FPA/)
    assert.doesNotMatch(getTemoignagesPage('courtes-hub').subtitle, /courte/i)
  })

  it('n’affiche chaque citation et chaque id qu’une seule fois', () => {
    const ids = []
    const citations = []
    for (const pack of Object.values(TEMOIGNAGES_PAR_PAGE)) {
      assert.equal(Boolean(pack.subtitle), true)
      for (const avis of pack.items) {
        assert.equal(Boolean(avis.nom && avis.citation && avis.initiale && avis.id), true)
        ids.push(avis.id)
        citations.push(avis.citation)
      }
    }
    assert.equal(new Set(ids).size, ids.length)
    assert.equal(new Set(citations).size, citations.length)
  })

  it('autorise les pages sans carte quand aucun avis unique ne reste', () => {
    for (const page of PAGES_AVEC_CARTES) {
      const pack = getTemoignagesPage(page)
      assert.equal(pack.items.length >= 2, true)
    }
    for (const page of PAGES_SANS_CARTES) {
      const pack = getTemoignagesPage(page)
      assert.equal(pack.items.length, 0)
      assert.equal(Boolean(pack.subtitle), true)
    }
  })

  it('garde des avis CIP distincts sur le pilier et les CCP', () => {
    const cipIds = getTemoignagesPage('cip').items.map((avis) => avis.id)
    for (const page of ['ccp1', 'ccp2', 'ccp3']) {
      for (const avis of getTemoignagesPage(page).items) {
        assert.equal(cipIds.includes(avis.id), false)
        assert.match(
          avis.citation,
          /CIP|Cip|conseiller en insertion professionnelle|conseillère en insertion professionnelle/i
        )
      }
    }
  })
})
