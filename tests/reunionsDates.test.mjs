import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { DATES_CIP, DATES_FPA, getUpcomingReunions, getUpcomingSessions } from '../lib/reunions/dates.js'

describe('getUpcomingReunions', () => {
  it('suit le calendrier de Paris, pas le jour UTC', () => {
    // 10 oct 22:30 UTC = 11 oct 00:30 à Paris : le 10 octobre est déjà passé.
    const now = new Date('2026-10-10T22:30:00Z')
    const upcoming = getUpcomingReunions(DATES_CIP, 1, now)
    assert.equal(upcoming[0].date, '2026-10-27')
  })

  it('garde la réunion du jour à Paris, même si UTC est encore la veille', () => {
    // 26 oct 22:30 UTC = 27 oct 00:30 à Paris.
    const now = new Date('2026-10-26T22:30:00Z')
    const upcoming = getUpcomingReunions(DATES_CIP, 1, now)
    assert.equal(upcoming[0].date, '2026-10-27')
  })

  it('aligne CIP et FPA sur la journée du 15 octobre 2026', () => {
    const now = new Date('2026-10-15T07:48:00Z')
    assert.equal(getUpcomingReunions(DATES_CIP, 1, now)[0].date, '2026-10-27')
    assert.equal(getUpcomingReunions(DATES_FPA, 1, now)[0].date, '2026-10-24')
  })

  it('expose les réunions CIP et FPA de 2027', () => {
    const now = new Date('2027-01-14T12:00:00Z')
    assert.equal(getUpcomingReunions(DATES_CIP, 1, now)[0].date, '2027-01-28')
    const fpa = getUpcomingReunions(DATES_FPA, 1, now)[0]
    assert.equal(fpa.date, '2027-01-15')
    assert.equal(fpa.heure, '12h30 - 13h15')
    assert.equal(fpa.modalite, 'distanciel')
  })
})

describe('getUpcomingSessions', () => {
  it('retire une session dont le dernier jour est passé à Paris', () => {
    const sessions = [
      { titre: 'Passée', startIso: '2026-09-07', endIso: '2026-09-21' },
      { titre: 'À venir', startIso: '2027-06-07', endIso: '2027-06-17' },
    ]
    const now = new Date('2026-12-27T12:00:00Z')
    const upcoming = getUpcomingSessions(sessions, now)
    assert.equal(upcoming.length, 1)
    assert.equal(upcoming[0].titre, 'À venir')
  })
})
