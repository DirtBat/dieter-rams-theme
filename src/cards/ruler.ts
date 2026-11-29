import { css, html, nothing, type TemplateResult } from "lit";
import { layoutCell, type CellLayout } from "../shared/cell-layout";
import { customElement, state } from "lit/decorators.js";
import { Piece } from "../shared/piece";
import { clamp, defaultRange, readNumber, shownNumber, writeNumber } from "../shared/entity-value";
import { tokens } from "../shared/styles";
import { Press } from "../shared/press";
import { actionFields, computeLabel, computeHelper, dropdown, layoutFields, num } from "../shared/form";
import type { PieceConfig } from "../shared/types";

export interface RulerConfig extends PieceConfig {
  entity?: string;
  /** Several entities as one: the ruler shows the first that is playing (else the first), and a touch sets the value on all of them. Replaces entity. */
  entities?: string[];
  attribute?: string;
  /** Horizontal (default) or vertical: the lowest value at the bottom. */
  orientation?: "horizontal" | "vertical";
  min?: number;
  max?: number;
  step?: number;
  /** Zero (or the middle) is at the centre; the value is drawn as a bar from the centre. */
  centre?: boolean;
  /** A second entity, such as a setpoint: a dark triangle above the scale, as on the dial. A climate entity gives its target temperature. */
  setpoint?: string;
  /** A fixed setpoint, used when no setpoint entity is set. */
  setpoint_value?: number;
  /** From before: read as the setpoint. */
  target_entity?: string;
  target_attribute?: string;
  /** Tap or drag on the scale sets the value on the entity. */
  interactive?: boolean;
  /** Show min / middle / max under the scale. */
  labels?: boolean;
  unit?: string;
  /** A fixed value, used when no entity is set. */
  value?: number;
  /** Distance between the small tick marks. Empty: twenty steps over the scale. */
  interval?: number;
  /** Distance between the thick tick marks, counted from the minimum. Empty: first, middle and last. */
  major?: number;
  /** Printed with the ruler: above, below, left or right of it. */
  title?: string;
  title_position?: "above" | "below" | "left" | "right";
  /** The value as a number under the scale. */
  number?: boolean;
  /** No longer used: the number is always centred under the scale. */
  align?: "start" | "center" | "end";
}

@customElement("rams-ruler")
export class RamsRuler extends Piece<RulerConfig> {
  private press = new Press(this, () => (this.actionable() ? this.config : undefined));

  constructor() {
    super();
    this.addEventListener("pointerdown", this.press.down);
    this.addEventListener("pointerup", this.press.up);
    this.addEventListener("pointerleave", this.press.up);
    this.addEventListener("click", this.press.click);
  }

  /** Tap and hold actions work unless touch to set is on: then a touch sets the value. */
  protected actionable(): boolean {
    return !this.config?.interactive && super.actionable();
  }

  @state() private drag?: number;

  static styles = [
    tokens,
    css`
      :host { display: block; height: 100%; min-width: 0; }
      .cell { position: relative; height: 100%; min-height: var(--_min, var(--_row)); }
      .obj { position: absolute; display: flex; flex-direction: column; justify-content: center; }
      .outer { position: absolute; height: 12px; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .outer.left { text-align: left; } .outer.right { text-align: right; } .outer.center { text-align: center; }
      .probe { position: absolute; visibility: hidden; white-space: nowrap; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }
      /* the reading, centred under the scale; the unit as on the display */
      .num { display: flex; justify-content: center; align-items: baseline; gap: 3px; font-size: 12px; line-height: 12px; color: var(--_ink); }
      .num .unit { font-size: 11px; color: var(--_muted); }
      .wrap { box-sizing: border-box; display: flex; flex-direction: column; gap: 4px; padding: 0 2px; }
      .track { position: relative; height: 24px; touch-action: none; }
      .track.interactive { cursor: pointer; }
      .line { position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--_muted); }
      .tick { position: absolute; top: 50%; width: 1px; height: 6px; background: var(--_muted); transform: translateY(-50%); }
      .tick.major { height: 12px; }
      .bar { position: absolute; top: 50%; height: 4px; transform: translateY(-50%); background: var(--_ink); }
      .pointer { position: absolute; top: 2px; bottom: 2px; width: 3px; margin-left: -1.5px; background: var(--_red); }
      /* the setpoint: the dial's dark triangle, above the scale and pointing at it */
      .sp { position: absolute; top: 0; width: 0; height: 0; margin-left: -5px; border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 7px solid var(--_ink); }
      .labels { display: flex; justify-content: space-between; font-size: 10px; line-height: 12px; color: var(--_muted); }
      /* vertical: the same scale turned up, lowest value at the bottom */
      /* vertical: scale and end labels side by side, the reading centred under them */
      .wrap.v { display: grid; grid-template-columns: auto auto; grid-template-rows: minmax(0, 1fr) auto; justify-content: center; column-gap: 6px; row-gap: 4px; height: 100%; }
      .v .num { grid-column: 1 / -1; }
      .v .track { height: auto; }
      .v .track { width: 24px; height: auto; flex: none; }
      .v .line { left: 50%; right: auto; top: 0; bottom: 0; width: 1px; height: auto; }
      .v .tick { left: 50%; top: auto; width: 6px; height: 1px; transform: translateX(-50%); }
      .v .tick.major { width: 12px; height: 1px; }
      .v .bar { left: 50%; top: auto; width: 4px; height: auto; transform: translateX(-50%); }
      .v .pointer { left: 2px; right: 2px; top: auto; width: auto; height: 3px; margin: 0 0 -1.5px 0; }
      .v .sp { left: 0; top: auto; margin: 0 0 -5px 0; border-top: 5px solid transparent; border-bottom: 5px solid transparent; border-left: 7px solid var(--_ink); border-right: 0; }
      .v .labels { flex-direction: column-reverse; align-items: flex-start; }
    `,
  ];

  static getStubConfig(): RulerConfig {
    return { type: "custom:rams-ruler", title: "Level", value: 40, min: 0, max: 100, interval: 5, major: 25, number: true, labels: true, columns: 6, rows: 2 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "entities", selector: { entity: { multiple: true } } },
        { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
        { name: "setpoint", selector: { entity: {} } },
        num("setpoint_value", undefined, undefined, { step: "any" }),
        { name: "interactive", selector: { boolean: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "min", selector: { number: { step: "any", mode: "box" } } },
            { name: "max", selector: { number: { step: "any", mode: "box" } } },
            { name: "step", selector: { number: { step: "any", mode: "box" } } },
            { name: "unit", selector: { text: {} } },
            num("value", undefined, undefined, { step: "any" }),
            num("interval", undefined, undefined, { step: "any" }),
            num("major", undefined, undefined, { step: "any" }),
          ],
        },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("orientation", [["horizontal", "Horizontal"], ["vertical", "Vertical"]]),
            dropdown("title_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"]]),
          ],
        },
        { name: "number", selector: { boolean: {} } },
        { name: "centre", selector: { boolean: {} } },
        { name: "labels", selector: { boolean: {} } },
        ...layoutFields(),
        ...actionFields(),
      ],
      computeLabel,
      computeHelper,
    };
  }

  /** The entities the ruler stands for. */
  private all(): string[] {
    const c = this.config;
    return c?.entities?.length ? c.entities : c?.entity ? [c.entity] : [];
  }

  /** The one whose value is shown: the first that is playing or on, else the first. */
  private lead(): string | undefined {
    const list = this.all();
    return list.find((e) => ["playing", "paused", "buffering", "on"].includes(this.hass?.states[e]?.state ?? "")) ?? list[0];
  }

  private range() {
    const c = this.config!;
    const d = defaultRange(this.hass, this.lead());
    return { min: c.min ?? d.min, max: c.max ?? d.max, step: c.step ?? d.step };
  }

  private frac(v: number | undefined, min: number, max: number): number | undefined {
    return v === undefined ? undefined : Math.min(1, Math.max(0, (v - min) / (max - min)));
  }

  private fromPointer(e: PointerEvent, el: HTMLElement) {
    const r = this.range();
    const box = el.getBoundingClientRect();
    const f = this.config?.orientation === "vertical"
      ? Math.min(1, Math.max(0, 1 - (e.clientY - box.top) / box.height))
      : Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    return clamp(r.min + f * (r.max - r.min), r);
  }

  private onDown = (e: PointerEvent) => {
    if (!this.config?.interactive) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    this.drag = this.fromPointer(e, el);
  };
  private onMove = (e: PointerEvent) => {
    if (this.drag === undefined) return;
    this.drag = this.fromPointer(e, e.currentTarget as HTMLElement);
  };
  /** The browser took the gesture (for example to scroll): drop the drag, write nothing. */
  private onCancel = () => {
    this.drag = undefined;
  };
  private onUp = () => {
    if (this.drag !== undefined && this.hass) for (const e of this.all()) void writeNumber(this.hass, e, this.drag);
    this.drag = undefined;
  };

  private fmt(v: number): string {
    const s = Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100);
    return `${v > 0 && this.config?.centre ? "+" : ""}${s}${this.config?.unit ?? ""}`;
  }

  @state() private cell?: CellLayout;
  private ro?: ResizeObserver;

  protected firstUpdated(): void {
    this.ro = new ResizeObserver(() => this.measure());
    this.ro.observe(this);
  }

  protected updated(): void {
    this.measure();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.ro?.disconnect();
  }

  /** The scale with its labels and reading is the object: centred in the cell, the title attached to it by the cell rules. */
  private measure(): void {
    const vertical = (x: RulerConfig) => x.orientation === "vertical";
    const c = this.config;
    const el = this.renderRoot.querySelector<HTMLElement>(".cell");
    if (!c || !el) return;
    const wrap = this.renderRoot.querySelector<HTMLElement>(".wrap");
    const probe = this.renderRoot.querySelector<HTMLElement>(".probe");
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const title = c.title?.trim() ? (c.title_position ?? "below") : undefined;
    const next = layoutCell({
      width: el.clientWidth,
      height: el.clientHeight,
      gap,
      shape: "fill",
      text: title,
      textWidth: probe ? Math.ceil(probe.getBoundingClientRect().width) + 2 : 0,
      objectHeight: c.orientation === "vertical" ? undefined : wrap?.offsetHeight,
    });
    // An exception to the cell rules (decided 29 Nov, as for the dial): a horizontal ruler does not mirror its bands. Title above or below,
    // scale, labels and reading are one group, centred in the cell, so a ruler with a title fits one and a half rows instead of two and a half.
    if (!vertical(c) && wrap && (title === "above" || title === "below")) {
      const H = el.clientHeight, W = el.clientWidth, wh = wrap.offsetHeight, TB = 16;
      const y0 = Math.max(0, (H - wh - TB) / 2);
      next.key = { x: 0, y: title === "above" ? y0 + TB : y0, w: W, h: wh };
      next.text = { x: 0, y: title === "above" ? y0 : y0 + wh + 4, w: W, h: 12, align: "center" };
    } else if (!vertical(c) && wrap) {
      next.key = { ...next.key, y: Math.max(0, (el.clientHeight - wrap.offsetHeight) / 2), h: wrap.offsetHeight };
    }
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
    // Never spill out of the cell: when the scale, its labels and a title need more than the rows given, ask the panel for more.
    if (!vertical(c) && wrap) {
      const band = title === "above" || title === "below" ? 16 : 0;
      const need = this.rowsFor(wrap.offsetHeight + band);
      this.reportRows(Math.max(need, this.rowsSet() ?? 1));
    }
  }

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const { min, max } = this.range();
    const value = this.drag ?? (this.all().length ? readNumber(this.hass, this.lead(), c.attribute) : c.value);
    const f = this.frac(value, min, max);
    const sp = c.setpoint ? readNumber(this.hass, c.setpoint) : c.target_entity ? readNumber(this.hass, c.target_entity, c.target_attribute) : c.setpoint_value;
    const tf = this.frac(sp, min, max);
    const span = max - min;
    const steps = c.interval && c.interval > 0 && span > 0 ? Math.min(200, Math.max(1, Math.round(span / c.interval))) : 20;
    const ticks = Array.from({ length: steps + 1 }, (_, i) => i / steps);
    const isMajor = (t: number) => (c.major && c.major > 0 ? Math.abs(Math.round((t * span) / c.major) * c.major - t * span) < span * 1e-6 || t === 0 || t === 1 : t === 0 || t === 0.5 || t === 1);
    const vertical = c.orientation === "vertical";
    const pct = (x: number) => `${x * 100}%`;
    // along the scale: left for horizontal, bottom for vertical
    const at = (x: number) => `${vertical ? "bottom" : "left"}:${pct(x)}`;
    const bar = f === undefined || !c.centre ? nothing
      : html`<div class="bar" style="${at(Math.min(f, 0.5))};${vertical ? "height" : "width"}:${pct(Math.abs(f - 0.5))}"></div>`;
    const title = c.title?.trim() ?? "";
    // the labels and the reading are bands under the scale; the same room is kept free above it, so the scale itself sits on the cell's centre line
    const ruler = html`<div class="wrap ${vertical ? "v" : ""}">
      <div class="track ${c.interactive ? "interactive" : ""}" @pointerdown=${this.onDown} @pointermove=${this.onMove} @pointerup=${this.onUp} @pointercancel=${this.onCancel}>
        <div class="line"></div>
        ${ticks.map((t) => html`<div class="tick ${isMajor(t) ? "major" : ""}" style="${at(t)}"></div>`)}
        ${bar}
        ${tf === undefined ? nothing : html`<div class="sp" style="${at(tf)}"></div>`}
        ${f === undefined || c.centre ? nothing : html`<div class="pointer" style="${at(f)}"></div>`}
      </div>
      ${c.labels ? html`<div class="labels"><span>${this.fmt(min)}</span>${c.centre ? html`<span>${this.fmt(0)}</span>` : nothing}<span>${this.fmt(max)}</span></div>` : nothing}
      ${c.number && value !== undefined ? html`<div class="num"><span>${value > 0 && c.centre ? "+" : ""}${shownNumber(this.hass, this.lead(), c.attribute, value, this.drag !== undefined)}</span>${c.unit ? html`<span class="unit">${c.unit}</span>` : nothing}</div>` : nothing}
    </div>`;
    const L = this.cell;
    const box = (r: { x: number; y: number; w: number; h: number }) => `left:${r.x}px; top:${r.y}px; width:${r.w}px; height:${r.h}px`;
    const objStyle = L ? (vertical ? box(L.key) : `left:${L.key.x}px; top:${L.key.y}px; width:${L.key.w}px`) : "left:0; top:0; right:0; visibility:hidden";
    return html`<div class="cell">
      ${title ? html`<span class="probe">${title}</span>` : nothing}
      ${title && L?.text ? html`<span class="outer ${L.text.align}" style=${box(L.text)}>${title}</span>` : nothing}
      <div class="obj" style=${objStyle}>${ruler}</div>
    </div>`;
  }
}
