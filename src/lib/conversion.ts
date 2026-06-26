import { findNearestPaletteColor, getPaletteForMergeStrength } from "./color";
import { createCroppedImageData } from "./image";
import type { BeadGrid, CropRatio, MergeStrength, SourceImage } from "./types";

export type ConversionOptions = {
  sourceImage: SourceImage;
  cropRatio: CropRatio;
  width: number;
  height: number;
  mergeStrength: MergeStrength;
};

export async function convertImageToBeadGrid({
  sourceImage,
  cropRatio,
  width,
  height,
  mergeStrength,
}: ConversionOptions): Promise<BeadGrid> {
  const imageData = await createCroppedImageData(
    sourceImage.url,
    sourceImage.width,
    sourceImage.height,
    cropRatio,
    width,
    height,
  );
  return imageDataToBeadGrid(imageData, width, height, mergeStrength);
}

export function imageDataToBeadGrid(
  imageData: ImageData,
  width: number,
  height: number,
  mergeStrength: MergeStrength,
): BeadGrid {
  const palette = getPaletteForMergeStrength(mergeStrength);
  const cells = [];

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = (y * width + x) * 4;
      const alpha = imageData.data[index + 3] / 255;
      const rgb = {
        r: Math.round(imageData.data[index] * alpha + 255 * (1 - alpha)),
        g: Math.round(imageData.data[index + 1] * alpha + 255 * (1 - alpha)),
        b: Math.round(imageData.data[index + 2] * alpha + 255 * (1 - alpha)),
      };

      cells.push({
        x,
        y,
        color: findNearestPaletteColor(rgb, palette),
      });
    }
  }

  return { width, height, cells };
}
