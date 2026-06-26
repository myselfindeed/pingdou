import { describe, expect, it } from "vitest";
import { calculateCropRect } from "./crop";

describe("calculateCropRect", () => {
  it("keeps original ratio by default", () => {
    expect(calculateCropRect(800, 600, "original")).toEqual({
      x: 0,
      y: 0,
      width: 800,
      height: 600,
    });
  });

  it("center crops a wide image to 4:3", () => {
    expect(calculateCropRect(1600, 900, "4:3")).toEqual({
      x: 200,
      y: 0,
      width: 1200,
      height: 900,
    });
  });

  it("center crops a tall image to 16:9", () => {
    expect(calculateCropRect(900, 1600, "16:9")).toEqual({
      x: 0,
      y: 546.875,
      width: 900,
      height: 506.25,
    });
  });
});
