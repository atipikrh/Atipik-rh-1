import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildArticleLeadPayload,
  resolveArticleLeadFields,
} from '../lib/seo/articleLead.js'
import { articlesCipCourtesNov2026 } from '../lib/blog/articlesCipCourtesNov2026.js'
import { articlesCaOctobre2026 } from '../lib/blog/articlesCaOctobre2026.js'
import { formationCipBordeauxSessionSeptembre2026Conversion } from '../lib/blog/formationCipBordeauxSessionSeptembre2026Content.js'
import { splitLeadName } from '../lib/leadName.js'

describe('leads articles', () => {
  it('mappe un article CIP vers formation-cip sans entreprise', () => {
    const fields = resolveArticleLeadFields(formationCipBordeauxSessionSeptembre2026Conversion)
    assert.equal(fields.sujet, 'formation-cip')
    assert.equal(fields.formationCourte, '')
    assert.equal(fields.entrepriseRequired, false)
  })

  it('mappe une fiche courte vers le slug et exige l’entreprise', () => {
    const article = articlesCaOctobre2026.find(
      (item) => item.slug === 'essentiels-numerique-professionnels-accompagnement'
    )
    const fields = resolveArticleLeadFields(article.conversion)
    assert.equal(fields.sujet, 'formation-courte')
    assert.equal(fields.formationCourte, 'essentiels-du-numerique')
    assert.equal(fields.entrepriseRequired, true)
  })

  it('utilise plusieurs pour le hub des formations courtes', () => {
    const article = articlesCipCourtesNov2026.find(
      (item) => item.slug === 'formations-courtes-professionnalisantes-bordeaux-lormont'
    )
    const fields = resolveArticleLeadFields(article.conversion)
    assert.equal(fields.sujet, 'formation-courte')
    assert.equal(fields.formationCourte, 'plusieurs')
  })

  it('construit un payload API accepté pour une courte', () => {
    const payload = buildArticleLeadPayload({
      conversion: {
        contactHref: '/contact?sujet=formation-courte&formation=premiers-secours-sante-mentale',
        formationHref: '/formations/professionnalisantes/premiers-secours-sante-mentale',
        message: 'Demande PSSM',
      },
      prenom: 'Ada',
      email: 'ada@example.com',
      telephone: '0600000000',
      entreprise: 'Atipik',
      honeypot: '',
      timestamp: 1,
      recaptchaToken: 'tok',
    })
    assert.equal(payload.sujet, 'formation-courte')
    assert.equal(payload.formationCourte, 'premiers-secours-sante-mentale')
    assert.equal(payload.entreprise, 'Atipik')
    assert.equal(payload.nom, 'Ada')
  })
})

describe('nom lead quiz', () => {
  it('duplique un prénom seul et sépare prénom / nom', () => {
    assert.deepEqual(splitLeadName('Camille'), { prenom: 'Camille', nom: 'Camille' })
    assert.deepEqual(splitLeadName('Camille Dupont'), { prenom: 'Camille', nom: 'Dupont' })
  })
})
