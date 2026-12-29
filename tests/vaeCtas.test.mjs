import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  getVaeContactHref,
  getVaeFaisabiliteHref,
  getVaeRappelHref,
  VAE_MESSAGE_FAISABILITE,
  VAE_MESSAGE_RAPPEL,
} from '../lib/seo/vaeCtas.js'
import { CAMPAGNES_SEA_SUIVANTES, REGLAGES_SEA } from '../lib/seo/reglagesSea.js'

describe('CTA page VAE', () => {
  it('envoie le CTA principal vers le contact VAE, sans UTM', () => {
    const href = getVaeContactHref()
    assert.equal(href, '/contact?sujet=vae')
    assert.doesNotMatch(href, /utm_/)
  })

  it('préremplit la vérification de faisabilité', () => {
    const href = getVaeFaisabiliteHref()
    const params = new URLSearchParams(href.split('?')[1])
    assert.equal(params.get('sujet'), 'vae')
    assert.equal(params.get('message'), VAE_MESSAGE_FAISABILITE)
    assert.match(params.get('message') || '', /faisabilité/)
    assert.doesNotMatch(href, /utm_/)
  })

  it('préremplit la demande de rappel', () => {
    const href = getVaeRappelHref()
    const params = new URLSearchParams(href.split('?')[1])
    assert.equal(params.get('sujet'), 'vae')
    assert.equal(params.get('message'), VAE_MESSAGE_RAPPEL)
    assert.match(params.get('message') || '', /rappelé/)
    assert.doesNotMatch(href, /utm_/)
  })
})

describe('groupes SEA VAE', () => {
  it('prépare 4 groupes, campagne toujours éteinte', () => {
    const campagne = CAMPAGNES_SEA_SUIVANTES.find((item) => item.id === 'vae')
    assert.ok(campagne)
    assert.equal(campagne.actifAuLancement, false)
    assert.equal(REGLAGES_SEA.diffusionPayante, false)
    assert.equal(campagne.groupes.length, 4)
    assert.deepEqual(
      campagne.groupes.map((groupe) => groupe.id),
      ['accompagnement-vae', 'dossiers-vae', 'vae-cip-fpa', 'vae-locale']
    )
    for (const groupe of campagne.groupes) {
      assert.equal(new URL(groupe.urlFinale).pathname, '/vae')
      assert.ok(groupe.motsCles.length >= 4)
    }
    const cipFpa = campagne.groupes.find((groupe) => groupe.id === 'vae-cip-fpa')
    assert.equal(cipFpa.urlsSatellites.length, 2)
    assert.equal(new URL(cipFpa.urlsSatellites[0]).pathname, '/vae/titre-cip')
    assert.equal(new URL(cipFpa.urlsSatellites[1]).pathname, '/vae/titre-fpa')
  })

  it('respecte les limites Google Ads des titres et descriptions', () => {
    const campagne = CAMPAGNES_SEA_SUIVANTES.find((item) => item.id === 'vae')
    for (const groupe of campagne.groupes) {
      assert.ok(groupe.annonces.titres.length >= 3)
      assert.ok(groupe.annonces.descriptions.length >= 2)
      for (const titre of groupe.annonces.titres) {
        assert.ok(titre.length <= 30, `titre trop long (${groupe.id}): ${titre}`)
      }
      for (const description of groupe.annonces.descriptions) {
        assert.ok(description.length <= 90, `description trop longue (${groupe.id}): ${description}`)
      }
    }
  })
})
