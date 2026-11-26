import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export interface AirbnbStats {
  reviews: number;
  rating: number;
}

/** Extrae el ID numérico de una URL de Airbnb (…/rooms/<id>?…). */
export function getAirbnbListingId(airbnbUrl: string): string {
  return airbnbUrl.split("/rooms/")[1]?.split("?")[0] || "";
}

/**
 * Hook personalizado para obtener estadísticas actualizadas de un listado de Airbnb desde Supabase.
 * En caso de estar cargando o haber un error, cae de forma segura en las estadísticas por defecto especificadas.
 * 
 * @param listingId El identificador numérico de la habitación de Airbnb
 * @param fallbackStats Estadísticas por defecto en caso de error o carga en progreso
 */
export function useAirbnbStats(listingId: string, fallbackStats: AirbnbStats) {
  const [stats, setStats] = useState<AirbnbStats>(fallbackStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        setLoading(true);
        const { data, error: sbError } = await supabase
          .from('airbnb_listings')
          .select('reviews_count, rating')
          .eq('id', listingId)
          .maybeSingle();

        if (sbError) {
          throw sbError;
        }

        // Datos reales de Supabase tal cual; los valores fijos solo quedan como respaldo
        const reviews = Number(data?.reviews_count);
        const rating = Number(data?.rating);
        if (data && Number.isFinite(reviews) && Number.isFinite(rating) && reviews > 0 && rating > 0) {
          setStats({ reviews, rating });
        }
      } catch (err) {
        console.error(`[useAirbnbStats] Error obteniendo estadísticas de Airbnb (${listingId}):`, err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setLoading(false);
      }
    }

    if (listingId) {
      fetchStats();
    }
  }, [listingId]);

  return { stats, loading, error };
}
