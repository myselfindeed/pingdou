import type { ChangeEvent } from "react";
import type { CropRatio, SourceImage } from "../lib/types";

type UploadPanelProps = {
  cropRatio: CropRatio;
  error: string | null;
  isConverting: boolean;
  sourceImage: SourceImage | null;
  onCropRatioChange: (ratio: CropRatio) => void;
  onConvert: () => void;
  onFileChange: (file: File | null) => void;
};

const CROP_OPTIONS: Array<{ value: CropRatio; label: string }> = [
  { value: "original", label: "原图比例" },
  { value: "4:3", label: "4:3" },
  { value: "3:4", label: "3:4" },
  { value: "16:9", label: "16:9" },
];

export function UploadPanel({
  cropRatio,
  error,
  isConverting,
  sourceImage,
  onCropRatioChange,
  onConvert,
  onFileChange,
}: UploadPanelProps) {
  function handleFileInput(event: ChangeEvent<HTMLInputElement>) {
    onFileChange(event.target.files?.[0] ?? null);
  }

  return (
    <section className="card upload-card" aria-labelledby="upload-heading">
      <div>
        <p className="eyebrow">MARD 221 Color Pattern</p>
        <h1 id="upload-heading">把图片转换成拼豆图纸</h1>
        <p className="lede">
          选择一张本地图片，按比例裁剪后转换为 MARD 221 色卡拼豆图，并生成图纸和采购清单。
        </p>
      </div>

      <div className="file-control">
        <label htmlFor="image-upload">上传单张图片</label>
        <input
          accept="image/*"
          id="image-upload"
          onChange={handleFileInput}
          type="file"
        />
      </div>

      {sourceImage ? (
        <div className="source-preview">
          <img alt={`${sourceImage.fileName} 预览`} src={sourceImage.url} />
          <div>
            <strong>{sourceImage.fileName}</strong>
            <span>
              {sourceImage.width} x {sourceImage.height}px
            </span>
          </div>
        </div>
      ) : null}

      <fieldset className="segmented-control">
        <legend>裁剪比例</legend>
        {CROP_OPTIONS.map((option) => (
          <label key={option.value}>
            <input
              checked={cropRatio === option.value}
              name="cropRatio"
              onChange={() => onCropRatioChange(option.value)}
              type="radio"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>

      {error ? (
        <p className="error-message" role="alert">
          {error}
        </p>
      ) : null}

      <button
        className="primary-button"
        disabled={!sourceImage || isConverting}
        onClick={onConvert}
        type="button"
      >
        {isConverting ? "转换中..." : "转换图片"}
      </button>
    </section>
  );
}
