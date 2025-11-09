# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à Lead Finder ! Ce document vous guide dans le processus de contribution.

## 🎯 Comment Contribuer

### Signaler un Bug 🐛

Si vous trouvez un bug :

1. Vérifiez qu'il n'a pas déjà été signalé dans les [Issues](https://github.com/yourusername/lead-finder/issues)
2. Ouvrez une nouvelle issue avec le tag `bug`
3. Incluez :
   - Description claire du problème
   - Étapes pour reproduire
   - Comportement attendu vs actuel
   - Captures d'écran si pertinent
   - Version de Node.js et navigateur

### Proposer une Fonctionnalité ✨

Pour proposer une nouvelle fonctionnalité :

1. Ouvrez une issue avec le tag `enhancement`
2. Décrivez clairement :
   - Le problème que cela résout
   - Comment vous imaginez la solution
   - Des exemples d'utilisation
3. Attendez les retours avant de commencer à coder

### Soumettre une Pull Request 🚀

1. **Fork** le projet
2. **Créez** une branche pour votre fonctionnalité :
   ```bash
   git checkout -b feature/ma-super-fonctionnalite
   ```
3. **Codez** en suivant les conventions du projet
4. **Testez** vos modifications
5. **Committez** avec des messages clairs :
   ```bash
   git commit -m "feat: ajoute la recherche par code postal"
   ```
6. **Push** vers votre fork :
   ```bash
   git push origin feature/ma-super-fonctionnalite
   ```
7. **Ouvrez** une Pull Request vers `main`

## 📝 Conventions de Code

### Style TypeScript/React

- Utilisez TypeScript pour tous les nouveaux fichiers
- Suivez les règles ESLint configurées
- Utilisez des noms de variables descriptifs
- Commentez les fonctions complexes
- Préférez les composants fonctionnels avec hooks

### Exemple de Code

```typescript
// ✅ Bon
interface Lead {
  name: string;
  address: string;
  phone: string;
}

export async function fetchLeads(query: string): Promise<Lead[]> {
  // Validation
  if (!query.trim()) {
    throw new Error('Query cannot be empty');
  }
  
  // Logique...
  return leads;
}

// ❌ Mauvais
function f(q) {
  let l = [];
  // pas de typage, noms courts, pas de validation
  return l;
}
```

### Commits

Utilisez les [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` nouvelle fonctionnalité
- `fix:` correction de bug
- `docs:` modification de documentation
- `style:` formatage, points-virgules, etc.
- `refactor:` refactorisation du code
- `test:` ajout/modification de tests
- `chore:` maintenance, dépendances, etc.

Exemples :
```bash
feat: ajoute la recherche via Instagram API
fix: corrige l'export CSV avec caractères spéciaux
docs: met à jour le README avec nouvelles APIs
style: formate les fichiers avec Prettier
refactor: simplifie la logique de filtrage des leads
test: ajoute tests pour l'API Google Search
chore: met à jour les dépendances
```

## 🧪 Tests

Avant de soumettre votre PR :

1. Vérifiez qu'il n'y a pas d'erreurs de linting :
   ```bash
   npm run lint
   ```

2. Testez manuellement toutes les fonctionnalités affectées

3. Assurez-vous que l'application se build correctement :
   ```bash
   npm run build
   ```

## 📁 Structure du Projet

```
lead-finder/
├── pages/              # Pages et routes Next.js
│   ├── api/           # API routes
│   └── index.tsx      # Page d'accueil
├── styles/            # Fichiers CSS
├── types/             # Types TypeScript
├── utils/             # Fonctions utilitaires
├── scripts/           # Scripts utilitaires
└── public/            # Assets statiques
```

## 🎨 Design

- Gardez le design moderne et épuré
- Utilisez les dégradés existants pour la cohérence
- Assurez la compatibilité mobile (responsive)
- Testez sur différents navigateurs
- Privilégiez l'accessibilité (a11y)

## 🔒 Sécurité

- Ne committez **jamais** de clés API
- Utilisez toujours `.env.local` pour les secrets
- Validez toutes les entrées utilisateur
- Gérez les erreurs proprement
- Suivez les bonnes pratiques OWASP

## 📚 Documentation

Toute nouvelle fonctionnalité doit inclure :

- Commentaires dans le code
- Mise à jour du README si nécessaire
- Exemples d'utilisation
- Documentation des nouvelles routes API

## 🌍 Internationalisation

Si vous ajoutez du texte visible par l'utilisateur :

- Utilisez des messages clairs en français
- Préparez pour une future i18n (évitez le texte hardcodé dans la logique)
- Soyez cohérent avec le ton existant

## ✅ Checklist PR

Avant de soumettre, vérifiez que :

- [ ] Le code compile sans erreur
- [ ] Le linting passe (`npm run lint`)
- [ ] Les fonctionnalités existantes fonctionnent toujours
- [ ] Le code est commenté si nécessaire
- [ ] La documentation est à jour
- [ ] Les commits suivent la convention
- [ ] La PR a une description claire
- [ ] Aucune clé API n'est exposée

## 🎓 Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks](https://react.dev/reference/react)
- [Google Places API](https://developers.google.com/maps/documentation/places/web-service)
- [Facebook Graph API](https://developers.facebook.com/docs/graph-api)

## 💬 Questions ?

N'hésitez pas à :

- Ouvrir une issue pour discuter
- Commenter une PR existante
- Demander des clarifications

## 🙏 Merci !

Chaque contribution, petite ou grande, est appréciée. Merci de rendre Lead Finder meilleur !

---

**Code of Conduct** : Soyez respectueux, inclusif et professionnel dans toutes vos interactions.

