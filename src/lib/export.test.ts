import { describe, expect, it } from "vitest";
import { createChartSvg, createPurchaseListCsv } from "./export";
import type { BeadGrid } from "./types";

const black = { code: "H7", name: "H7", hex: "#000000", rgb: { r: 0, g: 0, b: 0 } };
const green = { code: "B12", name: "B12", hex: "#166F41", rgb: { r: 22, g: 111, b: 65 } };

describe("export utilities", () => {
  it("creates a purchase CSV with required columns and counts", () => {
    const csv = createPurchaseListCsv([
      { color: black, count: 876 },
      { color: green, count: 4 },
    ]);

    expect(csv).toBe("色号,颜色(HEX),拼豆数量\nH7,#000000,876\nB12,#166F41,4");
  });

  it("creates an SVG chart from the current bead grid", () => {
    const grid: BeadGrid = {
      width: 2,
      height: 1,
      cells: [
        { x: 0, y: 0, color: black },
        { x: 1, y: 0, color: green },
      ],
    };

    const svg = createChartSvg(grid);

    expect(svg).toContain("<svg");
    expect(svg).toContain("H7");
    expect(svg).toContain("#166F41");
  });
});
