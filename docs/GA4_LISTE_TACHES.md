# Liste de tâches Google Analytics 4

Guide pour configurer la propriété GA4 d’Atipik RH. Ces réglages se font dans le compte Google, pas dans le code du site.

Source Google : [Obtenir des données plus utiles dans Analytics](https://support.google.com/analytics/answer/13126420?hl=fr).

## Identifiants

| Élément | Valeur |
|---|---|
| Site | [https://www.atipikrh.com](https://www.atipikrh.com) |
| ID de mesure | `G-0T6JYZBLQN` |
| ID de flux | `3348763659` |
| Search Console | domaine `atipikrh.com` |
| Catalogue Digiforma | [https://atipikrh.catalogueformpro.com/](https://atipikrh.catalogueformpro.com/) |

Ouvrir [Google Analytics](https://analytics.google.com), puis choisir la propriété **ATIPIK RH** (`G-0T6JYZBLQN`).

Il faut le rôle **Éditeur** ou **Administrateur** sur cette propriété.

## Déjà en place sur le site

- Consent Mode v2 et bandeau cookies : [`lib/gtm.js`](../lib/gtm.js), [`components/CookieBanner.js`](../components/CookieBanner.js)
- Événement `generate_lead` après envoi des formulaires contact, inscription réunion, articles et quiz bilan : [`lib/analytics.js`](../lib/analytics.js)
- Clics téléphone : événement `click_to_call` (pas un événement clé)
- Search Console déjà utilisée pour `atipikrh.com` : [`GSC_API_SETUP.md`](./GSC_API_SETUP.md)

Les données n’arrivent dans GA4 qu’après acceptation des cookies analytiques.

## À faire (utile sans publicité)

Faire ces étapes dans l’ordre. Comptez environ 20 minutes.

### 1. Conservation des données à 14 mois

Par défaut, GA4 garde le détail des événements **2 mois**. Les explorations deviennent alors vides au-delà. Les rapports standards ne sont pas concernés.

1. **Administration** (engrenage, en bas à gauche)
2. **Collecte et modification des données** → **Conservation des données**
3. **Conservation des données d’événements** : passer de `2 mois` à `14 mois`
4. Laisser **Réinitialiser les données utilisateur lors d’une nouvelle activité** activé
5. **Enregistrer**

Le changement n’est **pas rétroactif**.

- [ ] Conservation des événements = 14 mois

### 2. Événement clé `generate_lead`

Un événement clé mesure une action importante. Pour Atipik RH, c’est une demande de contact ou d’inscription.

Le site envoie déjà `generate_lead` depuis :

- [`pages/contact.js`](../pages/contact.js)
- [`pages/s-inscrire.js`](../pages/s-inscrire.js)
- [`components/blog/ArticleConversionHero.js`](../components/blog/ArticleConversionHero.js)
- [`pages/bilan-de-competences/quiz.js`](../pages/bilan-de-competences/quiz.js)

Dans GA4 :

1. **Administration** → **Affichage des données** → **Événements**
2. Si `generate_lead` apparaît, cliquer l’étoile pour le marquer comme événement clé
3. S’il n’apparaît pas encore : **Événements clés** → **Nouvel événement clé** → saisir exactement `generate_lead`

Ne pas marquer comme clés le défilement, les clics mineurs ou les pages vues.

- [ ] `generate_lead` est un événement clé

### 3. Associer Search Console

Cela permet de voir les requêtes Google (impressions, clics, position) à côté du comportement sur le site.

Prérequis : être propriétaire validé de la propriété Search Console **domaine** `atipikrh.com`, avec le **même compte Google**.

1. **Administration** → **Associations de produits** → **Liens Search Console**
2. **Associer**
3. Choisir le compte Search Console, puis la propriété `sc-domain:atipikrh.com` (ou `atipikrh.com`)
4. Choisir le flux web du site (`G-0T6JYZBLQN`)
5. **Envoyer**

La collection Search Console n’est **pas publiée par défaut** :

1. **Rapports** → **Bibliothèque**
2. Carte **Search Console** → menu ⋮ → **Publier**

Les données apparaissent environ **48 heures** après l’association. Une association ne se modifie pas : pour changer de propriété, la supprimer puis la recréer.

- [ ] Search Console associée
- [ ] Collection Search Console publiée

### 4. Filtrer le trafic interne

Les visites de l’équipe faussent les chiffres, surtout sur un site à faible trafic.

**Étape A — étiqueter les IP**

1. **Administration** → **Collecte et modification des données** → **Flux de données**
2. Ouvrir le flux web du site
3. **Configurer les paramètres de la balise** → **Tout afficher** → **Définir le trafic interne**
4. **Créer**
5. Nom : par exemple `Bureau Atipik RH`
6. Laisser `traffic_type` = `internal`
7. Saisir l’adresse IP publique du bureau (ou une plage CIDR)
8. **Créer** / **Enregistrer**

Pour connaître l’IP publique : ouvrir [https://www.whatismyip.com](https://www.whatismyip.com) depuis le réseau du bureau.

**Étape B — activer le filtre**

Définir les IP **ne suffit pas**. Le filtre est créé en mode Test et n’exclut rien.

1. **Administration** → **Collecte et modification des données** → **Filtres de données**
2. Ouvrir **Trafic interne**
3. Passer l’état de **Test** à **Actif**
4. **Enregistrer**

Contrôle : **Administration** → **DebugView**, visiter le site depuis le bureau. Les hits internes doivent porter `traffic_type: internal`.

- [ ] Règle d’IP interne créée
- [ ] Filtre Trafic interne = Actif

### 5. Vérifier la mesure améliorée

1. **Administration** → **Flux de données** → flux web du site
2. **Mesure améliorée** : laisser activés
   - pages vues
   - défilements
   - clics sortants
   - téléchargements de fichiers
3. Recherche sur le site : laisser activée seulement si le site a une recherche interne utile

Le filtre des bots est **automatique** dans GA4. Rien à activer.

- [ ] Mesure améliorée vérifiée

## À ne pas activer pour l’instant

Atipik RH n’a pas de campagnes Google Ads. Ces tâches de la liste Google peuvent rester décochées.

| Tâche Google | Pourquoi laisser de côté |
|---|---|
| Signaux Google | Utiles surtout pour le remarketing Ads. Ils masquent aussi les petites audiences. Sans Ads, les laisser désactivés (choix plus simple côté RGPD). |
| Associer Google Ads | Pas de campagnes Ads. |
| Autoriser la publicité personnalisée | Lié à Ads. |
| Importer les événements clés dans Google Ads | Lié à Ads. |
| Créer des audiences Ads / les activer dans Ads | Lié à Ads. |
| Événements e-commerce | Pas de boutique en ligne. |
| User-ID | Pas de compte visiteur. |
| Protocole de mesure | Pas de caisse ni d’événement hors ligne. |

Si des campagnes Google Ads démarrent plus tard, reprendre la partie publicité de la [checklist Google](https://support.google.com/analytics/answer/13126420?hl=fr).

Préparation SEA déjà dans le code, sans diffusion (`diffusionPayante: false` dans [`lib/seo/reglagesSea.js`](../lib/seo/reglagesSea.js)) :

1. Créer plus tard l’action de conversion dans Google Ads
2. Renseigner `NEXT_PUBLIC_GOOGLE_ADS_ID` et `NEXT_PUBLIC_GOOGLE_ADS_LABEL` (voir [`.env.example`](../.env.example))
3. La conversion Ads part depuis `trackLead` seulement si le consentement marketing est accordé
4. Les URL finales d’annonces portent déjà les UTM ; le site les mémorise pour `generate_lead`
5. Landing CIP : [`/formations/cip`](https://www.atipikrh.com/formations/cip) puis [`/s-inscrire`](https://www.atipikrh.com/s-inscrire)

Ne pas activer de campagne depuis ce dépôt.

## Optionnel

### Mesure multi-domaines

Le catalogue Digiforma est sur `atipikrh.catalogueformpro.com` avec le **même** ID GA (`G-0T6JYZBLQN`). Voir [`DIGIFORMA_CATALOGUE.md`](./DIGIFORMA_CATALOGUE.md).

Utile seulement pour suivre un visiteur qui passe du site au catalogue comme une seule session.

1. Flux web → **Configurer les paramètres de la balise** → **Configurer vos domaines**
2. Ajouter `atipikrh.com` et `catalogueformpro.com`

Ne pas le faire si le catalogue doit rester mesuré à part.

### Sites référents indésirables

À ajouter seulement si un domaine technique (paiement, outil tiers) apparaît comme source de trafic et fausse l’attribution.

**Administration** → flux web → paramètres de la balise → **Lister les sites référents indésirables**.

## Limites

- Le guide recrutement ([`components/GuideLeadCapture.js`](../components/GuideLeadCapture.js)) passe par une iframe Brevo. Aucun signal de succès fiable n’est exposé au site : ces leads ne déclenchent pas `generate_lead`.
- Ce guide ne peut pas appliquer les réglages à votre place : il faut le compte Google de la propriété.
- Les clics téléphone envoient `click_to_call`. Ne pas les marquer comme événement clé.

## Vérification après configuration

1. Navigation privée → ouvrir [https://www.atipikrh.com](https://www.atipikrh.com)
2. Accepter les cookies analytiques
3. GA4 → **Rapports** → **Temps réel** : la visite doit apparaître sous 30 à 60 secondes
4. Envoyer un formulaire de contact de test : l’événement `generate_lead` doit apparaître (parfois avec un délai)
5. Après 48 h : vérifier les rapports Search Console s’ils ont été publiés

Tests techniques du site : [`TEST_GOOGLE_ANALYTICS.md`](../TEST_GOOGLE_ANALYTICS.md).

## Checklist finale

- [ ] Conservation des données = 14 mois
- [ ] `generate_lead` marqué comme événement clé
- [ ] Search Console associée et collection publiée
- [ ] Trafic interne défini **et** filtre Actif
- [ ] Mesure améliorée vérifiée
- [ ] Signaux Google laissés désactivés
- [ ] Tâches Google Ads laissées de côté
- [ ] Visite visible dans Temps réel après consentement
