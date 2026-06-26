## 1. Project Setup

- [x] 1.1 Create a client-side web app scaffold with TypeScript, React, and a test runner.
- [x] 1.2 Add basic app structure for upload/crop, editing, preview, and export modules.
- [x] 1.3 Add lint, typecheck, test, and build scripts to the project configuration.

## 2. Palette and Conversion Core

- [x] 2.1 Add static MARD 221 palette data with bead color code and HEX value fields.
- [x] 2.2 Implement color parsing and deterministic nearest-palette color matching.
- [x] 2.3 Implement image decoding, crop rectangle calculation for original, `4:3`, `3:4`, and `16:9` ratios.
- [x] 2.4 Implement canvas-based image resizing and sampling into a bead grid for configured width and height.
- [x] 2.5 Implement color merge strength handling for `0`, `20`, `50`, and `75`.
- [x] 2.6 Implement bead color count aggregation from the current bead grid.

## 3. Upload and Crop Flow

- [x] 3.1 Build the landing/upload UI for selecting exactly one supported local image.
- [x] 3.2 Show selected image preview and crop ratio controls with original ratio selected by default.
- [x] 3.3 Disable conversion and show validation feedback when no valid image is selected.
- [x] 3.4 Wire the conversion action to generate the initial bead pattern and navigate to the editing page.

## 4. Editing Page

- [x] 4.1 Build the editing page layout with pattern preview, dimension controls, merge controls, and download actions.
- [x] 4.2 Add width and height inputs where values represent bead counts.
- [x] 4.3 Validate missing, zero, negative, and non-numeric dimensions before regenerating.
- [x] 4.4 Regenerate the bead grid and color counts whenever dimensions or merge strength changes.
- [x] 4.5 Ensure all generated bead cells reference MARD 221 palette entries only.

## 5. Exports

- [x] 5.1 Generate a downloadable bead chart from the current bead grid and visible settings.
- [x] 5.2 Generate a purchase list CSV with color code, HEX color, and bead count columns.
- [x] 5.3 Ensure CSV bead counts exactly match the current bead grid aggregation.
- [x] 5.4 Ensure downloads do not introduce saved-pattern, account, or database persistence behavior.

## 6. Verification

- [x] 6.1 Add unit tests for nearest-color matching, crop ratio calculation, dimension validation, color count aggregation, and CSV generation.
- [x] 6.2 Add UI tests or focused integration tests for upload validation, crop preset selection, conversion, dimension edits, merge strength changes, and downloads.
- [x] 6.3 Run lint, typecheck, tests, and production build successfully.
- [x] 6.4 Manually verify the flow against the source requirement document and reference screenshots.
