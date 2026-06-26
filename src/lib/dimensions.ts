import { getCropRatioValue } from "./crop";
import type { CropRatio } from "./types";

export const DEFAULT_PATTERN_WIDTH = 64;
export const DEFAULT_PATTERN_HEIGHT = 64;
export const MAX_PATTERN_CELLS = 15_000;

export type DimensionValidationResult =
  | { valid: true; width: number; height: number }
  | { valid: false; message: string };

export function validateDimensions(
  widthValue: string | number,
  heightValue: string | number,
): DimensionValidationResult {
  const width = Number(widthValue);
  const height = Number(heightValue);

  if (!Number.isFinite(width) || !Number.isFinite(height)) {
    return { valid: false, message: "宽度和高度必须是数字。" };
  }

  if (!Number.isInteger(width) || !Number.isInteger(height)) {
    return { valid: false, message: "宽度和高度必须是整数。" };
  }

  if (width <= 0 || height <= 0) {
    return { valid: false, message: "宽度和高度必须大于 0。" };
  }

  if (width * height > MAX_PATTERN_CELLS) {
    return {
      valid: false,
      message: `图纸最多支持 ${MAX_PATTERN_CELLS.toLocaleString("zh-CN")} 个拼豆。`,
    };
  }

  return { valid: true, width, height };
}

export function calculateDefaultDimensions(
  imageWidth: number,
  imageHeight: number,
  cropRatio: CropRatio = "original",
): { width: number; height: number } {
  if (imageWidth <= 0 || imageHeight <= 0) {
    return { width: DEFAULT_PATTERN_WIDTH, height: DEFAULT_PATTERN_HEIGHT };
  }

  const ratio = getCropRatioValue(cropRatio, imageWidth, imageHeight);
  let width = Math.max(1, Math.round(Math.sqrt(MAX_PATTERN_CELLS * ratio)));
  let height = Math.max(1, Math.round(width / ratio));

  while (width * height > MAX_PATTERN_CELLS) {
    if (width / height > ratio) {
      width -= 1;
    } else {
      height -= 1;
    }
  }

  return { width, height };
}
