## Context

The repository currently contains OpenSpec artifacts, the source requirement document, and reference screenshots, but no application scaffold. This change will introduce a client-side web tool for converting one local image into a bead pattern using the fixed MARD 221 color card.

The tool must avoid account features and database-backed image storage. Image processing should happen in the browser so uploaded images remain local to the user's session. The main stakeholders are end users who need a practical bead chart, plus implementers who need deterministic conversion, preview, and export behavior.

## Goals / Non-Goals

**Goals:**

- Provide a single-image upload flow with crop ratio selection before conversion.
- Generate a bead pattern by resizing the cropped image to bead dimensions and mapping colors to the MARD 221 palette.
- Support editing the output width and height as bead counts.
- Support color merge strengths of `0`, `20`, `50`, and `75`, defaulting to `0`.
- Provide downloadable chart and CSV purchase list outputs.
- Keep all image processing and export generation client-side.

**Non-Goals:**

- User registration, login, or user-specific workspaces.
- Persisting uploaded images or generated patterns in a database.
- Saved pattern management.
- Editing or maintaining the MARD 221 color card standard.
- Reproducing every behavior of the reference site beyond the documented conversion, editing, and download flow.

## Decisions

### Client-side image processing

Use browser APIs (`FileReader` or object URLs, `ImageBitmap`/`HTMLImageElement`, and `canvas`) to decode, crop, resize, sample pixels, generate previews, and build downloadable files.

Rationale: the requirements explicitly exclude image storage, and local browser processing avoids introducing backend upload, retention, and privacy concerns.

Alternative considered: upload images to a server for processing. This would simplify some computation but conflicts with the no-storage constraint and creates unnecessary infrastructure.

### Static MARD 221 palette module

Store the MARD 221 color card as static client data containing each bead color's code and HEX value. Treat this data as read-only for this change.

Rationale: conversion and purchase-list aggregation both require a stable source of truth. Keeping the palette in code or a static asset makes conversion deterministic and testable.

Alternative considered: allow palette editing in the UI. This is explicitly out of scope and would expand validation, persistence, and export requirements.

### Deterministic nearest-color mapping

Convert each sampled output pixel to the nearest palette entry using a deterministic distance function. The initial implementation can use RGB distance, with the color matching logic isolated so a perceptual color distance can replace it later if needed.

Rationale: users need reproducible output and bead counts. Isolating the matcher keeps the first implementation straightforward while preserving a path for quality improvements.

Alternative considered: use ad hoc browser filters or quantization without palette constraints. That would not guarantee MARD 221-only output.

### Pattern state as derived client state

Represent the editable pattern as client state containing source image metadata, crop ratio, bead dimensions, merge strength, mapped bead grid, and aggregated color counts. Recompute the grid when crop, dimensions, or merge strength changes.

Rationale: this keeps the preview, chart download, and CSV list aligned with the current settings.

Alternative considered: mutate a generated bitmap directly. That makes count aggregation and repeatable exports harder to verify.

### Export from generated pattern data

Generate the chart download from the current bead grid and generate the CSV from the current aggregated color counts.

Rationale: both outputs must reflect the exact visible pattern and selected options.

Alternative considered: export from the original image or preview canvas only. That risks mismatches between the chart and the purchase list.

## Risks / Trade-offs

- Large images or very large bead dimensions may be slow in the browser → cap or warn on excessive dimensions and compute from resized canvas data rather than original full-resolution pixels.
- RGB nearest-color matching may produce less visually pleasing matches for some images → isolate the matcher and add tests with known palette values so the algorithm can improve later.
- Color merge strength is documented as discrete values but not fully defined → implement it as deterministic palette reduction/similarity merging and keep the behavior centralized for adjustment after user validation.
- Browser download behavior differs across platforms → generate standard Blob downloads for PNG/SVG/CSV and test in current target browsers.

## Migration Plan

No data migration is required because the repository has no existing application or persisted user data. Implementation will add the application scaffold and ship the feature as a new client-side workflow.

Rollback is removing the newly added app files and OpenSpec change before release; no database or backend rollback is needed.

## Open Questions

- Confirm whether the chart download should be PNG, PDF, SVG, or a bundled archive containing chart plus CSV.
- Confirm the desired default bead dimensions when a user first reaches the editing page.
- Confirm whether color merge strength values map to a precise external algorithm from the reference site or can use a locally defined deterministic merge policy.
