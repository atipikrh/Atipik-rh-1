import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  FORMATION_PRO_LIST,
  PDF_ATELIERS_PROGRAMME,
  PDF_PSSM_PROGRAMME,
  PROFESSIONNALISANTES_SLUGS,
  getFormationContactHref,
  getProfessionnelleConfigBySlug,
} from '../lib/seo/professionnalisantesConfig.js'
import { CONTACT_SUJET_COURTE } from '../lib/seo/professionnalisantesConfig.js'
import { articlePssmJan2027 } from '../lib/blog/articlePssmJan2027.js'
import { articleDynamiserAteliersJan2027 } from '../lib/blog/articleDynamiserAteliersJan2027.js'
import { BLOG_PUBLISH_ISO_BY_SLUG, isScheduledBlogSlugLive } from '../lib/blog/publicationSchedule.js'
import { FINANCEMENT_DISCLAIMER } from '../lib/tarifs/tarifsCopy.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

describe('fiche Premiers Secours en Santé Mentale', () => {
  it('place le slug après l’IA, à 250 €, avec les sessions listées', () => {
    assert.equal(PROFESSIONNALISANTES_SLUGS.at(-1), 'dynamiser-ses-ateliers')
    assert.equal(PROFESSIONNALISANTES_SLUGS.at(-2), 'premiers-secours-sante-mentale')
    assert.equal(PROFESSIONNALISANTES_SLUGS.at(-3), 'intelligence-artificielle-accompagnement')
    assert.equal(FORMATION_PRO_LIST.length, 9)
    const c = getProfessionnelleConfigBySlug('premiers-secours-sante-mentale')
    assert.equal(c.price, '250')
    assert.equal(c.timeRequired, 'PT14H')
    assert.equal(c.groupeSection, 'sante')
    assert.equal(c.sessions.length, 13)
    const isos = c.sessions.map((s) => `${s.startIso}/${s.endIso}`)
    assert.deepEqual(isos, [
      '2026-12-08/2026-12-11',
      '2026-12-15/2026-12-16',
      '2026-12-14/2026-12-17',
      '2027-01-11/2027-01-12',
      '2027-01-11/2027-01-14',
      '2027-01-18/2027-01-19',
      '2027-01-26/2027-01-27',
      '2027-02-01/2027-02-04',
      '2027-02-08/2027-02-09',
      '2027-02-16/2027-02-17',
      '2027-02-22/2027-02-25',
      '2027-03-02/2027-03-03',
      '2027-03-08/2027-03-11',
    ])
    const pdfPath = join(root, 'public', PDF_PSSM_PROGRAMME.replace(/^\//, ''))
    assert.equal(existsSync(pdfPath), true)
  })

  it('préremplit le CTA formation-courte', () => {
    const href = getFormationContactHref('premiers-secours-sante-mentale')
    const params = new URLSearchParams(href.split('?')[1])
    assert.equal(params.get('sujet'), CONTACT_SUJET_COURTE)
    assert.equal(params.get('formation'), 'premiers-secours-sante-mentale')
    assert.match(params.get('message') || '', /Premiers Secours en Santé Mentale/)
    assert.doesNotMatch(href, /utm_/)
  })

  it('planifie l’article le 14 janvier 2027 à 6 h Paris', () => {
    const slug = 'formation-premiers-secours-sante-mentale-lormont'
    assert.equal(articlePssmJan2027.slug, slug)
    assert.equal(BLOG_PUBLISH_ISO_BY_SLUG[slug].iso, '2027-01-14')
    assert.equal(BLOG_PUBLISH_ISO_BY_SLUG[slug].time, '06:00')
    assert.equal(isScheduledBlogSlugLive(slug, new Date('2027-01-14T04:59:00Z')), false)
    assert.equal(isScheduledBlogSlugLive(slug, new Date('2027-01-14T05:00:00Z')), true)
    assert.ok(articlePssmJan2027.content.includes(FINANCEMENT_DISCLAIMER))
    assert.ok(articlePssmJan2027.content.includes('/formations/professionnalisantes/premiers-secours-sante-mentale'))
    assert.match(articlePssmJan2027.content, /250/)
    assert.equal(articlePssmJan2027.conversion.ctaLabel.includes('devis'), true)
  })
})

describe('fiche Dynamiser ses ateliers', () => {
  it('affiche 910 €, exonéré de TVA et une date à venir, sans session inventée', () => {
    const c = getProfessionnelleConfigBySlug('dynamiser-ses-ateliers')
    assert.equal(c.price, '910')
    assert.equal(c.timeRequired, 'PT14H')
    assert.equal(c.dureeLabel, "14 heures + retour d'expérience")
    assert.equal(c.groupeSection, 'ateliers')
    assert.equal(c.courseCode, 'DYN-ATELIERS')
    assert.equal(c.sessions, undefined)
    assert.equal(c.datesFaq, 'Date à venir')
    const pdfPath = join(root, 'public', PDF_ATELIERS_PROGRAMME.replace(/^\//, ''))
    assert.equal(existsSync(pdfPath), true)
  })

  it('préremplit le CTA formation-courte', () => {
    const href = getFormationContactHref('dynamiser-ses-ateliers')
    const params = new URLSearchParams(href.split('?')[1])
    assert.equal(params.get('sujet'), CONTACT_SUJET_COURTE)
    assert.equal(params.get('formation'), 'dynamiser-ses-ateliers')
    assert.match(params.get('message') || '', /Dynamiser ses ateliers/)
  })

  it('planifie l’article le 19 janvier 2027 à 6 h Paris', () => {
    const slug = 'formation-dynamiser-ses-ateliers-lormont'
    assert.equal(articleDynamiserAteliersJan2027.slug, slug)
    assert.equal(articleDynamiserAteliersJan2027.id, 81)
    assert.equal(BLOG_PUBLISH_ISO_BY_SLUG[slug].iso, '2027-01-19')
    assert.equal(BLOG_PUBLISH_ISO_BY_SLUG[slug].time, '06:00')
    assert.equal(isScheduledBlogSlugLive(slug, new Date('2027-01-19T04:59:00Z')), false)
    assert.equal(isScheduledBlogSlugLive(slug, new Date('2027-01-19T05:00:00Z')), true)
    assert.ok(articleDynamiserAteliersJan2027.content.includes(FINANCEMENT_DISCLAIMER))
    assert.ok(articleDynamiserAteliersJan2027.content.includes('/formations/professionnalisantes/dynamiser-ses-ateliers'))
    assert.match(articleDynamiserAteliersJan2027.content, /910/)
    assert.match(articleDynamiserAteliersJan2027.content, /Date à venir/)
    assert.doesNotMatch(articleDynamiserAteliersJan2027.content, /sur demande|Aucune session|pas de calendrier/)
    assert.equal(articleDynamiserAteliersJan2027.conversion.ctaLabel.includes('devis'), true)
  })
})
