import { describe, expect, it } from "vitest";
import { calculateDefaultDimensions, validateDimensions } from "./dimensions";

describe("validateDimensions", () => {
  it("accepts positive integer bead dimensions", () => {
    expect(validateDimensions("64", "48")).toEqual({ valid: true, width: 64, height: 48 });
  });

  it("rejects missing or non-numeric values", () => {
    expect(validateDimensions("", "48").valid).toBe(false);
    expect(validateDimensions("wide", "48").valid).toBe(false);
  });

  it("rejects zero, negative, decimal, and excessive dimensions", () => {
    expect(validateDimensions("0", "48").valid).toBe(false);
    expect(validateDimensions("-1", "48").valid).toBe(false);
    expect(validateDimensions("12.5", "48").valid).toBe(false);
    expect(validateDimensions("122", "122").valid).toBe(true);
    expect(validateDimensions("123", "123").valid).toBe(false);
  });

  it("calculates default dimensions from image aspect ratio within 15000 beads", () => {
    expect(calculateDefaultDimensions(650, 649)).toEqual({ width: 122, height: 122 });
    expect(calculateDefaultDimensions(800, 600, "4:3")).toEqual({ width: 141, height: 106 });
    expect(calculateDefaultDimensions(600, 800, "3:4")).toEqual({ width: 106, height: 141 });
  });
});
