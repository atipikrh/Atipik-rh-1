# Fiche CIP — Rafael Cap / CMaFormation Nouvelle-Aquitaine

Référence fiche : **202208149548**  
URL publique : https://www.cmaformation-na.fr/formations/view/202208149548  
Source technique : [`lib/seo/rafaelCapCip.ts`](../lib/seo/rafaelCapCip.ts)

## Export CLI (copier-coller)

```bash
npm run seo:rafael-cip              # tous les blocs
npm run seo:rafael-cip -- --list    # champs disponibles
npm run seo:rafael-cip -- --copy resume
npm run seo:rafael-cip -- --field public
```

## Checklist publication back-office

Contrôle live du 31 déc. 2026 : textes, tarif 9 100 €, 906 h, lien site et sessions ci-dessous sont en ligne. CMaFormation affiche encore « Modalités d'enseignement : Sans objet ».

- [x] **Titre** → `titre` ou `titreCourt`
- [x] **Le + de cette formation** → `lePlus`
- [x] **Description / résumé** → `resume`
- [x] **Objectif** → `objectifs`
- [x] **Public** → `public` (ou intégrer au résumé / conditions selon formulaire)
- [x] **Prérequis** → `prerequis` + `conditionsAdmissionDetail`
- [x] **Compétences visées** → `competencesVisees` (ou programme si champ dédié)
- [x] **Débouchés** → `debouches`
- [ ] **Modalités d'enseignement** → `modalitesEnseignement` (CMaFormation affiche encore « Sans objet »)
- [x] **Conditions d'admission** → `conditionsAdmissionIntro` puis `conditionsAdmissionDetail`
- [x] **Mots-clés** → `motsCles` (30 termes — voir `RAFAEL_CAP_CIP_MOTS_CLES`)
- [x] **Lien site organisme** → `organismeSiteUrl` (UTM `cmaformation`)
- [x] **Sessions** → tableau ci-dessous

## Ciblage SEO prescripteurs

Requêtes visées : insertion professionnelle, accompagnement emploi, CIP, reconversion professionnelle, médiation emploi, accompagnement socioprofessionnel, France Travail, Mission Locale, Cap Emploi.

## Sessions CARIF (synchronisation)

| CARIF     | Dates (fiche au 31/12/2026) | Libellé recommandé |
|-----------|-------------------------------|--------------------|
| 00671150  | 21/09/2026 → 23/04/2027       | Session en cours — Lormont, éligible CPF |
| 00777737  | 22/03/2027 → 22/10/2027       | Rentrée mars 2027 — Lormont, éligible CPF |

Adresse commune : **8 rue du Courant, 33310 Lormont**. Logo CPF sur chaque session.

Après modification d’une session dans Rafael, mettre à jour `sessions` dans `lib/seo/rafaelCapCip.ts`.

## Correspondance champs

| Champ Rafael (indicatif) | Propriété `RAFAEL_CAP_CIP` |
|--------------------------|----------------------------|
| Titre | `titre` / `titreCourt` |
| Le + | `lePlus` |
| Description / résumé | `resume` |
| Objectif | `objectifs` |
| Public | `public` |
| Prérequis | `prerequis` |
| Compétences visées | `competencesVisees` |
| Débouchés | `debouches` |
| Modalités d'enseignement | `modalitesEnseignement` |
| Conditions d'admission | `conditionsAdmissionIntro` + `conditionsAdmissionDetail` |
| Mots-clés | `motsCles` |

## Validation des faits

| Élément | Valeur |
|---------|--------|
| Durée | 906 h (518 h centre, 3 h certification, 385 h entreprise) |
| RNCP | 37274, niveau 5 |
| Financements | CPF, AIF, transition pro, OPCO — pas de tarifs inventés |

## Lien site Atipik (UTM prescripteur)

`https://www.atipikrh.com/formations/cip?utm_source=cmaformation&utm_medium=referral&utm_campaign=formation_cip`

## Fiche FPA (publique)

Les blocs à coller sont dans [`lib/seo/rafaelCapFpa.ts`](../lib/seo/rafaelCapFpa.ts). Action publique : **202609425794**. URL : https://www.cmaformation-na.fr/formations/view/202609425794. Le site lie cette fiche via `rafaelCap` du brief `formation-fpa`. Les autres corrections se lisent avec `npm run seo:rafael-corrections`. Les fiches CCP CIP et FPA ont été créées le 31 déc. 2026 (`202612442633` à `202612442638`) ; elles restent sans lien site tant que CMaFormation ne les publie pas. Diversité et ateliers ne sont pas créées : le site n’a plus de session à venir. Ne pas recopier le tarif 6 500 € de l’action 202507335325, archivée le 31 déc. 2026.

```bash
npm run seo:rafael-fpa
npm run seo:rafael-fpa -- --copy resume
```

La prochaine session se déroule du 4 mai 2027 au 26 novembre 2027. Les candidatures sont ouvertes depuis septembre 2026. Tarif public déjà publié : 8 950 €, exonéré de TVA, 850 h, RNCP 37275. La session live reste datée jusqu’au 26/11/2028 : les dates publiées sont verrouillées, toute correction passe par Cap Métiers (`offre@cap-metiers.pro`).
