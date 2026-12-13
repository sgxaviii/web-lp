// Palmeres decoratives del fons (src/components/fons-club.astro).
// Es poden col·locar a mà amb l'editor visual: `npm run dev` i obrir http://localhost:4321/?palmeres
//
// - model: "a" (fulla llarga) o "b" (fulla més curta i corbada)
// - x, y: on cau l'arrel de la fulla, en % de la zona de contingut (pot sortir de la pantalla: <0 o >100)
// - mida: amplada en vw (es limita entre 140px i mida × 18px)
// - gir: graus. Sense mirall la fulla surt de l'arrel cap amunt a l'esquerra
// - sx / sy: 1 o -1 (mirall horitzontal / vertical)
// - opacitat: 0 a 1
// - nomesGran: només es mostra a partir de 768px (en mòbil hi ha poc espai)
export type Palmera = {
  model: "a" | "b";
  x: number;
  y: number;
  mida: number;
  gir: number;
  sx: 1 | -1;
  sy: 1 | -1;
  opacitat: number;
  nomesGran?: boolean;
};

export const palmeres: Palmera[] = [
  { model: "a", x: 114.3, y: 51.6, mida: 70, gir: 0, sx: 1, sy: -1, opacitat: 0.25 },
  { model: "a", x: -15, y: 54.6, mida: 70, gir: 1, sx: -1, sy: 1, opacitat: 0.25, nomesGran: true },
  { model: "a", x: 103.5, y: 42, mida: 37, gir: -1, sx: 1, sy: 1, opacitat: 0.25, nomesGran: true },
  { model: "a", x: 22.9, y: 101.4, mida: 28, gir: -105, sx: -1, sy: 1, opacitat: 0.26 },
  { model: "a", x: 22.5, y: 100.6, mida: 28, gir: 104, sx: 1, sy: 1, opacitat: 0.26 },
];

// Amplada CSS d'una palmera a partir de la seva mida (vw)
export const midaCss = (mida: number) => `clamp(140px, ${mida}vw, ${Math.round(mida * 18)}px)`;
