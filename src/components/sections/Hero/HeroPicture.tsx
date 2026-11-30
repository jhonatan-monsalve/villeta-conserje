"use client";

import { useEffect, useState } from "react";
import { HeroPhoto, HERO_MOBILE_MEDIA, HERO_SIZES, heroSrcSet as srcSet, heroFallbackSrc as fallbackSrc } from "./heroImages";

/**
 * Foto del Hero con dirección de arte: recorte vertical ligero en móvil, horizontal (variantes WEBP) en escritorio.
 * Con `deferred`, la foto se pide más tarde para no competir con la imagen principal (LCP).
 */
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
            <source media={HERO_MOBILE_MEDIA} srcSet={photo.mobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={fallbackSrc(photo.desktop)}
                srcSet={srcSet(photo.desktop)}
                sizes={HERO_SIZES}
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
