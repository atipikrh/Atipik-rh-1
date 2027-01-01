import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildCourteFaqJsonLd,
  formatCourteDatesFaq,
  getCourteQuickAnswers,
  getProfessionnelleConfigBySlug,
} from '../lib/seo/professionnalisantesConfig.js'

describe('formatCourteDatesFaq', () => {
  it('affiche la prochaine session encore ouverte', () => {
    const sessions = getProfessionnelleConfigBySlug('essentiels-du-numerique').sessions
    const now = new Date('2027-01-01T12:00:00Z')
    assert.equal(formatCourteDatesFaq(sessions, now), '25 et 26 janvier 2027')
  })

  it('retourne Date à venir s’il ne reste aucune session', () => {
    const sessions = [
      { dates: '03 et 04 décembre 2026', startIso: '2026-12-03', endIso: '2026-12-04' },
    ]
    const now = new Date('2027-01-01T12:00:00Z')
    assert.equal(formatCourteDatesFaq(sessions, now), 'Date à venir')
  })
})

describe('dates GEO des fiches courtes', () => {
  it('remplace le libellé générique par la prochaine date réelle', () => {
    const essentiels = getProfessionnelleConfigBySlug('essentiels-du-numerique')
    assert.notEqual(essentiels.datesFaq, 'Sessions inter-entreprises')
    assert.equal(essentiels.dureeLabel, '14 heures (présentiel ou distanciel)')
    assert.equal(
      essentiels.datesFaq,
      formatCourteDatesFaq(essentiels.sessions)
    )
  })

  it('conserve Date à venir pour Dynamiser ses ateliers', () => {
    const ateliers = getProfessionnelleConfigBySlug('dynamiser-ses-ateliers')
    assert.equal(ateliers.datesFaq, 'Date à venir')
  })
})

describe('FAQ JSON-LD des fiches courtes', () => {
  it('reprend les dates visibles dans le FAQPage', () => {
    const faq = buildCourteFaqJsonLd('essentiels-du-numerique')
    const dates = getCourteQuickAnswers('essentiels-du-numerique').find(
      (item) => item.question === 'Quelles dates ?'
    )
    assert.equal(faq['@type'], 'FAQPage')
    assert.equal(faq.mainEntity.length, 12)
    assert.equal(
      faq.mainEntity.find((item) => item.name === 'Quelles dates ?').acceptedAnswer.text,
      dates.answer
    )
  })
})
