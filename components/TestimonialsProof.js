import { Star } from 'lucide-react'
import { SOCIAL_URLS } from '../lib/seo/site'
import {
  GOOGLE_AVIS_COUNT,
  GOOGLE_NOTE,
  getTemoignagesOffre,
  getTemoignagesPage,
} from '../lib/seo/temoignages'

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10.1 0 12s.5 3.8 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z"
      />
    </svg>
  )
}

function formatNote(note) {
  return String(note).replace('.', ',')
}

/**
 * Preuve d'avis Google, adaptée à l'offre et à la page.
 * @param {{
 *   title?: import('react').ReactNode,
 *   subtitle?: string,
 *   offer?: 'bilan' | 'cip' | 'fpa' | 'vae' | 'formation',
 *   page?: string,
 *   items?: { id: string, nom: string, initiale: string, citation: string }[],
 * }} props
 */
export default function TestimonialsProof({
  title,
  subtitle,
  offer = 'bilan',
  page,
  items,
}) {
  const pack = page ? getTemoignagesPage(page) : getTemoignagesOffre(offer)
  const reviews = items || pack.items
  const lead = subtitle || pack.subtitle
  const gridClass = reviews.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'

  return (
    <section className="py-8" aria-label="Avis Google">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#013F63] mb-3 leading-tight">
              {title || (
                <>
                  Découvrez{' '}
                  <span className="text-orange-500 font-brittany text-4xl lg:text-5xl">
                    les avis
                  </span>{' '}
                  de ceux qui ont franchi le pas
                </>
              )}
            </h2>
            {lead ? (
              <p className="text-lg text-[#013F63] leading-relaxed font-light max-w-3xl mx-auto">
                {lead}
              </p>
            ) : null}
          </div>

          <a
            href={SOCIAL_URLS.googleReview}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 mx-auto flex w-fit items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <GoogleMark />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#013F63]">{formatNote(GOOGLE_NOTE)}</span>
                <span className="flex gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 text-[#FBBC04] fill-current" />
                  ))}
                </span>
              </div>
              <p className="text-sm text-[#013F63]">{GOOGLE_AVIS_COUNT} avis Google</p>
            </div>
          </a>

          {reviews.length > 0 ? (
            <div className={`grid ${gridClass} gap-6`}>
              {reviews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 h-full flex flex-col"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-semibold text-sm shrink-0">
                      {item.initiale}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#202124] text-sm">{item.nom}</div>
                      <div className="text-xs text-[#5f6368]">Avis Google</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mb-3" aria-label="5 étoiles sur 5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-[#FBBC04] fill-current" />
                    ))}
                  </div>
                  <p className="text-[#3c4043] text-sm leading-relaxed flex-grow">{item.citation}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
