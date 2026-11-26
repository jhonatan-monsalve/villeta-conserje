/**
 * Envía eventos a Google Tag Manager (dataLayer).
 * En GTM, un activador de "Evento personalizado" los reenvía a Google Analytics 4.
 */
type EventParams = Record<string, string | number | undefined>;

declare global {
    interface Window {
        dataLayer?: Record<string, unknown>[];
    }
}

export function trackEvent(event: string, params: EventParams = {}) {
    if (typeof window === "undefined") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/**
 * Actualiza Google Consent Mode v2 según la elección del banner de cookies.
 * GTM solo reconoce los comandos de consentimiento si se envía un objeto `arguments` real.
 */
function gtag(..._args: unknown[]) {
    window.dataLayer = window.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments as unknown as Record<string, unknown>);
}

export function updateConsent(granted: boolean) {
    if (typeof window === "undefined") return;
    const value = granted ? "granted" : "denied";
    gtag("consent", "update", {
        ad_storage: value,
        ad_user_data: value,
        ad_personalization: value,
        analytics_storage: value,
    });
}
