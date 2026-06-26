import { aggregateColorCounts } from "./color";
import type { BeadGrid, ColorCount } from "./types";

const CHART_CELL_SIZE = 18;

export function createPurchaseListCsv(counts: ColorCount[]): string {
  const rows = [
    ["色号", "颜色(HEX)", "拼豆数量"],
    ...counts.map((item) => [item.color.code, item.color.hex, String(item.count)]),
  ];

  return rows.map((row) => row.map(escapeCsvCell).join(",")).join("\n");
}

function escapeCsvCell(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }

  return value;
}

export function createChartSvg(grid: BeadGrid): string {
  const width = grid.width * CHART_CELL_SIZE;
  const height = grid.height * CHART_CELL_SIZE;
  const cells = grid.cells
    .map((cell) => {
      const x = cell.x * CHART_CELL_SIZE;
      const y = cell.y * CHART_CELL_SIZE;
      const labelX = x + CHART_CELL_SIZE / 2;
      const labelY = y + CHART_CELL_SIZE / 2 + 3;

      return `<g><rect x="${x}" y="${y}" width="${CHART_CELL_SIZE}" height="${CHART_CELL_SIZE}" fill="${cell.color.hex}" stroke="#CBD5E1" stroke-width="0.5"/><text x="${labelX}" y="${labelY}" text-anchor="middle" font-size="5" font-family="Arial" fill="${textColorForHex(cell.color.hex)}">${cell.color.code}</text></g>`;
    })
    .join("");

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<rect width="${width}" height="${height}" fill="#FFFFFF"/>`,
    cells,
    "</svg>",
  ].join("");
}

function textColorForHex(hex: string): "#0F172A" | "#FFFFFF" {
  const normalized = hex.replace("#", "");
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#0F172A" : "#FFFFFF";
}

export function downloadTextFile(
  fileName: string,
  content: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function exportCurrentGrid(grid: BeadGrid): {
  chartSvg: string;
  purchaseCsv: string;
} {
  return {
    chartSvg: createChartSvg(grid),
    purchaseCsv: createPurchaseListCsv(aggregateColorCounts(grid)),
  };
}
