import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/buttons/Button";
import Link from "next/link";
import { HeroPicture, HeroPhoto } from "./HeroPicture";

// Fondo del Hero: fotos reales de las fincas administradas, con fundido y zoom lento (CSS en globals.css).
// Se usan las portadas de cada finca; en móvil la misma foto, recortada al centro.
// Bellevue va primero: su portada pesa ~90 KB (Bambú ~280 KB) y es la imagen LCP.
const HERO_SLIDES: { name: string; href: string; photo: HeroPhoto }[] = [
    {
        name: "Casa Bellevue",
        href: "/propiedades/casa-bellevue",
        photo: { desktop: "casa-bellevue/bellevue-1", mobile: "casa-bellevue/bellevue-1", alt: "Casa Bellevue con piscina infinita, finca administrada por Villeta Conserje en Villeta" },
    },
    {
        name: "Casa Bambú",
        href: "/propiedades/casa-bambu",
        photo: { desktop: "casa-bambu/bambu-1", mobile: "casa-bambu/bambu-1", alt: "Piscina y jardín de Casa Bambú, finca administrada por Villeta Conserje en Villeta" },
    },
];

export function Hero() {
    return (
        <section id="home" className="relative w-full min-h-[100dvh] pt-24 pb-32 sm:pt-36 sm:pb-44 flex items-center overflow-hidden bg-stone-900">
            {/* Precarga de la foto principal (LCP): React la sube al <head> para que empiece a bajar antes que CSS/fuentes */}
            <link
                rel="preload"
                as="image"
                href="/images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-1200.WEBP"
                imageSrcSet="/images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-640.WEBP 640w, /images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-750.WEBP 750w, /images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-828.WEBP 828w, /images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-1080.WEBP 1080w, /images/casa-bellevue/nextImageExportOptimizer/bellevue-1-opt-1200.WEBP 1200w"
                imageSizes="(max-width: 639px) 300vw, 100vw"
                fetchPriority="high"
            />
            {/* Fondo: pase de fotos reales con fundido y zoom lento. La primera es la imagen LCP; la segunda se pide tras la carga */}
            <div className="absolute inset-0 z-0">
                {HERO_SLIDES.map((slide, i) => (
                    <div key={slide.href} className={`hero-slide hero-slide-${i + 1} absolute inset-0 overflow-hidden`}>
                        <HeroPicture photo={slide.photo} priority={i === 0} deferred={i > 0} />
                    </div>
                ))}
                {/* Overlays de gradiente para contraste legibilidad */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/50" />
                {/* Velo direccional detrás del texto (izquierda): mantiene el contraste aunque la foto tenga zonas claras o cálidas */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/0 sm:via-black/35" />
                {/* Difuminado inferior: la foto se funde con el fondo blanco de la sección siguiente, sin corte */}
                <div className="hero-fade absolute inset-x-0 bottom-0 h-32 sm:h-48" aria-hidden="true" />
            </div>

            {/* Rótulo discreto: un solo enlace (a las fincas) cuyo nombre cambia con la foto mediante opacidad */}
            <div className="absolute inset-x-0 z-20 bottom-24 sm:bottom-36">
                <Container>
                    <Link
                        href="#featured-property"
                        aria-label="Ver las fincas administradas: Casa Bellevue y Casa Bambú"
                        className="inline-flex items-center gap-1.5 whitespace-nowrap py-3 text-xs uppercase tracking-widest text-white/80 hover:text-gold transition-colors"
                    >
                        <span className="inline-grid" aria-hidden="true">
                            {HERO_SLIDES.map((slide, i) => (
                                <span key={slide.href} className={`hero-slide hero-slide-${i + 1} col-start-1 row-start-1`}>
                                    {slide.name}
                                </span>
                            ))}
                        </span>
                        <span aria-hidden="true">· Villeta →</span>
                    </Link>
                </Container>
            </div>

            <Container className="relative z-10 w-full">
                <div className="max-w-4xl pt-8 sm:pt-16 pb-8">
                    {/* Badge Glassmorphism pulido estilo Emil Kowalski */}
                    {/* H1 con la palabra clave principal, con el estilo del badge */}
                    <h1 className="font-sans inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gray-100 text-xs font-medium mb-8 tracking-widest uppercase shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                        </span>
                        Administración de Fincas en Airbnb · Villeta
                    </h1>

                    <p
                        className="text-4xl sm:text-6xl lg:text-7xl font-display font-medium text-text-light leading-[1.1] tracking-tight mb-8"
                        style={{ textShadow: "0 2px 24px rgba(0,0,0,0.45)" }}
                    >
                        ¿Cuánto Dinero Está Perdiendo <br />
                        {/* Dorado más claro solo en el Hero: el dorado de marca pierde contraste sobre fotos cálidas */}
                        <span className="italic font-serif block mt-2" style={{ color: "#E8CF94" }}>Tu Finca Cada Fin de Semana?</span>
                    </p>

                    <p
                        className="text-lg sm:text-xl text-gray-100 mb-12 max-w-2xl font-light leading-relaxed"
                        style={{ textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}
                    >
                        Las fincas que gestionamos generan entre <strong className="text-white font-semibold">$8M y $15M al mes</strong>. Solicita tu valoración gratuita y descúbrelo en 24 horas.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <a href="#valoracion">
                            <Button variant="secondary" className="w-full sm:w-auto font-sans font-semibold uppercase tracking-wider sm:tracking-[0.15em] px-5 sm:px-10 py-5 rounded-[6px] shadow-xl text-sm">
                                Solicitar valoración gratuita
                            </Button>
                        </a>
                        <a href="#servicios">
                            <Button variant="ghost" className="w-full sm:w-auto font-sans font-semibold uppercase tracking-[0.15em] text-white bg-transparent border border-white/30 px-10 py-5 rounded-[6px] hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm text-sm active:scale-95">
                                Ver Cómo Funciona
                            </Button>
                        </a>
                    </div>
                    <p className="text-xs text-white/70 mt-8 tracking-wide uppercase px-1">Diagnóstico de ingresos en 24 horas</p>
                </div>
            </Container>
        </section>
    );
}

