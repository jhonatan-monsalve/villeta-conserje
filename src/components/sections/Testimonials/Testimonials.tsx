"use client";

import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/cards/Card";
import { HiStar, HiUser } from "react-icons/hi";
import { useState } from "react";
import { DynamicReviewCount, DynamicRating } from "@/components/ui/DynamicStats";
import { useAirbnbReviews, ReviewItem } from "@/hooks/useAirbnbReviews";
import { SITE_CONFIG } from "@/lib/config/siteConfig";

export function Testimonials() {
    const listingId = SITE_CONFIG.links.airbnb_listing.split("/rooms/")[1]?.split("?")[0] || "1402264507691687773";
    const { reviews } = useAirbnbReviews(listingId);

    return (
        <section className="py-16 sm:py-24 bg-surface-light dark:bg-surface-dark" id="reviews">
            <Container>
                <h2 className="text-center text-3xl sm:text-4xl font-display font-bold text-text-main dark:text-white mb-4">
                    <DynamicReviewCount /> Reseñas Verificadas.<br /><DynamicRating fractionDigits={2} />★ de Promedio
                </h2>
                <p className="text-center text-text-sub dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                    No gestionamos volumen, gestionamos excelencia. Descubre por qué somos Superanfitriones preferidos en Villeta.
                </p>

                {/* Móvil: carrusel deslizable nativo (scroll horizontal con imán, sigue al dedo 1:1); escritorio: 3 columnas */}
                <div
                    className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 mt-8 md:mt-12 [scrollbar-width:none]"
                    role="region"
                    aria-label="Reseñas de huéspedes (desliza para ver más)"
                >
                    {reviews.map((testimonial) => (
                        <div key={testimonial.id} className="snap-start shrink-0 w-5/6 md:w-auto">
                            <TestimonialCard testimonial={testimonial} />
                        </div>
                    ))}
                </div>
                <p className="md:hidden text-center text-xs text-text-sub mt-3" aria-hidden="true">Desliza para ver más reseñas →</p>

                <div className="mt-10 md:mt-16 text-center">
                    {/* Botón dorado de marca; texto verde oscuro para buen contraste sobre el dorado. Responde al instante al pulsar */}
                    <a
                        href="#valoracion"
                        className="inline-block bg-gold hover:bg-gold-light text-primary-dark px-10 py-5 rounded-lg shadow-2xl shadow-gold/30 transition-all duration-200 ease-out font-bold text-base uppercase tracking-[0.12em] hover:-translate-y-0.5 active:scale-[0.97] active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                        Solicitar valoración gratuita
                    </a>
                </div>
            </Container>
        </section>
    );
}

function TestimonialCard({ testimonial }: { testimonial: ReviewItem }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className="h-full"
            onMouseLeave={() => setIsExpanded(false)}
        >
            <Card className={`flex flex-col h-full relative p-6 md:p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg ${isExpanded ? 'h-auto z-10' : ''}`}>
                <span className="text-4xl text-primary/10 absolute top-6 right-6 font-serif">"</span>

                {/* Info del Autor en la parte superior */}
                <div className="flex items-center gap-4 mb-6">
                    {/* Avatar genérico: no publicamos fotos de los huéspedes */}
                    <div
                        className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border-2 border-primary/10 shadow-sm"
                        aria-hidden="true"
                    >
                        <HiUser className="text-3xl" />
                    </div>
                    <div>
                        <p className="font-bold text-lg text-text-main dark:text-white group-hover:text-primary transition-colors">{testimonial.author}</p>
                        <p className="text-xs text-text-sub font-semibold tracking-wide uppercase">{testimonial.location}</p>
                    </div>
                </div>

                {/* Estrellas y Meta */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <div className="flex text-gold" role="img" aria-label={`Calificación: ${testimonial.rating} estrellas`}>
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <HiStar key={i} className="text-lg fill-current text-amber-400" />
                        ))}
                    </div>
                    {testimonial.meta && (
                        <span className="text-xs font-semibold text-text-sub dark:text-gray-400">
                            · {testimonial.meta}
                        </span>
                    )}
                </div>

                {/* Texto del Testimonio */}
                <div className="relative flex-grow flex flex-col justify-between">
                    <p className={`text-text-main dark:text-gray-200 italic leading-relaxed transition-all duration-300 whitespace-pre-line ${isExpanded ? '' : 'line-clamp-5'}`}>
                        "{testimonial.quote}"
                    </p>

                    <div className="mt-4 pt-2 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
                        {testimonial.quote.length > 140 && !isExpanded && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsExpanded(true);
                                }}
                                className="text-xs font-bold text-primary hover:text-primary-dark underline decoration-2 underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded py-3"
                            >
                                Leer más
                            </button>
                        )}
                        <a
                            href={testimonial.airbnbUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto text-xs font-bold text-[#FF385C] hover:underline flex items-center gap-1.5 transition-colors py-3"
                        >
                            Ver en Airbnb
                            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'currentcolor', height: '11px', width: '11px' }}><path d="m26.71 10.21 1.06 1.06a1 1 0 0 1 0 1.41l-14.85 14.86a3 3 0 0 1 -2.13.88l-6.52.01a1 1 0 0 1 -1.01-1.02l.02-6.5a3 3 0 0 1 .88-2.12l14.85-14.86a1 1 0 0 1 1.41 0l1.06 1.06a1 1 0 0 1 0 1.41l-12.33 12.33a1 1 0 0 0 0 1.41l1.41 1.41a1 1 0 0 0 1.41 0l12.33-12.33a1 1 0 0 1 2.31 -.01zm-13.44 6.31 4.24 4.24 8.49-8.49-4.24-4.24z"></path></svg>
                        </a>
                    </div>
                </div>
            </Card>
        </div>
    );
}
