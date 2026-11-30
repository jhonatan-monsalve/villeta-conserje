import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import dynamic from 'next/dynamic';
import Script from "next/script";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config/siteConfig";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";

// Dynamic imports for non-critical UI components
const FloatingWhatsApp = dynamic(() => import("@/components/ui/buttons/FloatingWhatsApp").then(mod => ({ default: mod.FloatingWhatsApp })), {
    ssr: false,
});

const CookieConsent = dynamic(() => import("@/components/ui/CookieConsent").then(mod => ({ default: mod.CookieConsent })), {
    ssr: false,
});

// Configuración de fuentes de Google para optimizar el rendimiento visual.
// 'display: swap' asegura que el texto sea legible antes de que se cargue la fuente personalizada.
const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400", "600"],
    variable: "--font-montserrat",
    display: "swap",
});

export const viewport: Viewport = {
    themeColor: "#10221a",
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    viewportFit: "cover",
};

export const metadata: Metadata = {
    metadataBase: new URL('https://villetaconserje.com'),
    title: {
        default: `${SITE_CONFIG.name} | Administración de Fincas en Airbnb Villeta`,
        template: `%s | ${SITE_CONFIG.name}`
    },
    description: "Gestión integral de fincas de lujo en Villeta, Cundinamarca. Especialistas en Airbnb, maximizamos tu rentabilidad con estándar de Superanfitrión.",
    keywords: ["administración de fincas villeta", "airbnb villeta", "gestión propiedades lujo", "superanfitrión airbnb colombia", "turismo villeta"],
    verification: {
        google: "UCf8Je8y8pqqSOtVJ8bhPV-kCRYGLB02Bd4_iu7kTP0",
    },
    formatDetection: {
        telephone: false,
    },
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: SITE_CONFIG.name,
    },
    openGraph: {
        title: `${SITE_CONFIG.name} | Gestión de Fincas de Lujo en Airbnb`,
        description: "Gestión integral de fincas de lujo en Villeta, Cundinamarca. Maximizamos tus ingresos en Airbnb con servicio 5 estrellas y estándar de Superanfitrión.",
        url: 'https://villetaconserje.com',
        siteName: SITE_CONFIG.name,
        images: [
            {
                url: 'https://villetaconserje.com/images/og-villeta-conserje.jpg',
                width: 1200,
                height: 630,
                alt: 'Villeta Conserje - Gestión Profesional de Fincas en Airbnb Villeta',
                type: 'image/jpeg',
            }
        ],
        locale: 'es_CO',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: `${SITE_CONFIG.name} | Gestión de Fincas en Airbnb`,
        description: "Administración integral de fincas de lujo en Villeta, Cundinamarca. Especialistas en Airbnb con estándar Superanfitrión.",
        images: ['https://villetaconserje.com/images/og-villeta-conserje.jpg'],
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: '48x48' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
            { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        ],
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        ],
        shortcut: '/favicon.ico',
    },
    robots: {
        index: true,
        follow: true,
    },
};

import { AirbnbStatsProvider } from '@/contexts/AirbnbStatsContext';
import { ClickTracker } from '@/components/analytics/ClickTracker';

/**
 * RootLayout: Componente que envuelve toda la aplicación.
 * Gestiona el SEO global, scripts de analíticas y la estructura base del DOM.
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es-CO" className={`${playfair.variable} ${montserrat.variable}`}>
            <head>
                {/* Preconnect to external domains for faster resource loading */}
                <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
                <link rel="dns-prefetch" href="https://www.google-analytics.com" />
                <meta name="msvalidate.01" content="5DB77B5F50340A1EF50C3598226E9E94" />

            </head>
            <body className="font-sans antialiased bg-background text-foreground">
                {/* Skip link — WCAG 2.4.1 Bypass Blocks: permite a usuarios de teclado saltar la navegación */}
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
                >
                    Saltar al contenido principal
                </a>
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-5HFRPSX4"
                        height="0"
                        width="0"
                        title="Google Tag Manager"
                        style={{ display: "none", visibility: "hidden" }}
                    />
                </noscript>

                {/* 
                  Google Tag Manager: Optimizado para no bloquear el renderizado inicial.
                  Se carga después de la interacción del usuario para mejorar LCP y FCP.
                */}
                {/*
                  Google Consent Mode v2: en Europa (EEE, Reino Unido y Suiza) las cookies quedan
                  denegadas hasta que el usuario acepte; en el resto de regiones se conceden.
                  Siempre respeta la elección guardada en localStorage ("cookie-consent").
                */}
                <Script
                    id="gtm-script"
                    strategy="afterInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
                        gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
                        try{var c=localStorage.getItem('cookie-consent');var g=c==='accepted'?'granted':(c==='rejected'?'denied':null);if(g){gtag('consent','update',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g});}}catch(e){}
                        /* GTM se carga en la primera interacción (scroll, toque, clic o tecla) o, si no la hay,
                           5 s después de cargar la página (en tiempo inactivo). Así no bloquea la carga inicial. */
                        var gtmLoaded = false;
                        var gtmEvents = ['scroll','pointerdown','touchstart','keydown'];
                        function loadGTM() {
                            if (gtmLoaded) return;
                            gtmLoaded = true;
                            gtmEvents.forEach(function(ev) { window.removeEventListener(ev, loadGTM); });
                            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                            })(window,document,'script','dataLayer','GTM-5HFRPSX4');
                        }
                        gtmEvents.forEach(function(ev) { window.addEventListener(ev, loadGTM, { once: true, passive: true }); });
                        function armGTMFallback() {
                            setTimeout(function() {
                                if (window.requestIdleCallback) { window.requestIdleCallback(loadGTM, { timeout: 2000 }); }
                                else { loadGTM(); }
                            }, 5000);
                        }
                        if (document.readyState === 'complete') {
                            armGTMFallback();
                        } else {
                            window.addEventListener('load', armGTMFallback);
                        }
                        `,
                    }}
                />

                {/* Schema Markup SEO Local - LocalBusiness (sin aggregateRating: Google no muestra estrellas autoasignadas) */}
                <script
                    id="local-business-schema"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LodgingBusiness",
                            "name": SITE_CONFIG.name,
                            "description": "Gestión integral y profesional de fincas de lujo en Villeta, Cundinamarca para alquiler vacacional en Airbnb. Servicio de Superanfitrión con estándar 5 estrellas.",
                            "url": "https://villetaconserje.com",
                            "telephone": `+57${SITE_CONFIG.whatsapp}`,
                            "email": SITE_CONFIG.email,
                            "priceRange": "$$$",
                            "image": "https://villetaconserje.com/images/og-villeta-conserje.jpg",
                            "logo": "https://villetaconserje.com/logotipo.png",
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Villeta",
                                "addressLocality": "Villeta",
                                "addressRegion": "Cundinamarca",
                                "postalCode": "252211",
                                "addressCountry": "CO"
                            },
                            "geo": {
                                "@type": "GeoCoordinates",
                                "latitude": "5.0119",
                                "longitude": "-74.4716"
                            },
                            "openingHoursSpecification": [
                                {
                                    "@type": "OpeningHoursSpecification",
                                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                                    "opens": "08:00",
                                    "closes": "20:00"
                                }
                            ],
                            "areaServed": [
                                { "@type": "City", "name": "Villeta" },
                                { "@type": "Place", "name": "Vereda Salitre Negro" },
                                { "@type": "Place", "name": "Vereda Cune" },
                                { "@type": "Place", "name": "Vereda Maní" },
                                { "@type": "Place", "name": "Vereda Bagazal" },
                                { "@type": "Place", "name": "Vereda Salitre Blanco" },
                                { "@type": "Place", "name": "Vereda Payandé" },
                                { "@type": "Place", "name": "Conjunto Campestre Los Cámbulos" },
                                { "@type": "Place", "name": "Conjunto Residencial Hacienda Dos Maderos" }
                            ],
                            "hasOfferCatalog": {
                                "@type": "OfferCatalog",
                                "name": "Servicios de Gestión Airbnb",
                                "itemListElement": [
                                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gestión Integral Airbnb" } },
                                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Limpieza Profesional 47 Puntos" } },
                                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fotografía Profesional de Propiedades" } },
                                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pricing Dinámico (Yield Management)" } },
                                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mantenimiento Preventivo" } }
                                ]
                            },
                            "sameAs": [
                                SITE_CONFIG.links.airbnb_listing,
                                "https://www.airbnb.com.co/users/profile/1470722789148483549"
                            ],
                            "knowsAbout": ["Gestión Airbnb Villeta", "Superanfitrión Colombia", "Alquiler Vacacional Cundinamarca", "Yield Management Fincas"]
                        })
                    }}
                />

                <AirbnbStatsProvider>
                    <Header />
                    <main id="main-content" tabIndex={-1} className="outline-none">
                        {children}
                    </main>
                    <Footer />
                    <FloatingWhatsApp />
                    <CookieConsent />
                    <ClickTracker />
                </AirbnbStatsProvider>
            </body>
        </html>
    );
}
