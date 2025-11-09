import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

interface Lead {
  name: string;
  address: string;
  phone: string;
  website: string;
  source: string;
}

interface SearchStats {
  total: number;
  withWebsite: number;
  withoutWebsite: number;
  closed: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ leads: Lead[]; stats: SearchStats; nextPageToken?: string } | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { category, location = 'France', radius = 50000, filterNoWebsite = true, pageToken = null } = req.body;

  if (!category) {
    return res.status(400).json({ error: 'Category parameter is required' });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Google Places API key not configured' });
  }

  try {
    // Construire des mots-clés de recherche étendus
    const keywords = [
      category,
      `${category} service`,
      `${category} entreprise`,
      `${category} professionnel`
    ];
    
    const searchQuery = location && location !== 'France' 
      ? `${keywords[0]} in ${location}`
      : keywords[0];
      
    console.log(`🔍 Recherche: "${searchQuery}" - Rayon: ${radius}m - Page: ${pageToken ? 'suivante' : '1'}`);

    // Étape 1: Text Search avec localisation et pagination
    const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json`;
    const searchParams: any = {
      query: searchQuery,
      key: apiKey,
    };
    
    // Ajouter le token de pagination si présent
    if (pageToken) {
      searchParams.pagetoken = pageToken;
    }
    
    const searchResponse = await axios.get(searchUrl, {
      params: searchParams,
    });

    console.log('Google Places API - Status:', searchResponse.data.status);

    if (searchResponse.data.status === 'REQUEST_DENIED') {
      return res.status(500).json({ 
        error: 'Clé API Google Places invalide ou non configurée. Vérifiez votre .env.local' 
      });
    }

    if (searchResponse.data.status === 'ZERO_RESULTS') {
      console.log('Aucun résultat trouvé pour:', searchQuery);
      const emptyStats: SearchStats = { total: 0, withWebsite: 0, withoutWebsite: 0, closed: 0 };
      return res.status(200).json({ leads: [], stats: emptyStats });
    }

    const places = searchResponse.data.results || [];
    const nextToken = searchResponse.data.next_page_token || null;
    console.log(`${places.length} places trouvées - Token suivant: ${nextToken ? 'Oui' : 'Non'}`);
    
    const leads: Lead[] = [];
    const stats: SearchStats = {
      total: 0,
      withWebsite: 0,
      withoutWebsite: 0,
      closed: 0
    };

    // Étape 2: Pour chaque place, récupérer les détails
    for (const place of places) {
      const placeId = place.place_id;
      
      const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json`;
      const detailsResponse = await axios.get(detailsUrl, {
        params: {
          place_id: placeId,
          fields: 'name,formatted_address,formatted_phone_number,website,business_status,opening_hours',
          key: apiKey,
        },
      });

      const details = detailsResponse.data.result;
      stats.total++;

      // Filtrer les entreprises fermées définitivement
      if (details.business_status === 'CLOSED_PERMANENTLY' || 
          details.business_status === 'CLOSED_TEMPORARILY') {
        console.log(`❌ ${details.name} - Fermé`);
        stats.closed++;
        continue;
      }

      const hasWebsite = details.website && details.website !== '';
      
      if (hasWebsite) {
        stats.withWebsite++;
      } else {
        stats.withoutWebsite++;
      }

      // Filtrer selon l'option choisie
      if (filterNoWebsite && hasWebsite) {
        continue; // Ignorer ceux avec site web si filtre activé
      }

      if (!filterNoWebsite && !hasWebsite) {
        continue; // Ignorer ceux sans site web si filtre désactivé
      }

      leads.push({
        name: details.name || 'N/A',
        address: details.formatted_address || 'N/A',
        phone: details.formatted_phone_number || 'N/A',
        website: details.website || '',
        source: 'Google Places',
      });
    }

    console.log(`📊 Résumé: ${stats.total} entreprises, ${stats.withoutWebsite} sans site, ${stats.withWebsite} avec site, ${stats.closed} fermées`);
    console.log(`✅ ${leads.length} leads retenus`);
    
    return res.status(200).json({ leads, stats, nextPageToken: nextToken });
  } catch (error: any) {
    console.error('Error fetching Google Places data:', error.message);
    console.error('Error details:', error.response?.data);
    const emptyStats: SearchStats = { total: 0, withWebsite: 0, withoutWebsite: 0, closed: 0 };
    return res.status(500).json({ 
      error: error.response?.data?.error_message || 'Erreur lors de la recherche Google Places. Vérifiez votre clé API.' 
    });
  }
}

