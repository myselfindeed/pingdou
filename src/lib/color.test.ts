import { describe, expect, it } from "vitest";
import {
  aggregateColorCounts,
  ciede2000,
  findNearestPaletteColor,
  getPaletteForMergeStrength,
  parseHexColor,
  rgbToLab,
} from "./color";
import { MARD_221_COLOR_COUNT } from "./mardPalette";
import type { BeadGrid } from "./types";

describe("color utilities", () => {
  it("parses HEX colors", () => {
    expect(parseHexColor("#1A6E3D")).toEqual({ r: 26, g: 110, b: 61 });
  });

  it("finds the nearest palette color deterministically", () => {
    const palette = [
      { code: "BLACK", name: "Black", hex: "#000000", rgb: { r: 0, g: 0, b: 0 } },
      { code: "WHITE", name: "White", hex: "#FFFFFF", rgb: { r: 255, g: 255, b: 255 } },
    ];

    expect(findNearestPaletteColor({ r: 8, g: 7, b: 6 }, palette).code).toBe("BLACK");
  });

  it("converts RGB to LAB and calculates CIEDE2000 color difference", () => {
    expect(rgbToLab({ r: 255, g: 255, b: 255 }).l).toBeCloseTo(100, 1);
    expect(
      ciede2000(
        { l: 50, a: 2.6772, b: -79.7751 },
        { l: 50, a: 0, b: -82.7485 },
      ),
    ).toBeCloseTo(2.0425, 4);
  });

  it("uses merge strength as a CIEDE2000 threshold to constrain the MARD palette", () => {
    expect(getPaletteForMergeStrength(0)).toHaveLength(MARD_221_COLOR_COUNT);
    expect(getPaletteForMergeStrength(20).length).toBeLessThan(MARD_221_COLOR_COUNT);
    expect(getPaletteForMergeStrength(75).length).toBeLessThan(
      getPaletteForMergeStrength(20).length,
    );
  });

  it("aggregates bead counts by color code", () => {
    const black = { code: "H7", name: "H7", hex: "#000000", rgb: { r: 0, g: 0, b: 0 } };
    const green = { code: "B12", name: "B12", hex: "#166F41", rgb: { r: 22, g: 111, b: 65 } };
    const grid: BeadGrid = {
      width: 2,
      height: 2,
      cells: [
        { x: 0, y: 0, color: black },
        { x: 1, y: 0, color: green },
        { x: 0, y: 1, color: black },
        { x: 1, y: 1, color: black },
      ],
    };

    expect(aggregateColorCounts(grid)).toEqual([
      { color: green, count: 1 },
      { color: black, count: 3 },
    ]);
  });
});
