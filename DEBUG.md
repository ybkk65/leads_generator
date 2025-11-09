# 🐛 Guide de Débogage - Niyya leadsGenerator

## ❓ Problème : "Rien ne s'affiche quand je recherche"

### 📋 Checklist de Diagnostic

#### 1️⃣ Vérifier la Console du Navigateur

Ouvrez la console du navigateur (F12 ou Cmd+Option+I sur Mac) et regardez s'il y a des erreurs.

**Onglet Console** - Recherchez :
- ❌ Erreurs rouges
- ⚠️ Avertissements jaunes
- 📝 Messages de log

**Onglet Network** - Vérifiez :
- La requête vers `/api/google-search` est-elle envoyée ?
- Quel est le code de réponse ? (200 = OK, 500 = Erreur serveur)
- Cliquez sur la requête pour voir la réponse

#### 2️⃣ Vérifier la Console du Serveur

Dans le terminal où vous avez lancé `npm run dev`, regardez les logs :

```bash
# Vous devriez voir :
Google Places API - Status: OK
15 places trouvées pour "plombier Paris"
Résumé: 15 vérifiées, 3 sans site web, 12 avec site web
```

**Messages d'erreur possibles** :
- `REQUEST_DENIED` → Clé API invalide
- `ZERO_RESULTS` → Aucun résultat pour ce mot-clé
- `Error fetching Google Places data` → Problème de connexion

#### 3️⃣ Vérifier la Clé API

```bash
# Dans le dossier lead-finder
cat .env.local
```

✅ **Doit contenir** :
```
GOOGLE_PLACES_API_KEY=AIzaSy...votre_clé_ici
```

❌ **Erreurs fréquentes** :
- Fichier `.env.local` n'existe pas
- Clé commence par `your_google_places` (pas configurée)
- Espaces avant ou après la clé
- Fichier mal nommé (`.env` au lieu de `.env.local`)

#### 4️⃣ Tester la Clé API Directement

Testez votre clé API dans le navigateur :

```
https://maps.googleapis.com/maps/api/place/textsearch/json?query=plombier+Paris&key=VOTRE_CLÉ_ICI
```

✅ **Réponse OK** :
```json
{
  "status": "OK",
  "results": [...]
}
```

❌ **Clé invalide** :
```json
{
  "status": "REQUEST_DENIED",
  "error_message": "..."
}
```

#### 5️⃣ Vérifier que l'API Places est Activée

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Sélectionnez votre projet
3. Menu → **APIs & Services** → **Library**
4. Recherchez "**Places API**"
5. Vérifiez qu'elle est **ACTIVÉE** (bouton vert)

Si pas activée :
- Cliquez sur "**Enable**" (Activer)
- Attendez 2-3 minutes
- Réessayez

---

## 🔍 Scénarios Courants

### Scénario 1 : "Aucune entreprise sans site web trouvée"

**Message affiché** :
> ✅ Recherche terminée, mais aucune entreprise sans site web trouvée pour ce mot-clé. Toutes les entreprises ont déjà un site web !

**Explication** :
- La recherche fonctionne
- Mais toutes les entreprises trouvées ont déjà un site web
- Donc rien n'est affiché (c'est normal !)

**Solution** :
Essayez d'autres mots-clés plus spécifiques :
- ✅ "plombier petit village" au lieu de "plombier Paris"
- ✅ "restaurant quartier" + nom de quartier
- ✅ "coiffeur + code postal"

### Scénario 2 : "Clé API invalide"

**Message affiché** :
> Clé API Google Places invalide ou non configurée. Vérifiez votre .env.local

**Solution** :
1. Vérifiez `.env.local`
2. Copiez votre clé depuis Google Cloud Console
3. Collez-la dans `.env.local` :
   ```
   GOOGLE_PLACES_API_KEY=AIzaSy...
   ```
4. **Redémarrez le serveur** : Ctrl+C puis `npm run dev`

### Scénario 3 : "Erreur 500"

**Message dans la console** :
```
POST /api/google-search 500
```

**Causes possibles** :
1. Clé API manquante
2. API Places pas activée
3. Quota dépassé
4. Problème de connexion

**Solution** :
1. Vérifiez les logs du serveur (terminal)
2. Regardez le message d'erreur exact
3. Vérifiez vos quotas dans Google Cloud Console

### Scénario 4 : Rien ne se passe du tout

**Symptômes** :
- Pas de chargement
- Pas de message d'erreur
- Rien dans la console

**Solution** :
1. Vérifiez que vous avez cliqué sur "Rechercher"
2. Vérifiez que le champ n'est pas vide
3. Rafraîchissez la page (F5)
4. Redémarrez le serveur

---

## 🛠️ Commandes de Diagnostic

### Vérifier la Configuration

```bash
# Lister les variables d'environnement
cat .env.local

# Vérifier que le fichier existe
ls -la .env.local
```

### Tester l'API Manuellement

```bash
# Avec curl
curl -X POST http://localhost:3000/api/google-search \
  -H "Content-Type: application/json" \
  -d '{"query":"plombier Paris"}'
```

### Logs en Temps Réel

```bash
# Terminal où tourne npm run dev
# Les logs s'affichent automatiquement
```

---

## ✅ Solutions Rapides

### Solution 1 : Tout Réinitialiser

```bash
# Arrêter le serveur (Ctrl+C)

# Vérifier .env.local
cat .env.local

# Réinstaller (si besoin)
rm -rf node_modules
npm install

# Relancer
npm run dev
```

### Solution 2 : Tester avec une Clé de Test

Si vous n'avez pas encore de clé :

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet
3. Activez "Places API"
4. Créez une clé API
5. Ajoutez dans `.env.local`
6. **Redémarrez le serveur**

### Solution 3 : Vérifier que le Serveur Tourne

```bash
# Le serveur doit afficher :
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

Si pas de message → Le serveur n'a pas démarré correctement.

---

## 📞 Aide Supplémentaire

### Informations à Fournir pour un Diagnostic

Si le problème persiste, notez :

1. **Message d'erreur exact** (capture d'écran)
2. **Logs du serveur** (terminal)
3. **Console navigateur** (onglet Console + Network)
4. **Mot-clé testé**
5. **Système d'exploitation**

### Logs Utiles

```bash
# Dans le navigateur (Console) :
# Copiez tout le texte en rouge

# Dans le terminal (Serveur) :
# Copiez les lignes avec "Error" ou "Google Places API"
```

---

## 🎯 Test Complet

Pour vérifier que tout fonctionne :

1. ✅ Serveur lancé : `npm run dev`
2. ✅ Page ouverte : http://localhost:3000
3. ✅ `.env.local` configuré avec clé valide
4. ✅ Console navigateur ouverte (F12)
5. ✅ Recherche avec : "boulangerie Paris"
6. ✅ Observer les logs dans le terminal

**Résultat attendu** :
- Logs dans le terminal : "X places trouvées"
- Soit : Tableau avec résultats
- Soit : Message "aucune entreprise sans site web trouvée"

---

**Si rien de tout ça ne fonctionne, contactez le support avec les informations ci-dessus !** 🚀

