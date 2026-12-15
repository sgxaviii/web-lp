// Traducció del contingut que ve de Sanity (equips, avisos, esdeveniments, àlbums…).
// (Els textos fixos de cada pàgina no són aquí: són al mateix component, { ca, es, en }[idioma].)
//
// - campTraduit(): textos que al Studio tenen camps propis en castellà i en anglès («descripcio», «descripcioEs»,
//   «descripcioEn»): descripcions d'equips, d'activitats i del casal, i avisos. Els crea base-dades/schemaTypes/traduccions.js.
// - tradueix(): la resta, que al Studio només s'escriu en català: frases curtes de la llista FRASES (mateix text en
//   català → traducció) i textos amb un format conegut: horaris, dates, preus, temporades i descripcions d'àlbums.
// - nomEquip(): noms i categories d'equip, paraula per paraula («Sènior A Masculí» → «Sénior A Masculino»), de
//   manera que els equips nous de cada temporada surten traduïts sense tocar res.
// - llistaNoms(): «Naia i Nora» → «Naia y Nora».
//
// Si un text no té traducció, surt en català. Els noms propis (clubs rivals, adreces de les pistes, persones) no es
// tradueixen.
import { IDIOMA_PER_DEFECTE, type Idioma } from "./index";

type Traduit = Exclude<Idioma, "ca">;
type Frase = { ca: string; es: string; en: string };

const FRASES: Frase[] = [
  // Noms que no es tradueixen paraula per paraula
  { ca: "Més que bàsquet", es: "Más que baloncesto", en: "More than basketball" },

  // Llocs
  { ca: "Poliesportiu Municipal", es: "Polideportivo Municipal", en: "Municipal Sports Hall" },
  { ca: "Pavelló Municipal", es: "Pabellón Municipal", en: "Municipal Sports Hall" },
  { ca: "Pavelló AEB La Palma", es: "Pabellón AEB La Palma", en: "AEB La Palma Sports Hall" },
  { ca: "Pistes Exteriors i Pavelló AEB La Palma", es: "Pistas Exteriores y Pabellón AEB La Palma", en: "Outdoor Courts and AEB La Palma Sports Hall" },
  { ca: "Pistes Exteriors del Club (en cas de pluja, al Pavelló Cobert)", es: "Pistas Exteriores del Club (en caso de lluvia, en el Pabellón Cubierto)", en: "Club Outdoor Courts (if it rains, in the indoor Sports Hall)" },
  { ca: "Pati Escola Solell", es: "Patio de la Escuela Solell", en: "Solell School Playground" },

  // Esdeveniments: categories i etiquetes
  { ca: "Esdeveniment club", es: "Evento del club", en: "Club event" },
  { ca: "Esdeveniment esportiu", es: "Evento deportivo", en: "Sports event" },
  { ca: "Us hi esperem!", es: "¡Os esperamos!", en: "See you there!" },
  { ca: "Inscripcions Obertes", es: "Inscripciones Abiertas", en: "Registration Open" },
  { ca: "Últimes Places", es: "Últimas Plazas", en: "Last Places" },
  { ca: "Complet", es: "Completo", en: "Full" },

  // Casal d'estiu
  { ca: "Casal d'Estiu", es: "Casal de Verano", en: "Summer Camp" },
  {
    ca: "El millor estiu es viu a la pista! Un casal esportiu dissenyat per a nens i nenes de 4 a 16 anys que vulguin gaudir del bàsquet.",
    es: "¡El mejor verano se vive en la pista! Un casal deportivo diseñado para niños y niñas de 4 a 16 años que quieran disfrutar del baloncesto.",
    en: "The best summer is on court! A sports camp designed for boys and girls aged 4 to 16 who want to enjoy basketball.",
  },
  { ca: "Jocs d'aigua i piscina", es: "Juegos de agua y piscina", en: "Water games and pool" },
  { ca: "Bàsquet i tecnificació", es: "Baloncesto y tecnificación", en: "Basketball and skills training" },
  { ca: "Valors i cohesió", es: "Valores y cohesión", en: "Values and team spirit" },
  { ca: "Servei d'acollida", es: "Servicio de acogida", en: "Early drop-off service" },
  { ca: "Entrenaments adaptats per a tots els nivells.", es: "Entrenamientos adaptados a todos los niveles.", en: "Training sessions for every level." },
  { ca: "Horari General (9:00 h a 13:30 h)", es: "Horario General (9:00 h a 13:30 h)", en: "Standard Hours (9:00 to 13:30)" },
  { ca: "10% de descompte a partir del segon germà/ana.", es: "10 % de descuento a partir del segundo hermano/a.", en: "10% discount from the second sibling onwards." },
  { ca: "5% de descompte per a socis i jugadors en actiu del club.", es: "5 % de descuento para socios y jugadores en activo del club.", en: "5% discount for members and current club players." },

  // Torneig 3x3 i sopar
  { ca: "Samarreta tècnica", es: "Camiseta técnica", en: "Performance T-shirt" },
  { ca: "Cantimplora del club", es: "Cantimplora del club", en: "Club water bottle" },
  { ca: "Plat 1", es: "Plato 1", en: "Dish 1" },
  { ca: "Plat 2", es: "Plato 2", en: "Dish 2" },
  { ca: "Postre", es: "Postre", en: "Dessert" },
  { ca: "12€ (fins a 12 anys)", es: "12€ (hasta 12 años)", en: "€12 (up to age 12)" },
  { ca: "Logo la palma", es: "Logo de La Palma", en: "La Palma logo" },
];

// Per comparar textos no compten les majúscules, els espais de més ni el tipus d'apòstrof
const clau = (text: string) => text.trim().replace(/\s+/g, " ").replace(/’/g, "'").toLowerCase();
const PER_CLAU = new Map(FRASES.map((frase) => [clau(frase.ca), frase]));

// Dona a la traducció les mateixes majúscules que l'original (TOT EN MAJÚSCULES, Inicial o minúscules)
function comLOriginal(original: string, traduccio: string) {
  if (original.length > 1 && original === original.toUpperCase() && original !== original.toLowerCase()) return traduccio.toUpperCase();
  const inicial = original.charAt(0);
  return inicial !== inicial.toLowerCase() ? traduccio.charAt(0).toUpperCase() + traduccio.slice(1) : traduccio;
}

function fraseExacta(idioma: Traduit, text: string) {
  const frase = PER_CLAU.get(clau(text));
  return frase && comLOriginal(text.trim(), frase[idioma]);
}

/* ── Textos amb un format conegut ─────────────────────────────────────────── */

const DIES: Record<string, Record<Traduit, string>> = {
  dilluns: { es: "Lunes", en: "Monday" }, dimarts: { es: "Martes", en: "Tuesday" }, dimecres: { es: "Miércoles", en: "Wednesday" },
  dijous: { es: "Jueves", en: "Thursday" }, divendres: { es: "Viernes", en: "Friday" }, dissabte: { es: "Sábado", en: "Saturday" },
  diumenge: { es: "Domingo", en: "Sunday" },
};
const MESOS: Record<string, Record<Traduit, string>> = {
  gener: { es: "enero", en: "January" }, febrer: { es: "febrero", en: "February" }, març: { es: "marzo", en: "March" },
  abril: { es: "abril", en: "April" }, maig: { es: "mayo", en: "May" }, juny: { es: "junio", en: "June" },
  juliol: { es: "julio", en: "July" }, agost: { es: "agosto", en: "August" }, setembre: { es: "septiembre", en: "September" },
  octubre: { es: "octubre", en: "October" }, novembre: { es: "noviembre", en: "November" }, desembre: { es: "diciembre", en: "December" },
};
const DIA = `(${Object.keys(DIES).join("|")})`;
const MES = `(${Object.keys(MESOS).join("|")})`;
const DE_MES = `(?:de |d')${MES}`;
const ANY = `(?: (?:de|del) (\\d{4}))?`;
const HORA = `(\\d{1,2}[:.]\\d{2}) ?h?`;

// Cada regla: format en català (text sencer) i com queda en cada idioma
type Regla = [RegExp, Record<Traduit, (...parts: string[]) => string>];
const regla = (format: string, es: (...p: string[]) => string, en: (...p: string[]) => string): Regla => [new RegExp(`^${format}$`, "i"), { es, en }];
const dia = (nom: string, idioma: Traduit) => DIES[nom.toLowerCase()][idioma];
const mes = (nom: string, idioma: Traduit) => MESOS[nom.toLowerCase()][idioma];
const si = (valor: string | undefined, text: string) => (valor ? text : "");

const REGLES: Regla[] = [
  // «Dilluns de 19:45 a 21:15 - Pavelló Municipal»
  regla(`${DIA} de ${HORA} a ${HORA}(?: - (.+))?`,
    (d, inici, fi, lloc) => `${dia(d, "es")} de ${inici} a ${fi}${si(lloc, ` - ${tradueix("es", lloc)}`)}`,
    (d, inici, fi, lloc) => `${dia(d, "en")} ${inici} to ${fi}${si(lloc, ` - ${tradueix("en", lloc)}`)}`),
  // «Dissabte, 20 de Juny de 2026», «15 d'Agost de 2026»
  regla(`(?:${DIA},? )?(\\d{1,2}) ${DE_MES}${ANY}`,
    (d, n, m, any) => `${si(d, d && `${dia(d, "es")}, `)}${n} de ${mes(m, "es")}${si(any, ` de ${any}`)}`,
    (d, n, m, any) => `${si(d, d && `${dia(d, "en")}, `)}${n} ${mes(m, "en")}${si(any, ` ${any}`)}`),
  // «Del 22 al 26 de Juny»
  regla(`Del (\\d{1,2}) al (\\d{1,2}) ${DE_MES}${ANY}`,
    (a, b, m, any) => `Del ${a} al ${b} de ${mes(m, "es")}${si(any, ` de ${any}`)}`,
    (a, b, m, any) => `${a} to ${b} ${mes(m, "en")}${si(any, ` ${any}`)}`),
  // «Del 29 de Juny al 3 de Juliol»
  regla(`Del (\\d{1,2}) ${DE_MES} al (\\d{1,2}) ${DE_MES}${ANY}`,
    (a, m1, b, m2, any) => `Del ${a} de ${mes(m1, "es")} al ${b} de ${mes(m2, "es")}${si(any, ` de ${any}`)}`,
    (a, m1, b, m2, any) => `${a} ${mes(m1, "en")} to ${b} ${mes(m2, "en")}${si(any, ` ${any}`)}`),
  // «Agost 2025»
  regla(`${MES}(?: de)? (\\d{4})`,
    (m, any) => `${comLOriginal("A", mes(m, "es"))} ${any}`,
    (m, any) => `${mes(m, "en")} ${any}`),
  regla(`A partir de les ${HORA}`, (h) => `A partir de las ${h} h`, (h) => `From ${h}`),
  regla(`Setmana (\\d+)`, (n) => `Semana ${n}`, (n) => `Week ${n}`),
  regla(`Temporada (\\d{2}/\\d{2})`, (t) => `Temporada ${t}`, (t) => `${t} season`),
  // Preus: «15€», «20€ per equip», «85€ / setmana»
  regla(`(\\d+(?:[.,]\\d+)?) ?€`, (n) => `${n}€`, (n) => `€${n}`),
  regla(`(\\d+(?:[.,]\\d+)?) ?€ per equip`, (n) => `${n}€ por equipo`, (n) => `€${n} per team`),
  regla(`(\\d+(?:[.,]\\d+)?) ?€ ?/ ?setmana`, (n) => `${n}€ / semana`, (n) => `€${n} / week`),
  regla(`Nascuts a partir del? (\\d{4})`, (any) => `Nacidos a partir de ${any}`, (any) => `Born in ${any} or later`),
  // Descripcions dels àlbums de fotos
  regla(`Recull de fotografies dels partits del (.+) durant la temporada (\\d{2}/\\d{2})`,
    (equip, t) => `Recopilación de fotografías de los partidos del ${nomEquip("es", equip)} durante la temporada ${t}`,
    (equip, t) => `Photos from the ${nomEquip("en", equip)} games in the ${t} season`),
  regla(`Recull de fotografies del torneig de 3x3 de (.+) de (\\d{4})`,
    (lloc, any) => `Recopilación de fotografías del torneo de 3x3 de ${lloc} de ${any}`,
    (lloc, any) => `Photos from the ${any} 3x3 tournament in ${lloc}`),
];

export function tradueix(idioma: Idioma, text: string): string;
export function tradueix(idioma: Idioma, text: string | null | undefined): string | null | undefined;
export function tradueix(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  const exacta = fraseExacta(idioma as Traduit, text);
  if (exacta) return exacta;
  const net = text.trim().replace(/\s+/g, " ").replace(/’/g, "'");
  for (const [format, sortida] of REGLES) {
    const parts = net.match(format);
    if (parts) return sortida[idioma as Traduit](...parts.slice(1));
  }
  return text;
}

// Camp amb traducció pròpia al Studio: el text de l'idioma si hi és; si no, la traducció automàtica o el català
export function campTraduit(idioma: Idioma, doc: Record<string, any> | null | undefined, camp: string): string | undefined {
  const propi = idioma === IDIOMA_PER_DEFECTE ? undefined : doc?.[`${camp}${idioma === "es" ? "Es" : "En"}`];
  return propi?.trim() || tradueix(idioma, doc?.[camp]) || undefined;
}

/* ── Noms i categories d'equip ────────────────────────────────────────────── */

// [paraula en català, castellà, anglès]
const PARAULES: [string, string, string][] = [
  ["sènior", "sénior", "senior"], ["júnior", "júnior", "junior"], ["cadet", "cadete", "cadet"],
  ["escola", "escuela", "school"], ["veterans", "veteranos", "veterans"],
  ["masculí", "masculino", "men"], ["masculina", "masculina", "men"],
  ["femení", "femenino", "women"], ["femenina", "femenina", "women"], ["mixte?", "mixto", "mixed"],
  ["blau", "azul", "blue"], ["groc", "amarillo", "yellow"], ["blanc", "blanco", "white"], ["taronja", "naranja", "orange"],
  ["primera", "primera", "first"], ["segona", "segunda", "second"], ["tercera", "tercera", "third"],
  ["categoria", "categoría", "division"], ["nivell", "nivel", "level"], ["any", "año", "year"],
  ["1r\\.?", "1.er", "1st"], ["2n\\.?", "2.º", "2nd"], ["1a\\.?", "1.ª", "1st"], ["2a\\.?", "2.ª", "2nd"], ["3a\\.?", "3.ª", "3rd"],
];
// Paraula sencera (\b no serveix amb lletres accentuades)
const REGLES_EQUIP = PARAULES.map(([ca, es, en]) => ({ cerca: new RegExp(`(?<![\\p{L}\\d])${ca}(?![\\p{L}\\d])`, "giu"), es, en }));

export function nomEquip(idioma: Idioma, text: string): string;
export function nomEquip(idioma: Idioma, text: string | null | undefined): string | null | undefined;
export function nomEquip(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  const cap = idioma as Traduit;
  const exacta = fraseExacta(cap, text);
  if (exacta) return exacta;
  // «Sots 25» / «SOTS-25» → «Sub-25» / «Under-25»
  let nom = text.replace(/(?<!\p{L})(sots)[- ]?(\d+)/giu, (_, sots, n) => `${comLOriginal(sots, cap === "es" ? "sub" : "under")}-${n}`);
  for (const { cerca, ...trad } of REGLES_EQUIP) nom = nom.replace(cerca, (paraula) => comLOriginal(paraula, trad[cap]));
  // En anglès, els equips de formació són «boys» i «girls», no «men» i «women»
  if (cap === "en" && /mini|infantil|cadet/i.test(nom)) {
    nom = nom.replace(/\bwomen\b/gi, (p) => comLOriginal(p, "girls")).replace(/\bmen\b/gi, (p) => comLOriginal(p, "boys"));
  }
  return nom;
}

/* ── Llistes de persones ──────────────────────────────────────────────────── */

// Entrenadors d'un equip: «Naia i Nora» → «Naia y Nora» / «Naia and Nora» (en castellà, «e» davant del so i)
export function llistaNoms(idioma: Idioma, text: string | null | undefined) {
  if (!text || idioma === IDIOMA_PER_DEFECTE) return text;
  if (idioma === "en") return text.replace(/ i /g, " and ");
  return text.replace(/ i (?=h?[ií](?![aeou]))/gi, " e ").replace(/ i /g, " y ");
}
