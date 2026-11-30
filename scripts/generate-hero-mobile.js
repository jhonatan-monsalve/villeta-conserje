/**
 * Genera las fotos del Hero recortadas en vertical para móvil.
 * En móvil el Hero es ~375x930 px y la foto horizontal se recorta al centro con object-cover:
 * servir ya el recorte central (misma zona visible, misma resolución) evita descargar 1200 px
 * que nunca se ven. Resultado: public/hero/<nombre>-mobile.webp
 *
 * Uso: node scripts/generate-hero-mobile.js
 */
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const ASPECT = 0.45; // ancho / alto del recorte (algo más ancho que la pantalla para que object-cover no amplíe)
const PHOTOS = [
    { src: "public/images/casa-bellevue/bellevue-1.jpg", out: "public/hero/bellevue-1-mobile.webp" },
    { src: "public/images/casa-bambu/bambu-1.jpg", out: "public/hero/bambu-1-mobile.webp" },
];

(async () => {
    for (const { src, out } of PHOTOS) {
        const input = path.resolve(__dirname, "..", src);
        const output = path.resolve(__dirname, "..", out);
        fs.mkdirSync(path.dirname(output), { recursive: true });
        const { width, height } = await sharp(input).metadata();
        const cropW = Math.min(width, Math.round(height * ASPECT));
        const left = Math.round((width - cropW) / 2);
        await sharp(input)
            .extract({ left, top: 0, width: cropW, height })
            .webp({ quality: 72 })
            .toFile(output);
        const kb = Math.round(fs.statSync(output).size / 1024);
        console.log(`${out}: ${cropW}x${height}, ${kb} KB`);
    }
})();
