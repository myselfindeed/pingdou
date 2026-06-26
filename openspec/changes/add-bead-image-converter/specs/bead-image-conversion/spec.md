## ADDED Requirements

### Requirement: Single local image upload

The system SHALL allow users to select exactly one local image file as the conversion source.

#### Scenario: User selects a valid image

- **WHEN** the user opens the tool and selects one supported image file from their computer
- **THEN** the system displays the selected image in the upload/crop flow without uploading it to server-side storage

#### Scenario: User has not selected an image

- **WHEN** no image has been selected
- **THEN** the system MUST prevent conversion and indicate that an image is required

### Requirement: Crop ratio selection before conversion

The system SHALL let users choose a crop ratio before converting the image, with original image ratio selected by default and preset options for `4:3`, `3:4`, and `16:9`.

#### Scenario: Default crop ratio

- **WHEN** the user selects an image and does not choose a crop preset
- **THEN** the system uses the original image ratio for conversion

#### Scenario: User selects a crop preset

- **WHEN** the user selects `4:3`, `3:4`, or `16:9`
- **THEN** the system applies that ratio to the conversion crop preview

### Requirement: Convert image to MARD 221 bead pattern

The system SHALL convert the cropped image into a bead pattern whose colors are selected only from the fixed MARD 221 color card.

#### Scenario: User starts conversion

- **WHEN** the user clicks the conversion action after selecting an image and crop ratio
- **THEN** the system generates a bead pattern and opens the editing page

#### Scenario: Pattern uses palette colors

- **WHEN** the system generates the bead pattern
- **THEN** every bead color in the pattern MUST reference a MARD 221 palette color code and HEX value

### Requirement: Edit bead pattern dimensions

The system SHALL allow users to modify the generated pattern width and height, where each value represents a bead count.

#### Scenario: User changes pattern size

- **WHEN** the user changes the pattern width or height on the editing page
- **THEN** the system regenerates the bead pattern using the updated bead dimensions

#### Scenario: Invalid dimensions

- **WHEN** the user enters a missing, zero, negative, or non-numeric width or height
- **THEN** the system MUST reject the value and avoid generating an invalid pattern

### Requirement: Apply color merge strength

The system SHALL provide color merge strength options `0`, `20`, `50`, and `75`, with `0` selected by default.

#### Scenario: Default merge strength

- **WHEN** the user first enters the editing page
- **THEN** the color merge strength is `0`

#### Scenario: User changes merge strength

- **WHEN** the user selects `20`, `50`, or `75`
- **THEN** the system regenerates the visible pattern and color counts using the selected merge strength

### Requirement: No account or persistent image storage

The system MUST NOT require user login and MUST NOT persist uploaded images or generated patterns in a database as part of this workflow.

#### Scenario: User completes conversion anonymously

- **WHEN** a user uploads, converts, edits, and downloads a pattern
- **THEN** the system completes the workflow without requiring registration, login, or database-backed image persistence
