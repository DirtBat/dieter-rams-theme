import { unsafeCSS } from "lit";
import type { Hass } from "./types";

export type Tone = "neutral" | "red" | "orange" | "blue" | "green" | "grey";

export const TONES: Array<[string, string]> = [
  ["neutral", "Neutral"], ["red", "Red"], ["orange", "Orange"], ["blue", "Blue"], ["green", "Green"], ["grey", "Grey"],
];

/** How a rule compares the state: numbers (above ... at most), an exact value, or whether there is anything in it. */
export type ValueTest = "above" | "below" | "at_least" | "at_most" | "equals" | "not_equals" | "empty" | "not_empty";

export const VALUE_TESTS: Array<[ValueTest, string]> = [
  ["above", "Above (>)"], ["at_least", "At least (≥)"], ["below", "Below (<)"], ["at_most", "At most (≤)"],
  ["equals", "Equal to"], ["not_equals", "Not equal to"], ["empty", "Empty"], ["not_empty", "Not empty"],
];

/** One rule: a test on the state, the colour to give while it holds, and whether it also counts as a warning (lamp, red triangle). */
export interface ValueRule {
  when: ValueTest;
  /** A number for the number tests, a number or text for equal / not equal. Not used by empty / not empty. */
  value?: number | string;
  tone: Tone;
  warning?: boolean;
}

/** The colours a piece can be given (no neutral), as options for a dropdown. */
export const TONE_OPTIONS: Array<{ value: string; label: string }> = TONES.filter(([v]) => v !== "neutral").map(([value, label]) => ({ value, label }));

/** A tone's CSS colour variable. */
export const TONE_VAR: Record<string, string> = { red: "var(--_red)", orange: "var(--_orange)", blue: "var(--_blue)", green: "var(--_green)", grey: "var(--_grey)" };

/** CSS that sets `prop` to each tone's colour under `prefix` (`.lamp` gives `.lamp.red`, ...). A tone in `over` takes that value instead; null leaves that tone out. */
export const toneVars = (prefix: string, prop: string, over: Partial<Record<Tone, string | null>> = {}) =>
  unsafeCSS(
    Object.entries(TONE_VAR)
      .filter(([tone]) => over[tone as Tone] !== null)
      .map(([tone, v]) => `${prefix}.${tone} { ${prop}: ${over[tone as Tone] ?? v}; }`)
      .join("\n"),
  );

/** The "colour by state" list: a colour for each state text. The same in every piece that has it. */
export const stateColoursField = () => ({
  name: "state_colours",
  selector: {
    object: {
      multiple: true,
      label_field: "state",
      fields: {
        state: { label: "State", required: true, selector: { text: {} } },
        tone: { label: "Colour", required: true, selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
      },
    },
  },
});

export interface StateRules {
  /** A colour per state: the piece is filled with this tone while the judged entity is in that state. Wins over alert_when. */
  state_colours?: Array<{ state: string; tone: Tone }>;
  /** Rules on the state: above, below, at least, at most, equal, not equal, empty, not empty. State colours win. Among matching rows: equal and empty first, then the strictest number test, then not equal and not empty. */
  value_colours?: ValueRule[];
  /** Judge the rules below by this entity's state instead of the card's own entity (e.g. a "level" sensor for an advice text). */
  rules_entity?: string;
  /** Warning (red key + triangle) while the entity state is one of these. Default: automatic, see below. */
  alert_when?: string[];
  /** Active (key filled in its tone) while the state is one of these. Default: on / open / playing. */
  selected_when?: string[];
}

export interface StateView {
  state: string;
  alert: boolean;
  active: boolean;
  /** The tone to fill a piece with now, if any: a colour for this state, else red for a warning. */
  signal?: Tone;
  /** Only the colour chosen by state or value rules (never the red warning): the dot on a key. */
  tone?: Tone;
}

/** Binary sensors with these device classes are warnings when on: HA already marks them as problems. */
const WARNING_CLASSES = ["problem", "safety", "smoke", "gas", "carbon_monoxide", "moisture", "tamper", "battery", "heat"];
const ACTIVE_STATES = ["on", "open", "playing"];

/** States that count as "empty": nothing, no value, or an empty list or object. */
const EMPTY = ["", "unknown", "unavailable", "none", "[]", "{}"];
export const isEmpty = (state: string): boolean => EMPTY.includes(state.trim().toLowerCase());

const hasValue = (v: unknown): boolean => v !== undefined && v !== null && String(v).trim() !== "";

function matches(state: string, r: ValueRule): boolean {
  const t = r.when ?? "above";
  if (t === "empty") return isEmpty(state);
  if (t === "not_empty") return !isEmpty(state);
  if (!hasValue(r.value)) return false;
  const n = state.trim() === "" ? NaN : Number(state);
  const x = Number(r.value);
  switch (t) {
    case "above": return n > x;
    case "at_least": return n >= x;
    case "below": return n < x;
    case "at_most": return n <= x;
    case "equals": return Number.isNaN(n) || Number.isNaN(x) ? same(String(r.value), state) : n === x;
    case "not_equals": return Number.isNaN(n) || Number.isNaN(x) ? !same(String(r.value), state) : n !== x;
    default: return false;
  }
}

/** The rule that applies: equal / empty first (list order), then the strictest number test, then not equal / not empty (list order). */
function pickRule(state: string, rows: ValueRule[] | undefined): ValueRule | undefined {
  if (!rows?.length) return undefined;
  const hit = rows.filter((r) => matches(state, r));
  const when = (r: ValueRule): ValueTest => r.when ?? "above";
  const exact = hit.find((r) => when(r) === "equals" || when(r) === "empty");
  if (exact) return exact;
  const up = hit.filter((r) => when(r) === "above" || when(r) === "at_least").sort((a, b) => Number(b.value) - Number(a.value))[0];
  const down = hit.filter((r) => when(r) === "below" || when(r) === "at_most").sort((a, b) => Number(a.value) - Number(b.value))[0];
  return up ?? down ?? hit.find((r) => when(r) === "not_equals" || when(r) === "not_empty");
}

/** The schema of the "rules on the state" list, the same in every piece that has it. */
export const valueRulesField = (label = "Rules on the state") => ({
  name: "value_colours",
  label,
  selector: {
    object: {
      multiple: true,
      label_field: "when",
      description_field: "value",
      fields: {
        when: { label: "When the state is", required: true, selector: { select: { mode: "dropdown", options: VALUE_TESTS.map(([value, l]) => ({ value, label: l })) } } },
        value: { label: "Value", selector: { text: {} } },
        tone: { label: "Colour", required: true, selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
        warning: { label: "Also counts as a warning (lamp)", selector: { boolean: {} } },
      },
    },
  },
});

export const same = (a: string | undefined, b: string): boolean => (a ?? "").trim().toLowerCase() === b.toLowerCase();

export function readState(hass: Hass | undefined, entity: string | undefined, rules: StateRules): StateView {
  const own = entity ? hass?.states[entity] : undefined;
  const judged = rules.rules_entity ?? entity;
  const e = judged ? hass?.states[judged] : undefined;
  const state = e?.state ?? "";
  const auto = !rules.alert_when && !!e && judged!.startsWith("binary_sensor.") && state === "on" && WARNING_CLASSES.includes(String(e.attributes.device_class));
  const hit = state ? rules.state_colours?.find((r) => same(r.state, state))?.tone : undefined;
  const rule = e ? pickRule(state, rules.value_colours) : undefined;
  const byValue = hit ?? rule?.tone;
  const alert = auto || !!rules.alert_when?.some((w) => same(w, state)) || !!(rule?.warning && !hit);
  return {
    state: own?.state ?? "",
    alert,
    active: (rules.selected_when ?? ACTIVE_STATES).some((a) => same(a, state)) && !(alert && !rules.selected_when),
    signal: byValue && byValue !== "neutral" ? byValue : alert ? "red" : undefined,
    tone: byValue && byValue !== "neutral" ? byValue : undefined,
  };
}

/** True when a warning is possible: the piece has "warning when" states, or judges a problem-type binary sensor. */
export function canWarn(hass: Hass | undefined, entity: string | undefined, rules: StateRules): boolean {
  if (rules.alert_when?.length || rules.value_colours?.some((r) => r.warning)) return true;
  const judged = rules.rules_entity ?? entity;
  const e = judged ? hass?.states[judged] : undefined;
  return !!e && judged!.startsWith("binary_sensor.") && WARNING_CLASSES.includes(String(e.attributes.device_class));
}
