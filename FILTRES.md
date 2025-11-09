# 🎯 Guide des Filtres - Niyya leadsGenerator

## ✨ Nouveaux Filtres Disponibles

Votre application dispose maintenant de filtres puissants pour affiner vos recherches !

---

## 📋 Les 4 Filtres

### 1️⃣ Catégorie d'entreprise (Obligatoire)

**Qu'est-ce que c'est ?**
Le type d'entreprise que vous recherchez.

**Exemples** :
- `plombier`
- `restaurant`
- `coiffeur`
- `boulangerie`
- `garage automobile`
- `électricien`
- `pressing`
- `fleuriste`

**Astuces** :
- ✅ Soyez spécifique : "restaurant italien" au lieu de "restaurant"
- ✅ Utilisez le singulier : "plombier" et non "plombiers"
- ❌ Évitez les termes trop vagues : "entreprise", "commerce"

---

### 2️⃣ Ville ou adresse (Obligatoire)

**Qu'est-ce que c'est ?**
La zone géographique où chercher.

**Exemples** :
- `Paris`
- `Lyon 3ème`
- `Marseille`
- `75001` (code postal)
- `Bordeaux centre`
- `Rue de Rivoli, Paris`

**Astuces** :
- ✅ Plus c'est précis, mieux c'est
- ✅ Utilisez les arrondissements : "Paris 15ème"
- ✅ Utilisez les quartiers : "Montmartre, Paris"
- ✅ Les codes postaux fonctionnent bien

---

### 3️⃣ Rayon de recherche

**Qu'est-ce que c'est ?**
La distance autour de la zone choisie.

**Options disponibles** :
- `1 km` - Très local (un quartier)
- `2 km` - Local (quelques quartiers)
- `5 km` - Par défaut (une bonne zone)
- `10 km` - Large (plusieurs quartiers/villes)
- `20 km` - Très large (agglomération)
- `50 km` - Régional

**Comment choisir ?** :

| Zone | Rayon recommandé |
|------|------------------|
| Centre-ville Paris | 1-2 km |
| Paris (tout) | 10-20 km |
| Ville moyenne | 5-10 km |
| Zone rurale | 20-50 km |

**Astuces** :
- 🏙️ Grandes villes → Rayon court (1-5 km)
- 🌳 Zones rurales → Rayon long (20-50 km)
- 🎯 Commencez petit, élargissez si pas assez de résultats

---

### 4️⃣ Avec ou sans site web

**Qu'est-ce que c'est ?**
Filtre pour cibler les entreprises selon leur présence web.

**Options** :
- ☑️ **Coché** (par défaut) : Seulement les entreprises **SANS** site web
- ☐ **Décoché** : Seulement les entreprises **AVEC** site web

**Cas d'usage** :

**✅ Coché (sans site web)** :
- Trouver des prospects pour vendre des sites web
- Identifier les entreprises avec peu de visibilité digitale
- Cibler les commerces traditionnels

**✅ Décoché (avec site web)** :
- Analyser la concurrence
- Trouver des entreprises déjà digitalisées
- Benchmarking du marché

---

## 🚫 Filtrage Automatique

### Entreprises Fermées

L'application **exclut automatiquement** :
- ❌ Entreprises fermées **définitivement**
- ❌ Entreprises fermées **temporairement**

Vous ne verrez que les entreprises **actuellement en activité** ! ✅

---

## 📊 Statistiques Affichées

Après chaque recherche, vous verrez dans la console du serveur :

```
📊 Résumé: 25 entreprises, 8 sans site, 15 avec site, 2 fermées
✅ 8 leads retenus
```

**Signification** :
- **25 entreprises** : Total trouvées dans la zone
- **8 sans site** : N'ont pas de site web
- **15 avec site** : Ont un site web
- **2 fermées** : Fermées (exclues automatiquement)
- **8 leads retenus** : Résultats finaux selon vos filtres

---

## 💡 Exemples Concrets

### Exemple 1 : Plombiers à Paris sans site web

**Configuration** :
- Catégorie : `plombier`
- Ville : `Paris`
- Rayon : `5 km`
- Sans site web : ☑️ Coché

**Résultat** :
Liste des plombiers dans un rayon de 5 km autour de Paris qui n'ont pas de site web.

---

### Exemple 2 : Restaurants Lyon avec site web

**Configuration** :
- Catégorie : `restaurant`
- Ville : `Lyon 2ème`
- Rayon : `2 km`
- Sans site web : ☐ **Décoché**

**Résultat** :
Liste des restaurants dans le 2ème arrondissement de Lyon qui ont déjà un site web.

---

### Exemple 3 : Coiffeurs en zone rurale

**Configuration** :
- Catégorie : `coiffeur`
- Ville : `Beauvais`
- Rayon : `20 km`
- Sans site web : ☑️ Coché

**Résultat** :
Tous les coiffeurs dans 20 km autour de Beauvais sans site web.

---

### Exemple 4 : Boulangeries spécifiques

**Configuration** :
- Catégorie : `boulangerie artisanale`
- Ville : `Bordeaux centre`
- Rayon : `3 km`
- Sans site web : ☑️ Coché

**Résultat** :
Boulangeries artisanales du centre de Bordeaux sans site web.

---

## 🎯 Stratégies de Recherche

### Stratégie 1 : Balayage Local

Pour couvrir une zone complète :

1. **Recherche 1** :
   - Catégorie : `plombier`
   - Ville : `Paris 15ème`
   - Rayon : `2 km`

2. **Recherche 2** :
   - Catégorie : `plombier`
   - Ville : `Paris 16ème`
   - Rayon : `2 km`

3. Etc...

### Stratégie 2 : Entonnoir

Du large au précis :

1. **Recherche large** :
   - Ville : `Lyon`
   - Rayon : `10 km`
   - → Voir combien de résultats

2. **Affiner** :
   - Ville : `Lyon 3ème`
   - Rayon : `2 km`
   - → Plus précis

### Stratégie 3 : Multi-catégories

Chercher plusieurs types d'entreprises :

1. Catégorie : `plombier`
2. Catégorie : `électricien`
3. Catégorie : `chauffagiste`

Puis exporter tout en un seul CSV.

---

## ⚠️ Limites et Contraintes

### Nombre de résultats
- Google Places retourne **maximum ~20 résultats** par recherche
- Pour plus de résultats → Faites plusieurs recherches avec zones différentes

### Quotas API
- **Gratuit** : $200/mois (~28,500 requêtes Places API)
- Si vous dépassez → Facturation Google Cloud

### Précision géographique
- Le rayon est **approximatif**
- Google peut retourner des résultats légèrement hors zone

---

## 🐛 Résolution de Problèmes

### "Aucune entreprise trouvée"

**Causes possibles** :
1. Zone trop petite → Élargissez le rayon
2. Catégorie trop spécifique → Généralisez
3. Toutes ont un site web → Désactivez le filtre pour vérifier

**Solutions** :
- ✅ Passez de 5 km à 10 km
- ✅ "plombier" au lieu de "plombier chauffagiste"
- ✅ Désactivez temporairement le filtre "sans site web"

### "Toutes les entreprises ont un site web"

**Message** :
> ✅ Recherche terminée : 15 entreprises trouvées, mais aucune sans site web.

**Signification** :
- La recherche fonctionne
- Mais toutes les entreprises trouvées ont déjà un site web
- C'est normal pour certaines catégories/zones

**Solutions** :
- Essayez une autre ville
- Essayez une catégorie moins digitalisée
- Élargissez la zone de recherche

### Trop de résultats fermés

Si beaucoup d'entreprises sont marquées "fermées" :
- C'est normal, l'app les filtre automatiquement
- Vous ne les verrez pas dans les résultats
- Elles sont comptées dans les stats (terminal)

---

## 📈 Optimiser vos Résultats

### Catégories qui marchent bien (sans site web)

✅ **Excellent** :
- Artisans : plombier, électricien, maçon
- Services à domicile : jardinier, femme de ménage
- Commerces de quartier : épicerie, pressing

⚠️ **Moyen** :
- Restaurants (beaucoup ont des sites maintenant)
- Coiffeurs (dépend de la zone)

❌ **Difficile** :
- Grandes enseignes
- Franchises
- Commerces en centre-ville

### Zones qui marchent bien

✅ **Excellent** :
- Petites villes
- Zones rurales
- Banlieues

⚠️ **Moyen** :
- Villes moyennes
- Quartiers populaires

❌ **Difficile** :
- Centres-villes huppés
- Zones d'affaires
- Quartiers touristiques

---

## 🚀 Conseils Pro

1. **Commencez petit** : Rayon de 2-5 km d'abord
2. **Soyez spécifique** : "restaurant italien" > "restaurant"
3. **Multipliez les recherches** : Plusieurs petites zones > une grande
4. **Variez les catégories** : Ne vous limitez pas
5. **Utilisez les codes postaux** : Plus précis que les noms de ville
6. **Testez sans filtre** : Pour voir le potentiel total
7. **Consultez les stats** : Terminal serveur pour comprendre

---

## 📚 Ressources

- **README.md** - Documentation générale
- **DEBUG.md** - Résolution de problèmes
- **QUICKSTART.md** - Démarrage rapide

---

**Bonne chasse aux leads ! 🎯**

