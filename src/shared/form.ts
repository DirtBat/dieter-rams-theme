/** Small builders for ha-form schemas, so every piece offers the same fields in the same words. */
const LABELS: Record<string, string> = {
  columns: "Width in panel (grid units)",
  rows: "Height in panel (grid units)",
  selected_when: "Active when",
  alert_when: "Warning when",
  state_colours: "Colour by state",
  value_colours: "Rules on the state",
  rules_entity: "Judge by another entity",
  title_position: "Title position",
  label_position: "Label position",
  labels_position: "Labels position",
  tone: "Key colour",
  icon_tone: "Icon colour",
  adjust_by: "Change a thermostat by",
  light: "Lamp",
  cap: "Knob style",
  order: "Knob order",
  orientation: "Direction",
  lines: "Lines from labels to stops",
  kind: "Show only this type",
  per_row: "Tiles per row",
  player_from: "Play on the player named by",
  players: "Player for each option",
  major: "Thick ticks every",
  interval: "Ticks every",
  step: "Step when set by touch",
  number: "Show the number as well",
  labels: "Numbers on the scale",
  gauges: "Gauges",
  scale_side: "Numbers and ticks",
  reverse: "Reverse the scale",
  centre: "Zero in the centre",
  setpoint: "Setpoint",
  setpoint_value: "Fixed setpoint",
  start_angle: "Start angle",
  end_angle: "End angle",
  source: "What to list",
  list_columns: "Columns in the list",
  only_below: "Batteries: only below (%)",
  exclude_labels: "Leave out entities and devices with these labels",
  exclude_integrations: "Leave out these integrations",
};

const capital = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

export const computeLabel = (s: { name: string; label?: string }): string => s.label ?? LABELS[s.name] ?? capital(s.name.replace(/_/g, " "));

const HELPERS: Record<string, string> = {
  background: "Your own colour for the box (frame or face). Leave empty for the theme's colour. Pick a colour the text stays readable on.",
  light: "The lamp above the key. Automatic shows a lamp only when you set warning states; None shows no lamp and takes no room; the others always show it.",
  frame: "How the box looks. The two displays are for screens: light, or black with yellow-green light.",
  title_position: "Where the title is printed. Default: below.",
  adjust_by: "Thermostats only: a tap changes the target temperature by this much, for example 0.5. For anything else use a tap action.",
  kind: "Optional. Only the items of this kind (for example radio or album); empty shows all.",
  per_row: "How many tiles stand next to each other.",
  options: "Optional. Rename an option, give it an icon, put them in another order or leave one out. Type each option exactly as the entity names it. Left empty: all of the entity's options, as named. To turn on HA scenes instead, leave the entity empty and give each option a scene: the current option is then the scene turned on last.",
  player_from: "Optional. An input_select that says where to play, for example one that names the room to play in. A tapped tile then plays on the player it names; the player above is the fallback.",
  players: "Optional. Which player goes with which option. Left empty, an option is matched by its name: the option Kitchen finds the media player called Kitchen.",
  entities: "Optional, instead of the entity: several at once, for example all your speakers. The dial shows the one that is playing; a touch sets the value on every one of them.",
  scale_side: "Where the numbers and ticks go. Outside: the first half on one side and the second on the other, so two gauges side by side are mirror images.",
  reverse: "Gauge: the lowest value at the top of a vertical scale, or at the right of a horizontal one. Dial: the scale runs the other way round.",
  gauges: "One scale for each entity, each with its own range, ticks and setpoint, side by side (vertical) or one under the other (horizontal), all inside the one frame. A setpoint triangle only shows where you set a setpoint. Touch to set changes only the scale you touch.",
  labels_position: "Above or below a horizontal lever, left or right of a vertical one. A side that does not fit is turned to the nearest that does.",
  setpoint: "Optional. A second entity, for example the heating setpoint: a dark triangle pointing at the scale. A climate entity gives its target temperature.",
  setpoint_value: "A fixed setpoint, used when no setpoint entity is set.",
  rules_entity: "Optional. Judge the rules below by another entity's state, for example a level sensor. The lists below then offer that entity's states.",
  selected_when: "Type a state if it is not listed.",
  alert_when: "Type a state if it is not listed.",
  state_colours: "Optional. A colour for each state, instead of red for every warning. A state listed here wins over \"warning when\".",
  value_colours: "Optional. Colour the piece, and optionally light its lamp, by a test on the state: above, at least, below, at most, equal, not equal, empty or not empty. Example: above 0 for a count of problems. Empty means no value, unknown, unavailable, none, [] or {}. Equal and empty win first, then the strictest number test, then not equal and not empty.",
  value: "A fixed value. Used only when no entity is set. The red mark sits at the value; nothing is drawn when there is none.",
  interactive: "A touch sets the value on the entity. While this is on, the tap and hold actions are not used.",
  interval: "Distance between the small tick marks. On an interactive dial it is also the step.",
  major: "Distance between the thick tick marks, counted from the minimum. Empty: only the first and the last.",
  source: "Entities listed below: your own list. Offline devices and Batteries fill themselves: offline lists devices whose entities are all unavailable (name and room); batteries lists battery sensors, lowest first.",
  list_columns: "Rows fill across, then down. Use more than one for a long list such as the batteries.",
  only_below: "Optional. For the battery list: show only batteries below this level, for example 90. Empty shows all.",
  exclude_labels: "Optional. For Offline devices and Batteries: anything carrying one of these labels (on the entity or on its device) is skipped, for example Ignore health.",
  exclude_integrations: "Optional. For Offline devices and Batteries: integration names separated by commas, for example mobile_app.",
  columns: "Only used inside a Rams panel. A standalone card is sized in the Layout tab.",
  rows: "Only used inside a Rams panel. A standalone card is sized in the Layout tab.",
};

export const computeHelper = (s: { name: string; helper?: string }): string | undefined => s.helper ?? HELPERS[s.name];

export const num = (name: string, min?: number, max?: number, extra: Record<string, unknown> = {}) => ({
  name,
  selector: { number: { min, max, mode: "box", ...extra } },
});

export const dropdown = (name: string, options: Array<[string, string]>, extra: { label?: string; helper?: string } = {}) => ({
  name,
  ...extra,
  selector: { select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) } },
});

export const FRAMES: Array<[string, string]> = [["none", "None"], ["outline", "Outline"], ["raised", "Raised plate"], ["recessed", "Display: light"], ["black", "Display: black with yellow-green light"]];

export const SIZES: Array<[string, string]> = [["small", "Small"], ["medium", "Medium"], ["large", "Large"]];

/** Size in a panel (collapsed: a standalone card is sized in HA's Layout tab) and, where it has one, the frame. */
export const layoutFields = (frame = true, background = frame) => [
  {
    type: "expandable",
    name: "",
    title: "Size in panel",
    schema: [{ type: "grid", name: "", schema: [num("columns", 1, 24), num("rows", 0.5, 24, { step: 0.5 })] }],
  },
  ...(frame ? [dropdown("frame", FRAMES)] : []),
  ...(background ? [{ name: "background", selector: { color_rgb: {} } }] : []),
];

export const actionFields = () => [
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "hold_action", selector: { ui_action: {} } },
];
