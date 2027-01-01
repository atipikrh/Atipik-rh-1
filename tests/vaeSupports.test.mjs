import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  VAE_ADRESSE,
  VAE_H1,
  VAE_OFFRE_CIP,
  VAE_OFFRE_FPA,
  VAE_PROMESSE,
  VAE_TARIF_DES,
  VAE_URLS,
} from '../lib/seo/vaeOffre.js'
import {
  VAE_SUPPORT_CIP,
  VAE_SUPPORT_FPA,
} from '../lib/seo/vaeSupports.js'
import { CAMPAGNES_SEA_SUIVANTES } from '../lib/seo/reglagesSea.js'
import { actionsAGarder } from '../lib/seo/rafaelAlignement.js'

describe('source unique offre VAE', () => {
  it('publie les tarifs déjà affichés sur le site', () => {
    assert.equal(VAE_OFFRE_CIP.montant, 2950)
    assert.equal(VAE_OFFRE_FPA.montant, 2850)
    assert.equal(VAE_OFFRE_CIP.tarifPublic, '2 950 €, exonéré de TVA')
    assert.equal(VAE_OFFRE_FPA.tarifPublic, '2 850 €, exonéré de TVA')
    assert.equal(VAE_TARIF_DES, '2 850 €')
    assert.equal(VAE_H1, 'Accompagnement VAE complet, de la faisabilité au jury, chez Atipik RH')
  })
})

describe('textes supports VAE', () => {
  it('reprend tarifs, promesse et URL de vaeOffre.js', () => {
    assert.equal(VAE_SUPPORT_CIP.tarif, VAE_OFFRE_CIP.tarifPublic)
    assert.equal(VAE_SUPPORT_FPA.tarif, VAE_OFFRE_FPA.tarifPublic)
    assert.equal(VAE_SUPPORT_CIP.urlSite, VAE_URLS.cip)
    assert.equal(VAE_SUPPORT_FPA.urlSite, VAE_URLS.fpa)
    assert.equal(VAE_SUPPORT_CIP.lieu, VAE_ADRESSE)
    assert.match(VAE_SUPPORT_CIP.resume, new RegExp(VAE_PROMESSE.slice(0, 24)))
    assert.match(VAE_SUPPORT_CIP.resume, /faisabilité/)
    assert.match(VAE_SUPPORT_FPA.resume, /jury/)
    assert.equal(VAE_SUPPORT_CIP.resume.includes('TTC'), false)
    assert.equal(VAE_SUPPORT_FPA.lieu.includes('Professeur Vincent'), false)
    assert.match(VAE_SUPPORT_CIP.prerequis, /Aucune durée minimale/)
    assert.equal(VAE_SUPPORT_CIP.contenu.includes('8. Orientation'), true)
  })

  it('liste les écarts Rafael encore à corriger à la main', () => {
    const corrections = VAE_SUPPORT_CIP.aCorriger.join(' ')
    assert.match(corrections, /TTC/)
    assert.match(corrections, /Sans objet/)
    assert.match(corrections, /3 ans/)
    assert.match(corrections, /Lien site/)
    assert.match(corrections, /atipikrh.com\/vae\/titre-cip/)
  })
})

describe('consommateurs de la source VAE', () => {
  it('aligne Rafael, SEA et satellites sur vaeOffre.js', () => {
    const vaeCip = actionsAGarder().find((action) => action.reference === '202607396706')
    const vaeFpa = actionsAGarder().find((action) => action.reference === '202609425810')
    assert.equal(vaeCip.tarif, VAE_OFFRE_CIP.tarifPublic)
    assert.equal(vaeFpa.tarif, VAE_OFFRE_FPA.tarifPublic)
    const campagne = CAMPAGNES_SEA_SUIVANTES.find((item) => item.id === 'vae')
    const cipFpa = campagne.groupes.find((groupe) => groupe.id === 'vae-cip-fpa')
    assert.equal(cipFpa.annonces.descriptions[0].includes(VAE_TARIF_DES), true)
    const facts = readFileSync(new URL('../lib/seo/intentLandings.js', import.meta.url), 'utf8')
    assert.match(facts, /VAE_OFFRE_CIP/)
    assert.match(facts, /VAE_OFFRE_FPA/)
  })

  it('branche briefs, page pilier et citations sur vaeOffre.js', () => {
    const briefs = readFileSync(new URL('../lib/seo/content-briefs.ts', import.meta.url), 'utf8')
    const page = readFileSync(new URL('../pages/vae/index.js', import.meta.url), 'utf8')
    const citations = readFileSync(new URL('../lib/seo/citations.ts', import.meta.url), 'utf8')
    assert.match(briefs, /from '\.\/vaeOffre\.js'/)
    assert.match(briefs, /h1: VAE_H1/)
    assert.match(page, /from '..\/..\/lib\/seo\/vaeOffre'/)
    assert.match(page, /\{VAE_H1\}/)
    assert.match(page, /\{VAE_PROMESSE\}/)
    assert.match(citations, /VAE_OFFRE_CIP/)
    assert.equal(VAE_OFFRE_CIP.metaTitle.length <= 65, true)
    assert.equal(VAE_OFFRE_FPA.metaDescription.length <= 160, true)
  })
})
