"use client";

import type { ReactNode } from 'react';
import { useGlobalAirbnbStats } from '@/contexts/AirbnbStatsContext';
import { useAirbnbStats, getAirbnbListingId } from '@/hooks/useAirbnbStats';
import { HiStar } from "react-icons/hi";

/**
 * Estadísticas de una propiedad concreta (Supabase, con respaldo en los valores de siteConfig).
 * Recibe una función para mantener el formato de cada sitio donde se muestra.
 */
export function ListingStats({
    airbnbUrl,
    fallbackReviews,
    fallbackRating,
    children,
}: {
    airbnbUrl: string;
    fallbackReviews: number;
    fallbackRating: number;
    children: (stats: { reviews: number; rating: string }) => ReactNode;
}) {
    const { stats } = useAirbnbStats(getAirbnbListingId(airbnbUrl), {
        reviews: fallbackReviews,
        rating: fallbackRating,
    });
    return <>{children({ reviews: stats.reviews, rating: stats.rating.toFixed(1) })}</>;
}

export function DynamicReviewCount() {
    const { stats } = useGlobalAirbnbStats();
    return <>{stats.reviews}</>;
}

export function DynamicRating({ fractionDigits = 1 }: { fractionDigits?: number }) {
    const { stats } = useGlobalAirbnbStats();
    return <>{stats.rating.toFixed(fractionDigits)}</>;
}

export function DynamicStars({ className = "text-lg" }: { className?: string }) {
    const { stats } = useGlobalAirbnbStats();
    return (
        <div className="flex text-gold" role="img" aria-label={`Calificación: ${stats.rating.toFixed(2)} estrellas`}>
            {/* We could potentially render half stars here based on the rating, but for now we render 5 full stars as visually requested */}
            {[...Array(5)].map((_, i) => (
                <HiStar key={i} className={className} />
            ))}
        </div>
    );
}
