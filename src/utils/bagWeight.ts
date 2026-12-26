/** Polyethylene film weighs about 0.92 g per cubic centimetre (LDPE; HDPE is about 0.95). */
const FILM_DENSITY = 0.92;

/** Left-to-right marks keep "30×40" from flipping inside Arabic text. */
export const sizeText = (width: number, height: number) => `${width}\u200E×\u200E${height}`;

/**
 * Estimated weight in grams of a flat bag: two faces of film.
 * Width and height in cm, thickness of one face in microns. Leaves out gussets, handles and ink.
 */
export const bagWeight = (width: number, height: number, microns: number) =>
  width * height * 2 * (microns / 10_000) * FILM_DENSITY;

export const bagsPerKilo = (width: number, height: number, microns: number) =>
  Math.round(1000 / bagWeight(width, height, microns));
