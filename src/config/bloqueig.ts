// Interruptors per amagar de manera temporal contingut que encara no és real.
// No s'esborra res: posa un valor a `false` i la part corresponent torna a la normalitat.
export const bloqueig = {
  // Substitueix les imatges de contingut per un missatge (el logo i el fons de marca es mantenen).
  // Les fotos reals de la galeria de Sanity (inici i Galeria › Club) porten data-imatge-real i sempre es veuen.
  imatges: true,
  // Pàgines d'esdeveniments atenuades, amb un avís que desapareix tot sol
  esdeveniments: true,
};

export const missatgeImatges = "Imatges no disponibles actualment";

// Avisos de "Última hora" que no es mostren encara que estiguin actius a Sanity (per _id).
// Treu l'_id de la llista (o desactiva l'avís a Sanity) quan ja no calgui amagar-lo.
export const avisosAmagats = [
  "bddfc3ba-da0c-4e41-9117-5d4d9eff7b9e", // PÀGINA WEB EN PROVES
];
