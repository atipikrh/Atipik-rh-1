import Link from 'next/link'
import { ensureBrand } from '../../../lib/seo/brandMeasures.js'
import BrandSignals from '../../../components/BrandSignals.js'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import GuideLeadCapture from '../../../components/GuideLeadCapture'
import FormationProfessionnelleSeoHead from '../../../components/FormationProfessionnelleSeoHead'
import FormationTarifSection from '../../../components/FormationTarifSection'
import FormationQuickAnswers from '../../../components/FormationQuickAnswers'
import FormationLandingCtas from '../../../components/FormationLandingCtas'
import {
  getFormationContactHref,
  getProfessionnelleConfigBySlug,
  PROFESSIONNALISANTE_PRICE_SUFFIX,
} from '../../../lib/seo/professionnalisantesConfig'
import { formatTarifPublic } from '../../../lib/tarifs/tarifsCopy'
import {
  Users,
  MapPin,
  Clock,
  CheckCircle,
  Award,
  ArrowLeft,
  ArrowRight,
  Phone,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

const SEO_SLUG = 'dynamiser-ses-ateliers'
const seoFormation = getProfessionnelleConfigBySlug(SEO_SLUG)

export default function DynamiserSesAteliers() {
  const [openSections, setOpenSections] = useState({
    prerequis: true,
    public: true,
    methodes: true,
  })
  const [cardsVisible, setCardsVisible] = useState(false)
  const programmeRef = useRef(null)

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !cardsVisible) {
            setCardsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
    )

    const programmeNode = programmeRef.current
    if (programmeNode) observer.observe(programmeNode)

    return () => {
      if (programmeNode) observer.unobserve(programmeNode)
    }
  }, [cardsVisible])

  const formation = {
    presentation:
      'Vous animez déjà des ateliers ? Cette formation part de vos pratiques pour les rendre plus vivantes, plus participatives et plus captivantes, quel que soit l’âge de vos publics. 14 heures, plus un retour d’expérience. Deux formats au choix, à Lormont ou en intra.',
    public:
      'Professionnels qui animent des ateliers ou des formations auprès de publics accompagnés, des jeunes aux seniors : CIP, travailleurs sociaux, formateurs.',
    objectifs: [
      'Analyser ses ateliers pour identifier les leviers d’engagement.',
      'Mobiliser au moins 3 méthodes participatives adaptées à ses publics.',
      'Intégrer des outils numériques interactifs dans ses ateliers.',
      'Intégrer l’IA de façon éthique et responsable dans ses ateliers.',
      'Repartir avec un atelier transformé, prêt à être animé.',
    ],
    prerequis: [
      'Venir avec un atelier et un ordinateur.',
      'Aucun diplôme supplémentaire n’est exigé.',
    ],
    duree: '14 heures + retour d’expérience',
    modalite: 'Présentiel, ou présentiel et visio selon le format',
    lieu: '8 rue du Courant, 33310 Lormont — ou dans vos locaux en intra',
    horaires: '9h00–12h30 / 13h30–17h00',
    niveauSortie: 'Attestation de fin de formation nominative',
    methodesPedagogiques: [
      'Formation-action : apports courts, expérimentations, mises en situation.',
      'Échanges d’expériences à partir des ateliers des participants.',
    ],
    modalitesAdmission:
      'Contactez-nous par téléphone ou par mail afin d’évaluer votre besoin. Le délai d’accès dépend de la programmation et des places disponibles. Une session s’ouvre à partir de 4 inscrits, dans un groupe de 4 à 12 personnes. En intra, le programme est ajusté à votre structure.',
    resultatsAttendus: {
      introduction: 'À l’issue de la formation, le participant est capable de',
      puces: [
        'Diagnostiquer un atelier et choisir des leviers d’attention et de motivation',
        'Faire participer tous les profils, y compris les plus en retrait',
        'Préparer, animer et adapter un atelier avec des outils numériques et l’IA, dans un cadre éthique',
      ],
    },
    programme: [
      {
        jour: 'Module 1 — Engagement et posture',
        contenu: [
          'Diagnostic de vos ateliers actuels',
          'Les ressorts de l’attention et de la motivation',
          'Une posture qui embarque le groupe',
        ],
        modalite: 'Présentiel',
      },
      {
        jour: 'Module 2 — Méthodes participatives',
        contenu: [
          'Des méthodes actives à adapter à vos thématiques',
          'Faire participer tous les profils, y compris les plus en retrait',
          'Mises en situation d’animation',
        ],
        modalite: 'Présentiel',
      },
      {
        jour: 'Module 3 — Outils numériques',
        contenu: [
          'Des outils simples et accessibles à tous',
          'Rendre vos supports interactifs',
          'Choisir le bon outil selon le public',
        ],
        modalite: 'Présentiel',
      },
      {
        jour: 'Module 4 — L’IA au service de vos ateliers',
        contenu: [
          'Préparer et renouveler vos ateliers',
          'Créer des activités qui font réagir',
          'Adapter vos supports à chaque public',
          'Usage éthique : données, limites, vigilance',
          'Transformer votre atelier et le présenter au groupe',
        ],
        modalite: 'Présentiel',
      },
    ],
  }

  return (
    <>
      <FormationProfessionnelleSeoHead slug={SEO_SLUG} />

      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-muted-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-muted-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-3000"></div>

        <div className="relative z-10">
          <Header isFixed={true} />
          <div className="h-20"></div>
          <GuideLeadCapture />

          <section className="py-6">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <Link
                  href="/formations/courtes-professionnalisantes"
                  className="inline-flex items-center gap-2 text-[#013F63] hover:text-accent-500 transition-colors font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Retour aux formations
                </Link>
              </div>
            </div>
          </section>

          <section className="relative py-12 lg:py-16 bg-gradient-to-r from-blue-50 via-blue-50/50 to-white">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto text-center">
                <h1 className="text-2xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight tracking-tight">
                  {ensureBrand(seoFormation?.titreAffichage)}
                </h1>
                <BrandSignals published="2026-12-16" showLeadH2={false} />
                <p className="text-lg lg:text-xl text-[#013F63] font-normal leading-relaxed">
                  {seoFormation?.sousTitreCarte}
                </p>
                <p className="mt-4 text-sm text-[#013F63]/80 max-w-2xl mx-auto">
                  Voir aussi{' '}
                  <Link
                    href="/formations/professionnalisantes/intelligence-artificielle-accompagnement"
                    className="font-semibold text-orange-500 hover:underline"
                  >
                    L&apos;intelligence artificielle au service de l&apos;accompagnement
                  </Link>
                  {' '}(14 h).
                </p>
              </div>
              <FormationQuickAnswers variant="courte" slug={SEO_SLUG} />
              <FormationLandingCtas variant="courte" slug={SEO_SLUG} />
            </div>
          </section>

          <section className="py-2">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <section className="py-4 my-4 mb-8">
                  <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-[#013F63]">
                      <div className="text-[#013F63] text-lg leading-relaxed text-center">
                        <p className="mb-3">{formation.presentation}</p>
                        <div className="w-20 h-0.5 bg-gradient-to-r from-orange-300 to-orange-500 mb-3 mx-auto"></div>
                        <p className="text-accent-500 font-bold">
                          À la fin, vous repartez avec un atelier transformé, prêt à être animé.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="text-center mb-8">
                  <h2 className="text-lg lg:text-xl font-bold text-[#013F63] mb-6">
                    LE PROGRAMME DE FORMATION
                  </h2>
                </div>

                <div className="max-w-4xl mx-auto mb-8">
                  <div className="bg-white rounded-xl p-6 shadow-lg border border-muted-blue-200">
                    <p className="font-bold text-accent-500 mb-3 text-center">Le+ de ce programme</p>
                    <p className="text-[#013F63]">
                      Vous travaillez à partir d’un atelier que vous animez déjà. Attestation nominative en fin de formation. Financement : OPCO, plan de développement des compétences, autofinancement. Tarif inter : {formatTarifPublic(seoFormation.price)} par stagiaire. Intra sur étude.
                    </p>
                    <p className="mt-3">
                      <a
                        href={seoFormation?.pdfProgramme}
                        className="font-semibold text-orange-500 hover:underline"
                      >
                        Télécharger le programme (PDF)
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
                  <div className="w-full lg:w-96 flex-shrink-0 rounded-xl p-4 text-white" style={{ backgroundColor: '#013F63' }}>
                    <h3 className="text-lg font-bold mb-3">Informations clés</h3>
                    <div className="space-y-3">
                      <InfoLigne icon={Clock} titre="Durée totale :" texte={formation.duree} />
                      <InfoLigne icon={Users} titre="Modalité :" texte={formation.modalite} />
                      <InfoLigne icon={Clock} titre="Horaires :" texte={formation.horaires} />
                      <InfoLigne icon={MapPin} titre="Lieu :" texte={formation.lieu} />
                      <InfoLigne icon={Users} titre="Groupe :" texte="4 à 12 personnes — ouverture à partir de 4 inscrits" />
                      <InfoLigne icon={Award} titre="Niveau de sortie :" texte={formation.niveauSortie} />
                    </div>
                  </div>

                  <div className="w-full lg:w-96 flex-shrink-0 space-y-4">
                    <Accordeon
                      id="prerequis"
                      titre="PRÉREQUIS"
                      ouvert={openSections.prerequis}
                      onToggle={toggleSection}
                    >
                      <ul className="space-y-2">
                        {formation.prerequis.map((item) => (
                          <Puce key={item}>{item}</Puce>
                        ))}
                      </ul>
                    </Accordeon>
                    <Accordeon id="public" titre="PUBLIC VISÉ" ouvert={openSections.public} onToggle={toggleSection}>
                      <p className="text-[#013F63] text-sm">{formation.public}</p>
                    </Accordeon>
                    <Accordeon id="modalites" titre="MODALITÉS D'ADMISSION" ouvert={openSections.modalites} onToggle={toggleSection}>
                      <p className="text-[#013F63] text-sm">{formation.modalitesAdmission}</p>
                    </Accordeon>
                    <Accordeon id="methodes" titre="MÉTHODES PÉDAGOGIQUES" ouvert={openSections.methodes} onToggle={toggleSection}>
                      <div className="space-y-2">
                        {formation.methodesPedagogiques.map((item) => (
                          <Puce key={item}>{item}</Puce>
                        ))}
                      </div>
                    </Accordeon>
                    <Accordeon id="objectif" titre="OBJECTIFS PÉDAGOGIQUES" ouvert={openSections.objectif} onToggle={toggleSection}>
                      <div className="space-y-2">
                        {formation.objectifs.map((item) => (
                          <Puce key={item}>{item}</Puce>
                        ))}
                      </div>
                    </Accordeon>
                    <Accordeon id="deroulement" titre="DÉROULEMENT DE LA FORMATION" ouvert={openSections.deroulement} onToggle={toggleSection}>
                      <div className="space-y-3 text-[#013F63] text-sm">
                        <p><strong>Format 1.</strong> 2 jours consécutifs en présentiel (14 h), puis 1 demi-journée de retour d’expérience en visio. 4 à 6 semaines de mise en application dans vos ateliers.</p>
                        <p><strong>Format 2.</strong> 4 demi-journées de 3 h 30 en présentiel, avec un retour d’expérience entre chaque session.</p>
                        <p>Disponible en inter ou en intra.</p>
                      </div>
                    </Accordeon>
                    <Accordeon id="resultats" titre="RÉSULTATS ATTENDUS" ouvert={openSections.resultats} onToggle={toggleSection}>
                      <div className="text-[#013F63] text-sm space-y-3">
                        <p>{formation.resultatsAttendus.introduction}</p>
                        <ul className="space-y-2">
                          {formation.resultatsAttendus.puces.map((item) => (
                            <Puce key={item}>{item}</Puce>
                          ))}
                        </ul>
                      </div>
                    </Accordeon>
                    <Accordeon id="evaluation" titre="MODALITÉS D'ÉVALUATION" ouvert={openSections.evaluation} onToggle={toggleSection}>
                      <div className="space-y-2">
                        <Puce>Positionnement en début de formation</Puce>
                        <Puce>Évaluation des acquis en fin de formation</Puce>
                        <Puce>Satisfaction en fin de formation et à 6 mois</Puce>
                      </div>
                    </Accordeon>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="programme" ref={programmeRef} className="py-16 scroll-mt-24">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight">
                    Programme <span className="text-accent-500 font-brittany text-5xl lg:text-6xl">détaillé</span>
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 justify-center max-w-4xl mx-auto">
                  {formation.programme.map((phase, i) => (
                    <div
                      key={phase.jour}
                      className={`bg-white rounded-2xl shadow-lg border border-muted-blue-200 flex flex-col transition-all duration-700 ease-out overflow-hidden ${
                        cardsVisible ? 'transform translate-y-0 opacity-100' : 'transform -translate-y-8 opacity-0'
                      }`}
                      style={{ transitionDelay: `${i * 200}ms` }}
                    >
                      <div className="text-[#013F63] p-6 flex items-center justify-start min-h-20 bg-muted-blue-200">
                        <h3 className="text-xl font-bold text-left leading-tight">{phase.jour}</h3>
                      </div>
                      <div className="space-y-2 flex-1 p-8 relative">
                        {phase.contenu.map((item) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-[#013F63] rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-[#013F63] leading-relaxed text-sm">{item}</span>
                          </div>
                        ))}
                        <div className="absolute bottom-4 right-4">
                          <span className="text-sm font-brittany text-accent-500 font-medium">{phase.modalite}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <FormationTarifSection
            publicPrice={seoFormation.price}
            priceSuffix={PROFESSIONNALISANTE_PRICE_SUFFIX}
            variant="professionnalisante"
            contactHref={getFormationContactHref(SEO_SLUG)}
          />

          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight">
                    Comment <span className="text-accent-500 font-brittany text-4xl lg:text-5xl">financer</span> votre formation ?
                  </h2>
                  <p className="text-lg text-[#013F63] leading-relaxed max-w-2xl mx-auto">
                    Plusieurs solutions s&apos;offrent à vous
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <FinanceLogo src="/images/financements/logo-faf.jpeg" alt="Logo FAF" titre="FAF" detail="Indépendants" />
                  <FinanceLogo src="/images/financements/logo-opco.webp" alt="Logo OPCO" titre="OPCO" detail="Salariés" />
                </div>
                <div className="mt-8">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-muted-blue-200 text-center">
                    <h4 className="text-2xl font-bold text-[#013F63] mb-6">
                      <span className="text-accent-500 font-brittany text-3xl">Investissez</span> en vous-même
                    </h4>
                    <p className="text-base text-[#013F63] font-medium leading-relaxed">
                      Paiement en <span className="text-6xl font-light text-accent-500 font-brittany leading-none mx-4">x3</span> sans frais grâce à notre partenaire financier.
                    </p>
                  </div>
                </div>
                <div className="text-center mt-8">
                  <Link href="/financement" className="inline-flex items-center gap-2 px-6 py-3 bg-[#013F63] hover:bg-[#012a4a] text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg transform hover:scale-105">
                    En savoir plus
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section id="dates" className="py-16 scroll-mt-24">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight">
                  Prochaines <span className="text-accent-500 font-brittany text-4xl lg:text-5xl">sessions</span>
                </h2>
                <p className="text-lg text-[#013F63] leading-relaxed max-w-2xl mx-auto">
                  Date à venir. Intra sur étude, à Lormont ou dans vos locaux.
                </p>
              </div>
            </div>
          </section>

          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-6">
                  Intéressé(e) par cette <span className="text-accent-500 font-brittany text-4xl lg:text-5xl">formation ?</span>
                </h2>
                <p className="text-xl text-[#013F63] mb-12 max-w-2xl mx-auto">
                  Contactez-nous pour une date inter ou pour un devis intra
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={getFormationContactHref(SEO_SLUG)} className="inline-flex px-8 py-4 rounded-full bg-[#013F63] hover:bg-[#012a4a] text-white font-semibold shadow-lg transition text-lg hover:scale-105">
                    Demander des informations
                  </Link>
                  <a href="tel:0783019955" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[#013F63] text-[#013F63] hover:bg-[#013F63] hover:text-white font-semibold transition text-lg">
                    <Phone className="w-5 h-5" />
                    07 83 01 99 55
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl shadow-lg border border-muted-blue-200 overflow-hidden">
                  <div className="grid lg:grid-cols-3 gap-0">
                    <div className="bg-[#013F63] text-white p-6 flex flex-col justify-center items-center text-center">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <Image
                          src="/images/certifications/formation-handicap.png"
                          alt="Formation & Handicap"
                          width={50}
                          height={50}
                          className="object-contain w-[50px] h-[50px]"
                        />
                      </div>
                      <h3 className="text-lg font-bold mb-2">Formation accessible</h3>
                    </div>
                    <div className="lg:col-span-2 p-6 flex flex-col justify-center">
                      <p className="text-[#013F63] leading-relaxed mb-4">
                        <strong>Accessibilité Handicap :</strong> ATIPIK RH est un organisme handi-accueillant.
                        Contactez la référente handicap pour étudier une modalité adaptée.
                      </p>
                      <p className="font-bold text-[#013F63] text-sm">Vanessa NOAH EWODO — référente handicap</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                        <a href="mailto:contact@atipikrh.com" className="text-accent-500 hover:text-accent-600 transition-colors text-sm font-medium">
                          contact@atipikrh.com
                        </a>
                        <a href="tel:0783019955" className="text-accent-500 hover:text-accent-600 transition-colors text-sm font-medium">
                          07 83 01 99 55
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </>
  )
}

function InfoLigne({ icon: Icon, titre, texte }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <div>
        <p className="font-semibold mb-0.5 text-sm">{titre}</p>
        <p className="text-neutral-100 text-xs">{texte}</p>
      </div>
    </div>
  )
}

function Accordeon({ id, titre, ouvert, onToggle, children }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-muted-blue-200 transition-colors"
      >
        <h3 className="text-base font-bold text-[#013F63]">{titre}</h3>
        {ouvert ? <ChevronUp className="w-5 h-5 text-[#013F63]" /> : <ChevronDown className="w-5 h-5 text-[#013F63]" />}
      </button>
      {ouvert ? <div className="p-4 border-t border-muted-blue-200">{children}</div> : null}
    </div>
  )
}

function Puce({ children }) {
  return (
    <div className="flex items-start gap-3 text-[#013F63] text-sm">
      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
      <span>{children}</span>
    </div>
  )
}

function FinanceLogo({ src, alt, titre, detail }) {
  return (
    <div className="text-center p-6 bg-white rounded-xl border border-muted-blue-200 hover:shadow-lg transition-shadow duration-300">
      <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center p-2 shadow-md">
        <Image src={src} alt={alt} width={60} height={60} className="object-contain w-[60px] h-[60px]" />
      </div>
      <h5 className="font-bold text-[#013F63] text-sm mb-2">{titre}</h5>
      <p className="text-xs text-[#013F63]">{detail}</p>
    </div>
  )
}
