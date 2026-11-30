/**
 * Utilidades compartidas (servidor y cliente) para las fotos del Hero.
 * Van en un módulo sin "use client" para poder llamarlas desde el componente de servidor Hero.
 */
export interface HeroPhoto {
    /** Ruta sin extensión dentro de /images, p. ej. "casa-bambu/bambu-1" (escritorio/tablet, variantes WEBP) */
    desktop: string;
    /** URL del recorte vertical para móvil (generado con scripts/generate-hero-mobile.js) */
    mobile: string;
    alt: string;
}

// Media query de móvil: ahí se sirve el recorte vertical ligero en vez de la foto horizontal
export const HERO_MOBILE_MEDIA = "(max-width: 639px)";
export const HERO_SIZES = "100vw";
// Las fotos originales miden 1200 px de ancho: las variantes mayores serían copias ampliadas
const WIDTHS = [640, 750, 828, 1080, 1200];

export function heroSrcSet(path: string) {
    const [folder, file] = path.split("/");
    return WIDTHS.map((w) => `/images/${folder}/nextImageExportOptimizer/${file}-opt-${w}.WEBP ${w}w`).join(", ");
}

export function heroFallbackSrc(path: string) {
    const [folder, file] = path.split("/");
    return `/images/${folder}/nextImageExportOptimizer/${file}-opt-1200.WEBP`;
}
