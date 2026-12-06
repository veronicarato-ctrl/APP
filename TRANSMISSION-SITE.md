# Site veronicarato.com — Transmission du travail

## État actuel (tout est en production)

- **Site en ligne** : https://veronicarato-ctrl.github.io/APP/ (publié, vérifié, 14 pages)
- **Code source** : ce dépôt, dossier `site/`, branche `main` (PR #5 fusionnée)
- **Publication automatique** : chaque push sur `main` déclenche `.github/workflows/deploy-site.yml` (GitHub Actions, source « GitHub Actions », déploiement en ~15 s)
- **Performance mesurée** (Lighthouse, navigateur réel) : Performance 99–100, Accessibilité 96→100 (corrigée), Bonnes pratiques 100, SEO 100 sur toutes les pages testées
- **Aperçus visuels** : bibliothèque de documents « Site veronicarato.com » — `site-complet-veronicarato.pdf` (14 pages desktop), `apercu-site-veronicarato.pdf`, `apercu-site-veronicarato-mobile.pdf`

## Architecture

- `site/index.html` + 13 pages dans des dossiers d'un niveau (`formation-postgraduee-psychiatrie-geneve/`, `venir-en-suisse/`, `expertises-psychiatriques/`, `consultation/`, `tdah-adulte/`, `sommeil/`, `a-propos/`, `contact/`, `mentions-legales/`, `perspectives/` avec index + 1 article + `gabarit-article.html` + `feed.xml`), traductions `pt/vir-para-a-suica/` et `es/venir-a-suiza/` (profondeur 2), `une-idee-une-minute/episode-1/` (noindex)
- `site/css/styles.css` — un seul fichier, variables `:root` : fond `#0B0B0B`, caisses `#141414`, cadre `#3A3A3A`, séparateurs `#262626`, texte `#F5F5F5/#D4D4D4/#A3A3A3/#8C8C8C`, AUCUNE couleur d'accent, Cormorant Garamond (titres, 28–38 px, trait blanc avant), Barlow (corps), Inter 500 (logo). Double cadre Formation : fond `#1C1C1C`, cadre `#BDBDBD`. Navigation en pilule
- `site/js/main.js` — année footer, bouton copier adresse, filtre de thèmes Perspectives (`#filter` / `#article-list [data-theme]`)
- `site/img/` — portrait WebP (150 Ko, `fetchpriority="high"`) + JPEG fallback (248 Ko), logo 10 Ko, favicon
- `site/sitemap.xml` (14 URLs, hreflang xhtml:link sur le trio venir), `site/robots.txt` (Disallow gabarit + une-idee-une-minute, Sitemap déclaré), `site/CNAME` (contient `veronicarato.com`)

## Règles éditoriales STRICTES (à ne pas violer)

1. Jamais deux-points, point-virgule, tiret demi-cadratin ni cadratin dans la prose (`:` `;` `–` `—`)
2. Jamais les mots « documenté », « objectivé », ni les formes du verbe « relever »
3. Jamais d'étoile ✦
4. Ne jamais inventer un fait, titre, date, chiffre, citation ou cas clinique — marqueurs visibles `[à compléter, ...]`
5. Toute affirmation réglementaire (ISFM, MEBEKO, MedReg) vérifiée sur le site officiel avec le lien en commentaire HTML dans le code

## Reste à faire (dans l'ordre)

### 1. DNS chez Infomaniak (zone DNS de veronicarato.com)

| Type | Nom | Valeur |
|---|---|---|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `veronicarato-ctrl.github.io.` |

Supprimer les anciens enregistrements A/AAAA/CNAME en conflit.

### 2. GitHub Pages — domaine personnalisé

https://github.com/veronicarato-ctrl/APP/settings/pages → « Custom domain » → `veronicarato.com` → Save. Le HTTPS forcé est déjà actif. Le DNS étant propagé, le domaine passera au vert automatiquement.

### 3. Google Search Console (après le domaine en ligne)

- Créer la propriété « Préfixe d'URL » `https://veronicarato.com/`
- Méthode « Balise HTML » : Google fournit `<meta name="google-site-verification" content="XXXX">`
- **Insérer cette balise dans les 14 pages** : un commentaire placeholder attend déjà, dans chaque `<head>`, juste après la ligne `<link rel="stylesheet" ...>` (recherchez « google-site-verification ») — décommenter et coller le contenu de Google, puis push sur `main`
- Valider la propriété, puis Sitemaps → soumettre `sitemap.xml`

### 4. Contenus manquants (marqueurs `[à compléter]` dans les pages)

| Page | Marqueur |
|---|---|
| Formation postgraduée | date de disponibilité de la place, délai de réponse |
| Venir en Suisse (FR/PT/ES) | niveau de français exigé |
| Perspectives | dates de publication, titre/date de l'article suivant |
| une-idee-une-minute/episode-1 | vidéo, texte, 3 pistes |
| Mentions légales | adresse postale, hébergeur + pays, journalisation hébergeur, durée conservation courriels, date de mise à jour |

### 5. À valider par la Dre Rato

- Le texte de l'article `perspectives/tdah-addiction-recompense-immediate/`
- La phrase ajoutée sur la page Sommeil (« le sommeil traverse la santé mentale tout entière, l'humeur, l'anxiété, les addictions »)

### 6. À la publication de la capsule épisode 1

Retirer le `noindex` de `une-idee-une-minute/episode-1/index.html`. Idem pour `gabarit-article.html` n'est jamais publié : il sert de modèle interne.

## Comment publier une modification

1. Modifier le fichier dans `site/` (chemins relatifs ; canonical/OG en URLs absolues `https://veronicarato.com/...`)
2. Commit + push sur `main` → le site se met à jour en ~15 s automatiquement
3. Vérifier : h1 unique par page, JSON-LD valide, liens relatifs résolus, ponctuation interdite absente, `sitemap.xml` inchangé sauf nouvelle page

## Objectif SEO central

Être trouvé par les médecins en formation (internes, médecins assistants) cherchant une place postgraduée en psychiatrie à Genève / Suisse, depuis le Portugal, l'Espagne et la France. La page `formation-postgraduee-psychiatrie-geneve/` et le trio `venir-en-suisse/` (FR/PT/ES) sont les pages stratégiques ; les hreflang FR/PT/ES croisés sont déjà actifs sur ce trio, en commentaire pour les autres pages (activer quand les traductions existent).
