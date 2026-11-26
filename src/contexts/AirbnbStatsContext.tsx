"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AirbnbStats, getAirbnbListingId } from '@/hooks/useAirbnbStats';
import { supabase } from '@/lib/supabaseClient';
import { SITE_CONFIG } from '@/lib/config/siteConfig';

interface AirbnbStatsContextType {
  stats: AirbnbStats;
  loading: boolean;
  error: Error | null;
}

const AirbnbStatsContext = createContext<AirbnbStatsContextType | undefined>(undefined);

interface AirbnbStatsProviderProps {
  children: ReactNode;
}

type ListingValues = { id: string; reviews: number; rating: number };

// Valores de respaldo por finca (siteConfig): el HTML estático ya muestra el total calculado con ellos
const FALLBACK_LISTINGS: ListingValues[] = SITE_CONFIG.properties.map((p) => ({
  id: getAirbnbListingId(p.airbnbUrl),
  reviews: p.defaultReviewsCount,
  rating: p.defaultRating,
}));

/** Total de reseñas de todas las fincas y promedio ponderado: suma(reseñas × calificación) / total. */
function aggregate(listings: ListingValues[]): AirbnbStats {
  const reviews = listings.reduce((sum, l) => sum + l.reviews, 0);
  const rating = reviews > 0 ? listings.reduce((sum, l) => sum + l.reviews * l.rating, 0) / reviews : 0;
  return { reviews, rating };
}

export function AirbnbStatsProvider({ children }: AirbnbStatsProviderProps) {
  const [stats, setStats] = useState<AirbnbStats>(() => aggregate(FALLBACK_LISTINGS));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const { data, error: sbError } = await supabase
          .from('airbnb_listings')
          .select('id, reviews_count, rating')
          .in('id', FALLBACK_LISTINGS.map((l) => l.id));

        if (sbError) throw sbError;

        // Cada finca usa su fila de Supabase si es válida; si no, su respaldo de siteConfig
        const merged = FALLBACK_LISTINGS.map((fallback) => {
          const row = data?.find((r) => String(r.id) === fallback.id);
          const reviews = Number(row?.reviews_count);
          const rating = Number(row?.rating);
          return row && Number.isFinite(reviews) && Number.isFinite(rating) && reviews > 0 && rating > 0
            ? { id: fallback.id, reviews, rating }
            : fallback;
        });
        setStats(aggregate(merged));
      } catch (err) {
        console.error('[AirbnbStatsProvider] Error obteniendo estadísticas de Airbnb:', err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, []);

  return (
    <AirbnbStatsContext.Provider value={{ stats, loading, error }}>
      {children}
    </AirbnbStatsContext.Provider>
  );
}

export function useGlobalAirbnbStats() {
  const context = useContext(AirbnbStatsContext);
  if (context === undefined) {
    throw new Error('useGlobalAirbnbStats must be used within an AirbnbStatsProvider');
  }
  return context;
}
