import type { NextApiRequest, NextApiResponse } from 'next';

interface Lead {
  name: string;
  address: string;
  phone: string;
  website: string;
  source: string;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { leads } = req.body;

  if (!leads || !Array.isArray(leads)) {
    return res.status(400).json({ error: 'Leads array is required' });
  }

  try {
    // Créer l'en-tête CSV
    const headers = ['Nom', 'Adresse', 'Téléphone', 'Site Web', 'Source'];
    const csvHeader = headers.join(',');

    // Créer les lignes CSV
    const csvRows = leads.map((lead: Lead) => {
      return [
        escapeCSV(lead.name),
        escapeCSV(lead.address),
        escapeCSV(lead.phone),
        escapeCSV(lead.website),
        escapeCSV(lead.source),
      ].join(',');
    });

    // Combiner l'en-tête et les lignes
    const csvContent = [csvHeader, ...csvRows].join('\n');

    // Ajouter le BOM UTF-8 pour que Excel reconnaisse l'encodage
    const csvWithBOM = '\uFEFF' + csvContent;

    // Définir les en-têtes de la réponse
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename=leads-${Date.now()}.csv`);

    return res.status(200).send(csvWithBOM);
  } catch (error: any) {
    console.error('Error generating CSV:', error.message);
    return res.status(500).json({ error: 'Failed to generate CSV' });
  }
}

// Fonction pour échapper les valeurs CSV
function escapeCSV(value: string): string {
  if (!value) return '';
  
  // Si la valeur contient une virgule, des guillemets ou un saut de ligne, l'entourer de guillemets
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    // Échapper les guillemets en les doublant
    return `"${value.replace(/"/g, '""')}"`;
  }
  
  return value;
}

