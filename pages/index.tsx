import { useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import styles from '../styles/Home.module.css';

interface Lead {
  name: string;
  address: string;
  phone: string;
  website: string;
  source: string;
}

export default function Home() {
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('France');
  const [radius, setRadius] = useState('50000');
  const [filterNoWebsite, setFilterNoWebsite] = useState(true);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);

  const searchGoogle = async (pageToken: string | null = null) => {
    if (!category.trim()) {
      setError('Veuillez entrer une catégorie (ex: plombier, restaurant...)');
      return;
    }

    const isLoadingMore = pageToken !== null;
    
    if (isLoadingMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setLeads([]);
      setNextPageToken(null);
    }
    
    setError('');

    try {
      const response = await axios.post('/api/google-search', { 
        category,
        location: location || 'France',
        radius: parseInt(radius),
        filterNoWebsite,
        pageToken
      });
      
      const newLeads = response.data.leads;
      const stats = response.data.stats;
      const nextToken = response.data.nextPageToken;
      
      if (newLeads.length === 0 && !isLoadingMore) {
        if (filterNoWebsite) {
          setError(`✅ Recherche terminée : ${stats?.total || 0} entreprises trouvées, mais aucune sans site web.`);
        } else {
          setError('Aucune entreprise trouvée pour ces critères.');
        }
        setHasMore(false);
      } else {
        if (isLoadingMore) {
          setLeads([...leads, ...newLeads]);
        } else {
          setLeads(newLeads);
        }
        setNextPageToken(nextToken);
        setHasMore(!!nextToken);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur lors de la recherche');
      console.error('Erreur de recherche:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMore = () => {
    if (nextPageToken) {
      searchGoogle(nextPageToken);
    }
  };

  const exportToCSV = async () => {
    if (leads.length === 0) {
      setError('Aucune donnée à exporter');
      return;
    }

    try {
      const response = await axios.post('/api/export-csv', 
        { leads },
        { responseType: 'blob' }
      );

      // Créer un blob et déclencher le téléchargement
      const blob = new Blob([response.data], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `leads-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError('Erreur lors de l\'export CSV');
    }
  };

  const clearLeads = () => {
    setLeads([]);
    setError('');
  };

  return (
    <>
      <Head>
        <title>Niyya - leadsGenerator</title>
        <meta name="description" content="Trouvez des entreprises sans site web" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logosansbg.webp" />
      </Head>

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <div className={styles.brandContainer}>
              <img src="/logosansbg.webp" alt="Niyya" className={styles.logo} />
              <div className={styles.brandText}>
                <h1 className={styles.title}>Niyya</h1>
                <span className={styles.subtitle}>leadsGenerator</span>
              </div>
            </div>
          </div>
          <p className={styles.description}>
            Trouvez des entreprises sans site web pour vos campagnes B2B
          </p>

          <div className={styles.searchSection}>
            <div className={styles.searchGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Catégorie d'entreprise</label>
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Ex: plombier, restaurant, coiffeur..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchGoogle(null)}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Ville (optionnel)</label>
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Laissez vide pour toute la France..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchGoogle(null)}
                />
              </div>
            </div>

            <div className={styles.filtersRow}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>
                  Rayon : {parseInt(radius) / 1000} km
                </label>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={radius}
                  onChange={(e) => setRadius(e.target.value)}
                  className={styles.rangeSlider}
                />
              </div>

              <div className={styles.checkboxGroup}>
                <label className={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={filterNoWebsite}
                    onChange={(e) => setFilterNoWebsite(e.target.checked)}
                  />
                  <span>Seulement les entreprises sans site web</span>
                </label>
              </div>
            </div>

            <button
              className={`${styles.button} ${styles.buttonPrimary}`}
              onClick={() => searchGoogle(null)}
              disabled={loading}
            >
              {loading ? '⏳ Recherche...' : '🔍 Rechercher'}
            </button>
          </div>

          {error && (
            <div className={styles.error}>
              ⚠️ {error}
            </div>
          )}

          {leads.length > 0 && (
            <div className={styles.resultsSection}>
              <div className={styles.resultsHeader}>
                <h2>Résultats ({leads.length} leads)</h2>
                <div className={styles.actionButtons}>
                  <button
                    className={`${styles.button} ${styles.buttonSuccess}`}
                    onClick={exportToCSV}
                  >
                    📥 Exporter CSV
                  </button>
                  <button
                    className={`${styles.button} ${styles.buttonDanger}`}
                    onClick={clearLeads}
                  >
                    🗑️ Effacer
                  </button>
                </div>
              </div>

              <div className={styles.tableContainer}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>📋 Nom</th>
                      <th>📍 Adresse</th>
                      <th>📞 Téléphone</th>
                      <th>🌐 Site Web</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr key={index}>
                        <td>{lead.name}</td>
                        <td>{lead.address}</td>
                        <td>{lead.phone}</td>
                        <td>
                          {lead.website ? (
                            <a href={lead.website} target="_blank" rel="noopener noreferrer">
                              {lead.website}
                            </a>
                          ) : (
                            <span className={styles.noWebsite}>✖ Aucun</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {hasMore && (
                <div className={styles.loadMoreContainer}>
                  <button
                    className={`${styles.button} ${styles.buttonSecondary}`}
                    onClick={loadMore}
                    disabled={loadingMore}
                  >
                    {loadingMore ? '⏳ Chargement...' : '➕ Charger Plus'}
                  </button>
                </div>
              )}
            </div>
          )}

          {leads.length === 0 && !loading && !error && (
            <div className={styles.emptyState}>
              <p>🔎 Remplissez les critères de recherche pour trouver des leads</p>
              <p style={{ fontSize: '0.9rem', marginTop: '1rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                Astuce : Catégorie "plombier" + Ville "Paris" + Rayon "5 km"
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Niyya leadsGenerator © 2024</p>
      </footer>
    </>
  );
}

