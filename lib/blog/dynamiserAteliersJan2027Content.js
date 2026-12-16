/**
 * Article 19 janvier 2027 — Dynamiser ses ateliers. Date à venir.
 */

import { FINANCEMENT_DISCLAIMER, TARIF_INTRA_TEXTE, TARIF_SELON_PROFIL_COURT, formatTarifPublic } from '../tarifs/tarifsCopy.js'
import { encartFormationHtml } from './encartFormationHtml.js'

const TARIF = formatTarifPublic(910)
const FICHE = '/formations/professionnalisantes/dynamiser-ses-ateliers'

export const dynamiserAteliersJan2027Content = `
        <p>Un atelier peut être suivi sans être vraiment vécu. Les personnes sont là, elles écoutent, puis elles décrochent. <strong>Dynamiser ses ateliers</strong> part d’une séance que vous animez déjà pour la rendre plus participative et plus engageante, des jeunes aux seniors.</p>
        <p>Cette formation courte se tient à Lormont, en inter ou en intra. Le tarif public inter est de <strong>${TARIF}</strong> par stagiaire. L’intra se chiffre sur étude. Date à venir.</p>

        <nav class="not-prose my-8 p-6 bg-gray-50 border border-gray-200 rounded-lg" aria-label="Table des matières">
          <p class="font-semibold text-[#013F63] mb-3">Table des matières</p>
          <ol class="list-decimal list-inside space-y-1 text-sm">
            <li><a href="#s1" class="text-[#013F63] hover:underline">Pourquoi partir de vos ateliers</a></li>
            <li><a href="#s2" class="text-[#013F63] hover:underline">Deux formats, quatre modules</a></li>
            <li><a href="#s3" class="text-[#013F63] hover:underline">Inter à 910 € ou intra sur étude</a></li>
            <li><a href="#faq" class="text-[#013F63] hover:underline">FAQ</a></li>
          </ol>
        </nav>

        <h2 id="s1">Pourquoi partir de vos ateliers</h2>
        <p>La formation s’adresse aux personnes qui animent déjà : CIP, travailleurs sociaux, formateurs, auprès de publics accompagnés. Le prérequis est concret : venir avec un atelier en cours et un ordinateur. L’objectif n’est pas d’empiler des techniques. C’est de repartir avec <strong>un atelier transformé</strong>, prêt à être animé.</p>
        <p>Le travail porte sur l’attention, la motivation et la posture. Il inclut des méthodes participatives, des outils numériques accessibles, et un usage de l’IA cadré : données, limites, vigilance.</p>

        ${encartFormationHtml({
          titre: 'Dynamiser ses ateliers',
          href: FICHE,
          lignes: [
            '<strong>Durée :</strong> 14 heures plus un retour d’expérience.',
            `<strong>Tarif public inter :</strong> ${TARIF} par stagiaire.`,
            '<strong>Intra :</strong> devis sur étude (équipe, dates, lieu).',
            '<strong>Public :</strong> personnes qui animent déjà, des jeunes aux seniors.',
            '<strong>Prérequis :</strong> un atelier en cours et un ordinateur.',
            '<strong>Groupe :</strong> 4 à 12 personnes. Ouverture à partir de 4 inscrits.',
          ],
          disclaimer: FINANCEMENT_DISCLAIMER,
          tarifProfil: TARIF_SELON_PROFIL_COURT,
        })}

        <h2 id="s2">Deux formats, quatre modules</h2>
        <p><strong>Format 1.</strong> Deux jours consécutifs en présentiel (14 h), puis une demi-journée de retour d’expérience en visio. Entre les deux, 4 à 6 semaines pour tester l’atelier sur le terrain.</p>
        <p><strong>Format 2.</strong> Quatre demi-journées de 3 h 30 en présentiel, avec un retour d’expérience entre chaque session.</p>
        <p>Les quatre modules couvrent la posture d’animateur, les méthodes participatives et la ludopédagogie, les outils numériques interactifs, puis l’IA au service de la préparation et de l’adaptation des supports. Le détail est sur la <a href="${FICHE}">fiche formation</a>.</p>

        <h2 id="s3">Inter à 910 € ou intra sur étude</h2>
        <p><strong>Inter :</strong> ${TARIF} par stagiaire. Date à venir.</p>
        <p><strong>Intra :</strong> l’équipe travaille sur ses propres ateliers, à Lormont ou dans vos locaux. ${TARIF_INTRA_TEXTE}</p>
        <p>Le reste du catalogue (insertion, recrutement, numérique, IA, santé mentale) est ici : <a href="/formations/courtes-professionnalisantes">formations courtes professionnalisantes</a>.</p>

        <h2 id="faq">FAQ</h2>
        <h3>Faut-il déjà animer des ateliers ?</h3>
        <p>Oui. Vous venez avec un atelier que vous animez actuellement, et avec un ordinateur.</p>
        <h3>Quelles sont les dates ?</h3>
        <p>Date à venir. L’intra se construit à Lormont ou dans vos locaux.</p>
        <h3>Quel tarif en inter ?</h3>
        <p>${TARIF} par stagiaire. L’intra est sur étude. ${FINANCEMENT_DISCLAIMER}</p>
`

export const dynamiserAteliersJan2027FaqItems = [
  {
    question: 'Faut-il déjà animer des ateliers ?',
    answer: 'Oui. Vous venez avec un atelier que vous animez actuellement, et avec un ordinateur.',
  },
  {
    question: 'Quelles sont les dates ?',
    answer:
      'Date à venir. L’intra se construit à Lormont ou dans vos locaux.',
  },
  {
    question: 'Quel tarif en inter ?',
    answer: `${TARIF} par stagiaire. L’intra est sur étude. ${TARIF_SELON_PROFIL_COURT} ${FINANCEMENT_DISCLAIMER}`,
  },
]
