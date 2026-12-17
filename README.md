# 🚀 multitache.com

> Site vitrine de l'entreprise **MULTITACHE**.
>
> ⚠️ **Projet en cours de développement** — le site est loin d'être finalisé.

## Stack technique

| Couche          | Technologie                                                          |
| --------------- | -------------------------------------------------------------------- |
| Framework       | [Next.js 16](https://nextjs.org/) (App Router, React 19, RSC)        |
| Langage         | TypeScript 7                                                         |
| Styling         | Tailwind CSS 4 (via PostCSS)                                         |
| Composants UI   | [shadcn/ui](https://ui.shadcn.com/) (style `base-nova`, Base UI)     |
| Icônes          | Lucide React                                                         |
| CMS             | [Keystatic](https://keystatic.com/) (stockage local, format Markdoc) |
| Rendu contenu   | Markdoc                                                              |
| Tests unitaires | Vitest                                                               |
| Tests E2E       | Playwright (Chromium, Firefox, WebKit)                               |
| Linter          | Oxlint                                                               |
| Formatter       | Oxfmt                                                                |
| Package mgr     | pnpm (workspace)                                                     |
| CI              | GitHub Actions (lint, formatage, TypeScript, Vitest, Playwright)     |

## Architecture du site

Toutes les pages publiques sont précompilées par Next.js. Le layout partagé dans `app/(site)` impose un rendu statique. Les articles Markdoc sont générés uniquement pour les slugs connus au build.

### Ajouter un service ou une réalisation

1. Lancer `pnpm dev`, puis ouvrir [Keystatic](http://localhost:3000/keystatic).
2. Choisir **Services** ou **Réalisations**, créer une fiche et renseigner le titre, la description et une icône ou une photo.
3. Définir l’ordre d’affichage et enregistrer. Les plus petits nombres passent en premier, puis le slug départage les égalités. L’accueil reprend les quatre premiers services. Les exemples de chantiers proviennent encore de la maquette Figma. Les pages secondaires sont en attente de leur intégration.
4. Versionner les modifications de `content/` et les photos de `public/realisations/`, puis reconstruire et redéployer le site.

Keystatic écrit sur le disque local. Ses points d’entrée en `.ts` sont réservés au développement. Les pages de production utilisent l’extension `.tsx`.

## Arborescence

```
multitache.com/
├── app/
│   ├── layout.tsx              # Layout racine
│   ├── (site)/                 # Accueil, catalogues et autres pages publiques
│   ├── styles.css              # Styles globaux (Tailwind)
│   ├── reader.ts               # Reader Keystatic (accès aux collections)
│   ├── catalogue.ts            # Lecture et tri des collections
│   ├── api/
│   │   └── keystatic/
│   │       └── [...params]/
│   │           └── route.ts    # API route pour l'admin Keystatic
│   └── keystatic/
│       ├── layout.tsx          # Layout de l'admin Keystatic
│       ├── keystatic.tsx       # Composant client Keystatic
│       └── [[...params]]/      # Catch-all pour l'UI admin
├── content/                    # Services et réalisations (YAML)
├── components/
│   ├── catalogue/              # Cartes et grilles partagées
│   └── ui/                     # Composants shadcn/ui (Button, Card, Sheet)
├── lib/
│   └── utils.ts                # Utilitaires (cn, etc.)
├── posts/                      # Contenu Markdoc des articles (géré par Keystatic)
├── tests/
│   └── example.spec.ts         # Tests E2E Playwright
├── keystatic.config.ts         # Configuration Keystatic (collections, schémas)
├── next.config.ts              # Configuration Next.js
├── playwright.config.ts        # Configuration Playwright
├── components.json             # Configuration shadcn/ui
├── tsconfig.json               # Configuration TypeScript
├── postcss.config.mjs          # Configuration PostCSS (Tailwind)
└── .github/
    └── workflows/
        └── code-quality.yml    # CI : lint, type-check, tests
```

## Endpoints utiles

| URL                                                                             | Description                           |
| ------------------------------------------------------------------------------- | ------------------------------------- |
| [localhost:3000](http://localhost:3000)                                         | Page d'accueil                        |
| [localhost:3000/keystatic](http://localhost:3000/keystatic)                     | 🔧 Interface d'administration CMS     |
| [localhost:3000/{slug}](http://localhost:3000/{slug})                           | Page d'un article (ex: `/first-post`) |
| [localhost:3000/api/keystatic/[...params]](http://localhost:3000/api/keystatic) | API interne de Keystatic              |

## Démarrage rapide

```bash
# 1. Installer les dépendances
pnpm install

# 2. Configurer les variables d'environnement
cp .env.example .env

# 3. Lancer le serveur de développement
pnpm dev
```

Le site est disponible sur **http://localhost:3000**.

## Scripts disponibles

| Commande            | Description                                                    |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Serveur de développement Next.js                               |
| `pnpm build`        | Build de production                                            |
| `pnpm start`        | Serveur de production (après build)                            |
| `pnpm lint`         | Lancer Oxlint                                                  |
| `pnpm format`       | Formater le code avec Oxfmt                                    |
| `pnpm format:check` | Vérifier le formatage sans modifier les fichiers               |
| `pnpm typecheck`    | Générer les types Next.js et vérifier le typage TypeScript     |
| `pnpm test`         | Lancer les tests unitaires Vitest                              |
| `pnpm test:watch`   | Relancer Vitest à chaque modification                          |
| `pnpm check`        | Lancer le lint, le contrôle du formatage, TypeScript et Vitest |

## Tests

Placez les tests unitaires à côté du code dans des fichiers `*.test.ts` ou `*.test.tsx`. Les tests de bout en bout restent dans `tests/` avec le suffixe `.spec.ts`.

```bash
# Installer les navigateurs Playwright (première fois)
pnpm exec playwright install --with-deps

# Lancer les tests E2E
pnpm test:e2e
```

Les tests tournent sur Chromium, Firefox et WebKit. En CI, le build est effectué automatiquement avant l'exécution des tests.

## Variables d'environnement

Voir [`.env.example`](.env.example) pour la liste complète. Les variables Keystatic GitHub App sont nécessaires uniquement pour le mode GitHub (production).

## Licence

MIT
