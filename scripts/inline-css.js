/**
 * Post-build: incrusta el CSS de Next (_next/static/css/*.css) dentro de cada HTML exportado en out/.
 * Así el primer pintado no espera a descargar la hoja de estilos (recurso que bloquea el render):
 * el HTML ya trae los estilos. El CSS del sitio es pequeño (~11 KB comprimido), por eso compensa
 * incrustarlo entero en lugar de calcular solo el "CSS crítico" (que requeriría dependencias extra).
 *
 * El <link> original se conserva con media="print" + onload, para que React/Next lo reconozcan al
 * hidratar y para la navegación del lado del cliente, sin bloquear el primer pintado.
 *
 * Uso: node scripts/inline-css.js   (se ejecuta automáticamente en "npm run build")
 */
const fs = require("fs");
const path = require("path");

const OUT = path.resolve(__dirname, "..", "out");
const cssCache = new Map();

function readCss(href) {
    if (!cssCache.has(href)) {
        const file = path.join(OUT, href.replace(/^\//, ""));
        cssCache.set(href, fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null);
    }
    return cssCache.get(href);
}

function walk(dir, files = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (entry.name === "_next") continue;
            walk(full, files);
        } else if (entry.name.endsWith(".html")) {
            files.push(full);
        }
    }
    return files;
}

let pages = 0;
let inlined = 0;
const LINK_RE = /<link rel="stylesheet" href="(\/_next\/static\/css\/[^"]+\.css)"([^>]*?)\/?>/g;

for (const file of walk(OUT)) {
    let html = fs.readFileSync(file, "utf8");
    let changed = false;
    html = html.replace(LINK_RE, (tag, href, rest) => {
        if (/media=/.test(rest)) return tag; // ya procesado
        const css = readCss(href);
        if (!css) return tag;
        changed = true;
        inlined++;
        const safeCss = css.replace(/<\/style/gi, "<\\/style");
        return `<style data-inline-href="${href}">${safeCss}</style>` +
            `<link rel="stylesheet" href="${href}"${rest} media="print" onload="this.media='all'"/>`;
    });
    if (changed) {
        fs.writeFileSync(file, html);
        pages++;
    }
}

console.log(`inline-css: ${inlined} hojas de estilo incrustadas en ${pages} páginas`);
