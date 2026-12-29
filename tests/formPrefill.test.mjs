import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildContactPrefill,
  initialContactForm,
  pickContactQuery,
} from '../lib/seo/contactPrefill.js'
import { resolveInscriptionFormation } from '../lib/inscriptionPrefill.js'
import {
  parseCookieConsent,
  isCookieConsentPending,
} from '../lib/cookieConsent.js'

describe('préremplissage contact', () => {
  it('mappe sujet VAE', () => {
    const prefill = buildContactPrefill({ sujet: 'vae' })
    assert.equal(prefill.sujet, 'vae')
    assert.equal(prefill.formationCourte, '')
  })

  it('préremplit le message de faisabilité VAE', () => {
    const prefill = buildContactPrefill({
      sujet: 'vae',
      message: 'Je souhaite vérifier la faisabilité de ma VAE.',
    })
    assert.equal(prefill.sujet, 'vae')
    assert.equal(prefill.message, 'Je souhaite vérifier la faisabilité de ma VAE.')
  })

  it('mappe une formation courte et le message', () => {
    const form = initialContactForm({
      sujet: 'formation-courte',
      formation: 'essentiels-du-numerique',
      message: 'Demande d\'information',
    })
    assert.equal(form.sujet, 'formation-courte')
    assert.equal(form.formationCourte, 'essentiels-du-numerique')
    assert.equal(form.message, 'Demande d\'information')
  })

  it('ne garde que les clés utiles de la query', () => {
    assert.deepEqual(
      pickContactQuery({ sujet: 'vae', utm_source: 'google', formation: ['essentiels-du-numerique'] }),
      { sujet: 'vae', formation: 'essentiels-du-numerique' }
    )
  })
})

describe('préremplissage inscription', () => {
  it('accepte CIP et FPA seulement', () => {
    assert.equal(resolveInscriptionFormation('cip'), 'CIP')
    assert.equal(resolveInscriptionFormation(['FPA']), 'FPA')
    assert.equal(resolveInscriptionFormation('bilan'), '')
  })
})

describe('consentement cookies', () => {
  it('ignore le snapshot serveur et un JSON invalide', () => {
    assert.equal(isCookieConsentPending('__pending__'), true)
    assert.equal(parseCookieConsent('__pending__'), null)
    assert.equal(parseCookieConsent('{'), null)
    assert.deepEqual(parseCookieConsent('{"analytics":true,"marketing":false}'), {
      necessary: true,
      analytics: true,
      marketing: false,
    })
  })
})
