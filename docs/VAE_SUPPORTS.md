# Supports VAE — site, Digiforma, Rafael, France VAE

Le site `/vae` est la page de conversion. Digiforma, Rafael et France VAE restent des vitrines externes : leurs textes se collent à la main.

## Source de vérité

Le fichier [`lib/seo/vaeOffre.js`](../lib/seo/vaeOffre.js) porte les tarifs, la promesse, la durée et les URL.

Pages, briefs, citations, Rafael, SEA et supports lisent cette source.

Après un changement de tarif ou de promesse :

```bash
npm run seo:vae-supports
```

Puis coller les textes dans Digiforma, Rafael et France VAE.

- Page pilier : `/vae`
- Satellites : `/vae/titre-cip` et `/vae/titre-fpa`
- Tarifs : exonéré de TVA, frais de certification inclus
- Adresse : 8 rue du Courant, 33310 Lormont
- Promesse : accompagnement complet, de la faisabilité au jury

## Digiforma (contrôle du 29 déc. 2026)

Les fiches publiques CIP et FPA sont alignées sur `lib/seo/vaeOffre.js` :

- [VAE CIP](https://atipikrh.catalogueformpro.com/7/4-vae/431542/accompagnement-a-la-validation-des-acquis-de-lexperience-vae-conseiller-en-insertion-professionnelle) — 2 950 €, exonéré de TVA, faisabilité au jury, 8 rue du Courant, Lormont
- [VAE FPA](https://atipikrh.catalogueformpro.com/7/4-vae/3425243/accompagnement-a-la-validation-des-acquis-de-lexperience-vae-formateur-professionnel-dadultes-fpa) — 2 850 €, exonéré de TVA, même promesse et même adresse

Le bloc pédagogique partagé (id `506766`) sert les deux programmes. Toute modification s’applique aux deux fiches.

## Rafael / CMaFormation (contrôle du 31 déc. 2026)

Les fiches publiques CIP et FPA ont été mises à jour dans RafaelPro :

- [VAE FPA 202609425810](https://www.cmaformation-na.fr/formations/view/202609425810) — 2 850 €, exonéré de TVA, faisabilité au jury, aucune durée minimale, lien `https://www.atipikrh.com/vae/titre-fpa`
- [VAE CIP 202607396706](https://www.cmaformation-na.fr/formations/view/202607396706) — 2 950 €, exonéré de TVA, même promesse, lien `https://www.atipikrh.com/vae/titre-cip`

CMaFormation affiche encore « Modalités d'enseignement : Sans objet ». C’est un libellé fréquent sur ce portail ; les textes de fiche indiquent déjà présentiel à Lormont ou distanciel. La session FPA est déjà en mixte dans Rafael. Le site reste la source unique des tarifs et des dates.

Les fiches CCP CIP et FPA créées le 31 déc. 2026 reprennent les tarifs et dates du site. Elles restent en attente de publication Cap Métiers.

Clôturés le 31 déc. 2026 :

- le doublon VAE FPA `202607396707` est archivé ; la fiche publique n’est plus publiée
- la session CIP `00756013` est supprimée ; il reste la session `00723230` du 10/08/2026 au 31/12/2028
- les contacts de session VAE CIP et VAE FPA sont `contact@` (plus `administratif@`)

## Textes à coller

```bash
npm run seo:vae-supports
npm run seo:rafael-corrections
```

Les fiches VAE CIP et FPA sont liées depuis Rafael vers `/vae/titre-cip` et `/vae/titre-fpa` (UTM `cmaformation`).

## SEA

Les 4 groupes d’annonces VAE sont dans `lib/seo/reglagesSea.js`. La campagne reste éteinte (`diffusionPayante: false`).
