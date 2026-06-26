import { useEffect, useMemo, useState } from "react";
import { EditorPanel } from "./components/EditorPanel";
import { PatternPreview } from "./components/PatternPreview";
import { UploadPanel } from "./components/UploadPanel";
import { aggregateColorCounts } from "./lib/color";
import { convertImageToBeadGrid } from "./lib/conversion";
import {
  calculateDefaultDimensions,
  DEFAULT_PATTERN_HEIGHT,
  DEFAULT_PATTERN_WIDTH,
  validateDimensions,
} from "./lib/dimensions";
import { createChartSvg, createPurchaseListCsv, downloadTextFile } from "./lib/export";
import { loadImageFromFile } from "./lib/image";
import type { BeadGrid, CropRatio, MergeStrength, SourceImage } from "./lib/types";

function App() {
  const [sourceImage, setSourceImage] = useState<SourceImage | null>(null);
  const [cropRatio, setCropRatio] = useState<CropRatio>("original");
  const [widthValue, setWidthValue] = useState(String(DEFAULT_PATTERN_WIDTH));
  const [heightValue, setHeightValue] = useState(String(DEFAULT_PATTERN_HEIGHT));
  const [mergeStrength, setMergeStrength] = useState<MergeStrength>(0);
  const [grid, setGrid] = useState<BeadGrid | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);

  const dimensionValidation = validateDimensions(widthValue, heightValue);
  const colorCounts = useMemo(() => (grid ? aggregateColorCounts(grid) : []), [grid]);

  useEffect(() => {
    return () => {
      if (sourceImage) {
        URL.revokeObjectURL(sourceImage.url);
      }
    };
  }, [sourceImage]);

  async function handleFileChange(file: File | null) {
    setUploadError(null);
    setGrid(null);

    if (!file) {
      setSourceImage(null);
      return;
    }

    try {
      const image = await loadImageFromFile(file);
      const defaultDimensions = calculateDefaultDimensions(image.width, image.height, cropRatio);
      setSourceImage((previous) => {
        if (previous) {
          URL.revokeObjectURL(previous.url);
        }
        return image;
      });
      setWidthValue(String(defaultDimensions.width));
      setHeightValue(String(defaultDimensions.height));
    } catch (error) {
      setSourceImage(null);
      setUploadError(error instanceof Error ? error.message : "图片读取失败。");
    }
  }

  useEffect(() => {
    if (!sourceImage || grid) {
      return;
    }

    const defaultDimensions = calculateDefaultDimensions(
      sourceImage.width,
      sourceImage.height,
      cropRatio,
    );
    setWidthValue(String(defaultDimensions.width));
    setHeightValue(String(defaultDimensions.height));
  }, [cropRatio, grid, sourceImage]);

  async function regeneratePattern() {
    if (!sourceImage) {
      setUploadError("请先上传一张图片。");
      return;
    }

    if (!dimensionValidation.valid) {
      return;
    }

    setIsConverting(true);
    setUploadError(null);
    try {
      const nextGrid = await convertImageToBeadGrid({
        sourceImage,
        cropRatio,
        width: dimensionValidation.width,
        height: dimensionValidation.height,
        mergeStrength,
      });
      setGrid(nextGrid);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "转换失败，请重试。");
    } finally {
      setIsConverting(false);
    }
  }

  useEffect(() => {
    if (!sourceImage || !grid || !dimensionValidation.valid) {
      return;
    }

    void regeneratePattern();
    // Regeneration is intentionally tied to editable settings after the first conversion.
  }, [widthValue, heightValue, mergeStrength]);

  function handleDownloadChart() {
    if (!grid) {
      return;
    }

    downloadTextFile("bead-pattern.svg", createChartSvg(grid), "image/svg+xml;charset=utf-8");
  }

  function handleDownloadCsv() {
    if (!grid) {
      return;
    }

    downloadTextFile(
      "bead-purchase-list.csv",
      createPurchaseListCsv(colorCounts),
      "text/csv;charset=utf-8",
    );
  }

  return (
    <main className="app-shell">
      <UploadPanel
        cropRatio={cropRatio}
        error={uploadError}
        isConverting={isConverting}
        onConvert={regeneratePattern}
        onCropRatioChange={setCropRatio}
        onFileChange={handleFileChange}
        sourceImage={sourceImage}
      />

      <section className="workspace" aria-label="拼豆图编辑区域">
        <div className="preview-card card">
          <div className="preview-header">
            <div>
              <p className="eyebrow">Pattern Preview</p>
              <h2>拼豆图预览</h2>
            </div>
            {grid ? (
              <span className="status-pill">
                {grid.width} x {grid.height} · {colorCounts.length} 色
              </span>
            ) : null}
          </div>
          <PatternPreview grid={grid} />
        </div>

        <EditorPanel
          counts={colorCounts}
          dimensionError={dimensionValidation.valid ? null : dimensionValidation.message}
          heightValue={heightValue}
          isConverting={isConverting}
          mergeStrength={mergeStrength}
          onDownloadChart={handleDownloadChart}
          onDownloadCsv={handleDownloadCsv}
          onHeightChange={setHeightValue}
          onMergeStrengthChange={setMergeStrength}
          onWidthChange={setWidthValue}
          widthValue={widthValue}
        />
      </section>
    </main>
  );
}

export default App;
