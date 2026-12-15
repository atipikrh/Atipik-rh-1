import Head from 'next/head'
import BrandSignals from '../components/BrandSignals.js'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HoneypotField from '../components/HoneypotField'
import FormAlert from '../components/FormAlert'
import RecaptchaV3Script from '../components/RecaptchaV3Script'
import EntityCitationBlock from '../components/EntityCitationBlock'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Calendar, Facebook, Instagram, Linkedin } from 'lucide-react'
import { getRecaptchaToken } from '../lib/recaptcha'
import {
  resolveContactSujet,
  withLeftoverMessage,
  isEntrepriseRequired,
  CONTACT_FORMATION_COURTE_INCONNUE,
} from '../lib/seo/contactSujet'
import {
  FORMATION_PRO_LIST,
  resolveFormationCourteSlug,
} from '../lib/seo/professionnalisantesConfig'
import { trackLead } from '../lib/analytics'
import { SOCIAL_URLS } from '../lib/seo/site'

export default function Contact({ hasQuery: hasQueryFromServer = false }) {
  const router = useRouter()
  const hasQuery = hasQueryFromServer || router.asPath.includes('?')
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    entreprise: '',
    email: '',
    telephone: '',
    sujet: '',
    formationCourte: '',
    message: ''
  })
  const [honeypot, setHoneypot] = useState('')
  const [formTimestamp, setFormTimestamp] = useState(null)

  useEffect(() => {
    // Enregistrer le timestamp de chargement du formulaire
    setFormTimestamp(Date.now())
  }, [])

  useEffect(() => {
    // Pré-remplir le formulaire en fonction des paramètres d'URL
    if (router.isReady) {
      const { sujet, formule, message, formation } = router.query

      const sujetStr = Array.isArray(sujet) ? sujet[0] : sujet
      const { sujet: resolvedSujet, leftover } = resolveContactSujet(sujetStr)

      const formationStr = Array.isArray(formation) ? formation[0] : formation
      const resolvedFormation = resolveFormationCourteSlug(formationStr)

      const formuleStr = Array.isArray(formule) ? formule[0] : formule
      const messageStr = Array.isArray(message) ? message[0] : message
      let nextMessage = messageStr || ''
      if (formuleStr) {
        nextMessage = `Formule : ${formuleStr}\n\n${nextMessage}`
      }
      nextMessage = withLeftoverMessage(nextMessage, leftover)

      setFormData((prev) => ({
        ...prev,
        ...(resolvedSujet ? { sujet: resolvedSujet } : {}),
        ...(resolvedSujet === 'formation-courte' && resolvedFormation
          ? { formationCourte: resolvedFormation }
          : {}),
        ...(nextMessage ? { message: nextMessage } : {}),
      }))
    }
  }, [router.isReady, router.query])

  useEffect(() => {
    if (!router.isReady || typeof window === 'undefined') return
    const q = router.query
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
    const payload = { event: 'contact_page_context', page_path: router.asPath.split('?')[0] }
    let hasUtm = false
    utmKeys.forEach((k) => {
      const v = q[k]
      if (v == null) return
      hasUtm = true
      payload[k] = Array.isArray(v) ? v[0] : v
    })
    if (!hasUtm) return
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push(payload)
  }, [router.isReady, router.asPath, router.query])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => {
      const next = { ...prev, [name]: value }
      if (name === 'sujet' && value !== 'formation-courte') {
        next.formationCourte = ''
      }
      return next
    })
  }

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Vérification honeypot côté client
    if (honeypot) {
      console.log('Honeypot déclenché')
      return
    }
    
    setIsSubmitting(true)
    setSubmitError('')

    try {
      // reCAPTCHA v3 (optionnel, dégradé silencieux si non configuré)
      const recaptchaToken = await getRecaptchaToken('contact_form')

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          honeypot,
          timestamp: formTimestamp,
          recaptchaToken
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        trackLead({ formation: formData.formationCourte || formData.sujet, source: 'contact' })
        setIsSubmitted(true)
      } else {
        throw new Error(data.message || 'Erreur lors de l\'envoi du message')
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error)
      setSubmitError(
        `Erreur lors de l'envoi du message : ${error.message}. Veuillez réessayer ou nous contacter directement.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // Page de confirmation après envoi
  if (isSubmitted) {
    return (
      <>
        <Head>
          <title>Message envoyé - Contact Atipik RH</title>
          <meta key="description" name="description" content="Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais." />
          <link rel="canonical" href="https://www.atipikrh.com/contact" />
          {hasQuery ? (
            <meta key="robots" name="robots" content="noindex, follow" />
          ) : null}
        </Head>

        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-1000"></div>
          
          <div className="relative z-10">
            <Header />
            
            <section className="py-16 lg:py-24">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto text-center">
                  <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-100">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    
                    <h1 className="text-3xl font-bold text-[#013F63] mb-4">
                      Message envoyé !
                    </h1>
                    
                    <p className="text-[#013F63] mb-6 leading-relaxed">
                      Merci pour votre message. Nous avons bien reçu votre demande 
                      et nous vous répondrons dans les plus brefs délais (généralement sous 24h ouvrées).
                    </p>
                    
                    <div className="bg-blue-50 rounded-lg p-6 mb-6">
                      <h3 className="font-semibold text-[#013F63] mb-2">Prochaines étapes :</h3>
                      <ul className="text-sm text-[#013F63] space-y-1">
                        <li>• Analyse de votre demande par notre équipe</li>
                        <li>• Réponse personnalisée sous 24h ouvrées</li>
                        <li>• Si urgence : appelez le 07 83 01 99 55</li>
                      </ul>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link
                        href="/"
                        className="inline-flex items-center justify-center px-6 py-3 bg-[#013F63] text-white font-semibold rounded-lg hover:bg-[#012a4a] transition-colors duration-300"
                      >
                        Retour à l'accueil
                      </Link>
                      <a
                        href="tel:0783019955"
                        className="inline-flex items-center justify-center min-h-11 px-6 py-3 border-2 border-[#013F63] text-[#013F63] font-semibold rounded-lg hover:bg-[#013F63] hover:text-white transition-colors duration-300"
                      >
                        Nous appeler
                      </a>
                      <a
                        href={SOCIAL_URLS.googleReview}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-11 px-6 py-3 border-2 border-[#013F63] text-[#013F63] font-semibold rounded-lg hover:bg-[#013F63] hover:text-white transition-colors duration-300"
                      >
                        Laisser un avis Google
                      </a>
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

    return (
    <>
      <RecaptchaV3Script />
      <Head>
        <title>Contact - Atipik RH | Centre de formation à Lormont</title>
        <meta key="description" name="description" content="Contactez Atipik RH pour vos projets de formation, bilan de compétences et VAE à Lormont. Échangeons sur vos objectifs professionnels." />
        <meta name="keywords" content="contact Atipik RH, formation Lormont, rendez-vous bilan compétences, contact VAE Bordeaux" />
        <link rel="canonical" href="https://www.atipikrh.com/contact" />
        {hasQuery ? (
          <meta key="robots" name="robots" content="noindex, follow" />
        ) : null}
      </Head>

      <div className="min-h-screen bg-white">
        
        <Header isFixed={true} />

        {/* Spacer for fixed header */}
        <div className="h-20"></div>

        {/* Hero Section avec background animé */}
        <section className="relative py-8 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50">

          
          {/* Background animé existant */}
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          
          <div className="relative z-10 container mx-auto px-4 pt-8 pb-8">
            
            {/* Titre principal */}
            <div className="text-center mb-8 max-w-4xl mx-auto">
                          <h1 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight tracking-tight">
              <span className="text-[#013F63]">Parlons de votre</span> <span className="text-orange-500 font-brittany text-4xl lg:text-5xl">projet</span>
            <span className="block text-xl lg:text-2xl font-semibold mt-1">chez Atipik RH</span>
</h1>
<BrandSignals showLeadH2={false} />
              <p className="text-lg text-[#013F63] leading-normal font-light max-w-2xl mx-auto">
                Un premier échange pour clarifier vos objectifs
                <br className="hidden lg:block" />
                {' '}
                <span className="text-orange-500 font-medium">et découvrir les solutions qui vous correspondent.</span>
              </p>
              <div className="mt-8">
                <EntityCitationBlock pageId="contact" />
              </div>
            </div>

            {/* Grille Contact */}
            <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
              
              {/* Colonne de gauche */}
              <div className="space-y-8">
                {/* Formulaire de contact */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-[#013F63]">Envoyez-nous un message</h2>
                  </div>
                  
                  <form onSubmit={handleSubmit}>
                  <HoneypotField value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  <FormAlert message={submitError} onDismiss={() => setSubmitError('')} />
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="prenom" className="block text-sm font-medium text-[#013F63] mb-2">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          id="prenom"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors text-[#013F63]"
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div>
                        <label htmlFor="nom" className="block text-sm font-medium text-[#013F63] mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          id="nom"
                          name="nom"
                          value={formData.nom}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors text-[#013F63]"
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="entreprise" className="block text-sm font-medium text-[#013F63] mb-2">
                        Entreprise{isEntrepriseRequired(formData.sujet) ? ' *' : ''}
                      </label>
                      <input
                        type="text"
                        id="entreprise"
                        name="entreprise"
                        value={formData.entreprise}
                        onChange={handleInputChange}
                        required={isEntrepriseRequired(formData.sujet)}
                        maxLength={120}
                        autoComplete="organization"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors text-[#013F63]"
                        placeholder="Nom de votre structure"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#013F63] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
                        placeholder="votre.email@exemple.fr"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-medium text-[#013F63] mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
                        placeholder="07 83 01 99 55"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="sujet" className="block text-sm font-medium text-[#013F63] mb-2">
                        Sujet de votre demande *
                      </label>
                      <select
                        id="sujet"
                        name="sujet"
                        value={formData.sujet}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors text-[#013F63]"
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="bilan-competences">Bilan de compétences</option>
                        <option value="vae">VAE (Validation des acquis)</option>
                        <option value="formation-cip">Formation CIP</option>
                        <option value="formation-fpa">Formation FPA</option>
                        <option value="formation-courte">Formation courte</option>
                        <option value="location-salle">Location de salle</option>
                        <option value="information">Demande d'information</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    {formData.sujet === 'formation-courte' && (
                      <div>
                        <label htmlFor="formationCourte" className="block text-sm font-medium text-[#013F63] mb-2">
                          Formation courte souhaitée *
                        </label>
                        <select
                          id="formationCourte"
                          name="formationCourte"
                          value={formData.formationCourte}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors text-[#013F63]"
                        >
                          <option value="">Sélectionnez une formation</option>
                          {FORMATION_PRO_LIST.map((formation) => (
                            <option key={formation.slug} value={formation.slug}>
                              {formation.titreMenu}
                            </option>
                          ))}
                          <option value={CONTACT_FORMATION_COURTE_INCONNUE}>
                            Je ne sais pas encore / plusieurs modules
                          </option>
                        </select>
                      </div>
                    )}
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-[#013F63] mb-2">
                        Votre message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows="5"
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors resize-y"
                        placeholder="Décrivez-nous votre projet, vos objectifs ou vos questions..."
                      ></textarea>
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent-500 hover:bg-accent-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg flex items-center justify-center mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
                </div>

                {/* Horaires */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-[#013F63]">Horaires d'ouverture</h2>
                  </div>
                  
                  <div className="space-y-3 text-[#013F63]">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                      <span>Lundi - Vendredi</span>
                      <span className="font-medium">9h00 - 18h00</span>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                      <span>Samedi</span>
                      <span className="font-medium">09h00 à 12h00 (sur rendez-vous)</span>
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                      <span>Dimanche</span>
                      <span className="font-medium text-gray-400">Fermé</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informations de contact */}
              <div className="space-y-8">
                
                {/* Coordonnées */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-[#013F63]">Nos coordonnées</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="w-6 h-6 text-gray-400 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-[#013F63]">Adresse</p>
                        <p className="text-[#013F63]">
                          8 Rue du Courant<br />
                          33310 Lormont<br />
                          France
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Phone className="w-6 h-6 text-gray-400 mr-4 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-[#013F63]">Téléphone</p>
                        <a href="tel:+33783019955" className="text-accent-500 hover:text-accent-600 transition-colors">
                          07 83 01 99 55
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <Mail className="w-6 h-6 text-gray-400 mr-4 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-[#013F63]">Email</p>
                        <a href="mailto:contact@atipikrh.com" className="text-accent-500 hover:text-accent-600 transition-colors">
                          contact@atipikrh.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Où nous trouver */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-[#013F63]">Où nous trouver ?</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h3 className="font-semibold text-[#013F63] mb-4">Accès transports en commun</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                          <p className="text-[#013F63]">
                            <span className="font-medium">Tram A - LA GARDETTE</span> - arrêt « Lauriers » (350 mètres)
                          </p>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                          <p className="text-[#013F63]">
                            <span className="font-medium">Bus 66</span> - arrêt « Mendès » (350 mètres)
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="font-semibold text-[#013F63] mb-4">Localisation</h3>
                      <div className="rounded-2xl overflow-hidden shadow-lg">
                        <iframe 
                          src="https://www.google.com/maps/embed?origin=mfe&pb=!1m4!3m2!1m1!4s18362370091856397133!6i17!3m1!1sfr!5m1!1sfr"
                          width="100%" 
                          height="300" 
                          style={{border: 0}}
                          allowFullScreen="" 
                          loading="lazy" 
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Localisation Atipik RH - 8 Rue du Courant, 33310 Lormont"
                        ></iframe>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Section Réseaux Sociaux */}
        <section className="py-8 bg-gradient-to-br from-blue-50 via-white to-orange-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                
                {/* Texte */}
                <div className="text-center lg:text-left">
                  <h2 className="text-2xl font-bold text-[#013F63]">
                    Suivez-nous sur les <span className="text-orange-500 font-brittany text-2xl lg:text-3xl">réseaux</span>
                  </h2>
                </div>
                
                {/* Réseaux sociaux */}
                <div className="flex items-center gap-6">
                  <a 
                    href="https://www.facebook.com/atipikrh33/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
                    aria-label="Suivez-nous sur Facebook"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  
                  <a 
                    href="https://www.instagram.com/atipikrh33?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
                    aria-label="Suivez-nous sur Instagram"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  
                  <a 
                    href="https://www.linkedin.com/company/atipik-rh33/posts/?feedView=all" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-[#013F63] hover:bg-[#012a4a] text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
                    aria-label="Suivez-nous sur LinkedIn"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
                
              </div>
            </div>
          </div>
        </section>

        <Footer />

      </div>
    </>
  )
}

/** SSR : la query n’est pas dans le HTML statique, Google doit voir noindex dès le premier octet. */
export async function getServerSideProps(context) {
  const hasQuery = (context.resolvedUrl || '').includes('?')
  return { props: { hasQuery } }
}
 