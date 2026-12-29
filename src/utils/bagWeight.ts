/** Polyethylene film weighs about 0.92 g per cubic centimetre (LDPE; HDPE is about 0.95). */
const FILM_DENSITY = 0.92;

/** Left-to-right marks keep "30×40" from flipping inside Arabic text. */
export const sizeText = (width: number, height: number) => `${width}\u200E×\u200E${height}`;

/** The sizes (cm) and thicknesses of the bags-per-kilo table. */
export const TABLE_SIZES = [[20, 30], [25, 35], [30, 40], [35, 45], [40, 50]] as const;
export const TABLE_MICRONS = [40, 50, 60, 80] as const;

/**
 * Estimated weight in grams of a plastic bag: two faces of film, plus the side gussets.
 * Width, height and gusset in cm, thickness of one face in microns. The gusset is the depth of the
 * fold on each side; a fold is two layers, so both sides together add four depths of film to the
 * two widths. Leaves out handles and ink.
 */
export const bagWeight = (width: number, height: number, microns: number, gusset = 0) =>
  (width + 2 * gusset) * height * 2 * (microns / 10_000) * FILM_DENSITY;

export const bagsPerKilo = (width: number, height: number, microns: number, gusset = 0) =>
  Math.round(1000 / bagWeight(width, height, microns, gusset));
