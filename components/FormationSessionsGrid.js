/**
 * Grille des sessions inter-entreprises (formations courtes).
 * Masque les sessions dont le dernier jour est passé (calendrier de Paris).
 */

import { getUpcomingSessions } from '../lib/reunions/dates.js'

function SessionBlocs({ blocs }) {
  return (
    <div className="mx-auto max-w-sm space-y-3">
      {blocs.map((bloc) => (
        <div key={`${bloc.modalite}-${bloc.dates}`} className="flex items-center gap-2">
          <div className="w-auto h-8 bg-muted-blue-200 rounded-full flex items-center justify-center px-3 shrink-0">
            <span className="text-[#013F63] font-bold text-sm">{bloc.modalite}</span>
          </div>
          <span className="text-[#013F63] font-medium min-w-0 text-left">{bloc.dates}</span>
        </div>
      ))}
    </div>
  )
}

/**
 * @param {{ sessions: Array<{ titre: string, dates: string, modalite?: string, lignes?: string[], blocs?: Array<{ modalite: string, dates: string }> }> }} props
 */
export default function FormationSessionsGrid({ sessions }) {
  const upcoming = getUpcomingSessions(sessions)

  if (!upcoming.length) {
    return (
      <p id="dates" className="text-center text-[#013F63] mb-12 scroll-mt-24">
        Dates à venir — contactez-nous
      </p>
    )
  }

  const gridClass =
    upcoming.length >= 3
      ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12 scroll-mt-24'
      : 'grid md:grid-cols-2 gap-8 mb-12 scroll-mt-24'

  return (
    <div id="dates" className={gridClass}>
      {upcoming.map((session) => (
        <div
          key={`${session.titre}-${session.dates}`}
          className="bg-white rounded-3xl p-8 shadow-xl border border-muted-blue-200 text-center"
        >
          <div className="bg-accent-300 text-[#013F63] rounded-t-2xl -mx-8 -mt-8 p-4 mb-6">
            <h3 className="text-2xl font-bold mb-2 text-accent-500">{session.titre}</h3>
          </div>
          <div className="mb-6">
            {session.blocs?.length ? (
              <SessionBlocs blocs={session.blocs} />
            ) : session.lignes?.length ? (
              <div className="mx-auto max-w-sm space-y-3">
                <div className="flex justify-center">
                  <div className="h-8 bg-muted-blue-200 rounded-full flex items-center justify-center px-3">
                    <span className="text-[#013F63] font-bold text-sm">{session.modalite || 'Présentiel'}</span>
                  </div>
                </div>
                {session.lignes.map((ligne) => (
                  <p key={ligne} className="text-[#013F63] font-medium leading-snug">
                    {ligne}
                  </p>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="w-auto h-8 bg-muted-blue-200 rounded-full flex items-center justify-center px-3">
                  <span className="text-[#013F63] font-bold text-sm">{session.modalite || 'Présentiel'}</span>
                </div>
                <span className="text-[#013F63] font-medium min-w-0">{session.dates}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
