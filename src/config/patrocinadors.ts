// Dades de patrocinadors que el projecte sobreescriu respecte a Sanity:
// - logo: versió en blanc per al fons blau del club (public/patrocinadors/)
// - web: adreça on porta el patrocinador
// Quan s'actualitzin al Studio (logo PNG amb fons transparent i enllaç correcte), es poden treure d'aquí.
export const patrocinadorsLocals: Record<string, { logo?: string; web?: string }> = {
  "Universitat Europea": {
    logo: "/patrocinadors/universitat-europea-blanc.png",
    web: "https://www.euniv-online.com/",
  },
};

export const logoLocal = (nom: string) => patrocinadorsLocals[nom]?.logo;
export const webDe = (nom: string, link?: string) => patrocinadorsLocals[nom]?.web ?? link;
// "https://www.euniv-online.com/" → "euniv-online.com"
export const dominiDe = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : "");
