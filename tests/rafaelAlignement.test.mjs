import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  FPA_A_PUBLIER,
  FRAIS_VAE,
  RAFAEL_ACTIONS,
  actionsACloturer,
  actionsAGarder,
} from '../lib/seo/rafaelAlignement.js'

describe('alignement Rafael', () => {
  it('lie la FPA une fois la page publique en ligne', () => {
    assert.equal(
      FPA_A_PUBLIER.ficheUrl,
      'https://www.cmaformation-na.fr/formations/view/202609425794'
    )
    assert.equal(FPA_A_PUBLIER.lienSite, true)
    assert.equal(FPA_A_PUBLIER.reference, '202609425794')
  })

  it('garde le tarif public FPA et refuse 6 500 €', () => {
    assert.equal(FPA_A_PUBLIER.tarif, '8 950 €, exonéré de TVA')
    assert.equal(FPA_A_PUBLIER.session.includes('4 mai 2027'), true)
    assert.equal(FPA_A_PUBLIER.duree, '850 heures')
    assert.equal(JSON.stringify(actionsAGarder()).includes('6 500'), false)
    assert.equal(JSON.stringify(FPA_A_PUBLIER).includes('6 500'), false)
    assert.equal(JSON.stringify(RAFAEL_ACTIONS).includes('patenariat'), false)
  })

  it('corrige les frais de jury et prévoit les clôtures', () => {
    const vaeFpa = actionsAGarder().find((action) => action.reference === '202609425810')
    assert.equal(vaeFpa.fraisJury, FRAIS_VAE)
    assert.match(vaeFpa.fraisJury, /frais de certification inclus/i)
    assert.equal(/hors frais de jurys/i.test(vaeFpa.fraisJury), false)
    assert.equal(vaeFpa.prerequis.includes('CIP'), false)
    assert.equal(vaeFpa.urlSite, 'https://www.atipikrh.com/vae/titre-fpa')
    const vaeCip = actionsAGarder().find((action) => action.reference === '202607396706')
    assert.equal(vaeCip.urlSite, 'https://www.atipikrh.com/vae/titre-cip')
    assert.equal(RAFAEL_ACTIONS.every((action) => action.modalites !== 'Sans objet'), true)
    const closes = actionsACloturer().map((action) => action.reference)
    assert.deepEqual(closes.sort(), [
      '202507335325',
      '202508335386',
      '202607396704',
      '202607396707',
    ])
  })

  it('ne publie pas de lien Rafael pour les actions courtes', () => {
    assert.equal(RAFAEL_ACTIONS.every((action) => action.lienSite === false), true)
    const partenariat = actionsAGarder().find((action) => action.reference === '202508335385')
    assert.equal(partenariat.titre.startsWith('Renforcer le partenariat'), true)
    assert.equal(partenariat.tarif, '1 365 €, exonéré de TVA')
  })

  it('reprend les dates déjà publiées sur le site', () => {
    const source = readFileSync(new URL('../lib/seo/professionnalisantesConfig.js', import.meta.url), 'utf8')
    const essentiels = actionsAGarder().find((action) => action.reference === '202609425852')
    for (const date of essentiels.sessions) {
      assert.equal(source.includes(date), true)
    }
  })
})
