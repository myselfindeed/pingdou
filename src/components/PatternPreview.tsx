import type { BeadGrid } from "../lib/types";

type PatternPreviewProps = {
  grid: BeadGrid | null;
};

export function PatternPreview({ grid }: PatternPreviewProps) {
  if (!grid) {
    return (
      <div className="pattern-empty" aria-live="polite">
        上传图片并转换后会在这里显示拼豆图。
      </div>
    );
  }

  return (
    <div className="pattern-shell" aria-label={`拼豆图预览，宽 ${grid.width} 高 ${grid.height}`}>
      <div
        className="pattern-grid"
        style={{
          gridTemplateColumns: `repeat(${grid.width}, minmax(6px, 1fr))`,
        }}
      >
        {grid.cells.map((cell) => (
          <span
            aria-label={`${cell.x + 1},${cell.y + 1}: ${cell.color.code}`}
            className="pattern-cell"
            key={`${cell.x}-${cell.y}`}
            style={{ backgroundColor: cell.color.hex }}
            title={`${cell.color.code} ${cell.color.hex}`}
          />
        ))}
      </div>
    </div>
  );
}
