# 🎯 Bienvenue sur Lead Finder !

## 🎉 Votre projet est prêt !

Lead Finder est maintenant installé et prêt à générer des leads B2B pour vous.

## ⚡ Démarrage Rapide (5 minutes)

### 1️⃣ Installer les dépendances

```bash
cd lead-finder
npm install
```

### 2️⃣ Configurer vos clés API

Créez un fichier `.env.local` à la racine du projet :

```bash
cp env.example.txt .env.local
```

Puis éditez `.env.local` et ajoutez vos clés API :

```env
GOOGLE_PLACES_API_KEY=votre_clé_google
FACEBOOK_ACCESS_TOKEN=votre_token_facebook
BING_SEARCH_API_KEY=votre_clé_bing
PAGESJAUNES_API_KEY=votre_clé_pj  # optionnel
```

> 💡 **Où obtenir les clés ?** Consultez [INSTALLATION.md](INSTALLATION.md) pour des instructions détaillées.

### 3️⃣ Vérifier la configuration

```bash
npm run check-config
```

Ce script vérifie que tout est correctement configuré.

### 4️⃣ Lancer l'application

```bash
npm run dev
```

Ouvrez votre navigateur sur [http://localhost:3000](http://localhost:3000) 🚀

### 5️⃣ Votre première recherche

1. Entrez : **"boulangerie Paris"**
2. Cliquez sur **"🔍 Rechercher Google"**
3. Attendez les résultats...
4. Cliquez sur **"📥 Exporter CSV"**

**Félicitations ! Vous venez de générer vos premiers leads ! 🎉**

---

## 📚 Documentation Complète

Voici tous les documents disponibles pour vous aider :

### 🚀 Pour Commencer

- **[QUICKSTART.md](QUICKSTART.md)** - Guide de démarrage ultra-rapide (5 min)
- **[INSTALLATION.md](INSTALLATION.md)** - Installation détaillée avec toutes les clés API
- **[README.md](README.md)** - Documentation complète du projet

### 🔧 Pour Développer

- **[DEVELOPERS.md](DEVELOPERS.md)** - Guide technique approfondi
- **[API_EXAMPLES.md](API_EXAMPLES.md)** - Exemples d'utilisation des APIs
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Structure détaillée du projet

### 🤝 Pour Contribuer

- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Guide de contribution
- **[CHANGELOG.md](CHANGELOG.md)** - Historique des versions
- **[LICENSE](LICENSE)** - Licence MIT

---

## 🎯 Qu'est-ce que Lead Finder ?

Lead Finder est un outil B2B qui permet de trouver des entreprises **sans site web** à partir de mots-clés.

### Pourquoi c'est utile ?

Les entreprises sans site web sont des **prospects idéaux** pour :
- 🌐 Agences web & digitales
- 📱 Créateurs de sites web
- 💼 Services de marketing digital
- 📊 Consultants business

### Comment ça marche ?

1. **Recherche** : Vous entrez un mot-clé (ex: "plombier Paris")
2. **Analyse** : L'outil interroge Google Places, Facebook, PagesJaunes
3. **Filtrage** : Seules les entreprises **sans site web** sont gardées
4. **Enrichissement** : Option pour ajouter automatiquement le profil LinkedIn
5. **Export** : Téléchargez vos leads en CSV pour vos campagnes

---

## 🌟 Fonctionnalités Principales

### ✅ Multi-Sources
- **Google Places** : Entreprises locales sur Google Maps
- **Facebook** : Pages d'entreprises sur Facebook
- **PagesJaunes** : Annuaire professionnel français
- Plusieurs autres sources possibles (Yelp, Foursquare...)

### ✅ Enrichissement LinkedIn
Active l'option "Enrichir avec LinkedIn" pour trouver automatiquement le profil LinkedIn de chaque entreprise trouvée.

### ✅ Export CSV
Téléchargez tous vos leads en CSV avec :
- Nom de l'entreprise
- Adresse complète
- Numéro de téléphone
- Site web (vide par définition)
- Profil LinkedIn (si enrichi)
- Source de données

### ✅ Interface Moderne
- Design épuré avec dégradés colorés
- Responsive (mobile, tablet, desktop)
- Expérience utilisateur optimale
- Temps réel avec feedback de chargement

---

## 📊 Exemple d'Utilisation

### Cas d'usage : Agence Web cherchant des clients

**Objectif** : Trouver 100 restaurants à Lyon sans site web

**Étapes** :

1. Lancer l'app : `npm run dev`
2. Rechercher : "restaurant Lyon"
3. Activer : "Enrichir avec LinkedIn"
4. Cliquer : "🔍 Rechercher Google"
5. Puis : "📘 Rechercher Facebook"
6. Résultat : ~50 leads trouvés
7. Exporter : "📥 Exporter CSV"
8. Utiliser : Import dans votre CRM

**Résultat** : Liste qualifiée de restaurants sans site web à prospecter

---

## 🎨 Capture d'écran (Conceptuelle)

```
┌─────────────────────────────────────────────────────────────┐
│                       🎯 Lead Finder                        │
│           Trouvez des entreprises sans site web            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Ex: plombier Paris, restaurant Lyon...             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ☑ Enrichir avec LinkedIn                                  │
│                                                             │
│  [🔍 Rechercher Google]  [📘 Facebook]  [📒 PagesJaunes]   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Résultats (15 leads)              [📥 CSV]  [🗑️ Effacer] │
├─────────────────────────────────────────────────────────────┤
│  Nom             │ Adresse         │ Tél        │ Source   │
│  ────────────────┼─────────────────┼────────────┼──────────│
│  Resto Du Coin   │ 12 rue..., Lyon │ 04 78...   │ Google   │
│  Plomberie Pro   │ 45 av..., Paris │ 01 42...   │ Facebook │
│  ...             │ ...             │ ...        │ ...      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔑 APIs Utilisées

### Google Places API
- **Usage** : Recherche d'entreprises locales
- **Gratuit** : $200 de crédit mensuel
- **Doc** : [Google Places](https://developers.google.com/maps/documentation/places)

### Facebook Graph API
- **Usage** : Pages d'entreprises locales
- **Gratuit** : Oui
- **Doc** : [Facebook Graph](https://developers.facebook.com/docs/graph-api)

### Bing Web Search API
- **Usage** : Recherche de profils LinkedIn
- **Gratuit** : 1000 requêtes/mois
- **Doc** : [Bing Search](https://www.microsoft.com/en-us/bing/apis/bing-web-search-api)

### PagesJaunes API
- **Usage** : Annuaire professionnel
- **Gratuit** : Non (partenariat requis)
- **Doc** : [PagesJaunes Pro](https://www.pagesjaunes.fr/pros/)

---

## 📦 Structure du Projet

```
lead-finder/
├── 📄 Documentation
│   ├── README.md                    # Documentation principale
│   ├── QUICKSTART.md                # Démarrage rapide
│   ├── INSTALLATION.md              # Guide d'installation
│   ├── DEVELOPERS.md                # Guide développeur
│   ├── API_EXAMPLES.md              # Exemples d'APIs
│   ├── CONTRIBUTING.md              # Guide contribution
│   ├── CHANGELOG.md                 # Versions
│   └── PROJECT_STRUCTURE.md         # Structure projet
│
├── 🎨 Application
│   ├── pages/
│   │   ├── index.tsx                # Page d'accueil
│   │   ├── _app.tsx                 # App wrapper
│   │   └── api/                     # API Routes
│   │       ├── google-search.ts     # Google Places
│   │       ├── facebook-search.ts   # Facebook
│   │       ├── pj-search.ts         # PagesJaunes
│   │       ├── linkedin-find.ts     # LinkedIn
│   │       └── export-csv.ts        # Export CSV
│   │
│   ├── styles/
│   │   ├── globals.css              # Styles globaux
│   │   └── Home.module.css          # Styles page
│   │
│   ├── types/
│   │   └── index.ts                 # Types TypeScript
│   │
│   └── utils/
│       ├── csvHelper.ts             # Utilitaires CSV
│       └── apiHelpers.ts            # Utilitaires API
│
├── 🔧 Configuration
│   ├── package.json                 # Dépendances
│   ├── tsconfig.json                # Config TypeScript
│   ├── next.config.js               # Config Next.js
│   ├── .eslintrc.json               # Config ESLint
│   ├── .prettierrc                  # Config Prettier
│   ├── .npmrc                       # Config npm
│   └── env.example.txt              # Template env
│
└── 🛠️ Scripts
    └── scripts/
        └── check-config.js          # Vérif config
```

---

## 🚀 Commandes Disponibles

```bash
# Développement
npm run dev              # Lance le serveur de dev

# Production
npm run build            # Compile l'application
npm start                # Lance en production

# Qualité
npm run lint             # Vérifie le code
npm run check-config     # Vérifie la configuration
```

---

## 🆘 Besoin d'Aide ?

### Questions Fréquentes

**Q : Mes clés API ne fonctionnent pas**
> Vérifiez que `.env.local` est à la racine, redémarrez le serveur avec `Ctrl+C` puis `npm run dev`

**Q : Aucun résultat trouvé**
> Vérifiez vos quotas API dans les consoles, essayez "boulangerie Paris" qui donne toujours des résultats

**Q : Le port 3000 est déjà utilisé**
> Lancez sur un autre port : `PORT=3001 npm run dev`

**Q : L'export CSV ne fonctionne pas**
> Assurez-vous d'avoir au moins un lead dans la liste

### Ressources

- 📖 Lisez [README.md](README.md) pour la doc complète
- 🔧 Consultez [DEVELOPERS.md](DEVELOPERS.md) pour le guide technique
- 🐛 Ouvrez une issue sur GitHub pour signaler un bug
- 💬 Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour contribuer

---

## 🎓 Prochaines Étapes

Maintenant que vous avez Lead Finder installé :

1. ✅ **Testez** toutes les fonctionnalités
2. 📊 **Générez** vos premiers leads
3. 🔧 **Personnalisez** l'interface si besoin
4. 🌟 **Ajoutez** de nouvelles sources de données
5. 🤝 **Contribuez** au projet

---

## 🌟 Remerciements

Merci d'utiliser Lead Finder ! Si cet outil vous aide dans votre business, n'hésitez pas à :

- ⭐ Star le projet sur GitHub
- 🐛 Signaler des bugs
- 💡 Proposer des améliorations
- 🤝 Contribuer au code
- 📢 Partager avec d'autres

---

## 📝 Licence

Ce projet est sous licence MIT. Libre d'utilisation pour vos projets personnels et commerciaux.

---

<div align="center">

**Développé avec ❤️ pour simplifier la génération de leads B2B**

[Documentation](README.md) • [Guide Rapide](QUICKSTART.md) • [Installation](INSTALLATION.md)

</div>

