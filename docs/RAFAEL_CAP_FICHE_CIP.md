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

- [ ] **Titre** → `titre` ou `titreCourt`
- [ ] **Le + de cette formation** → `lePlus`
- [ ] **Description / résumé** → `resume`
- [ ] **Objectif** → `objectifs`
- [ ] **Public** → `public` (ou intégrer au résumé / conditions selon formulaire)
- [ ] **Prérequis** → `prerequis` + `conditionsAdmissionDetail`
- [ ] **Compétences visées** → `competencesVisees` (ou programme si champ dédié)
- [ ] **Débouchés** → `debouches`
- [ ] **Modalités d'enseignement** → `modalitesEnseignement` (remplacer « Sans objet »)
- [ ] **Conditions d'admission** → `conditionsAdmissionIntro` puis `conditionsAdmissionDetail`
- [ ] **Mots-clés** → `motsCles` (30 termes — voir `RAFAEL_CAP_CIP_MOTS_CLES`)
- [ ] **Lien site organisme** → `organismeSiteUrl` (UTM `cmaformation`)
- [ ] **Sessions** → tableau ci-dessous

## Ciblage SEO prescripteurs

Requêtes visées : insertion professionnelle, accompagnement emploi, CIP, reconversion professionnelle, médiation emploi, accompagnement socioprofessionnel, France Travail, Mission Locale, Cap Emploi.

## Sessions CARIF (synchronisation)

| CARIF     | Dates (fiche au 13/09/2026) | Libellé recommandé |
|-----------|-------------------------------|--------------------|
| 00620710  | 09/02/2026 → 23/10/2026       | Rentrée fév. 2026 — Lormont, éligible CPF |
| 00671150  | 22/03/2027 → 22/10/2027       | Rentrée mars 2027 — Lormont, éligible CPF |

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

## Fiche FPA (textes prêts, pas encore en ligne)

Les blocs à coller sont dans [`lib/seo/rafaelCapFpa.ts`](../lib/seo/rafaelCapFpa.ts). Action back-office : **202609425794**. Elle n’est pas publiée : ne pas ajouter `rafaelCap` sur la page FPA. Les autres corrections (doublons, frais de jury, « partenariat ») se lisent avec `npm run seo:rafael-corrections`. Ne pas recopier le tarif 6 500 € de l’action 202507335325.

```bash
npm run seo:rafael-fpa
npm run seo:rafael-fpa -- --copy resume
```

La date de la prochaine session est en cours de finalisation : ne pas saisir de début ni de fin. Les candidatures sont ouvertes depuis septembre 2026. Tarif public déjà publié : 8 950 € TTC, 934 h, RNCP 37275. Dès que CMaFormation donne l’URL de la fiche, l’ajouter dans `rafaelCap` du brief `formation-fpa` (`lib/seo/certifiantesConfig.js`), comme pour le CIP.
