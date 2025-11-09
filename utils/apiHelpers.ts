/**
 * Utilitaires pour les appels API
 */

import axios, { AxiosError } from 'axios';

/**
 * Gère les erreurs API de manière standardisée
 */
export function handleAPIError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<any>;
    
    // Erreur de réponse du serveur
    if (axiosError.response) {
      return axiosError.response.data?.error || 
             axiosError.response.data?.message || 
             `Erreur ${axiosError.response.status}`;
    }
    
    // Erreur de requête (pas de réponse)
    if (axiosError.request) {
      return 'Impossible de contacter le serveur';
    }
  }
  
  // Erreur générique
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'Une erreur inconnue est survenue';
}

/**
 * Valide une clé API
 */
export function validateAPIKey(key: string | undefined, apiName: string): void {
  if (!key || key.trim() === '') {
    throw new Error(`La clé API ${apiName} n'est pas configurée`);
  }
}

/**
 * Crée un délai (utile pour le rate limiting)
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Exécute des requêtes avec retry en cas d'échec
 */
export async function retryRequest<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | undefined;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (i < maxRetries - 1) {
        await delay(delayMs * (i + 1)); // Backoff exponentiel
      }
    }
  }
  
  throw lastError || new Error('Échec après plusieurs tentatives');
}

/**
 * Extrait la ville d'une adresse
 */
export function extractCityFromAddress(address: string): string {
  if (!address) return '';
  
  // Formats courants d'adresses françaises
  // Ex: "123 rue Example, 75001 Paris, France"
  const parts = address.split(',').map(p => p.trim());
  
  // Chercher la partie avec le code postal
  for (const part of parts) {
    const match = part.match(/\d{5}\s+(.+)/);
    if (match) {
      return match[1].trim();
    }
  }
  
  // Si pas de code postal, prendre l'avant-dernière partie
  if (parts.length > 1) {
    return parts[parts.length - 2].trim();
  }
  
  return '';
}

/**
 * Nettoie et formate un numéro de téléphone
 */
export function formatPhoneNumber(phone: string | undefined): string {
  if (!phone) return 'N/A';
  
  // Supprimer tout sauf les chiffres et le +
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // Formatter selon la longueur
  if (cleaned.startsWith('+33')) {
    // Format français international
    return cleaned.replace(/(\+33)(\d)(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5 $6');
  } else if (cleaned.length === 10) {
    // Format français local
    return cleaned.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  }
  
  return phone;
}

