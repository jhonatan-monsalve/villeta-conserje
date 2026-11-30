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

    // Foto diferida: se pide en la primera interacción (scroll/toque/tecla) o 6 s después de cargar la página,
    // para no competir en la red con la foto principal (LCP) en conexiones lentas.
    useEffect(() => {
        if (!deferred) return;
        const events = ["scroll", "pointerdown", "touchstart", "keydown"] as const;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const go = () => {
            setReady(true);
            events.forEach((ev) => window.removeEventListener(ev, go));
            if (timer) clearTimeout(timer);
        };
        const armTimer = () => { timer = setTimeout(go, 6000); };
        events.forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
        if (document.readyState === "complete") armTimer();
        else window.addEventListener("load", armTimer, { once: true });
        return () => {
            events.forEach((ev) => window.removeEventListener(ev, go));
            window.removeEventListener("load", armTimer);
            if (timer) clearTimeout(timer);
        };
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
                // Cuando la foto diferida está lista, arranca el ciclo de fundido (ver .hero-ready en globals.css)
                onLoad={deferred ? (e) => e.currentTarget.closest("#home")?.classList.add("hero-ready") : undefined}
            />
        </picture>
    );
}
