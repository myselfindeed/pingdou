import type { CropRatio, CropRect } from "./types";

const RATIO_VALUES: Record<Exclude<CropRatio, "original">, number> = {
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "16:9": 16 / 9,
};

export function getCropRatioValue(
  ratio: CropRatio,
  imageWidth: number,
  imageHeight: number,
): number {
  if (ratio === "original") {
    return imageWidth / imageHeight;
  }

  return RATIO_VALUES[ratio];
}

export function calculateCropRect(
  imageWidth: number,
  imageHeight: number,
  ratio: CropRatio,
): CropRect {
  const targetRatio = getCropRatioValue(ratio, imageWidth, imageHeight);
  const imageRatio = imageWidth / imageHeight;

  if (imageRatio > targetRatio) {
    const width = imageHeight * targetRatio;
    return {
      x: (imageWidth - width) / 2,
      y: 0,
      width,
      height: imageHeight,
    };
  }

  const height = imageWidth / targetRatio;
  return {
    x: 0,
    y: (imageHeight - height) / 2,
    width: imageWidth,
    height,
  };
}
