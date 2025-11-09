# 📂 Structure du Projet Lead Finder

Ce document décrit l'organisation complète du projet Lead Finder.

## 🗂️ Arborescence

```
lead-finder/
│
├── 📄 Configuration & Metadata
│   ├── package.json                 # Dépendances npm et scripts
│   ├── tsconfig.json                # Configuration TypeScript
│   ├── next.config.js               # Configuration Next.js
│   ├── .eslintrc.json               # Configuration ESLint
│   ├── .prettierrc                  # Configuration Prettier
│   ├── .npmrc                       # Configuration npm
│   ├── .gitignore                   # Fichiers à ignorer par Git
│   └── LICENSE                      # Licence MIT
│
├── 🔐 Environnement
│   └── env.example.txt              # Template pour variables d'environnement
│       → À copier en .env.local et remplir avec vos clés API
│
├── 📚 Documentation
│   ├── README.md                    # Documentation principale
│   ├── INSTALLATION.md              # Guide d'installation détaillé
│   ├── QUICKSTART.md                # Démarrage rapide (5 minutes)
│   ├── API_EXAMPLES.md              # Exemples d'utilisation des APIs
│   ├── CONTRIBUTING.md              # Guide pour contribuer
│   ├── CHANGELOG.md                 # Historique des versions
│   └── PROJECT_STRUCTURE.md         # Ce fichier !
│
├── 🎨 Pages & Interface
│   └── pages/
│       ├── _app.tsx                 # App wrapper Next.js
│       ├── index.tsx                # Page d'accueil (interface principale)
│       └── api/                     # API Routes
│           ├── google-search.ts     # Recherche Google Places
│           ├── facebook-search.ts   # Recherche Facebook
│           ├── pj-search.ts         # Recherche PagesJaunes
│           ├── linkedin-find.ts     # Enrichissement LinkedIn
│           └── export-csv.ts        # Export en CSV
│
├── 🎨 Styles
│   └── styles/
│       ├── globals.css              # Styles globaux de l'application
│       └── Home.module.css          # Styles spécifiques à la page d'accueil
│
├── 🔧 Types & Utilitaires
│   ├── types/
│   │   └── index.ts                 # Types TypeScript globaux
│   └── utils/
│       ├── csvHelper.ts             # Utilitaires pour export CSV
│       └── apiHelpers.ts            # Utilitaires pour appels API
│
├── 📦 Public
│   └── public/
│       └── favicon.ico              # Icône du site
│
└── 🛠️ Scripts
    └── scripts/
        └── check-config.js          # Script de vérification config
```

## 📋 Description des Fichiers Clés

### Configuration

#### `package.json`
Définit les dépendances et scripts npm :
- **Dependencies** : next, react, axios
- **Scripts** : dev, build, start, lint, check-config

#### `tsconfig.json`
Configuration TypeScript pour :
- Compilation ES5
- Strict mode activé
- Support JSX et modules ES

#### `next.config.js`
Configuration Next.js minimale avec React Strict Mode

#### `.eslintrc.json`
Configuration ESLint basée sur `next/core-web-vitals`

#### `.prettierrc`
Formatage de code : single quotes, tabWidth 2, etc.

### Environnement

#### `env.example.txt`
Template contenant :
- GOOGLE_PLACES_API_KEY
- FACEBOOK_ACCESS_TOKEN
- BING_SEARCH_API_KEY
- PAGESJAUNES_API_KEY

⚠️ À copier en `.env.local` et remplir avec vos vraies clés

### Pages

#### `pages/index.tsx` (1,273 lignes)
**Page principale de l'application**

Composants :
- Formulaire de recherche
- Options (enrichissement LinkedIn)
- Boutons de recherche (Google, Facebook, PagesJaunes)
- Tableau des résultats
- Boutons d'export et d'effacement

Fonctions clés :
- `searchGoogle()` - Lance recherche Google
- `searchFacebook()` - Lance recherche Facebook
- `searchPagesJaunes()` - Lance recherche PagesJaunes
- `enrichLeadsWithLinkedIn()` - Enrichit avec LinkedIn
- `exportToCSV()` - Exporte en CSV
- `clearLeads()` - Efface les résultats

État géré :
- `query` - Mots-clés de recherche
- `leads` - Liste des leads trouvés
- `loading` - État de chargement
- `enrichLinkedIn` - Option d'enrichissement
- `error` - Messages d'erreur

#### `pages/_app.tsx`
Wrapper Next.js standard, importe les styles globaux

### API Routes

#### `pages/api/google-search.ts`
**Recherche via Google Places API**

1. Reçoit un `query` (ex: "plombier Paris")
2. Appelle Google Places Text Search
3. Pour chaque place, récupère les détails avec Place Details
4. Filtre ceux sans `website`
5. Retourne tableau de leads

Endpoints utilisés :
- `maps.googleapis.com/maps/api/place/textsearch/json`
- `maps.googleapis.com/maps/api/place/details/json`

#### `pages/api/facebook-search.ts`
**Recherche via Facebook Graph API**

1. Reçoit un `query`
2. Appelle `/search?type=place`
3. Filtre les places sans `website`
4. Retourne tableau de leads

Endpoint :
- `graph.facebook.com/v18.0/search`

#### `pages/api/pj-search.ts`
**Recherche via PagesJaunes API**

1. Reçoit un `query`
2. Appelle l'API PagesJaunes
3. Filtre sans `website`
4. Retourne tableau vide si API non disponible (graceful fallback)

⚠️ API non publique, nécessite partenariat

#### `pages/api/linkedin-find.ts`
**Trouve profil LinkedIn via Bing**

1. Reçoit `name` et `city` d'une entreprise
2. Construit requête : `site:linkedin.com/company "nom" ville`
3. Appelle Bing Web Search API
4. Retourne premier lien LinkedIn trouvé ou chaîne vide

Endpoint :
- `api.bing.microsoft.com/v7.0/search`

#### `pages/api/export-csv.ts`
**Génère et télécharge CSV**

1. Reçoit tableau de `leads`
2. Crée en-tête CSV (Nom, Adresse, Téléphone, etc.)
3. Échappe les valeurs spéciales (virgules, guillemets)
4. Ajoute BOM UTF-8 pour Excel
5. Retourne fichier CSV

### Styles

#### `styles/globals.css`
Styles globaux :
- Reset CSS
- Police système
- Background gradient violet
- Dark mode support

#### `styles/Home.module.css`
Styles composants :
- `.main` - Container principal
- `.title`, `.subtitle` - Titres
- `.searchSection` - Section de recherche
- `.button` - Boutons avec variantes (primary, secondary, success, danger)
- `.table` - Tableau responsive
- `.badge` - Badge source
- Media queries pour responsive

Thème :
- Gradients violets (#667eea → #764ba2)
- Effets hover et transitions
- Design moderne et épuré

### Types

#### `types/index.ts`
Interfaces TypeScript :
- `Lead` - Structure d'un lead
- `GooglePlaceResult` - Résultat Google
- `FacebookPlaceResult` - Résultat Facebook
- `PagesJaunesResult` - Résultat PagesJaunes
- `LinkedInSearchResponse` - Réponse LinkedIn
- `APIErrorResponse` - Erreur API

### Utilitaires

#### `utils/csvHelper.ts`
Fonctions CSV :
- `escapeCSVValue()` - Échappe valeurs CSV
- `leadsToCSV()` - Convertit leads en CSV
- `addUTF8BOM()` - Ajoute BOM UTF-8
- `generateCSVFilename()` - Génère nom fichier

#### `utils/apiHelpers.ts`
Fonctions API :
- `handleAPIError()` - Gère erreurs API
- `validateAPIKey()` - Valide clé API
- `delay()` - Délai pour rate limiting
- `retryRequest()` - Retry avec backoff
- `extractCityFromAddress()` - Extrait ville
- `formatPhoneNumber()` - Formate téléphone

### Scripts

#### `scripts/check-config.js`
Script Node.js pour vérifier :
- ✅ Version Node.js (>= 16)
- ✅ Présence de package.json
- ✅ Installation node_modules
- ✅ Fichier .env.local
- ✅ Clés API configurées
- ✅ Structure dossiers
- ✅ Fichiers essentiels

Usage :
```bash
npm run check-config
```

## 📊 Statistiques

### Lignes de Code (estimation)
- **TypeScript/TSX** : ~1,800 lignes
- **CSS** : ~400 lignes
- **JavaScript** : ~200 lignes
- **Documentation** : ~2,500 lignes
- **Total** : ~4,900 lignes

### Fichiers par Type
- **Configuration** : 7 fichiers
- **Documentation** : 8 fichiers
- **Pages/API** : 6 fichiers
- **Styles** : 2 fichiers
- **Types/Utils** : 3 fichiers
- **Scripts** : 1 fichier
- **Total** : 27 fichiers

## 🔄 Workflow de Développement

### 1. Installation
```bash
npm install
```

### 2. Configuration
Créer `.env.local` avec clés API

### 3. Vérification
```bash
npm run check-config
```

### 4. Développement
```bash
npm run dev
```

### 5. Build Production
```bash
npm run build
npm start
```

### 6. Linting
```bash
npm run lint
```

## 🌐 Routes de l'Application

### Frontend
- `/` - Page d'accueil principale

### Backend (API Routes)
- `POST /api/google-search` - Recherche Google
- `POST /api/facebook-search` - Recherche Facebook
- `POST /api/pj-search` - Recherche PagesJaunes
- `POST /api/linkedin-find` - Enrichissement LinkedIn
- `POST /api/export-csv` - Export CSV

## 🔗 Dépendances

### Production
- `next` (^14.0.4) - Framework React
- `react` (^18.2.0) - Bibliothèque UI
- `react-dom` (^18.2.0) - React DOM
- `axios` (^1.6.2) - Client HTTP

### Développement
- `typescript` (^5.3.3) - Typage statique
- `@types/node` - Types Node.js
- `@types/react` - Types React
- `@types/react-dom` - Types React DOM
- `eslint` - Linter
- `eslint-config-next` - Config ESLint Next.js

## 📝 À Savoir

### Fichiers Générés (à ignorer)
- `node_modules/` - Dépendances npm
- `.next/` - Build Next.js
- `out/` - Export statique
- `.env.local` - Variables d'environnement (privé)

### Fichiers Importants (à commit)
- Tous les fichiers du projet sauf ceux dans `.gitignore`
- **Ne jamais commit** `.env.local` ou clés API

### Points d'Extension
Pour ajouter une nouvelle source de données :
1. Créer `pages/api/nouvelle-source.ts`
2. Implémenter la logique de recherche
3. Ajouter un bouton dans `pages/index.tsx`
4. Documenter dans `API_EXAMPLES.md`

## 🎯 Architecture

```
Frontend (React/Next.js)
    ↓ fetch/axios
API Routes (Next.js API)
    ↓ axios
APIs Externes (Google, Facebook, Bing, PagesJaunes)
    ↓ données
Filtrage & Transformation
    ↓ leads
Retour au Frontend
    ↓ affichage ou export
Utilisateur
```

---

**Ce projet suit les best practices Next.js et TypeScript** ✨

Pour toute question sur la structure, consultez [README.md](README.md) ou ouvrez une issue.

