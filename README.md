# dieter-rams-theme

Home Assistant cards in a Braun / Dieter Rams-inspired design language, written from scratch (TypeScript + Lit, one built file `dist/dieter-rams-theme.js`).
Everything is editable in the HA visual editor. Status: in use. The editors and the card picker are tested in the lab harness; behaviour in a real Home Assistant instance is checked by hand after each release.

![All the cards and frames](docs/overview.svg)

## The idea: lego
- **`rams-panel`**: container. Draws the plate, has N columns, holds any pieces (and nested panels). Pieces are added, moved and configured in the visual editor.
- **Pieces**: small cards that take `columns` and `rows` on the panel grid (rows count in half steps).
  - `rams-button`: a key in three shapes (square, wide, round), an optional lamp, state colours, tap and hold actions, and a stepper for thermostats
  - `rams-display`: text block with one or two lines, an optional lamp and icon, frames from none to a backlit screen
  - `rams-label`: a heading for a group of pieces, half a row high, with an optional hairline
  - `rams-ruler`: a gauge: one or more scales (each with its own entity, range and setpoint), horizontal or vertical, in any of the five frames; touch to set
  - `rams-dial`: a round scale with a needle, a red mark and a target pointer; any arc
  - `rams-selector`: a knob or lever with one stop per option (a select, an input_select or an on/off switch)
  - `rams-artwork`, `rams-shelf`: cover pictures with a playing lamp and media keys
  - `rams-clock` (analogue or digital), `rams-list` (entities with state and optional keys), `rams-keypad` (alarm code entry)
- Frames: none, outline, raised plate, and two displays: light by day and backlit at night, or black with yellow-green light.
- Titles are printed below by default.

## The grid and the cell
- **Studs.** A panel's grid counts in studs: a column is as wide as half a row (24 px), the gap is 8 px, a row is 56 px. Four columns by two rows is a true square. The panel is as wide as its columns and sits centred; on a screen too narrow it shrinks evenly. "Stretch to the full width" brings back columns that share the width.
- **Half rows.** Every height is a whole number of half rows, so a tall piece and a stack of shorter ones line up exactly. A panel inside a panel draws its frame in the gap and continues the outer grid; with frame none it is a transparent group.
- **The cell.** Every piece is an object (a key, a display, a scale) with bands for its lamp and its label. Bands are 16 px (a lamp: 8 px space and an 8 px lamp; a label: 4 px space and a 12 px line of 10 px capitals). Above and below, bands are mirrored, so the object sits in the dead centre of its cell and lines up with its neighbours. A label beside a key splits the cell into a square key part and a text part, aligned towards the key; the lamp sits between key and text.
- **Keys** keep a square frame; neighbours join into one black field only where they fill square cells. Icons scale with the key.
- **Exceptions:** the dial and the selector's knob are centred as one group with their number, labels and title, so the arc or knob keeps its size.
- Full rules: the "Rams cards: modular layout framework" document in the project.
- Colours and depth are roles (`--rams-*` CSS variables) with built-in light defaults; a HA theme can override them (night).

## Layout
```
src/shared/      types, tokens (styles.ts), Piece base class, actions, state rules
src/cards/       one file per card; panel-editor.ts isolates the use of HA's internal stack editor
src/index.ts     registers the cards
docs/            spec, palette, feasibility findings
reference/       the earlier CSS visual study (look only; not the code base)
spikes/          throwaway experiments
```

## Build
`npm install && npm run build` writes `dist/dieter-rams-theme.js`. The built file is committed, so the repo can be installed with HACS.

## Install (HACS)
HACS > three-dot menu > Custom repositories > add `https://github.com/DirtBat/dieter-rams-theme`, type **Dashboard**. Download it from HACS (Frontend), then reload the browser. HACS registers the resource itself.

Manual alternative: copy `dist/dieter-rams-theme.js` to `/config/www/` and add `/local/dieter-rams-theme.js` as a dashboard resource (type: module).
