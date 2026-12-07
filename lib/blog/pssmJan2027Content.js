/**
 * Article 14 janvier 2027 — sessions PSSM et QVCT (pas une copie des articles d’octobre).
 */

import { FINANCEMENT_DISCLAIMER, TARIF_INTRA_TEXTE, TARIF_SELON_PROFIL_COURT, formatTarifPublic } from '../tarifs/tarifsCopy.js'
import { encartFormationHtml } from './encartFormationHtml.js'

const TARIF = formatTarifPublic(250)
const FICHE = '/formations/professionnalisantes/premiers-secours-sante-mentale'

export const pssmJan2027Content = `
        <p>La <strong>qualité de vie et des conditions de travail</strong> (QVCT) ne se résume pas à un affichage. Quand un collègue va mal, une équipe a besoin de personnes capables de <strong>repérer, écouter sans juger et orienter</strong> — pas de poser un diagnostic. C’est l’objet des Premiers Secours en Santé Mentale (PSSM), 14 heures en salle à Lormont.</p>
        <p>Cet article sert à <strong>choisir une session</strong> et à cadrer un devis pour une équipe. Le programme détaillé (plan d’action AERER, formatrice accréditée PSSM France) est sur la <a href="${FICHE}">fiche formation</a>.</p>

        <nav class="not-prose my-8 p-6 bg-gray-50 border border-gray-200 rounded-lg" aria-label="Table des matières">
          <p class="font-semibold text-[#013F63] mb-3">Table des matières</p>
          <ol class="list-decimal list-inside space-y-1 text-sm">
            <li><a href="#s1" class="text-[#013F63] hover:underline">Pourquoi former des « premiers secours » en santé mentale</a></li>
            <li><a href="#s2" class="text-[#013F63] hover:underline">Sessions encore ouvertes après le 14 janvier 2027</a></li>
            <li><a href="#s3" class="text-[#013F63] hover:underline">Inter ou intra pour une obligation QVCT</a></li>
            <li><a href="#faq" class="text-[#013F63] hover:underline">FAQ</a></li>
          </ol>
        </nav>

        <h2 id="s1">Pourquoi former des « premiers secours » en santé mentale</h2>
        <p>Les PSSM sont l’aide apportée jusqu’à une aide professionnelle, ou jusqu’à la résolution d’une crise. Ils ne remplacent ni le médecin, ni le psychologue, ni le dispositif interne (référent, médecine du travail, cellule d’écoute). Ils donnent une <strong>première réponse</strong> : écouter, rassurer, limiter les dégâts, orienter.</p>
        <p>Pour une direction, un CSE ou un référent QVCT, c’est un levier concret : des salariés formés sur le site, un langage commun, une limite claire (pas de diagnostic, pas de suivi thérapeutique improvisé).</p>

        ${encartFormationHtml({
          titre: 'Les Premiers Secours en Santé Mentale',
          href: FICHE,
          lignes: [
            '<strong>Durée :</strong> 14 heures en présentiel, sur deux journées, à Lormont.',
            `<strong>Tarif public inter :</strong> ${TARIF} par stagiaire.`,
            '<strong>Intra :</strong> devis sur étude (équipe, dates, lieu).',
            '<strong>Public :</strong> toute personne majeure. Aucun diplôme exigé.',
            '<strong>Formatrice :</strong> accréditée par PSSM France.',
          ],
          disclaimer: FINANCEMENT_DISCLAIMER,
          tarifProfil: TARIF_SELON_PROFIL_COURT,
        })}

        <h2 id="s2">Sessions encore ouvertes après le 14 janvier 2027</h2>
        <p>Les dates du catalogue peuvent évoluer. Au moment de cette publication, les sessions inter affichées après le 14 janvier 2027 sont notamment :</p>
        <ul>
          <li>18 et 19 janvier 2027</li>
          <li>26 et 27 janvier 2027</li>
          <li>1er et 4 février 2027</li>
          <li>8 et 9 février 2027</li>
          <li>16 et 17 février 2027</li>
          <li>22 et 25 février 2027</li>
          <li>2 et 3 mars 2027</li>
          <li>8 et 11 mars 2027</li>
        </ul>
        <p>Vérifiez les places sur la <a href="${FICHE}">fiche</a> avant d’inscrire. Une session intra se construit hors de ce calendrier inter.</p>

        <h2 id="s3">Inter ou intra pour une obligation QVCT</h2>
        <p><strong>Inter :</strong> un ou deux salariés rejoignent un groupe déjà daté, tarif public ${TARIF} TTC par stagiaire.</p>
        <p><strong>Intra :</strong> l’équipe se forme sur ses situations (managers, RH, référents handicap ou diversité). ${TARIF_INTRA_TEXTE}</p>
        <p>Le catalogue des autres modules courts (insertion, recrutement, numérique, IA) reste ici : <a href="/formations/courtes-professionnalisantes">formations courtes professionnalisantes</a>.</p>

        <h2 id="faq">FAQ</h2>
        <h3>La formation pose-t-elle un diagnostic ?</h3>
        <p>Non. Elle apprend à repérer des signes, à écouter et à orienter. Le diagnostic reste un acte professionnel de santé.</p>
        <h3>Faut-il un diplôme pour s’inscrire ?</h3>
        <p>Non. Public majeur, à partir de 18 ans. Aucun diplôme exigé.</p>
        <h3>Quel tarif en inter ?</h3>
        <p>${TARIF} TTC par stagiaire pour 14 heures. L’intra est sur étude. ${FINANCEMENT_DISCLAIMER}</p>
`

export const pssmJan2027FaqItems = [
  {
    question: 'La formation pose-t-elle un diagnostic ?',
    answer:
      'Non. Elle apprend à repérer des signes, à écouter et à orienter. Le diagnostic reste un acte professionnel de santé.',
  },
  {
    question: 'Faut-il un diplôme pour s’inscrire ?',
    answer: 'Non. Public majeur, à partir de 18 ans. Aucun diplôme exigé.',
  },
  {
    question: 'Quel tarif en inter ?',
    answer: `${TARIF} TTC par stagiaire pour 14 heures. L’intra est sur étude. ${TARIF_SELON_PROFIL_COURT} ${FINANCEMENT_DISCLAIMER}`,
  },
]
