import { Container } from "@/components/layout/Container";
import { MdCheck, MdWarning, MdMoneyOff, MdSentimentDissatisfied, MdPhoneIphone, MdSchedule } from "react-icons/md";

// Antes era la sección "Problema" independiente; ahora abre esta sección: del problema a la solución
const PAINS = [
    { icon: MdWarning, text: "Personal informal que no cuida los detalles" },
    { icon: MdMoneyOff, text: "Propiedades vacías 20 días al mes" },
    { icon: MdSentimentDissatisfied, text: "Miedo a que dañen tu inversión de 2,000 millones" },
    { icon: MdPhoneIphone, text: "Anuncios de Airbnb sin optimizar (pocas reservas)" },
    { icon: MdSchedule, text: "Pérdida de tiempo coordinando limpiezas y mantenimiento" },
];
import { SITE_CONFIG } from "@/lib/config/siteConfig";
import { Button } from "@/components/ui/buttons/Button";
import { HiArrowRight } from "react-icons/hi";

const STEPS = [
    {
        title: "Valoración Inicial",
        badge: "GRATIS",
        items: ["Visitamos tu propiedad", "Identificamos mejoras", "Propuesta de rentabilidad"]
    },
    {
        title: "Optimización Total",
        items: ["Fotografía profesional", "Descripción vendedora", "Pricing dinámico"]
    },
    {
        title: "Operación Sin Errores",
        items: ["Check-in/out personalizado", "Limpieza 5 estrellas", "Supervisión mantenimiento"]
    },
    {
        title: "Reportes & Pagos",
        items: ["Dashboard mensual", "Pagos quincenales", "Fotos de inspección"]
    }
];

export function Solution() {
    return (
        <section className="py-16 lg:py-24 bg-surface-light dark:bg-background-dark border-b border-border overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none"></div>
            <Container className="relative z-10">
                {/* 1. El problema (compacto) */}
                <div className="text-center max-w-3xl mx-auto mb-8">
                    <span className="text-red-600 font-bold tracking-wider uppercase text-sm mb-2 block">El problema</span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-main dark:text-white">
                        ¿Tu Finca en Villeta Genera Gastos en Vez de Ingresos?
                    </h2>
                </div>
                <ul className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-16">
                    {PAINS.map((pain) => (
                        <li key={pain.text} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-border">
                            <span className="p-2 bg-red-100 text-red-600 rounded-lg shrink-0" aria-hidden="true">
                                <pain.icon size={20} />
                            </span>
                            <span className="text-text-main dark:text-gray-300 font-medium leading-snug">{pain.text}</span>
                        </li>
                    ))}
                </ul>

                {/* 2. La solución: nuestro proceso */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">La solución · Nuestro Proceso</span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-text-main dark:text-white mb-6">
                        El Método Villeta Conserje: De Finca Olvidada a Activo Rentable
                    </h2>
                </div>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 rounded-full"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {STEPS.map((step, index) => (
                            <div key={index} className="relative bg-white dark:bg-zinc-900 p-5 lg:p-6 rounded-xl shadow-lg border border-border group hover:-translate-y-2 transition-transform duration-300">
                                {/* Móvil: número pequeño en línea con el título (más compacto); escritorio: círculo grande centrado */}
                                <div className="w-10 h-10 lg:w-16 lg:h-16 lg:mx-auto bg-primary text-white rounded-full flex items-center justify-center text-lg lg:text-2xl font-bold mb-3 lg:mb-6 border-4 border-surface-light relative z-10 shadow-lg group-hover:scale-110 transition-transform float-left mr-3 lg:float-none lg:mr-auto">
                                    {index + 1}
                                </div>
                                <div className="flex items-center lg:justify-center gap-2 min-h-10 lg:min-h-0">
                                    <h3 className="text-xl font-bold text-text-main dark:text-white">
                                        {step.title}
                                    </h3>
                                    {step.badge && (
                                        <span className="text-xs bg-gold text-primary-dark px-2 py-0.5 rounded-full -translate-y-2">{step.badge}</span>
                                    )}
                                </div>
                                <ul className="clear-left lg:clear-none space-y-2 lg:space-y-3 text-sm text-text-sub dark:text-gray-400 mt-3 lg:mt-4">
                                    {step.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <MdCheck className="text-primary text-base shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <a href="#valoracion" className="inline-block">
                            <Button variant="secondary" size="lg" className="uppercase tracking-wider gap-2">
                                Solicitar valoración gratuita
                                <HiArrowRight className="text-xl" />
                            </Button>
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    );
}
