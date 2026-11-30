"use client";

import { useEffect, useState } from "react";

/**
 * Foto del Hero con dirección de arte: vertical en móvil, horizontal en escritorio.
 * Usa las variantes WEBP que genera next-image-export-optimizer en el build.
 * Con `deferred`, la foto se pide solo cuando la página ya cargó y el navegador está libre,
 * para no competir con la imagen principal (LCP).
 */
export interface HeroPhoto {
    /** Ruta sin extensión dentro de /images, p. ej. "casa-bambu/bambu-1" */
    desktop: string;
    mobile: string;
    alt: string;
}

// Las fotos originales miden 1200 px de ancho: las variantes mayores serían copias ampliadas
const WIDTHS = [640, 750, 828, 1080, 1200];
// En móvil (vertical) una foto horizontal con object-cover se muestra ~3 veces más ancha que la pantalla
const SIZES = "(max-width: 639px) 300vw, 100vw";

function srcSet(path: string) {
    const [folder, file] = path.split("/");
    return WIDTHS.map((w) => `/images/${folder}/nextImageExportOptimizer/${file}-opt-${w}.WEBP ${w}w`).join(", ");
}

function fallbackSrc(path: string) {
    const [folder, file] = path.split("/");
    return `/images/${folder}/nextImageExportOptimizer/${file}-opt-1200.WEBP`;
}

export function HeroPicture({ photo, priority = false, deferred = false }: { photo: HeroPhoto; priority?: boolean; deferred?: boolean }) {
    const [ready, setReady] = useState(!deferred);

    useEffect(() => {
        if (!deferred) return;
        const whenIdle = (cb: () => void) => {
            if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 3000 });
            else setTimeout(cb, 1000);
        };
        const start = () => whenIdle(() => setReady(true));
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
        return () => window.removeEventListener("load", start);
    }, [deferred]);

    if (!ready) return null;

    return (
        <picture>
            {photo.mobile !== photo.desktop && <source media="(max-width: 639px)" srcSet={srcSet(photo.mobile)} sizes={SIZES} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={fallbackSrc(photo.desktop)}
                srcSet={srcSet(photo.desktop)}
                sizes={SIZES}
                alt={photo.alt}
                className="hero-zoom absolute inset-0 h-full w-full object-cover"
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "low"}
                decoding="async"
            />
        </picture>
    );
}
