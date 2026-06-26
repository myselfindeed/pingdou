import { MARD_221_PALETTE, type BeadColor } from "./mardPalette";
import type { BeadGrid, ColorCount, MergeStrength, RgbColor } from "./types";

export type LabColor = {
  l: number;
  a: number;
  b: number;
};

export function parseHexColor(hex: string): RgbColor {
  const normalized = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`Invalid HEX color: ${hex}`);
  }

  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

export function rgbToLab({ r, g, b }: RgbColor): LabColor {
  const [linearR, linearG, linearB] = [r, g, b].map((channel) => {
    const value = channel / 255;
    return value > 0.04045 ? ((value + 0.055) / 1.055) ** 2.4 : value / 12.92;
  });

  const x = (linearR * 0.4124 + linearG * 0.3576 + linearB * 0.1805) / 0.95047;
  const y = (linearR * 0.2126 + linearG * 0.7152 + linearB * 0.0722) / 1;
  const z = (linearR * 0.0193 + linearG * 0.1192 + linearB * 0.9505) / 1.08883;

  const [fx, fy, fz] = [x, y, z].map((value) =>
    value > 0.008856 ? Math.cbrt(value) : 7.787 * value + 16 / 116,
  );

  return {
    l: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
  };
}

export function ciede2000(left: LabColor, right: LabColor): number {
  const degreesToRadians = Math.PI / 180;
  const radiansToDegrees = 180 / Math.PI;
  const kL = 1;
  const kC = 1;
  const kH = 1;

  const c1 = Math.sqrt(left.a ** 2 + left.b ** 2);
  const c2 = Math.sqrt(right.a ** 2 + right.b ** 2);
  const cMean = (c1 + c2) / 2;
  const g = 0.5 * (1 - Math.sqrt(cMean ** 7 / (cMean ** 7 + 25 ** 7)));
  const a1Prime = (1 + g) * left.a;
  const a2Prime = (1 + g) * right.a;
  const c1Prime = Math.sqrt(a1Prime ** 2 + left.b ** 2);
  const c2Prime = Math.sqrt(a2Prime ** 2 + right.b ** 2);
  const cPrimeMean = (c1Prime + c2Prime) / 2;

  const h1Prime = normalizeDegrees(Math.atan2(left.b, a1Prime) * radiansToDegrees);
  const h2Prime = normalizeDegrees(Math.atan2(right.b, a2Prime) * radiansToDegrees);
  const deltaLPrime = right.l - left.l;
  const deltaCPrime = c2Prime - c1Prime;
  const deltahPrime = calculateDeltaHue(c1Prime, c2Prime, h1Prime, h2Prime);
  const deltaHPrime =
    2 * Math.sqrt(c1Prime * c2Prime) * Math.sin((deltahPrime / 2) * degreesToRadians);

  const lPrimeMean = (left.l + right.l) / 2;
  const hPrimeMean = calculateMeanHue(c1Prime, c2Prime, h1Prime, h2Prime);
  const t =
    1 -
    0.17 * Math.cos((hPrimeMean - 30) * degreesToRadians) +
    0.24 * Math.cos(2 * hPrimeMean * degreesToRadians) +
    0.32 * Math.cos((3 * hPrimeMean + 6) * degreesToRadians) -
    0.2 * Math.cos((4 * hPrimeMean - 63) * degreesToRadians);
  const deltaTheta = 30 * Math.exp(-(((hPrimeMean - 275) / 25) ** 2));
  const rC = 2 * Math.sqrt(cPrimeMean ** 7 / (cPrimeMean ** 7 + 25 ** 7));
  const sL =
    1 + (0.015 * (lPrimeMean - 50) ** 2) / Math.sqrt(20 + (lPrimeMean - 50) ** 2);
  const sC = 1 + 0.045 * cPrimeMean;
  const sH = 1 + 0.015 * cPrimeMean * t;
  const rT = -Math.sin(2 * deltaTheta * degreesToRadians) * rC;

  return Math.sqrt(
    (deltaLPrime / (kL * sL)) ** 2 +
      (deltaCPrime / (kC * sC)) ** 2 +
      (deltaHPrime / (kH * sH)) ** 2 +
      rT * (deltaCPrime / (kC * sC)) * (deltaHPrime / (kH * sH)),
  );
}

export function findNearestPaletteColor(
  color: RgbColor,
  palette: BeadColor[] = MARD_221_PALETTE,
): BeadColor {
  if (palette.length === 0) {
    throw new Error("Palette must contain at least one color.");
  }

  const lab = rgbToLab(color);
  return palette.reduce((nearest, candidate) =>
    ciede2000(lab, rgbToLab(candidate.rgb)) < ciede2000(lab, rgbToLab(nearest.rgb))
      ? candidate
      : nearest,
  );
}

export function getPaletteForMergeStrength(strength: MergeStrength): BeadColor[] {
  if (strength === 0) {
    return MARD_221_PALETTE;
  }

  const representatives: BeadColor[] = [];

  for (const color of MARD_221_PALETTE) {
    const colorLab = rgbToLab(color.rgb);
    const matchingRepresentative = representatives.some(
      (representative) => ciede2000(colorLab, rgbToLab(representative.rgb)) <= strength,
    );

    if (!matchingRepresentative) {
      representatives.push(color);
    }
  }

  return representatives;
}

function normalizeDegrees(degrees: number): number {
  return degrees >= 0 ? degrees % 360 : (degrees % 360) + 360;
}

function calculateDeltaHue(
  c1Prime: number,
  c2Prime: number,
  h1Prime: number,
  h2Prime: number,
): number {
  if (c1Prime * c2Prime === 0) {
    return 0;
  }

  const difference = h2Prime - h1Prime;
  if (Math.abs(difference) <= 180) {
    return difference;
  }

  return difference > 180 ? difference - 360 : difference + 360;
}

function calculateMeanHue(
  c1Prime: number,
  c2Prime: number,
  h1Prime: number,
  h2Prime: number,
): number {
  if (c1Prime * c2Prime === 0) {
    return h1Prime + h2Prime;
  }

  if (Math.abs(h1Prime - h2Prime) <= 180) {
    return (h1Prime + h2Prime) / 2;
  }

  return h1Prime + h2Prime < 360 ? (h1Prime + h2Prime + 360) / 2 : (h1Prime + h2Prime - 360) / 2;
}

export function aggregateColorCounts(grid: BeadGrid): ColorCount[] {
  const counts = new Map<string, ColorCount>();

  for (const cell of grid.cells) {
    const current = counts.get(cell.color.code);
    if (current) {
      current.count += 1;
    } else {
      counts.set(cell.color.code, { color: cell.color, count: 1 });
    }
  }

  return Array.from(counts.values()).sort((a, b) =>
    a.color.code.localeCompare(b.color.code, undefined, { numeric: true }),
  );
}
