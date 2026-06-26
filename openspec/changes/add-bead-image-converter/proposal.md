## Why

Users need a web-based tool that turns a single uploaded image into a bead-ready pattern using the MARD 221 color standard. This enables previewing, adjusting, and downloading a usable bead chart and purchase list without account registration or server-side image storage.

## What Changes

- Add an image upload entry flow for selecting one local image.
- Add optional proportional crop presets before conversion: original ratio by default, plus 4:3, 3:4, and 16:9.
- Add a conversion flow that maps image pixels to the fixed MARD 221 color card and opens an editing page.
- Add editing controls for bead pattern dimensions, where width and height represent bead counts.
- Add color merge strength options `0`, `20`, `50`, and `75`, defaulting to `0`.
- Add downloadable outputs for the generated chart and a CSV purchase list containing color code, HEX color, and bead count.
- Exclude account login/registration, database-backed image persistence, saved pattern management, and color card standard maintenance from this change.

## Capabilities

### New Capabilities

- `bead-image-conversion`: Covers local image upload, crop selection, conversion to a MARD 221 bead pattern, dimension editing, and color merge behavior.
- `bead-pattern-export`: Covers downloading the generated bead chart and CSV purchase list.

### Modified Capabilities

- None.

## Impact

- Affected UI: image upload page, crop controls, conversion action, editing page, pattern preview, settings controls, and download actions.
- Affected client logic: image decoding, canvas/image processing, aspect-ratio crop handling, resizing to bead dimensions, nearest-color matching against the MARD 221 palette, color merge application, bead count aggregation, and CSV generation.
- Affected assets/data: static MARD 221 color card data must be available to the client and treated as fixed for this change.
- No database schema, authentication, or backend image storage changes are required.
