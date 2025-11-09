# ⚡ Guide de Démarrage Rapide - Niyya leadsGenerator

Lancez Niyya en 5 minutes chrono !

## 1️⃣ Installation (2 min)

```bash
cd lead-finder
npm install
```

## 2️⃣ Configuration (2 min)

Créez un fichier `.env.local` :

```env
GOOGLE_PLACES_API_KEY=votre_clé_google
```

### Où obtenir la clé Google Places ?

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet
3. Activez "Places API"
4. Créez une clé API
5. Copiez-la dans `.env.local`

✅ **Gratuit** : $200 de crédit mensuel

## 3️⃣ Lancement (30 sec)

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) 🚀

## 4️⃣ Premier Test (30 sec)

1. Entrez : **"boulangerie Paris"**
2. Cliquez : **"🔍 Rechercher"**
3. Attendez les résultats...
4. Cliquez : **"📥 Exporter CSV"**

## 🎉 C'est tout !

Vous venez de générer vos premiers leads sans site web.

## 🔥 Astuces Pro

### Meilleurs Mots-Clés
```
✅ "plombier Lyon"
✅ "coiffeur Marseille"
✅ "restaurant Nice"
✅ "garage automobile Toulouse"

❌ "entreprise" (trop vague)
❌ "Paris" (trop général)
```

## 🐛 Problèmes Courants

### Erreur : "API key not configured"
```bash
# Vérifiez que .env.local existe
cat .env.local

# Redémarrez le serveur
# Ctrl+C puis
npm run dev
```

### Aucun résultat trouvé
- Essayez un mot-clé plus spécifique
- Vérifiez vos quotas API dans Google Cloud Console
- Testez avec "boulangerie Paris" (toujours des résultats)

### Port 3000 déjà utilisé
```bash
PORT=3001 npm run dev
```

## 📚 Pour Aller Plus Loin

- 📖 Guide complet : [README.md](README.md)

---

**Bon lead finding ! 🎯**
