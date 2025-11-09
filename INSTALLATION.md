# 📦 Guide d'Installation Détaillé - Lead Finder

Ce guide vous accompagne pas à pas dans l'installation et la configuration de Lead Finder.

## Étape 1 : Prérequis

Avant de commencer, assurez-vous d'avoir installé :

### Node.js et npm
```bash
# Vérifiez votre version de Node.js (doit être >= 16)
node --version

# Vérifiez votre version de npm
npm --version
```

Si vous n'avez pas Node.js, téléchargez-le depuis [nodejs.org](https://nodejs.org/)

## Étape 2 : Installation du Projet

### 2.1 Télécharger le projet
```bash
cd lead-finder
```

### 2.2 Installer les dépendances
```bash
npm install
```

Cela installera automatiquement :
- Next.js (framework React)
- TypeScript (typage statique)
- Axios (client HTTP)
- Et toutes les autres dépendances nécessaires

## Étape 3 : Configuration des APIs

### 3.1 Créer le fichier d'environnement

Dans le dossier `lead-finder`, créez un fichier nommé `.env.local` :

```bash
touch .env.local
```

### 3.2 Configurer Google Places API

**Pourquoi ?** Pour rechercher des entreprises locales via Google Maps.

**Comment obtenir la clé :**

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet (ou sélectionnez-en un existant)
3. Dans le menu, allez dans "APIs & Services" > "Library"
4. Recherchez "Places API" et activez-la
5. Allez dans "APIs & Services" > "Credentials"
6. Cliquez sur "Create Credentials" > "API Key"
7. Copiez la clé générée

**Ajoutez dans `.env.local` :**
```env
GOOGLE_PLACES_API_KEY=AIzaSyC_votre_clé_ici
```

**Budget :** Google offre $200 de crédit mensuel gratuit.

### 3.3 Configurer Facebook Graph API

**Pourquoi ?** Pour rechercher des pages d'entreprises locales sur Facebook.

**Comment obtenir le token :**

1. Allez sur [Facebook for Developers](https://developers.facebook.com/)
2. Cliquez sur "My Apps" > "Create App"
3. Choisissez "Business" comme type d'app
4. Remplissez les informations de votre app
5. Dans le dashboard de votre app, ajoutez le produit "Pages"
6. Allez dans "Tools" > "Graph API Explorer"
7. Générez un token d'accès avec les permissions :
   - `pages_read_engagement`
   - `pages_read_user_content`
8. Pour un token longue durée, utilisez l'outil d'extension de token

**Ajoutez dans `.env.local` :**
```env
FACEBOOK_ACCESS_TOKEN=votre_token_facebook_ici
```

### 3.4 Configurer Bing Web Search API

**Pourquoi ?** Pour trouver les profils LinkedIn des entreprises.

**Comment obtenir la clé :**

1. Allez sur [Azure Portal](https://portal.azure.com/)
2. Créez un compte Azure si vous n'en avez pas (gratuit)
3. Cliquez sur "Create a resource"
4. Recherchez "Bing Search v7"
5. Cliquez sur "Create"
6. Choisissez le tier "F1" (gratuit, 1000 appels/mois)
7. Une fois créé, allez dans "Keys and Endpoint"
8. Copiez la "Key 1" ou "Key 2"

**Ajoutez dans `.env.local` :**
```env
BING_SEARCH_API_KEY=votre_clé_bing_ici
```

**Budget :** Tier gratuit disponible avec 1000 requêtes/mois.

### 3.5 Configurer PagesJaunes API (Optionnel)

**Pourquoi ?** Pour rechercher des entreprises dans l'annuaire PagesJaunes.

**Comment obtenir la clé :**

⚠️ **Important :** L'API PagesJaunes n'est pas publiquement disponible. Elle nécessite un partenariat professionnel.

1. Contactez [PagesJaunes Professionals](https://www.pagesjaunes.fr/pros/)
2. Demandez un accès API partenaire
3. Attendez l'approbation et les identifiants

**Ajoutez dans `.env.local` :**
```env
PAGESJAUNES_API_KEY=votre_clé_pj_ici
```

**Note :** Si vous n'avez pas cette clé, l'application fonctionnera quand même avec Google et Facebook.

### 3.6 Fichier `.env.local` complet

Votre fichier `.env.local` devrait ressembler à ceci :

```env
# Google Places API
GOOGLE_PLACES_API_KEY=AIzaSyC_votre_clé_google_ici

# Facebook Graph API
FACEBOOK_ACCESS_TOKEN=EAAxxxxxxxxxxxxxxxxx

# PagesJaunes API (optionnel)
PAGESJAUNES_API_KEY=votre_clé_pj_ici

# Bing Web Search API (pour LinkedIn)
BING_SEARCH_API_KEY=votre_clé_bing_ici
```

## Étape 4 : Lancer l'Application

### 4.1 Mode Développement

Pour tester et développer :

```bash
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

### 4.2 Mode Production

Pour déployer en production :

```bash
# Construire l'application
npm run build

# Lancer en mode production
npm start
```

## Étape 5 : Vérification

### 5.1 Tester l'application

1. Ouvrez [http://localhost:3000](http://localhost:3000)
2. Entrez un mot-clé (ex: "boulangerie Paris")
3. Cliquez sur "Rechercher Google"
4. Vérifiez que des résultats s'affichent

### 5.2 Vérifier les APIs

Si vous obtenez des erreurs, vérifiez :

- ✅ Les clés API sont correctes dans `.env.local`
- ✅ Vous avez redémarré le serveur après avoir modifié `.env.local`
- ✅ Les APIs sont activées dans leurs consoles respectives
- ✅ Vous n'avez pas dépassé les quotas gratuits

## 🆘 Résolution de Problèmes

### Problème : "API key not configured"

**Solution :**
1. Vérifiez que `.env.local` existe à la racine du projet
2. Vérifiez qu'il n'y a pas de fautes de frappe dans les noms de variables
3. Redémarrez le serveur (`Ctrl+C` puis `npm run dev`)

### Problème : "Module not found"

**Solution :**
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules
npm install
```

### Problème : Aucun résultat trouvé

**Solution :**
1. Vérifiez vos quotas API dans les consoles
2. Essayez avec des mots-clés plus génériques
3. Vérifiez les logs dans la console du navigateur (F12)

### Problème : Port 3000 déjà utilisé

**Solution :**
```bash
# Lancez sur un autre port
PORT=3001 npm run dev
```

## 📱 Prochaines Étapes

Une fois l'installation réussie :

1. Lisez le [README.md](README.md) pour comprendre l'utilisation
2. Testez avec différents mots-clés
3. Explorez les différentes sources (Google, Facebook)
4. Exportez vos premiers leads en CSV

## 🎉 Félicitations !

Vous avez installé Lead Finder avec succès. Vous pouvez maintenant commencer à générer des leads pour vos campagnes B2B !

---

**Besoin d'aide ?** Ouvrez une issue sur GitHub ou consultez la documentation des APIs.

