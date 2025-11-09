# 👨‍💻 Guide Développeur - Lead Finder

Guide technique pour les développeurs souhaitant comprendre, modifier ou étendre Lead Finder.

## 🏗️ Architecture Technique

### Stack Technologique

- **Framework** : Next.js 14 (Pages Router)
- **Language** : TypeScript 5.3
- **UI** : React 18.2
- **HTTP Client** : Axios 1.6
- **Styling** : CSS Modules
- **Linting** : ESLint (config Next.js)

### Choix Architecturaux

#### Pourquoi Pages Router ?
- Plus simple pour une application mono-page
- Routes API straightforward
- Pas de Server Components nécessaires
- Migration future vers App Router possible

#### Pourquoi TypeScript ?
- Typage fort pour éviter les erreurs
- Meilleure DX avec autocomplete
- Documentation inline avec les interfaces
- Refactoring plus sûr

#### Pourquoi Axios ?
- Intercepteurs pour erreurs globales
- Support natif des types TypeScript
- Meilleure gestion des timeouts
- Interface plus simple que fetch

## 🔍 Flux de Données

### 1. Recherche Google

```
User Input "plombier Paris"
        ↓
pages/index.tsx → searchGoogle()
        ↓
POST /api/google-search
        ↓
Google Places Text Search API
        ↓
[{place_id, name, ...}, ...]
        ↓
Pour chaque place:
  Google Places Details API
        ↓
Filtrer: website === undefined
        ↓
Retourner: Lead[]
        ↓
Mise à jour state leads
        ↓
Affichage dans table
```

### 2. Enrichissement LinkedIn

```
Lead {name: "Restaurant X", address: "Paris"}
        ↓
extractCity() → "Paris"
        ↓
POST /api/linkedin-find {name, city}
        ↓
Construire query: site:linkedin.com/company "Restaurant X" Paris
        ↓
Bing Web Search API
        ↓
Filtrer résultats linkedin.com/company/
        ↓
Retourner première URL ou ""
        ↓
Mise à jour lead.linkedin
```

### 3. Export CSV

```
leads: Lead[]
        ↓
POST /api/export-csv {leads}
        ↓
Construire CSV:
  - Headers: Nom,Adresse,...
  - Rows: escapé et formaté
  - UTF-8 BOM
        ↓
Response: Blob (text/csv)
        ↓
Créer URL Object
        ↓
Déclencher téléchargement <a>
        ↓
Cleanup URL Object
```

## 🧩 Composants Clés

### Frontend Components

#### `pages/index.tsx`

**État Principal**
```typescript
const [query, setQuery] = useState<string>('');
const [leads, setLeads] = useState<Lead[]>([]);
const [loading, setLoading] = useState<boolean>(false);
const [enrichLinkedIn, setEnrichLinkedIn] = useState<boolean>(false);
const [error, setError] = useState<string>('');
```

**Fonctions Principales**

`searchGoogle()` - Lance recherche Google
- Valide input
- Active loading
- POST à /api/google-search
- Gère enrichissement LinkedIn si activé
- Met à jour leads
- Gère erreurs

`enrichLeadsWithLinkedIn()` - Enrichit leads
- Itère sur tous les leads
- Extrait ville de l'adresse
- Appelle /api/linkedin-find pour chaque
- Ajoute délai entre requêtes (rate limiting)

`exportToCSV()` - Exporte en CSV
- POST à /api/export-csv avec responseType: 'blob'
- Crée Blob et URL Object
- Déclenche téléchargement
- Cleanup

**Performance**

- Pas de re-renders inutiles (state minimal)
- Chargement asynchrone des APIs
- Gestion d'erreurs par API (une erreur ne bloque pas les autres)

### Backend API Routes

Toutes suivent la même structure :

```typescript
import type { NextApiRequest, NextApiResponse } from 'next';

interface ResponseData {
  leads?: Lead[];
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  // 1. Vérifier méthode
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 2. Extraire et valider paramètres
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query required' });
  }

  // 3. Vérifier clé API
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    // 4. Appeler API externe
    const response = await axios.get(API_URL, {
      params: { q: query, key: apiKey }
    });

    // 5. Transformer données
    const leads = transformData(response.data);

    // 6. Filtrer
    const filtered = leads.filter(lead => !lead.website);

    // 7. Retourner
    return res.status(200).json({ leads: filtered });
  } catch (error) {
    // 8. Gérer erreurs
    console.error('Error:', error);
    return res.status(500).json({ error: 'Failed to fetch' });
  }
}
```

## 🔧 Développement

### Setup Environnement

```bash
# 1. Installer dépendances
npm install

# 2. Créer .env.local
cp env.example.txt .env.local

# 3. Éditer .env.local avec vos clés
nano .env.local

# 4. Vérifier config
npm run check-config

# 5. Lancer dev server
npm run dev
```

### Debug

#### Logs Backend

Les APIs loguent dans la console du serveur Next.js :

```typescript
console.log('Searching for:', query);
console.error('API Error:', error.message);
```

Consultez le terminal où tourne `npm run dev`

#### Logs Frontend

Logs dans la console du navigateur (F12) :

```typescript
console.log('Leads found:', leads.length);
console.error('Search failed:', error);
```

#### Debug avec VS Code

`launch.json` :
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    }
  ]
}
```

### Testing

#### Test Manuel

1. Lancer l'app : `npm run dev`
2. Ouvrir http://localhost:3000
3. Tester chaque fonctionnalité :
   - Recherche Google ✓
   - Recherche Facebook ✓
   - Enrichissement LinkedIn ✓
   - Export CSV ✓
   - Gestion erreurs ✓

#### Test APIs avec cURL

```bash
# Google Search
curl -X POST http://localhost:3000/api/google-search \
  -H "Content-Type: application/json" \
  -d '{"query":"boulangerie Paris"}'

# Facebook Search
curl -X POST http://localhost:3000/api/facebook-search \
  -H "Content-Type: application/json" \
  -d '{"query":"restaurant Lyon"}'

# LinkedIn Find
curl -X POST http://localhost:3000/api/linkedin-find \
  -H "Content-Type: application/json" \
  -d '{"name":"Entreprise Test","city":"Paris"}'
```

### Linting & Formatting

```bash
# Linter
npm run lint

# Fix auto
npm run lint -- --fix

# Formatter (si Prettier installé)
npx prettier --write .
```

## 🚀 Ajouter une Nouvelle Source

### Exemple : Ajouter Yelp API

#### 1. Créer la route API

`pages/api/yelp-search.ts` :

```typescript
import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import type { Lead } from '../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ leads: Lead[] } | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query required' });
  }

  const apiKey = process.env.YELP_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Yelp API key not configured' });
  }

  try {
    const response = await axios.get('https://api.yelp.com/v3/businesses/search', {
      params: { term: query, limit: 50 },
      headers: { Authorization: `Bearer ${apiKey}` }
    });

    const businesses = response.data.businesses || [];
    const leads: Lead[] = businesses
      .filter((b: any) => !b.url)
      .map((b: any) => ({
        name: b.name,
        address: b.location?.address1 || 'N/A',
        phone: b.phone || 'N/A',
        website: '',
        linkedin: '',
        source: 'Yelp',
      }));

    return res.status(200).json({ leads });
  } catch (error: any) {
    console.error('Yelp API error:', error.message);
    return res.status(500).json({ error: 'Failed to fetch from Yelp' });
  }
}
```

#### 2. Ajouter dans le frontend

Dans `pages/index.tsx` :

```typescript
const searchYelp = async () => {
  if (!query.trim()) {
    setError('Veuillez entrer un mot-clé');
    return;
  }

  setLoading(true);
  setError('');

  try {
    const response = await axios.post('/api/yelp-search', { query });
    const newLeads = response.data.leads;

    if (enrichLinkedIn && newLeads.length > 0) {
      await enrichLeadsWithLinkedIn(newLeads);
    } else {
      setLeads([...leads, ...newLeads]);
    }
  } catch (err: any) {
    setError(err.response?.data?.error || 'Erreur Yelp');
  } finally {
    setLoading(false);
  }
};
```

Et ajouter le bouton :

```tsx
<button
  className={`${styles.button} ${styles.buttonSecondary}`}
  onClick={searchYelp}
  disabled={loading}
>
  ⭐ Rechercher Yelp
</button>
```

#### 3. Ajouter la clé dans env

`env.example.txt` :

```
YELP_API_KEY=your_yelp_api_key_here
```

#### 4. Documenter

Ajouter dans `API_EXAMPLES.md` et `README.md`

## 📦 Build & Deploy

### Build Local

```bash
npm run build
```

Génère le dossier `.next/` avec :
- Pages statiques pré-rendues
- APIs serverless
- Assets optimisés

### Test Production Local

```bash
npm start
```

Lance le serveur production sur port 3000

### Deploy Vercel (Recommandé)

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Configurer variables d'environnement
# Dans le dashboard Vercel → Settings → Environment Variables
```

### Deploy autres plateformes

- **Netlify** : Supporte Next.js via plugin
- **Railway** : Deploy automatique depuis GitHub
- **DigitalOcean App Platform** : Node.js support
- **AWS Amplify** : Support Next.js SSR

## 🔐 Sécurité

### Best Practices

1. **Clés API** : Toujours dans .env.local, jamais dans le code
2. **Validation** : Valider tous les inputs utilisateur
3. **Rate Limiting** : Implémenter pour éviter abus
4. **CORS** : Configurer si besoin d'appels externes
5. **Sanitization** : Échapper données avant export CSV

### Exemple Rate Limiting

```typescript
// utils/rateLimit.ts
import { NextApiRequest, NextApiResponse } from 'next';

const rateLimit = new Map<string, number[]>();

export function checkRateLimit(
  req: NextApiRequest,
  res: NextApiResponse,
  maxRequests: number = 10,
  windowMs: number = 60000
): boolean {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  
  if (!rateLimit.has(ip)) {
    rateLimit.set(ip, [now]);
    return true;
  }
  
  const timestamps = rateLimit.get(ip)!;
  const validTimestamps = timestamps.filter(t => now - t < windowMs);
  
  if (validTimestamps.length >= maxRequests) {
    res.status(429).json({ error: 'Too many requests' });
    return false;
  }
  
  validTimestamps.push(now);
  rateLimit.set(ip, validTimestamps);
  return true;
}
```

Usage :
```typescript
export default async function handler(req, res) {
  if (!checkRateLimit(req, res, 10, 60000)) return;
  
  // ... reste du code
}
```

## 📊 Performance

### Optimisations

1. **Lazy Loading** : Charger leads progressivement
2. **Pagination** : Limiter résultats affichés
3. **Caching** : Cache les résultats API
4. **Debouncing** : Sur input de recherche
5. **Memoization** : React.memo pour composants

### Monitoring

Ajouter Vercel Analytics ou Google Analytics pour suivre :
- Temps de réponse APIs
- Nombre de recherches
- Taux d'erreur
- Sources les plus utilisées

## 🧪 Tests (À Implémenter)

### Jest + React Testing Library

```bash
npm install -D jest @testing-library/react @testing-library/jest-dom
```

Exemple test :
```typescript
// __tests__/index.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../pages/index';

test('renders search input', () => {
  render(<Home />);
  const input = screen.getByPlaceholderText(/plombier Paris/i);
  expect(input).toBeInTheDocument();
});

test('shows error on empty search', async () => {
  render(<Home />);
  const button = screen.getByText(/Rechercher Google/i);
  fireEvent.click(button);
  const error = await screen.findByText(/entrer un mot-clé/i);
  expect(error).toBeInTheDocument();
});
```

## 📚 Ressources

### Documentation APIs
- [Google Places API](https://developers.google.com/maps/documentation/places/web-service)
- [Facebook Graph API](https://developers.facebook.com/docs/graph-api)
- [Bing Web Search](https://docs.microsoft.com/en-us/bing/search-apis/)

### Frameworks & Libs
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Axios Docs](https://axios-http.com/docs/intro)

### Tutoriels
- [Next.js Tutorial](https://nextjs.org/learn)
- [TypeScript for React](https://react-typescript-cheatsheet.netlify.app/)

---

**Happy Coding! 🚀**

Pour toute question technique, ouvrez une issue ou consultez [CONTRIBUTING.md](CONTRIBUTING.md)

