"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AirbnbStats } from '@/hooks/useAirbnbStats';
import { fetchAirbnbListings, getAirbnbListingId } from '@/lib/airbnbListings';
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
  const [error] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    // Misma petición compartida con las tarjetas por finca (src/lib/airbnbListings.ts)
    fetchAirbnbListings().then((listings) => {
      if (!active) return;
      // Cada finca usa su fila de Supabase si es válida; si no, su respaldo de siteConfig
      const merged = FALLBACK_LISTINGS.map((fallback) => {
        const row = listings.get(fallback.id);
        return row ? { id: fallback.id, ...row } : fallback;
      });
      setStats(aggregate(merged));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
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
