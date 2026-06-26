import type { BeadColor } from "./mardPalette";

export type CropRatio = "original" | "4:3" | "3:4" | "16:9";

export type MergeStrength = 0 | 20 | 50 | 75;

export type RgbColor = {
  r: number;
  g: number;
  b: number;
};

export type CropRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type BeadCell = {
  x: number;
  y: number;
  color: BeadColor;
};

export type BeadGrid = {
  width: number;
  height: number;
  cells: BeadCell[];
};

export type ColorCount = {
  color: BeadColor;
  count: number;
};

export type SourceImage = {
  fileName: string;
  url: string;
  width: number;
  height: number;
};
