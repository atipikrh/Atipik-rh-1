/**
 * Article planifié le 19 janvier 2027 à 6 h (Paris) — Dynamiser ses ateliers.
 */

import { buildContactHref } from '../seo/landingHrefs.js'
import { CONTACT_SUJET_COURTE } from '../seo/professionnalisantesConfig.js'
import {
  dynamiserAteliersJan2027Content,
  dynamiserAteliersJan2027FaqItems,
} from './dynamiserAteliersJan2027Content.js'

const SLUG = 'formation-dynamiser-ses-ateliers-lormont'
const FICHE = '/formations/professionnalisantes/dynamiser-ses-ateliers'
const IMG = '/images/blog/formations-courtes-professionnalisantes-bordeaux-lormont.png'

const contactHref = buildContactHref({
  sujetContact: CONTACT_SUJET_COURTE,
  message: 'Demande de devis équipe : Dynamiser ses ateliers (inter ou intra).',
})

export const articleDynamiserAteliersJan2027Listing = {
  id: 81,
  slug: SLUG,
  title: 'Dynamiser ses ateliers : de la participation à l’engagement de vos publics',
  excerpt:
    '14 heures plus un retour d’expérience, à Lormont. Deux formats, à partir d’un atelier déjà animé. Tarif inter : 910 €, exonéré de TVA. Intra sur étude. Date à venir.',
  image: IMG,
  imageAlt: 'Formations courtes ATIPIK RH à Lormont — Dynamiser ses ateliers',
  date: '19 janvier 2027',
  isoDate: '2027-01-19',
  readTime: '7 min',
  author: 'Vanessa NOAH EWODO',
  category: 'Formations',
  keywords:
    'dynamiser ses ateliers, formation animation participative Lormont, ludopédagogie, engagement des publics, formation courte Bordeaux',
  seo: {
    metaTitle: 'Formation Dynamiser ses ateliers | Lormont 2027',
    metaDescription:
      'Dynamiser ses ateliers à Lormont : 14 h plus un retour d’expérience, 910 €, exonéré de TVA en inter. Deux formats. Intra sur étude. Date à venir.',
    canonicalPath: `/blog/${SLUG}`,
    secondaryKeywords: ['formation animation ateliers Bordeaux', 'méthodes participatives', 'ludopédagogie formation'],
  },
}

export const articleDynamiserAteliersJan2027 = {
  ...articleDynamiserAteliersJan2027Listing,
  faqItems: dynamiserAteliersJan2027FaqItems,
  internalLinks: [
    { label: 'Fiche Dynamiser ses ateliers', href: FICHE, type: 'formation' },
    { label: 'Demander un devis pour votre équipe', href: contactHref, type: 'contact' },
    { label: 'Catalogue des formations courtes', href: '/formations/courtes-professionnalisantes', type: 'related' },
    {
      label: 'Les 9 formations courtes à Lormont',
      href: '/blog/formations-courtes-professionnalisantes-bordeaux-lormont',
      type: 'article',
    },
  ],
  content: dynamiserAteliersJan2027Content,
  conversion: {
    promise: 'Demandez une date inter ou un devis intra pour dynamiser les ateliers de votre équipe.',
    ctaLabel: 'Demander un devis pour votre équipe',
    formationHref: FICHE,
    formationLabel: 'Voir le programme Dynamiser ses ateliers',
    contactHref,
    reunionHref: '/formations/courtes-professionnalisantes',
    relatedHref: '/blog/formations-courtes-professionnalisantes-bordeaux-lormont',
    relatedLabel: 'Les 9 formations courtes à Lormont',
    message: 'Demande via l’article : Dynamiser ses ateliers.',
    reassurance: 'Échange sans engagement. Nous étudions votre besoin et revenons vers vous.',
    reunionLabel: 'Catalogue des formations courtes',
    sujet: 'formation-courte',
    formationCourte: 'dynamiser-ses-ateliers',
    entrepriseRequired: true,
  },
}
