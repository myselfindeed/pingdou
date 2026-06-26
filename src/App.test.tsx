import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { convertImageToBeadGrid } from "./lib/conversion";
import { loadImageFromFile } from "./lib/image";
import type { BeadGrid } from "./lib/types";

vi.mock("./lib/image", () => ({
  loadImageFromFile: vi.fn(),
}));

vi.mock("./lib/conversion", () => ({
  convertImageToBeadGrid: vi.fn(),
}));

const black = { code: "H7", name: "H7", hex: "#000000", rgb: { r: 0, g: 0, b: 0 } };
const green = { code: "B12", name: "B12", hex: "#166F41", rgb: { r: 22, g: 111, b: 65 } };

const mockGrid: BeadGrid = {
  width: 2,
  height: 2,
  cells: [
    { x: 0, y: 0, color: black },
    { x: 1, y: 0, color: green },
    { x: 0, y: 1, color: black },
    { x: 1, y: 1, color: black },
  ],
};

describe("App", () => {
  beforeEach(() => {
    vi.mocked(loadImageFromFile).mockResolvedValue({
      fileName: "sample.png",
      height: 600,
      url: "blob:sample",
      width: 800,
    });
    vi.mocked(convertImageToBeadGrid).mockResolvedValue(mockGrid);
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:download");
  });

  it("disables conversion until a local image is selected", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: "转换图片" })).toBeDisabled();
  });

  it("uploads, selects crop ratio, converts, edits dimensions, and exposes downloads", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.upload(
      screen.getByLabelText("上传单张图片"),
      new File(["image"], "sample.png", { type: "image/png" }),
    );
    await waitFor(() => {
      expect(screen.getByLabelText("宽度（拼豆数）")).toHaveValue(141);
      expect(screen.getByLabelText("高度（拼豆数）")).toHaveValue(106);
    });
    await user.click(screen.getByLabelText("4:3"));
    await user.click(screen.getByRole("button", { name: "转换图片" }));

    await waitFor(() => {
      expect(convertImageToBeadGrid).toHaveBeenCalledWith(
        expect.objectContaining({
          cropRatio: "4:3",
          height: 106,
          mergeStrength: 0,
          width: 141,
        }),
      );
    });

    expect(await screen.findByText("2 x 2 · 2 色")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "下载图纸 SVG" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "下载采购清单 CSV" })).toBeEnabled();

    await user.clear(screen.getByLabelText("宽度（拼豆数）"));
    await user.type(screen.getByLabelText("宽度（拼豆数）"), "32");

    await waitFor(() => {
      expect(convertImageToBeadGrid).toHaveBeenCalledWith(
        expect.objectContaining({
          width: 32,
        }),
      );
    });
  });

  it("shows validation feedback for invalid dimensions", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.clear(screen.getByLabelText("高度（拼豆数）"));
    await user.type(screen.getByLabelText("高度（拼豆数）"), "0");

    expect(screen.getByRole("alert")).toHaveTextContent("宽度和高度必须大于 0。");
  });
});
