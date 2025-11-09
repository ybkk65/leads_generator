/**
 * Script pour vérifier la configuration de Lead Finder
 * Usage: node scripts/check-config.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Vérification de la configuration Lead Finder...\n');

// Couleurs pour la console
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
};

let hasErrors = false;
let hasWarnings = false;

// Vérifier Node.js version
console.log('📦 Vérification de Node.js...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion >= 16) {
  console.log(`${colors.green}✓${colors.reset} Node.js version: ${nodeVersion} (OK)\n`);
} else {
  console.log(`${colors.red}✗${colors.reset} Node.js version: ${nodeVersion} (Minimum requis: 16.x)\n`);
  hasErrors = true;
}

// Vérifier package.json
console.log('📋 Vérification de package.json...');
const packageJsonPath = path.join(__dirname, '..', 'package.json');

if (fs.existsSync(packageJsonPath)) {
  console.log(`${colors.green}✓${colors.reset} package.json trouvé\n`);
} else {
  console.log(`${colors.red}✗${colors.reset} package.json non trouvé\n`);
  hasErrors = true;
}

// Vérifier node_modules
console.log('📚 Vérification des dépendances...');
const nodeModulesPath = path.join(__dirname, '..', 'node_modules');

if (fs.existsSync(nodeModulesPath)) {
  console.log(`${colors.green}✓${colors.reset} node_modules trouvé\n`);
} else {
  console.log(`${colors.red}✗${colors.reset} node_modules non trouvé. Exécutez: npm install\n`);
  hasErrors = true;
}

// Vérifier .env.local
console.log('🔐 Vérification des variables d\'environnement...');
const envPath = path.join(__dirname, '..', '.env.local');

if (fs.existsSync(envPath)) {
  console.log(`${colors.green}✓${colors.reset} .env.local trouvé`);
  
  // Lire et vérifier les clés
  const envContent = fs.readFileSync(envPath, 'utf-8');
  const requiredKeys = [
    'GOOGLE_PLACES_API_KEY',
    'FACEBOOK_ACCESS_TOKEN',
    'BING_SEARCH_API_KEY',
  ];
  
  const optionalKeys = [
    'PAGESJAUNES_API_KEY',
  ];
  
  console.log('\n  Clés API requises:');
  requiredKeys.forEach(key => {
    const regex = new RegExp(`${key}=(.+)`);
    const match = envContent.match(regex);
    
    if (match && match[1] && match[1].trim() !== '' && !match[1].includes('your_')) {
      console.log(`  ${colors.green}✓${colors.reset} ${key} configurée`);
    } else {
      console.log(`  ${colors.red}✗${colors.reset} ${key} manquante ou invalide`);
      hasErrors = true;
    }
  });
  
  console.log('\n  Clés API optionnelles:');
  optionalKeys.forEach(key => {
    const regex = new RegExp(`${key}=(.+)`);
    const match = envContent.match(regex);
    
    if (match && match[1] && match[1].trim() !== '' && !match[1].includes('your_')) {
      console.log(`  ${colors.green}✓${colors.reset} ${key} configurée`);
    } else {
      console.log(`  ${colors.yellow}⚠${colors.reset} ${key} non configurée (optionnel)`);
      hasWarnings = true;
    }
  });
  
  console.log('');
} else {
  console.log(`${colors.red}✗${colors.reset} .env.local non trouvé`);
  console.log(`  ${colors.blue}→${colors.reset} Créez un fichier .env.local à la racine du projet`);
  console.log(`  ${colors.blue}→${colors.reset} Voir env.example.txt pour un exemple\n`);
  hasErrors = true;
}

// Vérifier la structure des dossiers
console.log('📁 Vérification de la structure du projet...');
const requiredDirs = [
  'pages',
  'pages/api',
  'styles',
  'public',
];

let allDirsExist = true;
requiredDirs.forEach(dir => {
  const dirPath = path.join(__dirname, '..', dir);
  if (fs.existsSync(dirPath)) {
    console.log(`${colors.green}✓${colors.reset} ${dir}/`);
  } else {
    console.log(`${colors.red}✗${colors.reset} ${dir}/ manquant`);
    allDirsExist = false;
    hasErrors = true;
  }
});

if (allDirsExist) {
  console.log('');
}

// Vérifier les fichiers clés
console.log('📄 Vérification des fichiers essentiels...');
const requiredFiles = [
  'pages/index.tsx',
  'pages/_app.tsx',
  'pages/api/google-search.ts',
  'pages/api/facebook-search.ts',
  'pages/api/linkedin-find.ts',
  'pages/api/export-csv.ts',
  'styles/globals.css',
  'styles/Home.module.css',
  'next.config.js',
  'tsconfig.json',
];

let allFilesExist = true;
requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    console.log(`${colors.green}✓${colors.reset} ${file}`);
  } else {
    console.log(`${colors.red}✗${colors.reset} ${file} manquant`);
    allFilesExist = false;
    hasErrors = true;
  }
});

if (allFilesExist) {
  console.log('');
}

// Résumé
console.log('═'.repeat(50));
console.log('\n📊 RÉSUMÉ DE LA VÉRIFICATION\n');

if (!hasErrors && !hasWarnings) {
  console.log(`${colors.green}✓ Configuration complète !${colors.reset}`);
  console.log('\nVous pouvez lancer l\'application avec:');
  console.log(`  ${colors.blue}npm run dev${colors.reset}\n`);
} else if (hasErrors) {
  console.log(`${colors.red}✗ Configuration incomplète${colors.reset}`);
  console.log('\nVeuillez corriger les erreurs ci-dessus avant de continuer.\n');
  console.log('Pour plus d\'aide, consultez:');
  console.log(`  ${colors.blue}→ README.md${colors.reset}`);
  console.log(`  ${colors.blue}→ INSTALLATION.md${colors.reset}\n`);
  process.exit(1);
} else if (hasWarnings) {
  console.log(`${colors.yellow}⚠ Configuration partielle${colors.reset}`);
  console.log('\nL\'application peut fonctionner, mais certaines fonctionnalités');
  console.log('optionnelles ne seront pas disponibles.\n');
  console.log('Vous pouvez lancer l\'application avec:');
  console.log(`  ${colors.blue}npm run dev${colors.reset}\n`);
}

console.log('═'.repeat(50) + '\n');

