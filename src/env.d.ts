/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

// Idioma de la petició i ruta sense prefix d'idioma (els posa src/middleware.ts)
declare namespace App {
  interface Locals {
    idioma: import("./i18n").Idioma;
    ruta: string;
  }
}
