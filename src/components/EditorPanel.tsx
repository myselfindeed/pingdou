import type { ColorCount, MergeStrength } from "../lib/types";

type EditorPanelProps = {
  counts: ColorCount[];
  dimensionError: string | null;
  heightValue: string;
  isConverting: boolean;
  mergeStrength: MergeStrength;
  widthValue: string;
  onDownloadChart: () => void;
  onDownloadCsv: () => void;
  onHeightChange: (value: string) => void;
  onMergeStrengthChange: (value: MergeStrength) => void;
  onWidthChange: (value: string) => void;
};

const MERGE_OPTIONS: MergeStrength[] = [0, 20, 50, 75];

export function EditorPanel({
  counts,
  dimensionError,
  heightValue,
  isConverting,
  mergeStrength,
  widthValue,
  onDownloadChart,
  onDownloadCsv,
  onHeightChange,
  onMergeStrengthChange,
  onWidthChange,
}: EditorPanelProps) {
  const hasCounts = counts.length > 0;

  return (
    <aside className="card editor-card" aria-labelledby="editor-heading">
      <div>
        <p className="eyebrow">编辑图纸</p>
        <h2 id="editor-heading">图纸设置</h2>
      </div>

      <div className="input-grid">
        <label htmlFor="pattern-width">
          宽度（拼豆数）
          <input
            id="pattern-width"
            inputMode="numeric"
            min="1"
            onChange={(event) => onWidthChange(event.target.value)}
            type="number"
            value={widthValue}
          />
        </label>
        <label htmlFor="pattern-height">
          高度（拼豆数）
          <input
            id="pattern-height"
            inputMode="numeric"
            min="1"
            onChange={(event) => onHeightChange(event.target.value)}
            type="number"
            value={heightValue}
          />
        </label>
      </div>

      {dimensionError ? (
        <p className="error-message" role="alert">
          {dimensionError}
        </p>
      ) : null}

      <fieldset className="segmented-control">
        <legend>颜色合并</legend>
        {MERGE_OPTIONS.map((option) => (
          <label key={option}>
            <input
              checked={mergeStrength === option}
              name="mergeStrength"
              onChange={() => onMergeStrengthChange(option)}
              type="radio"
            />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>

      <div className="download-actions">
        <button
          className="secondary-button"
          disabled={!hasCounts || isConverting}
          onClick={onDownloadChart}
          type="button"
        >
          下载图纸 SVG
        </button>
        <button
          className="secondary-button"
          disabled={!hasCounts || isConverting}
          onClick={onDownloadCsv}
          type="button"
        >
          下载采购清单 CSV
        </button>
      </div>

      <div className="counts-panel">
        <h3>采购清单预览</h3>
        {hasCounts ? (
          <div className="counts-list">
            {counts.slice(0, 12).map((item) => (
              <div className="count-row" key={item.color.code}>
                <span
                  aria-hidden="true"
                  className="swatch"
                  style={{ backgroundColor: item.color.hex }}
                />
                <span>{item.color.code}</span>
                <span>{item.color.hex}</span>
                <strong>{item.count}</strong>
              </div>
            ))}
            {counts.length > 12 ? <p>另有 {counts.length - 12} 种颜色在 CSV 中。</p> : null}
          </div>
        ) : (
          <p>转换后显示各色拼豆数量。</p>
        )}
      </div>
    </aside>
  );
}
