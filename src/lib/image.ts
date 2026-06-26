import { calculateCropRect } from "./crop";
import type { CropRatio, SourceImage } from "./types";

export async function loadImageFromFile(file: File): Promise<SourceImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("请选择有效的图片文件。");
  }

  const url = URL.createObjectURL(file);
  try {
    const image = await loadHtmlImage(url);
    return {
      fileName: file.name,
      url,
      width: image.naturalWidth,
      height: image.naturalHeight,
    };
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

export function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("图片加载失败。"));
    image.src = src;
  });
}

export async function createCroppedImageData(
  imageUrl: string,
  imageWidth: number,
  imageHeight: number,
  ratio: CropRatio,
  outputWidth: number,
  outputHeight: number,
): Promise<ImageData> {
  const image = await loadHtmlImage(imageUrl);
  const crop = calculateCropRect(imageWidth, imageHeight, ratio);
  const canvas = document.createElement("canvas");
  canvas.width = outputWidth;
  canvas.height = outputHeight;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("当前浏览器不支持图片处理。");
  }

  context.imageSmoothingEnabled = true;
  context.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    outputWidth,
    outputHeight,
  );

  return context.getImageData(0, 0, outputWidth, outputHeight);
}
