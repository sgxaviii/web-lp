import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import sanity from "@sanity/astro"; 
import vercel from "@astrojs/vercel"; // 🌟 Ara ho importem així

// https://astro.build/config
export default defineConfig({
  // Adreça pública de la web: d'aquí surten l'adreça canònica, les versions per idioma i la imatge per compartir
  site: "https://www.aeblapalma.cat",
  
  // Activem el mode SSR
  output: "server",

  // La secció Club es va treure (el contingut genèric és a l'inici): les adreces antigues hi porten
  redirects: {
    "/club": "/",
    "/club/quisom": "/",
    "/club/equipaments": "/",
    "/club/historia": "/",
    // Multimèdia ara és part de Galeria › Club
    "/multimedia": "/galeria/club",
  },
  adapter: vercel(),

  // Els estils van dins de cada pàgina (no en un fitxer a part): així sempre arriben amb la pàgina i mai es
  // veu la web sense estils (fons blanc i palmeres negres) si el fitxer CSS tarda o, just després de publicar
  // una versió nova, ja no existeix. Són uns 16 KB comprimits per pàgina.
  build: {
    inlineStylesheets: "always",
  },

  integrations: [
    mdx(), 
    sitemap(), 
    icon(), 
    sanity({
      projectId: "mytf86dr", // Substitueix pel teu ID real
      dataset: "production",
      useCdn: false, 
      apiVersion: "2026-07-13",
    })
  ],
  
  vite: {
    plugins: [tailwindcss()],
  },
});

 