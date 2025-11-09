# Niyya leadsGenerator

Un outil B2B moderne et puissant pour trouver des entreprises sans site web via Google Places API.

## 🎨 Design

Interface moderne inspirée par le design de Niyya :
- **Fond noir** élégant
- **Vert fluo (#cdff00)** comme accent
- **Style épuré** et professionnel
- **Responsive** pour tous les écrans

## 🚀 Fonctionnalités

### Filtres Avancés
- **Catégorie d'entreprise** : Type d'entreprise recherché
- **Localisation** : Ville, adresse ou code postal
- **Rayon de recherche** : De 1 km à 50 km
- **Avec/sans site web** : Option activable/désactivable

### Filtrage Automatique
- ✅ Exclut les entreprises fermées définitivement
- ✅ Exclut les entreprises fermées temporairement
- ✅ Affiche uniquement les entreprises en activité

### Export & Stats
- **Export CSV** : Téléchargez vos leads
- **Statistiques** : Résumé détaillé dans la console
- **Interface claire** : Tableau moderne et lisible

## 📋 Prérequis

- Node.js 16.x ou supérieur
- npm ou yarn
- Clé API Google Places

## 🔧 Installation

1. **Installez les dépendances** :
```bash
cd lead-finder
npm install
```

2. **Configurez la variable d'environnement** :

Créez un fichier `.env.local` à la racine du projet :

```env
GOOGLE_PLACES_API_KEY=votre_clé_google_places
```

3. **Ajoutez votre logo** :

Placez votre logo dans `public/logo.png`

## 🔑 Obtenir votre clé Google Places API

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet
3. Activez "Places API"
4. Créez une clé API
5. Copiez-la dans `.env.local`

**Budget** : Google offre $200 de crédit mensuel gratuit.

## 🏃 Démarrage

### Mode Développement
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000)

### Mode Production
```bash
npm run build
npm start
```

## 💡 Utilisation

### 1. Remplir les Critères

- **Catégorie** : Ex: "plombier", "restaurant", "coiffeur"
- **Ville** : Ex: "Paris", "Lyon 3ème", "75001"
- **Rayon** : Choisissez de 1 à 50 km
- **Filtre** : Cochez pour n'avoir que les entreprises sans site web

### 2. Lancer la Recherche

Cliquez sur "🔍 RECHERCHER"

### 3. Consulter les Résultats

Le tableau affiche :
- Nom de l'entreprise
- Adresse complète
- Numéro de téléphone
- Site web (vide pour les entreprises ciblées)

### 4. Exporter en CSV

Cliquez sur "📥 EXPORTER CSV" pour télécharger

## 📊 Statistiques

Dans la console du serveur, vous verrez :

```
📊 Résumé: 25 entreprises, 8 sans site, 15 avec site, 2 fermées
✅ 8 leads retenus
```

## 🎯 Exemples

### Exemple 1 : Plombiers à Paris

- Catégorie : `plombier`
- Ville : `Paris`
- Rayon : `5 km`
- Sans site web : ☑️

### Exemple 2 : Restaurants Lyon

- Catégorie : `restaurant`
- Ville : `Lyon 2ème`
- Rayon : `2 km`
- Sans site web : ☑️

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `styles/Home.module.css` :

- **Vert principal** : `#cdff00`
- **Vert hover** : `#e0ff33`
- **Fond noir** : `#000000`
- **Cartes** : `#1a1a1a`
- **Bordures** : `#333333`

### Logo

Remplacez `public/logo.png` par votre propre logo

## 📁 Structure

```
lead-finder/
├── pages/
│   ├── api/
│   │   ├── google-search.ts     # API de recherche
│   │   └── export-csv.ts        # Export CSV
│   ├── index.tsx                # Page principale
│   └── _app.tsx
├── styles/
│   ├── globals.css              # Styles globaux
│   └── Home.module.css          # Styles composants
├── public/
│   └── logo.png                 # Logo Niyya
├── types/
│   └── index.ts                 # Types TypeScript
└── utils/
    ├── csvHelper.ts
    └── apiHelpers.ts
```

## 🐛 Résolution de Problèmes

### Aucun résultat

- Élargissez le rayon de recherche
- Essayez une catégorie plus générale
- Désactivez temporairement le filtre "sans site web"

### Clé API invalide

```bash
# Vérifiez votre .env.local
cat .env.local

# Redémarrez le serveur
npm run dev
```

### Logo ne s'affiche pas

Vérifiez que `public/logo.png` existe

## 📚 Documentation

- **FILTRES.md** - Guide détaillé des filtres
- **DEBUG.md** - Guide de débogage
- **QUICKSTART.md** - Démarrage rapide

## 🛠️ Technologies

- Next.js 14 (Pages Router)
- TypeScript 5.3
- Axios 1.6
- CSS Modules
- Google Places API

## 📝 Licence

MIT - Libre d'utilisation

---

**Développé avec ❤️ par Niyya**
