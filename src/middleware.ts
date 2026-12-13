// Idioma de cada petició: /es/... i /en/... serveixen la mateixa pàgina que la ruta sense prefix,
// amb l'idioma desat a Astro.locals.idioma. /ca/... redirigeix a la ruta sense prefix.
import { defineMiddleware } from "astro:middleware";
import { esIdioma, IDIOMA_PER_DEFECTE, normalitzaRuta } from "./i18n";

export const onRequest = defineMiddleware((context, next) => {
  const parts = context.url.pathname.split("/");
  const prefix = parts[1];

  if (esIdioma(prefix)) {
    const sensePrefix = normalitzaRuta("/" + parts.slice(2).join("/"));
    if (prefix === IDIOMA_PER_DEFECTE) return context.redirect(sensePrefix + context.url.search, 301);
    // Adreces antigues (astro.config.mjs les redirigeix sense prefix): igual amb prefix d'idioma
    if (sensePrefix === "/club" || sensePrefix.startsWith("/club/")) return context.redirect(`/${prefix}`, 301);
    if (sensePrefix === "/multimedia") return context.redirect(`/${prefix}/galeria/club`, 301);
    context.locals.idioma = prefix;
    context.locals.ruta = sensePrefix;
    return next(sensePrefix + context.url.search);
  }

  context.locals.idioma = IDIOMA_PER_DEFECTE;
  context.locals.ruta = normalitzaRuta(context.url.pathname);
  return next();
});
