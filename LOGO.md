# 🎨 Ajouter Votre Logo

## 📍 Emplacement

Placez votre logo dans le dossier `public/` avec le nom `logo.png`

```
lead-finder/
└── public/
    └── logo.png    ← Votre logo ici
```

## ✅ Format Recommandé

### Image
- **Format** : PNG (avec transparence)
- **Taille** : 200x200 px minimum
- **Poids** : < 50 KB (optimisé)
- **Fond** : Transparent

### Couleurs
Pour matcher avec le design :
- **Vert principal** : `#cdff00`
- **Fond transparent** ou noir

## 📦 Comment Ajouter

### Option 1 : Via Terminal

```bash
# Depuis le dossier leadsGenerator
cp /chemin/vers/votre/logo.png lead-finder/public/logo.png
```

### Option 2 : Via Finder (Mac)

1. Ouvrez le Finder
2. Naviguez vers `leadsGenerator/lead-finder/public/`
3. Glissez-déposez votre `logo.png`

### Option 3 : Manuellement

1. Copiez votre logo
2. Collez-le dans `lead-finder/public/`
3. Renommez-le en `logo.png`

## 🔄 Si Vous N'avez Pas de Logo

L'application utilisera le logo par défaut (le "N" vert).

Pour créer un logo temporaire :

### Avec Figma/Canva
1. Créez un carré 200x200 px
2. Fond transparent
3. Ajoutez votre lettre/icône en `#cdff00`
4. Exportez en PNG

### Avec un générateur
- [LogoMakr](https://logomakr.com/)
- [Canva Logo Maker](https://www.canva.com/create/logos/)

## 🎨 Optimisation

### Réduire la Taille

Si votre logo est trop lourd :

```bash
# Avec ImageMagick
convert logo.png -resize 200x200 -quality 85 logo.png

# Ou utilisez tinypng.com
```

### Format Alternatif

Vous pouvez aussi utiliser SVG :

1. Renommez en `logo.svg`
2. Modifiez `pages/index.tsx` :

```tsx
<img src="/logo.svg" alt="Niyya Logo" className={styles.logo} />
```

## 🔍 Vérification

Après avoir ajouté votre logo :

1. Redémarrez le serveur :
```bash
# Ctrl+C puis
npm run dev
```

2. Ouvrez [http://localhost:3000](http://localhost:3000)

3. Votre logo devrait apparaître en haut de la page

## 📐 Ajuster la Taille

Si le logo est trop grand/petit, modifiez dans `styles/Home.module.css` :

```css
.logo {
  width: 80px;      /* Changez cette valeur */
  height: auto;
  transition: transform 0.3s ease;
}
```

**Tailles suggérées** :
- Petit : `60px`
- Moyen : `80px` (par défaut)
- Grand : `120px`

## 🎯 Résultat Final

Votre logo apparaîtra :
- ✅ En haut de la page (centré)
- ✅ Dans l'onglet du navigateur (favicon)
- ✅ Avec un effet hover (zoom léger)

## 🐛 Problèmes Courants

### Le logo ne s'affiche pas

**Solution 1** : Vérifiez le nom du fichier
```bash
ls public/
# Doit afficher : logo.png
```

**Solution 2** : Vérifiez le format
- Le fichier doit être `.png`, `.jpg` ou `.svg`
- Pas de majuscules dans le nom

**Solution 3** : Videz le cache
```bash
# Arrêtez le serveur (Ctrl+C)
rm -rf .next
npm run dev
```

### Le logo est déformé

Utilisez un logo carré (même largeur et hauteur)

### Le logo a un fond blanc

Utilisez un PNG avec transparence ou changez le fond en noir

## 💡 Conseil Pro

Pour un design cohérent avec Niyya :
- Utilisez le vert `#cdff00` dans votre logo
- Fond transparent ou noir
- Style moderne et épuré
- Formes simples et reconnaissables

---

**Besoin d'aide ?** Consultez [README.md](README.md) ou [DEBUG.md](DEBUG.md)

