import { Container } from "@/components/layout/Container";
import { SITE_CONFIG } from "@/lib/config/siteConfig";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FaWhatsapp, FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";
import { DynamicReviewCount, DynamicRating } from "@/components/ui/DynamicStats";
import { EmailOff } from "@/components/ui/EmailOff";

export function Footer() {
    return (
        <footer className="bg-gradient-to-b from-surface-light to-white border-t border-zinc-200/60 pt-20 pb-24 md:pb-8 text-primary" style={{ colorScheme: 'light' }}>
            <Container>
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    {/* Col 1: Brand - Takes 3 columns on large screens */}
                    <div className="lg:col-span-3 flex flex-col gap-6">
                        <Link href="/" className="inline-block transition-transform hover:scale-105 w-fit">
                            <Logo className="h-24 w-auto !filter-none" />
                        </Link>
                        <p className="text-sm leading-relaxed opacity-90 max-w-xs font-light">
                            Elevamos el estándar de hospitalidad en Villeta. Gestión profesional de fincas enfocada en la excelencia y rentabilidad en Airbnb.
                        </p>
                    </div>

                    {/* Col 2: Navigation - Takes 2 columns */}
                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <h2 className="font-display text-primary-dark text-base font-semibold tracking-wide">Navegación</h2>
                        <nav className="flex flex-col">
                            <Link href="/" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Inicio</Link>
                            <Link href="/administracion-airbnb-villeta" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Administración Airbnb en Villeta</Link>
                            <Link href="/#comparativa" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Comparativa</Link>
                            <Link href="/#servicios" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Servicios</Link>
                            <Link href="/#reviews" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Testimonios</Link>
                            <Link href="/valoracion" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Valoración</Link>
                            <Link href="/blog" className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">Blog</Link>
                        </nav>
                        <h2 className="font-display text-primary-dark text-base font-semibold tracking-wide mt-2">Fincas administradas</h2>
                        <nav className="flex flex-col" aria-label="Fincas administradas">
                            {SITE_CONFIG.properties.map((p) => (
                                <Link key={p.slug} href={`/propiedades/${p.slug}`} className="text-sm py-2.5 hover:text-primary transition-colors hover:translate-x-1 duration-200 w-fit">{p.name}</Link>
                            ))}
                        </nav>
                    </div>

                    {/* Col 3: Contact & Map - Takes 4 columns */}
                    <div className="lg:col-span-4 flex flex-col gap-5">
                        <h2 className="font-display text-primary-dark text-base font-semibold tracking-wide">Contacto</h2>
                        <div className="flex flex-col gap-4">
                            <a
                                href={SITE_CONFIG.contact.support.whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 py-2.5 hover:text-primary transition-all group text-sm"
                            >
                                <FaWhatsapp className="text-xl text-gold group-hover:scale-110 transition-transform" />
                                <span className="font-medium">+(57) {SITE_CONFIG.whatsapp}</span>
                            </a>
                            <EmailOff>
                                <a
                                    href={SITE_CONFIG.contact.support.emailLink}
                                    className="flex items-center gap-3 py-2.5 hover:text-primary transition-all group text-sm"
                                    title="Enviar un correo electrónico"
                                >
                                    <FaEnvelope className="text-gold group-hover:scale-110 transition-transform" size={18} />
                                    <span className="font-medium break-all">{SITE_CONFIG.contact.support.email}</span>
                                </a>
                            </EmailOff>
                            <div className="flex items-start gap-3 opacity-90 text-sm">
                                <HiOutlineLocationMarker className="text-xl text-gold mt-0.5 flex-shrink-0" />
                                <span className="font-medium">Villeta, Cundinamarca</span>
                            </div>
                            <a
                                href="https://www.google.com/maps?cid=3273186691335474045"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 py-2.5 hover:text-primary transition-all group text-sm"
                            >
                                <FaMapMarkedAlt className="text-gold group-hover:scale-110 transition-transform" size={18} />
                                <span className="font-medium underline underline-offset-4 decoration-gold/50">Ver en Google Maps</span>
                            </a>
                        </div>
                    </div>

                    {/* Col 4: Badge - Takes 3 columns */}
                    <div className="lg:col-span-3 flex flex-col gap-5">
                        <h2 className="font-display text-primary-dark text-base font-semibold tracking-wide">Reconocimientos</h2>
                        <a
                            href="https://www.airbnb.com.co/users/profile/1470722789148483549?previous_page_name=PdpHomeMarketplace"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-5 bg-white border border-zinc-200/80 rounded-xl shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-1.5 mb-3 text-gold text-lg">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="group-hover:scale-110 transition-transform" style={{ transitionDelay: `${i * 50}ms` }}>★</span>
                                ))}
                            </div>
                            <p className="text-xs uppercase tracking-widest text-primary-dark font-bold mb-2 group-hover:text-primary transition-colors">
                                Superanfitrión Airbnb
                            </p>
                            <p className="text-xs text-zinc-600 leading-relaxed">
                                <DynamicReviewCount /> reseñas verificadas con <DynamicRating fractionDigits={2} />★ de promedio.
                            </p>
                        </a>

                        <a
                            href="https://g.page/r/CX1LliT0sWwtEBM/review"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-5 bg-white border border-zinc-200/80 rounded-xl shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-1.5 mb-3 text-gold text-lg">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="group-hover:scale-110 transition-transform" style={{ transitionDelay: `${i * 50}ms` }}>★</span>
                                ))}
                            </div>
                            <p className="text-xs uppercase tracking-widest text-primary-dark font-bold mb-2 group-hover:text-primary transition-colors">
                                Reseñas en Google
                            </p>
                            <p className="text-xs text-zinc-600 leading-relaxed mb-3">
                                ¿Te hospedaste en una de nuestras fincas o confiaste en nosotros tu propiedad? Cuéntanos cómo te fue.
                            </p>
                            <span className="text-xs font-semibold text-primary-dark underline underline-offset-4 decoration-gold/50 group-hover:text-primary transition-colors">
                                Déjanos tu reseña →
                            </span>
                        </a>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-zinc-200/60 flex flex-col md:flex-row justify-between items-center gap-6 md:pr-24">
                    <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 text-xs uppercase tracking-wider font-semibold opacity-90">
                        <p>© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
                        <div className="flex gap-4 text-xs">
                            <Link href="/login" className="py-3 hover:text-primary hover:opacity-100 transition-all">Acceso Propietarios</Link>
                            <span className="opacity-30" aria-hidden="true">•</span>
                            <Link href="/privacidad" className="py-3 hover:text-primary hover:opacity-100 transition-all">Privacidad</Link>
                            <span className="opacity-30" aria-hidden="true">•</span>
                            <Link href="/terminos" className="py-3 hover:text-primary hover:opacity-100 transition-all">Términos</Link>
                        </div>
                    </div>

                    <a
                        href="https://pivorstudio.es/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs opacity-90 hover:opacity-100 hover:text-primary transition-all uppercase tracking-[0.3em] font-black"
                    >
                        Desarrollado por Pivor Studio
                    </a>
                </div>
            </Container>
        </footer>
    );
}
