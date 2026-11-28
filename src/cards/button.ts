import { css, html, nothing, type TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { Piece } from "../shared/piece";
import { formEditor } from "../shared/form-editor";
import { Press } from "../shared/press";
import { canWarn, readState, TONES, type StateRules, type Tone } from "../shared/state-rules";
import { tokens } from "../shared/styles";
import { keyStyles } from "../shared/key";
import { actionFields, computeLabel, computeHelper, dropdown, layoutFields } from "../shared/form";
import { clamp, defaultRange, readNumber, writeNumber } from "../shared/entity-value";
import { pick } from "../shared/stub";
import { layoutCell, type CellLayout, type Side } from "../shared/cell-layout";
import type { Hass, PieceConfig } from "../shared/types";

/** The black frame round a square key, in px. */
const FRAME = 3;

export interface ButtonConfig extends PieceConfig, StateRules {
  entity?: string;
  /** The key's text. Defaults to the entity name. */
  name?: string;
  /** Icon printed on the key (the standard HA icon picker; the entity's own icon is offered as a hint). */
  icon?: string;
  /** Where the text goes: below (default), above, left, right, or printed on the key. */
  label_position?: "below" | "above" | "left" | "right" | "inside";
  /** Square (default): always a square, the biggest that fits, in a black cut-out; wide is a pill of the same light cap, three times as wide as high, like a transport key; round is a dome, always a circle. */
  shape?: "square" | "wide" | "round";
  /** Colours the whole key. A state rule's colour then replaces it while the rule matches; a key with no tone shows the rule's colour as a dot. */
  tone?: Tone;
  /** Colours the icon (same colours as tone). Neutral keeps the key's ink. */
  icon_tone?: Tone;
  /** The lamp above the key. Automatic (default): a lens that lights on a warning, only where "warning when" states are set. None: no lamp. Warning: lit on a warning. On: lit while the entity is on or selected. Both: lit on either. A state rule gives it its colour. */
  light?: "auto" | "none" | "alert" | "on" | "both";
  /** Where the lamp sits: above (default), below, left or right. On the text's side it sits between the key and the text. */
  light_position?: Side;
  /** Climate only: tap changes the target temperature by this amount. For other entities use a perform-action tap action. */
  adjust_by?: number;
}

/**
 * A key. The dot shows the colour a state rule gives it, the LED above lights on a warning, and the name is
 * printed below (or above, left, right, or on the key). Size it with the Layout tab (or columns and rows in a panel).
 */
@customElement("rams-button")
export class RamsButton extends Piece<ButtonConfig> {
  protected hostFrame = false;
  protected minRows = true;
  private press = new Press(this, () => this.config, () => this.step());
  @state() private cell?: CellLayout;
  private ro?: ResizeObserver;

  /** Lay the key, lamp and text out by the framework rules whenever the cell changes size. */
  protected firstUpdated(): void {
    const cell = this.renderRoot.querySelector(".cell");
    if (!cell) return;
    this.ro = new ResizeObserver(() => this.measure());
    this.ro.observe(cell);
  }

  protected updated(): void {
    this.measure();
  }

  private measure(): void {
    const el = this.renderRoot.querySelector<HTMLElement>(".cell");
    const c = this.config;
    if (!el || !c) return;
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const name = this.name();
    const pos = c.label_position ?? "below";
    const next = layoutCell({
      width: el.clientWidth,
      height: el.clientHeight,
      gap,
      shape: c.shape === "wide" || c.shape === "round" ? c.shape : "square",
      text: !name.trim() ? undefined : pos,
      lamp: this.lampMode(c) === "off" ? undefined : (c.light_position ?? "above"),
      frame: FRAME,
      textBand: parseFloat(getComputedStyle(this).getPropertyValue("--rams-text-band")) || undefined,
      space: parseFloat(getComputedStyle(this).getPropertyValue("--rams-lamp-space")) || undefined,
    });
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
  }

  private name(): string {
    const c = this.config;
    return c?.name ?? String(this.hass?.states[c?.entity ?? ""]?.attributes.friendly_name ?? "");
  }

  /** Whether the lamp exists at all (off) or is dark or lit. */
  private lampMode(c: ButtonConfig): "off" | "on" {
    const mode = c.light ?? "auto";
    return mode === "none" || (mode === "auto" && !canWarn(this.hass, c.entity, c)) ? "off" : "on";
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.ro?.disconnect();
  }

  static styles = [
    tokens,
    keyStyles,
    css`
      :host { display: block; }
      .cell { position: relative; display: block; }
      .cell > * { position: absolute; box-sizing: border-box; }
      .cut { background: var(--_cutout); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7), 0 1px 0 var(--_cutout-edge); pointer-events: none; }
      .cell > .led { margin: -4px 0 0 -4px; }
      .cell > .txt { padding: 0; min-height: 0; max-width: none; }
      .cell > .txt.left { text-align: left; } .cell > .txt.right { text-align: right; } .cell > .txt.center { text-align: center; }
      .cell > .key.sq { margin: 0; }
      /* a square key stands proud of its cut-out: its underside shows below it, and mostly disappears when pressed */
      .cell > .key.sq { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 3px 0 color-mix(in srgb, var(--_cap) 52%, #000), 0 4px 3px rgba(0, 0, 0, 0.55); transform: translateY(-1px); }
      .cell > .key.sq.down, .cell > .key.sq:active { box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25), 0 1px 0 color-mix(in srgb, var(--_cap) 52%, #000); transform: translateY(1px); }
      .cell > .key.sq.filled { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 3px 0 color-mix(in srgb, var(--c) 55%, #000), 0 4px 3px rgba(0, 0, 0, 0.55); }
    `,
  ];

  /** A key for one of your lights or switches: it stays pressed and lights its lamp while the entity is on. */
  static getStubConfig(hass?: Hass): ButtonConfig {
    const e = pick(hass, ["light", "switch"]);
    if (!e) return { type: "custom:rams-button", name: "Lamp", icon: "mdi:lightbulb-outline", light: "on", columns: 2, rows: 2 };
    return { type: "custom:rams-button", entity: e.entity_id, icon: e.entity_id.startsWith("light.") ? "mdi:lightbulb-outline" : "mdi:power", light: "on", columns: 2, rows: 2 };
  }

  static getConfigElement(): Promise<HTMLElement> {
    return formEditor(this.getConfigForm());
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "entity", selector: { entity: {} } },
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("label_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"], ["inside", "Inside"]]),
            dropdown("shape", [["square", "Square"], ["wide", "Wide"], ["round", "Round"]]),
            dropdown("tone", TONES),
            dropdown("icon_tone", TONES),
            dropdown("light", [["auto", "Automatic: lamp only with warning states"], ["none", "None"], ["alert", "Lit on a warning"], ["on", "Lit while on or selected"], ["both", "Lit while on, or on a warning"]], { label: "Lamp" }),
            dropdown("light_position", [["above", "Above"], ["below", "Below"], ["left", "Left"], ["right", "Right"]], { label: "Lamp position", helper: "On the same side as the label, the lamp sits between the key and the label." }),
          ],
        },
        { name: "adjust_by", selector: { number: { step: "any", mode: "box" } } },
        ...layoutFields(false),
        ...actionFields(),
        {
          type: "expandable",
          name: "",
          title: "State rules",
          schema: [
            { name: "rules_entity", selector: { entity: {} } },
            { name: "selected_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            { name: "alert_when", selector: { state: { multiple: true } }, context: { filter_entity: "entity" } },
            {
              name: "state_colours",
              selector: {
                object: {
                  multiple: true,
                  label_field: "state",
                  fields: {
                    state: { label: "State", selector: { text: {} }, required: true },
                    tone: { selector: { select: { mode: "dropdown", options: ["red", "orange", "blue", "green", "grey"] } }, required: true },
                  },
                },
              },
            },
          ],
        },
      ],
      computeLabel,
      computeHelper,
    };
  }

  protected actionable(): boolean {
    return !!this.config?.entity || super.actionable();
  }

  /** Climate stepper: the only case that needs more than a perform-action. */
  private step(): boolean {
    const c = this.config;
    if (!c?.adjust_by || !c.entity?.startsWith("climate.") || !this.hass) return false;
    const now = readNumber(this.hass, c.entity);
    if (now !== undefined) void writeNumber(this.hass, c.entity, clamp(now + c.adjust_by, defaultRange(this.hass, c.entity)));
    return true;
  }

  /** Anything that is not round or wide is a square key (an old or unknown shape such as "key" or "tall" included). */
  private isSquare(): boolean {
    return this.config?.shape !== "round" && this.config?.shape !== "wide";
  }

  /** The lamp's classes: hidden, dark, or lit (in the colour a state rule gives it). */
  private lamp(view: ReturnType<typeof readState>, c: ButtonConfig): string {
    const mode = c.light ?? "auto";
    if (mode === "none" || (mode === "auto" && !canWarn(this.hass, c.entity, c))) return "off";
    const lit = mode === "on" ? view.active : mode === "both" ? view.active || view.alert : view.alert;
    return lit ? `on ${view.signal ?? ""}` : "";
  }

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const view = readState(this.hass, c.entity, c);
    const name = c.name ?? String(this.hass?.states[c.entity ?? ""]?.attributes.friendly_name ?? "");
    const pos = c.label_position ?? "below";
    const own = c.tone && c.tone !== "neutral" ? c.tone : "";
    // the key takes the colour a state rule gives it while the rule matches, else its own colour
    const tone = view.tone ?? own;
    const lamp = this.lamp(view, c);
    const square = this.isSquare();
    const cls = ["key", square ? "sq" : "", c.shape === "round" || c.shape === "wide" ? c.shape : "", tone ? `filled ${tone}` : "", view.active ? "down" : ""].filter(Boolean).join(" ");
    const L = this.cell;
    const box = (b: { x: number; y: number; w: number; h: number }) => `left:${b.x}px; top:${b.y}px; width:${b.w}px; height:${b.h}px`;
    const keyStyle = L ? `${box(L.key)}; --u:${L.u}px` : "visibility:hidden";
    const n = c.shape === "wide" ? 3 : 1;
    return html`<div class="cell">
      ${square && L?.cut ? html`<i class="cut" style=${box(L.cut)}></i>` : nothing}
      ${lamp === "off" || !L?.lamp ? nothing : html`<i class="led ${lamp}" style="left:${L.lamp.cx}px; top:${L.lamp.cy}px"></i>`}
      <button class=${cls} style=${keyStyle} data-n=${n} data-m="1" aria-label=${name || nothing} @pointerdown=${this.press.down} @pointerup=${this.press.up} @pointerleave=${this.press.up} @click=${this.press.click}>
        ${c.icon ? html`<ha-icon class="ico ${c.icon_tone && c.icon_tone !== "neutral" ? `tinted ${c.icon_tone}` : ""}" .icon=${c.icon}></ha-icon>` : nothing}
        ${pos === "inside" && name ? html`<span class="legend">${name}</span>` : nothing}
      </button>
      ${pos === "inside" || !L?.text ? nothing : html`<div class="txt ${L.text.align}" style=${box(L.text)}>${name}</div>`}
    </div>`;
  }
}
