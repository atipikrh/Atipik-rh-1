import Link from 'next/link'
import BrandSignals from '../../components/BrandSignals.js'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { useIsClient, useIsMobile } from '../../hooks/useClientViewport'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ServicePageSeoHead from '../../components/ServicePageSeoHead'
import FormationFaqSection from '../../components/FormationFaqSection'
import TestimonialsProof from '../../components/TestimonialsProof'
import FormationStickyCta from '../../components/FormationStickyCta'
import SatelliteNav from '../../components/SatelliteNav'
import { MENTION_FRAIS_CERTIFICATION_INCLUS_COURTE, TARIF_SELON_PROFIL_COMPLET } from '../../lib/tarifs/tarifsCopy'
import {
  VAE_CTA_PRINCIPAL,
  getVaeContactHref,
  getVaeFaisabiliteHref,
  getVaeRappelHref,
} from '../../lib/seo/vaeCtas'
import {
  VAE_DUREE,
  VAE_H1,
  VAE_OFFRE_CIP,
  VAE_OFFRE_FPA,
  VAE_PROMESSE,
} from '../../lib/seo/vaeOffre'
import { 
  Users, 
  Target, 
  Calendar, 
  MapPin, 
  Euro, 
  Clock, 
  CheckCircle, 
  Mail,
  Award,
  BookOpen,
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  UserCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const statistiques = [
  {
    id: 1,
    valeur: "2",
    description: "Nombre de VAE réalisées"
  },
  {
    id: 2,
    valeur: "100%",
    description: "Taux de présentation à l'entretien"
  },
  {
    id: 3,
    valeur: "2",
    description: "Validation partielle ou totale"
  },
  {
    id: 4,
    valeur: "100%",
    description: "Taux de satisfaction"
  }
]

export default function VAE() {
  const [openEtapes, setOpenEtapes] = useState({})
  const [currentFinancementIndex, setCurrentFinancementIndex] = useState(0)

  // Données des financements VAE
  const financements = [
    {
      id: 'cpf',
      logo: '/images/financements/cpf.jpg',
      titre: 'Compte Personnel de Formation (CPF)',
      description: 'Pour tous les actifs',
      logoWidth: 60,
      logoHeight: 40
    },
    {
      id: 'plan',
      logo: '/images/financements/logo entreprise.jpg',
      titre: 'Plan de développement des compétences',
      description: 'Entreprise',
      logoWidth: 60,
      logoHeight: 48
    },
    {
      id: 'opco',
      logo: '/images/financements/logo-opco.webp',
      titre: 'OPCO',
      description: 'Salariés',
      logoWidth: 60,
      logoHeight: 48
    },
    {
      id: 'droitCommun',
      logo: null,
      titre: 'Financement de droit commun',
      description: 'Abondement éventuel selon profil',
      bgColor: 'bg-blue-100',
      textColor: 'text-[#013F63]',
      text: 'Droit\ncommun'
    },
    {
      id: 'congeVae',
      logo: null,
      titre: 'Congé VAE',
      description: 'Salariés',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600',
      text: 'Congé\nVAE'
    }
  ]

  const nextFinancement = () => {
    setCurrentFinancementIndex((prev) => (prev + 1) % financements.length)
  }

  const prevFinancement = () => {
    setCurrentFinancementIndex((prev) => (prev - 1 + financements.length) % financements.length)
  }

  const getVisibleFinancements = () => {
    const result = []
    for (let i = 0; i < 3; i++) {
      const index = (currentFinancementIndex + i) % financements.length
      result.push(financements[index])
    }
    return result
  }
  const [currentStatIndex, setCurrentStatIndex] = useState(0)
  const [animatedStats, setAnimatedStats] = useState({})
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const isClient = useIsClient()
  const isMobile = useIsMobile()
  const statsRef = useRef(null)
  const accordeonsRef = useRef(null)
  const carteBleueRef = useRef(null)

  const toggleEtape = (etapeId) => {
    setOpenEtapes(prev => ({
      ...prev,
      [etapeId]: !prev[etapeId]
    }))
  }

  // Synchroniser la hauteur de la carte bleue avec les accordéons fermés
  useEffect(() => {
    const updateHeight = () => {
      if (accordeonsRef.current && carteBleueRef.current) {
        // Calculer la hauteur uniquement des boutons fermés (sans le contenu déroulé)
        let totalHeight = 0
        const accordeons = accordeonsRef.current.querySelectorAll('div.bg-white.rounded-xl')
        
        accordeons.forEach((accordeon) => {
          const button = accordeon.querySelector('button')
          if (button) {
            totalHeight += button.offsetHeight
          }
        })
        
        // Ajouter les espaces entre les accordéons (space-y-4 = 16px)
        const spaces = (accordeons.length - 1) * 16
        totalHeight += spaces
        
        carteBleueRef.current.style.height = `${totalHeight}px`
      }
    }

    // Mettre à jour au montage
    if (isClient) {
      setTimeout(updateHeight, 100)
    }
    
    // Observer les changements de taille de la fenêtre
    const handleResize = () => {
      setTimeout(updateHeight, 100)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [isClient])

  // Fonction pour animer les compteurs
  const animateCounter = (start, end, duration, callback) => {
    const startTime = performance.now()
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      const current = Math.floor(start + (end - start) * progress)
      callback(current)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }

  // Observer pour les statistiques Atipik RH
  useEffect(() => {
    const node = statsRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedStats) {
          setIsVisible(true)
          setHasAnimatedStats(true)
          
          // Animer les statistiques Atipik RH
          statistiques.forEach((stat, index) => {
            setTimeout(() => {
              if (stat.valeur === "98%") {
                animateCounter(0, 98, 2000, (current) => {
                  setAnimatedStats(prev => ({
                    ...prev,
                    [index]: `${current}%`
                  }))
                })
              } else if (stat.valeur === "95%") {
                animateCounter(0, 95, 2000, (current) => {
                  setAnimatedStats(prev => ({
                    ...prev,
                    [index]: `${current}%`
                  }))
                })
              } else if (stat.valeur === "100%") {
                animateCounter(0, 100, 2000, (current) => {
                  setAnimatedStats(prev => ({
                    ...prev,
                    [index]: `${current}%`
                  }))
                })
              } else {
                const numericValue = parseInt(stat.valeur.replace(/[^\d]/g, ''))
                if (!isNaN(numericValue)) {
                  animateCounter(0, numericValue, 2000, (current) => {
                    setAnimatedStats(prev => ({
                      ...prev,
                      [index]: stat.valeur.includes('%') ? `${current}%` : current.toString()
                    }))
                  })
                } else {
                  setAnimatedStats(prev => ({
                    ...prev,
                    [index]: stat.valeur
                  }))
                }
              }
            }, index * 200)
          })
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(node)

    return () => {
      if (node) {
        observer.unobserve(node)
      }
    }
  }, [hasAnimatedStats])

  const nextStat = () => {
    const maxIndex = isClient && isMobile 
      ? statistiques.length - 1 
      : Math.max(0, statistiques.length - 3);
    setCurrentStatIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevStat = () => {
    setCurrentStatIndex((prev) => Math.max(prev - 1, 0))
  }

  const etapesParcours = [
    "Analyse de votre situation et de votre projet professionnel",
    "Vérification de la faisabilité de votre démarche VAE",
    "Choix ou confirmation de la certification visée (CIP ou FPA)",
    "Constitution du dossier de faisabilité",
    "Accompagnement dans la rédaction du dossier de validation",
    "Préparation à l’entretien et au passage devant le jury",
    "Analyse des suites en cas de validation partielle",
    "Orientation vers une formation complémentaire lorsque cela est nécessaire",
  ]

  const etapesAccompagnement = [
    {
      id: 1,
      titre: "Analyse de votre situation et de votre projet",
      sousTitre: "Définir votre projet VAE",
      duree: "Étape préliminaire",
      objectifs: [
        "Faire le point avec le candidat sur ses attentes, sa compréhension de la démarche VAE",
        "Présenter la procédure de validation de la certification visée",
        "Faire une présentation commentée du référentiel professionnel de la certification visée",
        "Contractualiser le travail coopératif avec le candidat dans une convention ou contrat d'accompagnement",
        "Concevoir un rétroplanning jusqu'à l'envoi du dossier finalisé aux certificateurs"
      ],
      contenu: [
        "Analyse des motivations et du projet professionnel",
        "Présentation détaillée du processus VAE",
        "Étude du référentiel de certification",
        "Définition du planning personnalisé"
      ]
    },
    {
      id: 2,
      titre: "Dossier de faisabilité",
      sousTitre: "Vérifier la faisabilité et identifier vos compétences",
      duree: "Phase d'analyse",
      objectifs: [
        "Explorer les expériences du candidat (exploration du CV)",
        "Croiser les expériences du candidat avec le référentiel de la certification visée et lui fournir un avis sur ce diagnostic",
        "Le dossier de faisabilité est transmis au certificateur afin d'évaluer la pertinence du projet et de statuer sur la recevabilité de la demande de VAE"
      ],
      contenu: [
        "Analyse approfondie du parcours professionnel",
        "Cartographie des compétences acquises",
        "Mise en correspondance avec le référentiel",
        "Sélection des expériences les plus pertinentes"
      ]
    },
    {
      id: 3,
      titre: "Dossier de validation",
      sousTitre: "Construire votre dossier professionnel",
      duree: "Phase de rédaction intensive",
      objectifs: [
        "Explicitation d'une première expérience décrite par le candidat pour rédiger la trame de la première activité",
        "Co-lecture de l'activité rédigée / conseils et annotations de l'accompagnateur (relecture des travaux en intersession par l'accompagnateur)",
        "Explications des autres activités significatives retenues (description, analyse)",
        "Co-lecture de l'activité rédigée / conseils et annotations de l'accompagnateur (relecture des travaux en intersession par l'accompagnateur)"
      ],
      contenu: [
        "Rédaction guidée des activités professionnelles",
        "Analyse des situations de travail",
        "Description détaillée des compétences mises en œuvre",
        "Relecture et amélioration du dossier"
      ],
      note: "Tout au long de l'accompagnement, la validation des travaux et la vérification de l'adéquation du récit décrit au référentiel de la certification visée sont réalisées"
    },
    {
      id: 4,
      titre: "Préparation au jury",
      sousTitre: "Se préparer à l’entretien et à la soutenance",
      duree: "Phase de préparation finale",
      objectifs: [
        "Aider à la construction d'un argumentaire",
        "Simuler sa présentation devant le jury"
      ],
      contenu: [
        "Construction de l'argumentaire de soutenance",
        "Simulation d'entretien avec mise en situation",
        "Préparation aux questions du jury",
        "Techniques de présentation et gestion du stress"
      ]
    },
    {
      id: 5,
      titre: "Validation partielle et suites du parcours",
      sousTitre: "Analyser la décision du jury et préparer la suite",
      duree: "Suivi personnalisé",
      objectifs: [
        "Aider à la compréhension du Procès-Verbal ou relevé de décisions et définition du parcours post-jury en cas de validation partielle ou de non-validation (identification d'autres expériences professionnelles ou modules de formation)"
      ],
      contenu: [
        "Analyse des résultats du jury",
        "Définition des actions complémentaires si nécessaire",
        "Orientation vers la formation ou l'expérience manquante",
        "Accompagnement à la formalisation du projet"
      ]
    }
  ]

  const formulesVae = [
    {
      id: 'fpa',
      titreCertif: 'Titre Professionnel FPA',
      prix: VAE_OFFRE_FPA.prixAffiche,
      headerWrapperClass: 'bg-accent-300 text-[#013F63]',
      niveauClass: 'text-accent-500',
      niveauLigneClass: 'text-[#013F63]',
      cardBorder: 'border-muted-blue-200',
      priceClass: 'text-orange-500',
      buttonClass: 'bg-orange-500 hover:bg-orange-600'
    },
    {
      id: 'cip',
      titreCertif: 'Titre Professionnel CIP',
      prix: VAE_OFFRE_CIP.prixAffiche,
      headerWrapperClass: 'bg-[#013F63]',
      niveauClass: 'text-white',
      niveauLigneClass: 'text-accent-500',
      cardBorder: 'border-gray-100',
      priceClass: 'text-[#013F63]',
      buttonClass: 'bg-[#013F63] hover:bg-[#012a4a]'
    }
  ]

  return (
    <>
      <ServicePageSeoHead briefId="vae" />

      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">
        {/* Background animé global */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-muted-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-muted-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-3000"></div>
        <div className="absolute top-3/4 right-1/3 w-64 h-64 bg-muted-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse animation-delay-4000"></div>

        <div className="relative z-10">
          <Header isFixed={true} />
          
          {/* Spacer for fixed header */}
          <div className="h-20"></div>

          {/* Hero Section */}
        <section className="pt-20 pb-12">
            <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-2xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight tracking-tight text-center">
                {VAE_H1}
              </h1>
              <p className="text-base lg:text-lg font-semibold text-[#013F63] mb-4">
                Titres CIP (RNCP 37274) et FPA (RNCP 37275) à Lormont, près de Bordeaux
              </p>
<BrandSignals showLeadH2={false} />
              <p className="text-lg text-[#013F63] leading-relaxed font-medium max-w-3xl mx-auto mb-4">
                {VAE_PROMESSE}
              </p>
              <div className="space-y-3 text-base lg:text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto mb-8">
                <p>
                  Vous souhaitez faire reconnaître votre expérience professionnelle par une certification ? ATIPIK RH vous accompagne dans votre démarche de Validation des acquis de l’expérience — VAE, de l’analyse de votre projet jusqu’à l’entretien devant le jury.
                </p>
                <p>
                  Notre accompagnement permet de vérifier la faisabilité de votre démarche, de choisir ou confirmer la certification adaptée — titre CIP ou titre FPA —, puis de construire progressivement votre dossier de faisabilité et votre dossier de validation.
                </p>
              </div>
              <div className="mb-4 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href={getVaeContactHref()}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#013F63] text-white font-semibold hover:bg-[#012a4a] transition-colors"
                >
                  {VAE_CTA_PRINCIPAL}
                </Link>
              </div>
              <div className="mb-8 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
                <Link
                  href={getVaeFaisabiliteHref()}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border-2 border-[#013F63] text-[#013F63] font-semibold hover:bg-[#013F63] hover:text-white transition-colors"
                >
                  Vérifier la faisabilité de ma VAE
                </Link>
                <Link
                  href={getVaeRappelHref()}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border-2 border-[#013F63] text-[#013F63] font-semibold hover:bg-[#013F63] hover:text-white transition-colors"
                >
                  Être rappelé par un conseiller
                </Link>
                <a
                  href="#etapes"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border-2 border-orange-500 text-orange-600 font-semibold hover:bg-orange-500 hover:text-white transition-colors"
                >
                  Découvrir l’accompagnement VAE
                </a>
              </div>
              <SatelliteNav
                links={[
                  { href: '/vae/titre-cip', label: 'VAE du titre CIP' },
                  { href: '/vae/titre-fpa', label: 'VAE du titre FPA' },
                ]}
              />
              </div>
          </div>
        </section>

        {/* Proposition de valeur */}
        <section className="py-2">
            <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">

              <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-[#013F63]">
                <div className="space-y-4 text-[#013F63] text-lg leading-relaxed text-center">
                  <p>
                    ATIPIK RH ne vous accompagne pas uniquement dans la rédaction d’un dossier. Nous vous aidons à construire un parcours VAE cohérent, depuis la définition du projet jusqu’aux suites de la décision du jury.
                  </p>
                </div>
                
                <div className="flex items-center justify-center my-6">
                  <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
                </div>
                
                <div className="text-accent-500 font-bold text-xl leading-relaxed text-center">
                  <p>
                    {VAE_PROMESSE}
                  </p>
                </div>
              </div>
              </div>
            </div>
          </section>

        {/* Les étapes de l’accompagnement — visibles dès le haut de page */}
        <section className="py-12" id="etapes">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl lg:text-3xl font-bold text-[#013F63] mb-4 leading-tight">
                  Les étapes de l’accompagnement
                </h2>
                <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                  Un accompagnement VAE complet, du projet jusqu’à la préparation au jury et aux suites d’une validation partielle.
                </p>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {etapesParcours.map((etape, index) => (
                  <li
                    key={etape}
                    className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-md border border-muted-blue-200"
                  >
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#013F63] text-white text-sm font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-[#013F63] text-sm lg:text-base leading-relaxed pt-1">{etape}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Section Programme de Formation */}
        <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
              
              {/* Titre de section */}
              <div className="text-center mb-8">
                <h2 className="text-lg lg:text-xl font-bold text-[#013F63] mb-6">
                  LE PROGRAMME D'ACCOMPAGNEMENT
                  </h2>
                </div>

              <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
                
                {/* Carte bleue à gauche */}
                <div ref={carteBleueRef} className="w-full lg:w-96 flex-shrink-0 rounded-xl p-6 text-white flex flex-col" style={{backgroundColor: '#013F63'}}>
                  <div className="space-y-3 flex-grow flex flex-col justify-between">
                    
                    <div className="flex items-start gap-2">
                      <UserCheck className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold mb-0.5 text-base">Niveau d'entrée :</p>
                        <p className="text-neutral-100 text-sm">Aucun diplôme requis</p>
                    </div>
                </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="font-semibold mb-0.5 text-base">Lieu :</p>
                        <p className="text-neutral-100 text-sm">8 Rue du Courant, 33310 Lormont</p>
                      </div>
                  </div>
                  
                    <div className="flex items-start gap-2">
                      <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="font-semibold mb-0.5 text-base">Durée :</p>
                        <div className="text-neutral-100 text-sm space-y-1.5">
                          <p>
                            <span className="font-semibold text-white">{VAE_DUREE.replace(' de face à face', '')}</span>
                          </p>
                          <p className="text-neutral-100 text-xs pt-0.5">
                            (hors dossier de faisabilité et acte formatif type SST ou AFGSU)
                          </p>
                          <p>
                            Réparties sur <span className="font-semibold text-white">6 à 18 mois</span>
                          </p>
                          <p className="text-neutral-100 text-xs pt-0.5">
                            De l'inscription sur la plateforme France VAE jusqu'à l'entretien post jury
                          </p>
                        </div>
                    </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="font-semibold mb-0.5 text-base">Modalité :</p>
                        <p className="text-neutral-100 text-sm">Présentiel ou Distanciel</p>
                  </div>
                      </div>
                    </div>
                  </div>
                  
                {/* Accordéons à droite */}
                <div ref={accordeonsRef} className="w-full lg:w-96 flex-shrink-0 space-y-4">
                  
                  {/* PUBLIC VISÉ */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                      <button
                      onClick={() => toggleEtape('public')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">PUBLIC VISÉ</h3>
                          </div>
                      {openEtapes['public'] ? (
                        <ChevronUp className="w-5 h-5 text-gray-600" />
                          ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600" />
                          )}
                      </button>
                    {openEtapes['public'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <p className="text-[#013F63] text-sm leading-relaxed">
                          Notre accompagnement VAE est exclusivement dédié aux professionnels de l'insertion et de la formation. Quelle que soit votre situation (salarié, demandeur d'emploi, indépendant ou bénévole), nous vous accompagnons pour faire reconnaître officiellement vos compétences terrain.
                        </p>
                              </div>
                            )}
            </div>

                  {/* PRÉREQUIS */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('prerequis')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">PRÉREQUIS</h3>
                              </div>
                      {openEtapes['prerequis'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['prerequis'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <p className="text-[#013F63] text-sm leading-relaxed mb-2">
                          La VAE est ouverte à toute personne justifiant d'une expérience significative en lien  avec le titre visé (CIP ou FPA) , qu'elle soit salariée, indépendante, bénévole ou volontaire.
                        </p>
                        <p className="text-[#013F63] text-sm leading-relaxed">
                          Aucune durée minimale d'expérince n'est requise.
                        </p>
                        <div className="mt-4 bg-muted-blue-200/80 border-l-4 border-accent-500 rounded-lg p-3">
                          <p className="text-[#013F63] text-xs leading-relaxed italic">
                            Le cas échéant, certains prérequis spécifiques peuvent être exigés en fonction des diplômes visés.
                          </p>
                        </div>
                              </div>
                            )}
                          </div>

                  {/* MODALITÉS ET DÉLAIS D'ACCÈS */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('modalites')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">MODALITÉS ET DÉLAIS D'ACCÈS</h3>
                              </div>
                      {openEtapes['modalites'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['modalites'] && (
                      <div className="p-6 border-t border-muted-blue-200 bg-gradient-to-br from-muted-blue-200/50 to-accent-300/30">
                        <div className="space-y-5">
                          <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-[#013F63]">
                            <p className="text-[#013F63] text-sm leading-relaxed font-medium">
                              Un premier entretien d'accueil et d'analyse de la demande.
                            </p>
                          </div>
                          <p className="text-[#013F63] text-sm leading-relaxed font-medium">
                            Selon le type de financement choisi, il y aura certaines durées d'accès à prendre en compte.
                          </p>
                          <div className="grid gap-3 mt-5">
                            <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow border-l-4 border-orange-500">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-muted-blue-200 p-1.5">
                                  <Image 
                                    src="/images/financements/cpf.jpg" 
                                    alt="CPF" 
                                    width={40} 
                                    height={27}
                                    className="object-contain rounded"
                                  />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-[#013F63] mb-1">Via le CPF</p>
                                  <p className="text-[#013F63] text-sm leading-relaxed">Pensez à la période de rétractation de 11 jours calendaires.</p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow border-l-4 border-orange-400">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-muted-blue-200 p-1.5">
                                  <Image 
                                    src="/images/financements/logo-opco.webp" 
                                    alt="OPCO" 
                                    width={40} 
                                    height={32}
                                    className="object-contain rounded"
                                  />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-[#013F63] mb-1">Via l'OPCO</p>
                                  <p className="text-[#013F63] text-sm leading-relaxed">Il faut prévoir un délai de traitement du dossier d'environ 2 mois.</p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow border-l-4 border-[#013F63]">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center flex-shrink-0 mt-0.5 border border-muted-blue-200 p-1.5">
                                  <Image 
                                    src="/images/financements/logo entreprise.jpg" 
                                    alt="Employeur" 
                                    width={40} 
                                    height={32}
                                    className="object-contain rounded"
                                  />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-[#013F63] mb-1">Via l'employeur ou sur fonds personnels</p>
                                  <p className="text-[#013F63] text-sm leading-relaxed">Le démarrage est possible dès la signature du devis.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      )}
                    </div>

                  {/* OBJECTIFS */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('objectifs')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">OBJECTIFS</h3>
                      </div>
                      {openEtapes['objectifs'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['objectifs'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3 p-3 border-l-2 border-[#013F63] bg-muted-blue-200/30 rounded-r-lg">
                            <div className="w-5 h-5 rounded-full bg-[#013F63] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">1</span>
                            </div>
                            <p className="text-sm text-[#013F63] leading-relaxed">
                              Apporter une aide méthodologique pour rédiger tout ou partie des livrables de preuves du diplôme visé.
                            </p>
                          </div>
                          <div className="flex items-start gap-3 p-3 border-l-2 border-accent-500 bg-accent-300/30 rounded-r-lg">
                            <div className="w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">2</span>
                            </div>
                            <p className="text-sm text-[#013F63] leading-relaxed">
                              Préparer l'oral devant le jury pour valider le diplôme dans la spécialité visée.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* MÉTHODES PÉDAGOGIQUES */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('methodes')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">MÉTHODES PÉDAGOGIQUES</h3>
                      </div>
                      {openEtapes['methodes'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['methodes'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <div className="space-y-3">
                          {/* Entretiens individuels */}
                          <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                            <div className="relative bg-white rounded-xl p-4 border-2 border-transparent group-hover:border-orange-200 transition-all duration-300">
                              <div className="flex items-start gap-3">
                                <div className="relative">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#013F63] via-[#013F63] to-[#012a4a] flex items-center justify-center shadow-md transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
                                    <Users className="w-6 h-6 text-white" />
                                  </div>
                                  <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                                </div>
                                <div className="flex-1 pt-0.5">
                                  <h4 className="font-bold text-base text-[#013F63] mb-2 group-hover:text-orange-600 transition-colors">
                                    Entretiens individuels
                                  </h4>
                                  <div className="h-0.5 w-10 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-full mb-2"></div>
                                  <p className="text-[#013F63] text-xs leading-relaxed">
                                    Questions d'explicitation pour vous aider à détailler et clarifier vos pensées, émotions et expériences en répondant à des questions ouvertes
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Groupe des dossiers - Regroupés visuellement */}
                          <div className="relative border-l-4 border-accent-500 pl-4 space-y-3">
                            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 via-[#013F63] to-orange-400 opacity-30"></div>
                            
                            {/* Dossier de faisabilité */}
                            <div className="relative group">
                              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-[#013F63] rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                              <div className="relative bg-white rounded-xl p-4 border-2 border-transparent group-hover:border-[#013F63]/30 transition-all duration-300">
                                <div className="flex items-start gap-3">
                                  <div className="relative">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 flex items-center justify-center shadow-md transform group-hover:-rotate-3 group-hover:scale-105 transition-all duration-300">
                                      <CheckCircle className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#013F63] rounded-full border-2 border-white"></div>
                                  </div>
                                  <div className="flex-1 pt-0.5">
                                    <h4 className="font-bold text-base text-[#013F63] mb-2 group-hover:text-accent-600 transition-colors">
                                      Dossier de faisabilité
                                    </h4>
                                    <div className="h-0.5 w-10 bg-gradient-to-r from-orange-500 to-[#013F63] rounded-full mb-2"></div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Dossier de validation */}
                            <div className="relative group">
                              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                              <div className="relative bg-white rounded-xl p-4 border-2 border-transparent group-hover:border-orange-200 transition-all duration-300">
                                <div className="flex items-start gap-3">
                                  <div className="relative">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#013F63] via-[#013F63] to-[#012a4a] flex items-center justify-center shadow-md transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
                                      <BookOpen className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                                  </div>
                                  <div className="flex-1 pt-0.5">
                                    <h4 className="font-bold text-base text-[#013F63] mb-2 group-hover:text-accent-600 transition-colors">
                                      Dossier de validation
                                    </h4>
                                    <div className="h-0.5 w-10 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-full mb-2"></div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Référentiel de certification */}
                            <div className="relative group">
                              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-[#013F63] rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                              <div className="relative bg-white rounded-xl p-4 border-2 border-transparent group-hover:border-[#013F63]/30 transition-all duration-300">
                                <div className="flex items-start gap-3">
                                  <div className="relative">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 flex items-center justify-center shadow-md transform group-hover:-rotate-3 group-hover:scale-105 transition-all duration-300">
                                      <Award className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#013F63] rounded-full border-2 border-white"></div>
                                  </div>
                                  <div className="flex-1 pt-0.5">
                                    <h4 className="font-bold text-base text-[#013F63] mb-2 group-hover:text-accent-600 transition-colors">
                                      Référentiel de certification
                                    </h4>
                                    <div className="h-0.5 w-10 bg-gradient-to-r from-orange-500 to-[#013F63] rounded-full mb-2"></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Travail personnel */}
                          <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>
                            <div className="relative bg-white rounded-xl p-4 border-2 border-transparent group-hover:border-orange-200 transition-all duration-300">
                              <div className="flex items-start gap-3">
                                <div className="relative">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#013F63] via-[#013F63] to-[#012a4a] flex items-center justify-center shadow-md transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
                                    <UserCheck className="w-6 h-6 text-white" />
                                  </div>
                                  <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                                </div>
                                <div className="flex-1 pt-0.5">
                                  <h4 className="font-bold text-base text-[#013F63] mb-2 group-hover:text-orange-600 transition-colors">
                                    Travail personnel du candidat
                                  </h4>
                                  <div className="h-0.5 w-10 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-full mb-2"></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* MODALITÉS DE SUIVI */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('suivi')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">MODALITÉS DE SUIVI</h3>
                      </div>
                      {openEtapes['suivi'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['suivi'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <div className="space-y-4">
                          <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#013F63] to-orange-500 rounded-xl opacity-0 group-hover:opacity-10 blur transition-opacity duration-300"></div>
                            <div className="relative bg-gradient-to-br from-muted-blue-200/30 via-white to-accent-300/30 rounded-xl p-5 border-l-4 border-accent-500">
                              <div className="flex items-start gap-4">
                                <div className="relative flex-shrink-0">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                                    <CheckCircle className="w-6 h-6 text-white" />
                                  </div>
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#013F63] rounded-full border-2 border-white flex items-center justify-center">
                                    <Clock className="w-3 h-3 text-white" />
                                  </div>
                                </div>
                                <div className="flex-1 pt-1">
                                  <p className="text-[#013F63] text-sm leading-relaxed font-medium">
                                    Tout au long de l'accompagnement, l'architecte accompagnateur VAE transmet à chaque séance des activités validées et/ou à suivre par le candidat.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-[#013F63] rounded-xl opacity-0 group-hover:opacity-10 blur transition-opacity duration-300"></div>
                            <div className="relative bg-gradient-to-br from-blue-50/30 via-white to-orange-50/30 rounded-xl p-5 border-l-4 border-[#013F63]">
                              <div className="flex items-center gap-4">
                                <div className="relative flex-shrink-0">
                                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#013F63] to-[#012a4a] flex items-center justify-center shadow-lg">
                                    <Users className="w-6 h-6 text-white" />
                                  </div>
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent-500 rounded-full border-2 border-white flex items-center justify-center">
                                    <CheckCircle className="w-3 h-3 text-white" />
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <p className="text-[#013F63] text-sm leading-relaxed font-medium">
                                    Suites du jury, y compris en cas de validation partielle
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* MODALITÉ DE VALIDATION */}
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <button
                      onClick={() => toggleEtape('validation')}
                      className="w-full p-4 text-left flex items-center justify-between bg-neutral-100 hover:bg-accent-300 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-[#013F63]">MODALITÉ DE VALIDATION</h3>
                      </div>
                      {openEtapes['validation'] ? (
                        <ChevronUp className="w-5 h-5 text-neutral-900" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-900" />
                      )}
                    </button>
                    {openEtapes['validation'] && (
                      <div className="p-4 border-t border-muted-blue-200">
                        <p className="text-sm leading-relaxed text-[#013F63] mb-4">
                          Dans le cadre d'une démarche de Validation des Acquis de l'Expérience (VAE), l'obtention du titre, diplôme ou de la certification visée dépend de la validation des blocs de compétences qui la composent. À l'issue de votre passage devant le jury, trois décisions sont possibles :
                        </p>
                        <div className="space-y-3">
                          {/* Validation totale */}
                          <div className="flex items-start gap-3 p-3 border-l-2 border-[#013F63] bg-muted-blue-200/30 rounded-r-lg">
                            <div className="w-5 h-5 rounded-full bg-[#013F63] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs">✓</span>
                            </div>
                            <div>
                              <h5 className="font-bold text-[#013F63] mb-1 text-sm">Validation totale</h5>
                              <p className="text-xs text-[#013F63] leading-relaxed">
                                Vous obtenez la certification complète lorsque l'ensemble des blocs de compétences est validé par le jury.
                              </p>
                            </div>
                          </div>

                          {/* Validation partielle */}
                          <div className="flex items-start gap-3 p-3 border-l-2 border-accent-500 bg-accent-300/30 rounded-r-lg">
                            <div className="w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs">!</span>
                            </div>
                            <div>
                              <h5 className="font-bold text-[#013F63] mb-1 text-sm">Validation partielle</h5>
                              <p className="text-xs text-[#013F63] leading-relaxed mb-2">
                                Le jury peut valider seulement certains blocs de compétences.
                              </p>
                              <p className="text-xs text-[#013F63] leading-relaxed mb-2">
                                Les blocs validés sont acquis définitivement.
                              </p>
                              <p className="text-xs text-[#013F63] leading-relaxed">
                                Vous pourrez compléter votre parcours ultérieurement : par une nouvelle expérience, un accompagnement ou une action de formation ciblée ; afin de représenter uniquement les blocs manquants pour obtenir la certification complète.
                              </p>
                            </div>
                          </div>

                          {/* Non-validation */}
                          <div className="flex items-start gap-3 p-3 border-l-2 border-[#013F63] bg-muted-blue-200/30 rounded-r-lg">
                            <div className="w-5 h-5 rounded-full bg-[#013F63] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs">×</span>
                            </div>
                            <div>
                              <h5 className="font-bold text-[#013F63] mb-1 text-sm">Non-validation</h5>
                              <p className="text-xs text-[#013F63] leading-relaxed">
                                Si aucun bloc de compétences n'est validé, la VAE n'est pas accordée.
                              </p>
                              <p className="text-xs text-[#013F63] leading-relaxed mt-1">
                                Vous devrez alors renforcer votre expérience ou suivre des actions complémentaires avant de pouvoir présenter une nouvelle demande de VAE.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
            </div>
                </div>


              </div>
            </div>
          </section>

        {/* Section domaines d'expertise (offres FPA / CIP) */}
        <section className="py-16">
            <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4">
                  Nos <span className="text-accent-500 font-brittany text-5xl lg:text-6xl">domaines d&apos;expertise</span>
                </h2>
                <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                  Nous proposons un accompagnement uniquement sur cette sélection de domaines d&apos;expertise.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {formulesVae.map((formule) => (
                  <div
                    key={formule.id}
                    className={`bg-white rounded-3xl p-6 shadow-xl border text-center ${formule.cardBorder}`}
                  >
                    <div className={`${formule.headerWrapperClass} rounded-t-2xl -mx-6 -mt-6 p-4 mb-4`}>
                      <h3 className={`text-2xl font-bold mb-2 ${formule.niveauClass}`}>{formule.titreCertif}</h3>
                      <p className={`font-semibold ${formule.niveauLigneClass}`}>Niveau 5</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-semibold text-[#013F63] mb-1">Tarif public</p>
                      <div className={`text-4xl font-bold mb-2 ${formule.priceClass}`}>
                        {formule.prix}<span className="text-2xl"> €</span>
                      </div>
                      <p className="text-sm font-semibold text-[#013F63]">Exonéré de TVA</p>
                      <p className="text-sm text-[#013F63] mt-2">({MENTION_FRAIS_CERTIFICATION_INCLUS_COURTE})</p>
                    </div>

                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-[#013F63]" />
                      <span className="text-[#013F63] font-medium">{VAE_DUREE}</span>
                    </div>

                    <Link
                      href="/contact"
                      className={`inline-block px-8 py-3 text-white font-semibold rounded-full transition-colors ${formule.buttonClass}`}
                    >
                      Parlons-en
                    </Link>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-xl border border-muted-blue-200 text-center mb-8 max-w-3xl mx-auto">
                <h3 className="text-xl font-bold text-primary-600 mb-3">Tarif selon profil</h3>
                <p className="text-sm md:text-base text-[#013F63] leading-relaxed">{TARIF_SELON_PROFIL_COMPLET}</p>
              </div>

              {/* Note importante sur les frais DAVA */}
              <div className="mt-8 max-w-4xl mx-auto mb-12">
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-6 shadow-lg border-l-4 border-[#013F63]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#013F63] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xl font-bold">!</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[#013F63] text-sm leading-relaxed font-medium">
                        <span className="font-semibold text-orange-600">Conformément à la réglementation,</span> pour les diplômes relevant de l&apos;Éducation nationale, un forfait de <span className="font-bold text-[#013F63]">250 €</span> est demandé par le DAVA pour l&apos;étude de la recevabilité et l&apos;instruction du dossier jusqu&apos;au jury VAE.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to action */}
              <div className="text-center mt-12">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-muted-blue-200 max-w-2xl mx-auto">
                  <h3 className="text-xl font-bold text-[#013F63] mb-4">
                    En savoir +
                  </h3>
                  <p className="text-[#013F63] mb-6">
                    Contactez-nous pour étudier ensemble la faisabilité de votre projet VAE.<br/>
                    Nous vous orientons vers les solutions les plus adaptées.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href={getVaeContactHref()}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#013F63] hover:bg-[#012a4a] text-white font-semibold rounded-full transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      {VAE_CTA_PRINCIPAL}
                    </Link>
                    <a
                      href="https://www.francevae.fr"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#013F63] text-[#013F63] hover:bg-[#013F63] hover:text-white font-semibold rounded-full transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Rechercher sur France VAE
                    </a>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </section>

        {/* Détail des 5 phases d'accompagnement */}
        <section className="py-16" id="detail-accompagnement">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight">
                  Le détail de notre <span className="text-accent-500 font-brittany text-5xl lg:text-6xl">accompagnement</span>
                </h2>
                <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                  Dossier de faisabilité, dossier de validation, préparation au jury et suites en cas de validation partielle
                </p>
              </div>

              <div className="space-y-4 max-w-4xl mx-auto">
                {etapesAccompagnement.map((etape, index) => {
                  const isOpen = openEtapes[etape.id]
                  const gradientFrom = "from-[#013F63]"
                  const gradientTo = "to-[#012a4a]"
                  
                  return (
                    <div key={etape.id} className="bg-white rounded-2xl shadow-lg border border-muted-blue-200 overflow-hidden">
                      
                      {/* En-tête cliquable */}
                    <button
                        onClick={() => toggleEtape(etape.id)}
                        className={`w-full bg-gradient-to-r ${gradientFrom} ${gradientTo} text-white p-4 flex items-center justify-between hover:opacity-90 transition-opacity`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-sm">{etape.id}</span>
                          </div>
                          <div className="text-left">
                            <h3 className="text-base lg:text-lg font-bold">{etape.titre}</h3>
                            <p className="text-white/90 text-sm">{etape.sousTitre}</p>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-6 h-6 text-white" />
                          ) : (
                            <ChevronDown className="w-6 h-6 text-white" />
                        )}
                      </div>
                    </button>
                    
                      {/* Contenu déroulant */}
                      {isOpen && (
                        <div className="p-6 border-t border-muted-blue-200 animate-in slide-in-from-top-4 duration-300">
                          
                          {/* Objectifs */}
                          <div className="mb-6">
                            <div className="space-y-2">
                              {etape.objectifs.map((objectif, i) => (
                                <div key={i} className="flex items-start gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                                  <span className="text-[#013F63]">{objectif}</span>
                  </div>
                ))}
                            </div>
                          </div>



                          {/* Note spéciale */}
                          {etape.note && etape.id !== 3 && (
                            <div className="border-t border-muted-blue-200 pt-4">
                              <h4 className="text-sm font-bold text-[#013F63] mb-3 flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Information importante
                              </h4>
                              <div className="flex items-center gap-2 text-sm text-[#013F63]">
                                <CheckCircle className="w-3 h-3 text-accent-500 flex-shrink-0" />
                                {etape.note}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
              </div>
            </div>
          </section>

          {/* Section Solutions de financement */}
          <section className="pt-4 pb-8">
            <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight">
                Comment <span className="text-orange-500 font-brittany text-4xl lg:text-5xl">financer</span> votre accompagnement VAE ?
              </h2>
              <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                CPF, congé VAE, financement de droit commun ou abondement éventuel, selon le profil, la certification et les règles en vigueur. Vérification préalable obligatoire.
              </p>
            </div>

            {/* Section Solutions de financement - Style CIP */}
            <div className="mb-8">

              <div className="relative">
                
                {/* Cartes de financement - Responsive */}
                <div className="overflow-hidden pb-4">
                  {/* Version Mobile - Une carte à la fois */}
                  <div 
                    className="flex transition-transform duration-300 ease-in-out md:hidden"
                    style={{ transform: `translateX(-${currentFinancementIndex * 100}%)` }}
                  >
                    {financements.map((financement) => (
                      <div key={financement.id} className="w-full flex-shrink-0 px-2">
                        <div className="text-center p-6 bg-white rounded-xl border border-gray-200 shadow-lg h-48 flex flex-col justify-center">
                      <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center p-2 shadow-md">
                        {financement.logo ? (
                          <Image
                            src={financement.logo}
                            alt={`Logo ${financement.titre}`}
                            width={financement.logoWidth}
                            height={financement.logoHeight}
                            className="object-contain"
                          />
                        ) : (
                          <div className={`${financement.bgColor} rounded-lg p-2 w-full h-full flex items-center justify-center`}>
                            <span className={`${financement.textColor} font-bold text-xs text-center leading-tight`}>
                              {financement.text.split('\n').map((line, i) => (
                                <div key={i}>{line}</div>
                              ))}
                            </span>
                          </div>
                        )}
                      </div>
                      <h5 className="font-bold text-[#013F63] text-sm mb-2 flex-grow">{financement.titre}</h5>
                      <p className="text-xs text-[#013F63]">{financement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Version Desktop - Trois cartes à la fois */}
                  <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 px-10 lg:px-12">
                    {getVisibleFinancements().map((financement) => (
                      <div key={financement.id} className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                        <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-lg flex items-center justify-center p-2 shadow-md">
                          {financement.logo ? (
                            <Image
                              src={financement.logo}
                              alt={`Logo ${financement.titre}`}
                              width={financement.logoWidth}
                              height={financement.logoHeight}
                              className="object-contain"
                            />
                          ) : (
                            <div className={`${financement.bgColor} rounded-lg p-2 w-full h-full flex items-center justify-center`}>
                              <span className={`${financement.textColor} font-bold text-xs text-center leading-tight`}>
                                {financement.text.split('\n').map((line, i) => (
                                  <div key={i}>{line}</div>
                                ))}
                              </span>
                            </div>
                          )}
                        </div>
                        <h5 className="font-bold text-[#013F63] text-sm mb-2 flex-grow">{financement.titre}</h5>
                        <p className="text-xs text-[#013F63]">{financement.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flèches de navigation */}
                <button
                  onClick={prevFinancement}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5 text-[#013F63]" />
                </button>
                
                <button
                  onClick={nextFinancement}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5 text-[#013F63]" />
                </button>

                {/* Indicateurs de pagination */}
                <div className="flex justify-center mt-6 space-x-1">
                  {financements.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentFinancementIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentFinancementIndex ? 'bg-orange-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Autofinancement - Section Investissez en vous-même */}
            <div className="mt-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
                <h4 className="text-2xl font-bold text-[#013F63] mb-6">
                  <span className="text-orange-500 font-brittany text-3xl">Investissez</span> en vous-même
                </h4>
                <p className="text-base text-[#013F63] font-medium leading-relaxed">
                  Paiement en <span className="text-6xl font-light text-orange-500 font-brittany leading-none mx-4">x3</span> sans frais grâce à notre partenaire financier.
                </p>
              </div>
            </div>
            
            <div className="text-center mt-8 mb-8">
              <a 
                href="https://pro.cap-metiers.fr/info_juridique/vae-quels-financements-en-nouvelle-aquitaine-2/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#013F63] hover:bg-[#012a4a] text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg transform hover:scale-105"
              >
                En savoir plus sur les financements
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
            </div>
          </section>

        {/* Section Données Atipik RH */}
        <section ref={statsRef} className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center mb-12">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-3 leading-tight">
                  Données{' '}
                  <span className="text-orange-500 font-brittany font-bold text-lg lg:text-xl">
                    ATIPIK RH
                  </span>
                </h2>
                <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                  Les chiffres de nos accompagnements VAE témoignent de notre engagement qualité
                </p>
              </div>

              {/* Statistiques - Carousel */}
              <div className="relative">
                {/* Flèche gauche */}
                <button
                  onClick={prevStat}
                  className="absolute left-2 z-10 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{ top: 'calc(50% - 40px)' }}
                >
                  <ChevronLeft className="w-6 h-6 text-[#013F63]" />
                </button>

                {/* Flèche droite */}
                <button
                  onClick={nextStat}
                  className="absolute right-2 z-10 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{ top: 'calc(50% - 40px)' }}
                >
                  <ChevronRight className="w-6 h-6 text-[#013F63]" />
                </button>

                {/* Conteneur du carousel */}
                <div className="overflow-hidden pb-4">
                  <div 
                    className="flex transition-transform duration-300 ease-in-out"
                    style={{ transform: `translateX(-${currentStatIndex * (isClient && isMobile ? 100 : 33.333)}%)` }}
                  >
                    {statistiques.map((stat) => (
                      <div key={stat.id} className="w-full md:w-1/3 flex-shrink-0 px-3">
                        <div className="bg-white rounded-2xl p-4 text-center shadow-lg border border-gray-100 h-28 flex flex-col justify-center">
                          <div className="text-2xl lg:text-3xl font-bold text-[#013F63] mb-2">
                            {animatedStats[statistiques.findIndex(s => s.id === stat.id)] || '0'}
                          </div>
                          <p className="text-[#013F63] text-xs lg:text-sm font-medium">
                            {stat.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Indicateurs de position */}
                <div className="flex justify-center mt-6 space-x-2">
                  {Array.from({ 
                    length: isClient && isMobile 
                      ? statistiques.length 
                      : Math.max(1, statistiques.length - 2) 
                  }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentStatIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentStatIndex ? 'bg-[#013F63]' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>


              {/* Note explicative */}
              <div className="text-center mt-8">
                <p className="text-[#013F63] text-sm">
                  * Statistiques basées sur nos premières cohortes d'accompagnement VAE. 
                  Les données d'insertion seront disponibles prochainement.
                </p>
              </div>

              {/* Note de mise à jour */}
              <div className="text-center mt-4">
                <p className="text-gray-500 text-sm italic">
                  Ces données ont été mises à jour en novembre 2025 et font l'objet d'une actualisation annuelle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Contact */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              
              <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-4 leading-tight text-balance">
                Intéressé(e) par un accompagnement{' '}
                <span className="inline text-orange-500 font-brittany text-3xl sm:text-4xl lg:text-5xl">VAE ?</span>
              </h2>
              
              <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto mb-8">
                Parlons ensemble de votre projet de validation des acquis de l'expérience
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={getVaeContactHref()} className="inline-flex px-8 py-4 rounded-full bg-[#013F63] hover:bg-[#012a4a] text-white font-semibold shadow-lg transition text-lg hover:scale-105">
                  {VAE_CTA_PRINCIPAL}
                </Link>
                <Link href={getVaeRappelHref()} className="inline-flex px-8 py-4 rounded-full border-2 border-[#013F63] text-[#013F63] hover:bg-[#013F63] hover:text-white font-semibold transition text-lg">
                  Être rappelé par un conseiller
                </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Cadre légal */}
          <section className="py-4">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                
                {/* Contenu principal - Version compacte */}
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl shadow-md border border-gray-100 p-4">
                  <div className="text-center">
                    <p className="text-[#013F63] text-sm leading-relaxed">
                      <strong>Cadre légal</strong> : La Validation des Acquis de l'Expérience (VAE) est régie par les dispositions du Code du travail et du Code de l'éducation. 
                      <a 
                        href="https://travail-emploi.gouv.fr/la-validation-des-acquis-de-lexperience-vae" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-500 hover:text-orange-600 transition-colors font-medium underline ml-1"
                      >
                        Consulter le cadre légal complet
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Accessibilité Handicap */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                
                {/* Contenu principal */}
                <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="grid lg:grid-cols-3 gap-0">
                    
                    {/* Section gauche - Logo */}
                    <div className="bg-[#013F63] text-white p-6 flex flex-col justify-center items-center text-center">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
                        <Image 
                          src="/images/certifications/formation-handicap.png" 
                          alt="Formation & Handicap" 
                          width={50} 
                          height={47}
                          className="object-contain"
                        />
                      </div>
                      <h3 className="text-lg font-bold mb-2">Formation accessible</h3>
                    </div>

                    {/* Section droite - Contact et informations */}
                    <div className="lg:col-span-2 p-6 flex flex-col justify-center">
                      <div className="mb-4">
                        <p className="text-[#013F63] leading-relaxed mb-4">
                          <strong>Accessibilité Handicap :</strong> Nous mettons tout en œuvre pour rendre nos formations accessibles au plus grand nombre. 
                          Contactez-nous pour étudier ensemble les modalités d'accès adaptées à votre situation.
                        </p>
                      </div>

                      {/* Contact responsable */}
                      <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full flex-shrink-0 overflow-hidden">
                        <Image 
                          src="/images/equipe/Vanessa.jpeg" 
                          alt="Vanessa Noah-Ewodo" 
                          width={40} 
                          height={40}
                          className="object-cover w-full h-full"
                        />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-[#013F63] text-sm">Vanessa NOAH EWODO - Fondatrice et Directrice</p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                            <a 
                              href="mailto:contact@atipikrh.com" 
                              className="text-orange-500 hover:text-orange-600 transition-colors text-sm font-medium"
                            >
                              contact@atipikrh.com
                            </a>
                            <a 
                              href="tel:0783019955" 
                              className="text-orange-500 hover:text-orange-600 transition-colors text-sm font-medium"
                            >
                              07 83 01 99 55
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <TestimonialsProof offer="vae" page="vae" />
          <FormationFaqSection briefId="vae" />
          <Footer />

          <div className="hidden md:block fixed bottom-6 left-6 z-50">
            <Link href={getVaeContactHref()}>
              <button className="bg-orange-500 hover:bg-[#013F63] text-white font-medium px-4 py-3 rounded-full transition-all duration-300 text-xs shadow-xl hover:shadow-2xl leading-tight text-center">
                <div>Parler de mon</div>
                <div>projet VAE</div>
              </button>
            </Link>
          </div>
          <FormationStickyCta href={getVaeContactHref()} label={VAE_CTA_PRINCIPAL} />
        </div>
      </div>
    </>
  )
}
