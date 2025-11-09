# 🔌 Exemples d'Utilisation des APIs

Ce document fournit des exemples concrets pour tester chaque API de Lead Finder.

## 📋 Table des Matières

- [Google Places Search](#google-places-search)
- [Facebook Search](#facebook-search)
- [PagesJaunes Search](#pagesjaunes-search)
- [LinkedIn Finder](#linkedin-finder)
- [Export CSV](#export-csv)

---

## Google Places Search

### Endpoint
```
POST /api/google-search
```

### Request Body
```json
{
  "query": "plombier Paris"
}
```

### Exemple avec cURL
```bash
curl -X POST http://localhost:3000/api/google-search \
  -H "Content-Type: application/json" \
  -d '{"query":"boulangerie Lyon"}'
```

### Exemple avec Axios (Frontend)
```javascript
import axios from 'axios';

const searchGoogle = async () => {
  try {
    const response = await axios.post('/api/google-search', {
      query: 'restaurant Marseille'
    });
    
    console.log(response.data.leads);
    // [
    //   {
    //     name: "Restaurant Le Provençal",
    //     address: "123 rue Example, 13001 Marseille",
    //     phone: "04 91 XX XX XX",
    //     website: "",
    //     linkedin: "",
    //     source: "Google Places"
    //   },
    //   ...
    // ]
  } catch (error) {
    console.error(error.response.data.error);
  }
};
```

### Response Success
```json
{
  "leads": [
    {
      "name": "Boulangerie Dupont",
      "address": "15 rue de la Paix, 69001 Lyon",
      "phone": "04 78 XX XX XX",
      "website": "",
      "linkedin": "",
      "source": "Google Places"
    }
  ]
}
```

### Response Error
```json
{
  "error": "Google Places API key not configured"
}
```

---

## Facebook Search

### Endpoint
```
POST /api/facebook-search
```

### Request Body
```json
{
  "query": "coiffeur Nice"
}
```

### Exemple avec cURL
```bash
curl -X POST http://localhost:3000/api/facebook-search \
  -H "Content-Type: application/json" \
  -d '{"query":"salon de coiffure Nice"}'
```

### Exemple avec fetch (Frontend)
```javascript
const searchFacebook = async (query) => {
  const response = await fetch('/api/facebook-search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error);
  }
  
  return data.leads;
};

// Usage
searchFacebook('garage automobile Toulouse')
  .then(leads => console.log(leads))
  .catch(error => console.error(error));
```

### Response Success
```json
{
  "leads": [
    {
      "name": "Coiffure Élégance",
      "address": "28 avenue Jean Médecin 06000 Nice",
      "phone": "04 93 XX XX XX",
      "website": "",
      "linkedin": "",
      "source": "Facebook"
    }
  ]
}
```

---

## PagesJaunes Search

### Endpoint
```
POST /api/pj-search
```

### Request Body
```json
{
  "query": "électricien Bordeaux"
}
```

### Exemple avec Axios
```javascript
const searchPagesJaunes = async () => {
  try {
    const { data } = await axios.post('/api/pj-search', {
      query: 'plombier Bordeaux'
    });
    
    return data.leads;
  } catch (error) {
    // L'API retourne un tableau vide si non configurée
    return [];
  }
};
```

### Note
Si l'API PagesJaunes n'est pas configurée, elle retourne un tableau vide au lieu d'une erreur, permettant à l'application de continuer à fonctionner.

---

## LinkedIn Finder

### Endpoint
```
POST /api/linkedin-find
```

### Request Body
```json
{
  "name": "Boulangerie Dupont",
  "city": "Lyon"
}
```

### Exemple avec cURL
```bash
curl -X POST http://localhost:3000/api/linkedin-find \
  -H "Content-Type: application/json" \
  -d '{"name":"Restaurant Le Provençal","city":"Marseille"}'
```

### Exemple avec Axios
```javascript
const findLinkedIn = async (companyName, city) => {
  try {
    const response = await axios.post('/api/linkedin-find', {
      name: companyName,
      city: city || ''
    });
    
    return response.data.linkedinUrl;
  } catch (error) {
    console.error('LinkedIn not found:', error);
    return '';
  }
};

// Usage
const linkedinUrl = await findLinkedIn('Entreprise XYZ', 'Paris');
console.log(linkedinUrl); // "https://www.linkedin.com/company/entreprise-xyz"
```

### Response Success
```json
{
  "linkedinUrl": "https://www.linkedin.com/company/boulangerie-dupont"
}
```

### Response Not Found
```json
{
  "linkedinUrl": ""
}
```

---

## Export CSV

### Endpoint
```
POST /api/export-csv
```

### Request Body
```json
{
  "leads": [
    {
      "name": "Entreprise A",
      "address": "123 rue Example",
      "phone": "01 23 45 67 89",
      "website": "",
      "linkedin": "https://linkedin.com/company/entreprise-a",
      "source": "Google Places"
    },
    {
      "name": "Entreprise B",
      "address": "456 avenue Test",
      "phone": "01 98 76 54 32",
      "website": "",
      "linkedin": "",
      "source": "Facebook"
    }
  ]
}
```

### Exemple avec Axios (Téléchargement)
```javascript
const exportCSV = async (leads) => {
  try {
    const response = await axios.post('/api/export-csv', 
      { leads },
      { 
        responseType: 'blob' // Important pour recevoir un fichier
      }
    );

    // Créer un lien de téléchargement
    const blob = new Blob([response.data], { 
      type: 'text/csv;charset=utf-8;' 
    });
    
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `leads-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    console.log('CSV téléchargé avec succès');
  } catch (error) {
    console.error('Erreur lors de l\'export:', error);
  }
};

// Usage
const myLeads = [
  { name: "Test", address: "...", phone: "...", website: "", linkedin: "", source: "Google" }
];
exportCSV(myLeads);
```

### Exemple avec fetch
```javascript
const downloadCSV = async (leads) => {
  const response = await fetch('/api/export-csv', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ leads }),
  });
  
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `leads-${new Date().getTime()}.csv`;
  a.click();
  
  window.URL.revokeObjectURL(url);
};
```

### Fichier CSV Généré
```csv
Nom,Adresse,Téléphone,Site Web,LinkedIn,Source
Entreprise A,123 rue Example,01 23 45 67 89,,https://linkedin.com/company/entreprise-a,Google Places
Entreprise B,456 avenue Test,01 98 76 54 32,,,Facebook
```

---

## 🔗 Workflow Complet

Voici un exemple de workflow complet combinant toutes les APIs :

```javascript
import axios from 'axios';

async function findAndExportLeads(searchQuery, enrichWithLinkedIn = false) {
  let allLeads = [];
  
  // 1. Recherche Google
  try {
    const googleResults = await axios.post('/api/google-search', {
      query: searchQuery
    });
    allLeads = [...allLeads, ...googleResults.data.leads];
    console.log(`✓ Google: ${googleResults.data.leads.length} leads`);
  } catch (error) {
    console.error('✗ Erreur Google:', error.message);
  }
  
  // 2. Recherche Facebook
  try {
    const facebookResults = await axios.post('/api/facebook-search', {
      query: searchQuery
    });
    allLeads = [...allLeads, ...facebookResults.data.leads];
    console.log(`✓ Facebook: ${facebookResults.data.leads.length} leads`);
  } catch (error) {
    console.error('✗ Erreur Facebook:', error.message);
  }
  
  // 3. Enrichissement LinkedIn (optionnel)
  if (enrichWithLinkedIn && allLeads.length > 0) {
    console.log('⏳ Enrichissement LinkedIn en cours...');
    
    for (let i = 0; i < allLeads.length; i++) {
      const lead = allLeads[i];
      const city = extractCity(lead.address);
      
      try {
        const linkedinResult = await axios.post('/api/linkedin-find', {
          name: lead.name,
          city: city
        });
        
        allLeads[i].linkedin = linkedinResult.data.linkedinUrl;
        
        if (linkedinResult.data.linkedinUrl) {
          console.log(`✓ LinkedIn trouvé pour ${lead.name}`);
        }
      } catch (error) {
        console.log(`✗ LinkedIn non trouvé pour ${lead.name}`);
      }
      
      // Pause pour éviter le rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  // 4. Export CSV
  if (allLeads.length > 0) {
    try {
      const response = await axios.post('/api/export-csv',
        { leads: allLeads },
        { responseType: 'blob' }
      );
      
      // Télécharger le fichier
      const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `leads-${searchQuery}-${Date.now()}.csv`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      console.log(`✓ ${allLeads.length} leads exportés en CSV`);
    } catch (error) {
      console.error('✗ Erreur lors de l\'export:', error.message);
    }
  } else {
    console.log('⚠ Aucun lead trouvé');
  }
  
  return allLeads;
}

function extractCity(address) {
  const parts = address.split(',');
  return parts.length > 1 ? parts[parts.length - 2].trim() : '';
}

// Usage
findAndExportLeads('boulangerie Paris', true)
  .then(leads => console.log(`Total: ${leads.length} leads trouvés`))
  .catch(error => console.error('Erreur:', error));
```

---

## 🧪 Tests avec Postman

### Collection Postman

Vous pouvez importer cette collection dans Postman :

```json
{
  "info": {
    "name": "Lead Finder API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Google Search",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"query\":\"plombier Paris\"}"
        },
        "url": {
          "raw": "http://localhost:3000/api/google-search",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["api", "google-search"]
        }
      }
    },
    {
      "name": "Facebook Search",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"query\":\"restaurant Lyon\"}"
        },
        "url": {
          "raw": "http://localhost:3000/api/facebook-search",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["api", "facebook-search"]
        }
      }
    },
    {
      "name": "LinkedIn Find",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Entreprise Test\",\"city\":\"Paris\"}"
        },
        "url": {
          "raw": "http://localhost:3000/api/linkedin-find",
          "protocol": "http",
          "host": ["localhost"],
          "port": "3000",
          "path": ["api", "linkedin-find"]
        }
      }
    }
  ]
}
```

---

## 🔐 Sécurité

⚠️ **Important** : Toutes ces APIs nécessitent que vos clés soient configurées dans `.env.local`. Ne partagez jamais vos clés API publiquement.

## 📚 Documentation Complète

- [README.md](README.md) - Vue d'ensemble
- [INSTALLATION.md](INSTALLATION.md) - Guide d'installation
- [QUICKSTART.md](QUICKSTART.md) - Démarrage rapide

---

**Bon développement ! 🚀**

