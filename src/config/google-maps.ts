// Fitxes de Google Maps que fa servir la web. Amb l'identificador de lloc (placeId) els enllaços
// obren la fitxa concreta, no només l'adreça del carrer.

// ── La fitxa del club («AEB La Palma»): peu de pàgina i ressenyes a Contacte ──
const PLACE_ID_CLUB = "ChIJCVHRUm-FpBIRq3xZS1ZPL-U";

// Obre la fitxa del club a Google Maps (web o aplicació), amb les ressenyes
export const fitxaClub = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("AEB La Palma")}&query_place_id=${PLACE_ID_CLUB}`;

// Obre directament el formulari per escriure una ressenya del club (Google demana iniciar sessió)
export const ressenyaClub = `https://search.google.com/local/writereview?placeid=${PLACE_ID_CLUB}`;

// ── El poliesportiu on el club entrena i juga com a local (FCBQ: Poliesp. La Palma de Cervelló, c/ Canigó 9) ──
// A Google Maps es diu «Poliesportiu Municipal Primer d'Octubre».

export const POLIESPORTIU = {
  nom: "Poliesportiu Municipal Primer d'Octubre",
  poble: "La Palma de Cervelló",
  adreca: "Carrer del Canigó, 9, 08756 La Palma de Cervelló",
  placeId: "ChIJV6bKlUKFpBIRS1m2C4W1Hcw",
};

const cerca = `${POLIESPORTIU.nom}, ${POLIESPORTIU.poble}`;

// Enllaç que obre el poliesportiu a Google Maps (web o aplicació)
export const mapsPoliesportiu = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cerca)}&query_place_id=${POLIESPORTIU.placeId}`;

// Mapa interactiu per incrustar en un <iframe>, amb els rètols en l'idioma de la pàgina
export const mapaPoliesportiu = (idioma: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(cerca)}&z=16&hl=${idioma}&output=embed`;
