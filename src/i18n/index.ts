// Idiomes de la web. El català és l'idioma per defecte i va sense prefix (/equips);
// el castellà i l'anglès porten prefix (/es/equips, /en/equips).
// src/middleware.ts treu el prefix, desa l'idioma a Astro.locals i serveix la mateixa pàgina.
// Els textos de cada component són al mateix component: { ca: {...}, es: {...}, en: {...} }[idioma].
// El contingut que ve de Sanity (equips, esdeveniments, àlbums…) només s'escriu en català: el tradueix src/i18n/contingut.ts.

export const IDIOMES = ["ca", "es", "en"] as const;
export type Idioma = (typeof IDIOMES)[number];
export const IDIOMA_PER_DEFECTE: Idioma = "ca";

export const NOMS_IDIOMES: Record<Idioma, string> = {
  ca: "Català",
  es: "Español",
  en: "English",
};

export const esIdioma = (valor: string | undefined): valor is Idioma =>
  !!valor && (IDIOMES as readonly string[]).includes(valor);

// Treu la barra final ("/equips/" → "/equips"), excepte a l'arrel
export const normalitzaRuta = (ruta: string) => ruta.replace(/\/+$/, "") || "/";

type AmbLocals = { locals: App.Locals };

// Idioma de la petició actual
export const idiomaDe = (Astro: AmbLocals): Idioma => Astro.locals.idioma ?? IDIOMA_PER_DEFECTE;

// Ruta de la pàgina actual sense el prefix d'idioma ("/es/equips" → "/equips")
export const rutaDe = (Astro: AmbLocals): string => Astro.locals.ruta ?? "/";

// Afegeix el prefix d'idioma a una ruta interna ("/equips" → "/es/equips").
// Els enllaços externs, mailto:, # i similars es retornen tal qual.
export function ruta(idioma: Idioma, cami: string | undefined): string | undefined {
  if (!cami || idioma === IDIOMA_PER_DEFECTE || !cami.startsWith("/") || cami.startsWith("//")) return cami;
  return cami === "/" ? `/${idioma}` : `/${idioma}${cami}`;
}
