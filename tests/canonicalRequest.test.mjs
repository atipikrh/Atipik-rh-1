import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { getCanonicalRedirectUrl } from '../lib/seo/canonicalRequest.js'

describe('getCanonicalRedirectUrl', () => {
  it('envoie l’apex avec slash vers www sans slash, en un saut', () => {
    assert.equal(
      getCanonicalRedirectUrl({
        host: 'atipikrh.com',
        pathname: '/blog/',
        protocol: 'https:',
      }),
      'https://www.atipikrh.com/blog'
    )
  })

  it('envoie l’apex sans slash vers www', () => {
    assert.equal(
      getCanonicalRedirectUrl({
        host: 'atipikrh.com',
        pathname: '/formations/cip',
        search: '?utm_source=google',
      }),
      'https://www.atipikrh.com/formations/cip?utm_source=google'
    )
  })

  it('retire le slash final sur www', () => {
    assert.equal(
      getCanonicalRedirectUrl({
        host: 'www.atipikrh.com',
        pathname: '/blog/',
      }),
      'https://www.atipikrh.com/blog'
    )
  })

  it('laisse l’URL déjà canonique', () => {
    assert.equal(
      getCanonicalRedirectUrl({
        host: 'www.atipikrh.com',
        pathname: '/formations/cip',
      }),
      null
    )
  })
})
