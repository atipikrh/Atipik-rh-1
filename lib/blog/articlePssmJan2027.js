/**
 * Article planifié le 14 janvier 2027 à 6 h (Paris) — PSSM Lormont.
 */

import { buildContactHref } from '../seo/landingHrefs.js'
import { CONTACT_SUJET_COURTE } from '../seo/professionnalisantesConfig.js'
import { pssmJan2027Content, pssmJan2027FaqItems } from './pssmJan2027Content.js'

const SLUG = 'formation-premiers-secours-sante-mentale-lormont'
const FICHE = '/formations/professionnalisantes/premiers-secours-sante-mentale'
const IMG = '/images/blog/formations-courtes-professionnalisantes-bordeaux-lormont.png'

const contactHref = buildContactHref({
  sujetContact: CONTACT_SUJET_COURTE,
  message: 'Demande de devis équipe : Premiers Secours en Santé Mentale (inter ou intra).',
})

export const articlePssmJan2027Listing = {
  id: 80,
  slug: SLUG,
  title: 'Premiers secours en santé mentale à Lormont : sessions 2027 et QVCT',
  excerpt:
    '14 heures en salle, 250 €, exonéré de TVA par stagiaire en inter. Repérer, écouter, orienter — sans diagnostic. Calendrier janvier à mars 2027, intra sur étude.',
  image: IMG,
  imageAlt: 'Formations courtes ATIPIK RH à Lormont — Premiers Secours en Santé Mentale',
  date: '14 janvier 2027',
  isoDate: '2027-01-14',
  readTime: '8 min',
  author: 'Vanessa NOAH EWODO',
  category: 'Formations',
  keywords:
    'premiers secours en santé mentale, formation PSSM Lormont, QVCT, santé mentale au travail, formation courte Bordeaux',
  seo: {
    metaTitle: 'Formation Premiers Secours en Santé Mentale | Lormont 2027',
    metaDescription:
      'PSSM à Lormont : 14 h, 250 €, exonéré de TVA en inter. Sessions janvier à mars 2027. Intra sur étude pour une équipe QVCT.',
    canonicalPath: `/blog/${SLUG}`,
    secondaryKeywords: ['formation PSSM Bordeaux', 'santé mentale au travail', 'QVCT formation'],
  },
}

export const articlePssmJan2027 = {
  ...articlePssmJan2027Listing,
  faqItems: pssmJan2027FaqItems,
  internalLinks: [
    { label: 'Fiche Premiers Secours en Santé Mentale', href: FICHE, type: 'formation' },
    { label: 'Demander un devis pour votre équipe', href: contactHref, type: 'contact' },
    { label: 'Catalogue des formations courtes', href: '/formations/courtes-professionnalisantes', type: 'related' },
    {
      label: 'Les 9 formations courtes à Lormont',
      href: '/blog/formations-courtes-professionnalisantes-bordeaux-lormont',
      type: 'article',
    },
  ],
  content: pssmJan2027Content,
  conversion: {
    promise: 'Demandez un devis pour former une équipe aux premiers secours en santé mentale, en inter ou en intra.',
    ctaLabel: 'Demander un devis pour votre équipe',
    formationHref: FICHE,
    formationLabel: 'Voir le programme PSSM',
    contactHref,
    reunionHref: '/formations/courtes-professionnalisantes',
    relatedHref: '/blog/formations-courtes-professionnalisantes-bordeaux-lormont',
    relatedLabel: 'Les 9 formations courtes à Lormont',
    message: 'Demande via l’article : Premiers Secours en Santé Mentale.',
    reassurance: 'Échange sans engagement. Nous étudions votre besoin et revenons vers vous.',
    reunionLabel: 'Catalogue des formations courtes',
    sujet: 'formation-courte',
    formationCourte: 'premiers-secours-sante-mentale',
    entrepriseRequired: true,
  },
}
