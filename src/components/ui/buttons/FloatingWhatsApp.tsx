"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/config/siteConfig";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingWhatsApp() {
    // En escritorio preferimos nueva pestaña (_blank); en dispositivos móviles (iOS/Android),
    // abrir en la misma (_self) activa el Universal Link directo a la app sin dejar pestañas vacías en Safari.
    const [target, setTarget] = useState<"_blank" | "_self">("_blank");

    useEffect(() => {
        if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
            setTarget("_self");
        }
    }, []);

    return (
        <>
            <a
                href={SITE_CONFIG.links.whatsapp_general}
                target={target}
                rel="noopener noreferrer"
                className="fixed z-[60] flex items-center group touch-manipulation"
                style={{
                    bottom: "calc(1.5rem + env(safe-area-inset-bottom, 0px))",
                    right: "calc(1.5rem + env(safe-area-inset-right, 0px))",
                }}
                aria-label="Contactar por WhatsApp"
                data-track-location="boton-flotante"
            >
                {/* Desktop/Tablet: Button with text */}
                <div className="hidden sm:flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white px-5 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group">
                    <FaWhatsapp className="text-2xl animate-heartbeat" />
                    <span className="font-bold text-sm tracking-wide">WhatsApp</span>
                </div>

                {/* Mobile: Just the icon */}
                <div className="sm:hidden flex items-center justify-center w-14 h-14 bg-whatsapp text-white rounded-full shadow-2xl active:scale-90 transition-transform">
                    <FaWhatsapp className="text-3xl animate-heartbeat" />
                </div>
            </a>

            <style jsx global>{`
                @keyframes heartbeat {
                    0% { transform: scale(1); }
                    15% { transform: scale(1.15); }
                    30% { transform: scale(1); }
                    45% { transform: scale(1.15); }
                    100% { transform: scale(1); }
                }
                /* Un solo latido a los 6 s para señalar el botón; después queda quieto (no compite con el contenido) */
                .animate-heartbeat {
                    animation: heartbeat 1.6s ease-in-out 6s 1;
                }
                @media (prefers-reduced-motion: reduce) {
                    .animate-heartbeat { animation: none; }
                }
            `}</style>
        </>
    );
}
