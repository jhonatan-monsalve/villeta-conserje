/**
 * Estadísticas de Airbnb para la parte pública sin cargar @supabase/supabase-js:
 * un fetch directo a la API REST de Supabase (lectura pública por RLS con la anon key).
 * La promesa se memoiza a nivel de módulo para que el contexto global y las tarjetas
 * por finca compartan una sola petición por carga de página.
 */
import { SITE_CONFIG } from "@/lib/config/siteConfig";

export interface ListingStatsRow {
    reviews: number;
    rating: number;
}

/** Extrae el ID numérico de una URL de Airbnb (…/rooms/<id>?…). */
export function getAirbnbListingId(airbnbUrl: string): string {
    return airbnbUrl.split("/rooms/")[1]?.split("?")[0] || "";
}

const LISTING_IDS = SITE_CONFIG.properties.map((p) => getAirbnbListingId(p.airbnbUrl)).filter(Boolean);

let listingsPromise: Promise<Map<string, ListingStatsRow>> | null = null;

async function requestListings(): Promise<Map<string, ListingStatsRow>> {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY");

    const res = await fetch(
        `${url}/rest/v1/airbnb_listings?select=id,reviews_count,rating&id=in.(${LISTING_IDS.join(",")})`,
        { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    );
    if (!res.ok) throw new Error(`Supabase respondió ${res.status}`);

    const rows: { id: string; reviews_count: unknown; rating: unknown }[] = await res.json();
    const map = new Map<string, ListingStatsRow>();
    for (const row of rows) {
        const reviews = Number(row.reviews_count);
        const rating = Number(row.rating);
        // Solo filas válidas; las demás fincas usan su respaldo de siteConfig
        if (Number.isFinite(reviews) && Number.isFinite(rating) && reviews > 0 && rating > 0) {
            map.set(String(row.id), { reviews, rating });
        }
    }
    return map;
}

/** Devuelve las filas válidas por ID (una sola petición por carga; si falla, mapa vacío = respaldo). */
export function fetchAirbnbListings(): Promise<Map<string, ListingStatsRow>> {
    if (!listingsPromise) {
        listingsPromise = requestListings().catch((err) => {
            console.error("[airbnbListings] Error obteniendo estadísticas de Airbnb:", err);
            listingsPromise = null; // permite reintentar en una navegación posterior
            return new Map();
        });
    }
    return listingsPromise;
}
