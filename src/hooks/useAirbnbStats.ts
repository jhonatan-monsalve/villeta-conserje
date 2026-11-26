import { useState, useEffect } from 'react';
import { fetchAirbnbListings, getAirbnbListingId } from '@/lib/airbnbListings';

export { getAirbnbListingId };

export interface AirbnbStats {
  reviews: number;
  rating: number;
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
  const [error] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    if (listingId) {
      // Datos reales de Supabase tal cual; los valores fijos solo quedan como respaldo
      fetchAirbnbListings().then((listings) => {
        const row = listings.get(listingId);
        if (active && row) setStats(row);
      }).finally(() => {
        if (active) setLoading(false);
      });
    }
    return () => { active = false; };
  }, [listingId]);

  return { stats, loading, error };
}
