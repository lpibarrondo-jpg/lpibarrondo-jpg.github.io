// @ts-check
import { defineConfig } from 'astro/config';

// Dirección pública de la web. Cuando conectes tu dominio, cámbiala (p. ej. https://luisperezibarrondo.es)
// y añade el archivo public/CNAME con el dominio.
export default defineConfig({
  site: 'https://lpibarrondo-jpg.github.io',
  devToolbar: { enabled: false },
});
