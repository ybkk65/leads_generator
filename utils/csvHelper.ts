/**
 * Utilitaires pour la gestion des exports CSV
 */

import { Lead } from '../types';

/**
 * Échappe les valeurs pour le format CSV
 */
export function escapeCSVValue(value: string | undefined | null): string {
  if (!value) return '';
  
  const stringValue = String(value);
  
  // Si la valeur contient une virgule, des guillemets ou un saut de ligne
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    // Échapper les guillemets en les doublant et entourer de guillemets
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  
  return stringValue;
}

/**
 * Convertit un tableau de leads en format CSV
 */
export function leadsToCSV(leads: Lead[]): string {
  // En-tête CSV
  const headers = ['Nom', 'Adresse', 'Téléphone', 'Site Web', 'LinkedIn', 'Source'];
  const csvHeader = headers.join(',');

  // Lignes de données
  const csvRows = leads.map((lead) => {
    return [
      escapeCSVValue(lead.name),
      escapeCSVValue(lead.address),
      escapeCSVValue(lead.phone),
      escapeCSVValue(lead.website),
      escapeCSVValue(lead.linkedin),
      escapeCSVValue(lead.source),
    ].join(',');
  });

  // Combiner l'en-tête et les lignes
  return [csvHeader, ...csvRows].join('\n');
}

/**
 * Ajoute le BOM UTF-8 pour la compatibilité Excel
 */
export function addUTF8BOM(content: string): string {
  return '\uFEFF' + content;
}

/**
 * Génère un nom de fichier avec timestamp
 */
export function generateCSVFilename(): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  return `leads-${timestamp}.csv`;
}

