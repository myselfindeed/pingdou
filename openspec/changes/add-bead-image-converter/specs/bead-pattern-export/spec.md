## ADDED Requirements

### Requirement: Download generated bead chart

The system SHALL allow users to download a chart representing the current generated bead pattern.

#### Scenario: User downloads chart

- **WHEN** the user clicks the chart download action on the editing page
- **THEN** the system downloads a chart generated from the current bead grid, dimensions, palette mapping, and merge strength

#### Scenario: User changes settings before download

- **WHEN** the user changes dimensions or color merge strength before downloading the chart
- **THEN** the downloaded chart MUST reflect the latest visible pattern state

### Requirement: Download purchase list CSV

The system SHALL allow users to download a CSV purchase list for the current bead pattern.

#### Scenario: User downloads purchase list

- **WHEN** the user clicks the purchase list download action
- **THEN** the system downloads a CSV containing one row per used bead color

#### Scenario: CSV columns

- **WHEN** the system generates the purchase list CSV
- **THEN** the CSV MUST include columns for color code, color HEX, and bead count

#### Scenario: CSV counts match pattern

- **WHEN** the system generates the purchase list CSV
- **THEN** each bead count MUST equal the number of beads of that color in the current generated pattern

### Requirement: Exclude saved pattern feature

The system MUST NOT implement saved pattern management as part of the download workflow.

#### Scenario: User downloads outputs

- **WHEN** the user downloads the chart or purchase list
- **THEN** the system provides file downloads without adding a save-to-account or saved-pattern workflow
