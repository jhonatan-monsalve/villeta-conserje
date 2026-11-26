import type { ReactNode } from "react";

/**
 * Envuelve enlaces de correo entre los comentarios <!--email_off--> y <!--/email_off-->
 * para que la ofuscación de correos de Cloudflare no los reescriba a
 * /cdn-cgi/l/email-protection (que Ahrefs y otros rastreadores ven como enlace roto).
 * Los span llevan `hidden` para no ocupar espacio en contenedores flex/grid.
 */
export function EmailOff({ children }: { children: ReactNode }) {
    return (
        <>
            <span hidden dangerouslySetInnerHTML={{ __html: "<!--email_off-->" }} />
            {children}
            <span hidden dangerouslySetInnerHTML={{ __html: "<!--/email_off-->" }} />
        </>
    );
}
