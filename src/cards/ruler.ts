import { css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { layoutCell, type CellLayout } from "../shared/cell-layout";
import { customElement, state } from "lit/decorators.js";
import { Piece } from "../shared/piece";
import { clamp, defaultRange, readNumber, shownNumber, writeNumber } from "../shared/entity-value";
import { tokens } from "../shared/styles";
import { Press } from "../shared/press";
import { actionFields, computeLabel, computeHelper, dropdown, layoutFields } from "../shared/form";
import type { PieceConfig } from "../shared/types";

/** One scale of the gauge, with its own entity, range, ticks and setpoint. */
export interface GaugeTrack {
  entity?: string;
  attribute?: string;
  /** Printed above (vertical) or beside (horizontal) the scale. Empty: the unit. */
  name?: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Distance between the small tick marks. Empty: twenty steps over the scale. */
  interval?: number;
  /** Distance between the thick tick marks, counted from the minimum; they carry the numbers. Empty: first, middle and last. */
  major?: number;
  /** A second entity, such as a setpoint: a dark triangle beside the scale. A climate entity gives its target temperature. */
  setpoint?: string;
  /** From before: the attribute of the setpoint entity. */
  setpoint_attribute?: string;
  /** A fixed setpoint, used when no setpoint entity is set. Without a setpoint there is no triangle. */
  setpoint_value?: number;
  /** A fixed value, used when no entity is set. */
  value?: number;
}

export interface RulerConfig extends PieceConfig, GaugeTrack {
  /** The scales, side by side (vertical) or one under the other (horizontal), all in the one frame. Each has its own entity, range and setpoint. */
  gauges?: GaugeTrack[];
  /** Horizontal (default) or vertical: the lowest value at the bottom. */
  orientation?: "horizontal" | "vertical";
  /** Zero (or the middle) is at the centre; the value is drawn as a bar from the centre. */
  centre?: boolean;
  /** From before: read as the setpoint. */
  target_entity?: string;
  target_attribute?: string;
  /** Tap or drag on a scale sets the value on its entity. */
  interactive?: boolean;
  /** The numbers at the thick tick marks. */
  labels?: boolean;
  /** Printed with the gauge: above, below, left or right of it. */
  title?: string;
  title_position?: "above" | "below" | "left" | "right";
  /** Where the numbers and ticks go: left of a vertical scale and below a horizontal one (normal), the other side, or outside: the first half on one side and the second on the other, so two gauges side by side are mirror images. */
  scale_side?: "normal" | "other" | "outside";
  /** Lowest value at the top of a vertical scale, or at the right of a horizontal one. */
  reverse?: boolean;
  /** Each value as a number as well (under the scale; beside the name when horizontal). */
  number?: boolean;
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

  /** Display: black is drawn round the gauge alone (see .frm), not round the whole card with its title. */
  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (changed.has("config") && this.config?.frame === "black") this.setAttribute("frame", "none");
  }

  @state() private drag?: { i: number; v: number };

  static styles = [
    tokens,
    css`
      :host { display: block; height: 100%; min-width: 0; }
      .cell { position: relative; height: 100%; min-height: var(--_min, var(--_row)); }
      .obj { position: absolute; display: flex; flex-direction: column; justify-content: center; }
      .outer { position: absolute; height: 12px; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .outer.left { text-align: left; } .outer.right { text-align: right; } .outer.center { text-align: center; }
      .probe { position: absolute; visibility: hidden; white-space: nowrap; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; }

      /* Display: black is drawn here, round the gauge only, so the title and numbers outside it stay on the plate. The margin is the same on all four sides. */
      .frm { box-sizing: border-box; }
      .frm.fv { height: 100%; }
      .frm.black { padding: 4px; background: var(--_led-bg); border: var(--_border); border-radius: var(--_radius); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); }
      /* the whole gauge: every scale in the one frame. A framed gauge keeps some room inside it. */
      .wrap { box-sizing: border-box; padding: 0 2px; }
      .wrap.framed { padding: 8px; }
      /* Display: black. A barrel with square ends, brushed metal with black printing, in a black margin. It is lit from above by four LEDs;
         at night the metal is darker (the room is), so the light shows. */
      .wrap.barrel {
        --bd: 90deg; --bp: 180deg;
        --_ink: #14110d; --_muted: #14110d; text-shadow: none;
        border-radius: 0; padding: 8px 12px;
        background:
          var(--_barrel-glow),
          linear-gradient(var(--bp), rgba(0, 0, 0, 0.22), transparent 8%, transparent 92%, rgba(0, 0, 0, 0.22)),
          linear-gradient(var(--bd), transparent 18%, rgba(255, 255, 255, var(--_barrel-gloss)) 26%, transparent 36%),
          linear-gradient(var(--_barrel-shade), var(--_barrel-shade)),
          linear-gradient(var(--bd), #a09e95 0%, #bcb9af 8%, #d3d0c6 22%, #e6e3da 30%, #d2cfc5 40%, #c4c1b7 56%, #b6b3a9 76%, #a3a198 92%, #8f8d86 100%);
      }
      .wrap.barrel.v { --bd: 180deg; --bp: 90deg; }

      .scale { position: relative; touch-action: none; }
      .scale.interactive { cursor: pointer; }
      .axis, .tick, .bar { position: absolute; }
      .axis, .tick { background: var(--_ink); }
      .bar { background: var(--_ink); }
      .pointer { position: absolute; background: var(--_red); }
      .lab { position: absolute; font-size: 11px; line-height: 1; color: var(--_muted); white-space: nowrap; }
      .sp { position: absolute; width: 0; height: 0; }
      .hd { font-size: 12px; line-height: 14px; color: var(--_ink); white-space: nowrap; }
      .hd .rd { display: block; }
      .hd .unit { font-size: 11px; color: var(--_muted); margin-left: 2px; }

      /* horizontal: a grid of name and scale, one row for each scale; the scales line up */
      .wrap.h { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 8px; row-gap: 4px; align-items: start; --sh: 36px; }
      .wrap.h.nolabels { --sh: 24px; }
      .h .hd { min-height: var(--sh); padding-top: 3px; box-sizing: border-box; color: var(--_muted); }
      .h .scale { height: var(--sh); margin: 4px 12px 0; }
      .h .axis { left: 0; right: 0; top: 10px; height: 1.2px; }
      .h .tick { top: 10px; width: 1px; height: 5px; }
      .h .tick.major { height: 9px; }
      .h .lab { top: 22px; transform: translateX(-50%); }
      .h .pointer { top: 3px; width: 3.6px; height: 15px; margin-left: -1.8px; }
      .h .bar { top: 10px; height: 4px; transform: translateY(-50%); }
      .h .sp { top: -4px; margin-left: -4px; border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 6px solid var(--_ink); }

      /* vertical: a column for each scale, lowest value at the bottom, the numbers left of the thick ticks */
      .wrap.v { display: flex; justify-content: center; align-items: stretch; gap: 10px; height: 100%; }
      /* a column is as wide as its widest text (name or reading) and never narrower than its scale. The scale is only as wide as its numbers, axis, pointer and (if there is one) setpoint triangle, and that whole width is centred under the text. */
      .v .col { display: flex; flex-direction: column; align-items: center; min-height: 0; }
      .v .hd { height: 14px; max-width: 100%; text-align: center; overflow: hidden; text-overflow: ellipsis; }
      .v .hd.rd { margin-top: 4px; }
      .v .scale { flex: 1; width: calc(var(--L) + var(--R)); min-height: 40px; margin: 12px 0 8px; }
      .v .axis { left: var(--L); top: 0; bottom: 0; width: 1.2px; }
      .v .tick { left: var(--L); width: 5px; height: 1px; transform: translate(-100%, 50%); }
      .v .tick.major { width: 9px; }
      .v .lab { right: calc(var(--R) + 12px); transform: translateY(50%); }
      .v .pointer { left: calc(var(--L) - 7px); width: 15px; height: 3.6px; margin-bottom: -1.8px; }
      .v .bar { left: var(--L); width: 4px; transform: translateX(-50%); }
      .v .sp { left: calc(var(--L) + 11px); margin-bottom: -4px; border-top: 4px solid transparent; border-bottom: 4px solid transparent; border-right: 6px solid var(--_ink); }
      .v .flip .tick { transform: translate(0, 50%); }
      .v .flip .lab { right: auto; left: calc(var(--L) + 12px); }
      .v .flip .pointer { left: calc(var(--L) - 8px); }
      .v .flip .sp { left: calc(var(--L) - 17px); border-right: 0; border-left: 6px solid var(--_ink); }
      .h .flip .axis { top: auto; bottom: 10px; }
      .h .flip .tick { top: auto; bottom: 10px; }
      .h .flip .lab { top: auto; bottom: 22px; }
      .h .flip .pointer { top: auto; bottom: 3px; }
      .h .flip .sp { top: auto; bottom: -4px; border-top: 0; border-bottom: 6px solid var(--_ink); }
      .h .hd.flip { padding-top: calc(var(--sh) - 17px); }
      .h .scale.flip { margin: 0 12px 4px; }
      /* the barrel: the pointer runs in a recessed slot beside the ticks; the red line fills it from zero to the value */
      .slot {
        position: absolute;
        /* the same metal as the barrel, sized to the whole barrel and shifted by measure(), so the highlights run on through the slot; darker, being recessed */
        background:
          linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
          var(--_barrel-glow),
          linear-gradient(var(--bd), transparent 18%, rgba(255, 255, 255, var(--_barrel-gloss)) 26%, transparent 36%),
          linear-gradient(var(--_barrel-shade), var(--_barrel-shade)),
          linear-gradient(var(--bd), #a09e95 0%, #bcb9af 8%, #d3d0c6 22%, #e6e3da 30%, #d2cfc5 40%, #c4c1b7 56%, #b6b3a9 76%, #a3a198 92%, #8f8d86 100%);
        background-size: auto, var(--ww, 100%) var(--wh, 100%), var(--ww, 100%) var(--wh, 100%), auto, var(--ww, 100%) var(--wh, 100%);
        background-position: 0 0, calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1), calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1), 0 0, calc(var(--sx, 0px) * -1) calc(var(--sy, 0px) * -1);
        background-repeat: no-repeat;
        /* no border: only a thin light edge, lighter than the surface, as on a recessed part */
        box-shadow: 0 1px 0 rgba(255, 255, 255, 0.4);
      }
      .v .slot { left: calc(var(--L) + 1px); width: 11px; top: 0; bottom: 0; }
      .v .flip .slot { left: calc(var(--L) - 12px); }
      .v.barrel .pointer { left: calc(var(--L) - 1px); width: 15px; }
      .v.barrel .flip .pointer { left: calc(var(--L) - 14px); }
      .h .slot { left: 0; right: 0; top: 0; height: 10px; }
      .h .flip .slot { top: auto; bottom: 0; }
      /* only the line above the slot is a tick line; below it the light edge of the slot takes its place */
      .h.barrel .scale:not(.flip) .axis { display: none; }
      /* from zero to the value, a darker red line in the slot, leading to the marker */
      .fill { position: absolute; background: color-mix(in srgb, var(--_red) 62%, #000); }
      .v .fill { left: calc(var(--L) + 5px); width: 3px; }
      .v .flip .fill { left: calc(var(--L) - 8px); }
      .h .fill { top: 3px; height: 3px; }
      .h .flip .fill { top: auto; bottom: 3px; }
      .h.barrel .pointer { top: -2px; height: 14px; }
      .h.barrel .flip .pointer { top: auto; bottom: -2px; }
      /* the marker stands out from the slot with a white edge */
      .barrel .pointer { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.9); }
      /* a black line runs the length of the slot; the dark red covers it from zero to the value */
      .line { position: absolute; background: #000; }
      .v .line { left: calc(var(--L) + 5px); width: 3px; top: 0; bottom: 0; }
      .v .flip .line { left: calc(var(--L) - 8px); }
      .h .line { top: 3px; height: 3px; left: 0; right: 0; }
      .h .flip .line { top: auto; bottom: 3px; }
    `,
  ];

  static getStubConfig(): RulerConfig {
    return { type: "custom:rams-ruler", title: "Level", gauges: [{ value: 40, min: 0, max: 100, interval: 5, major: 25, unit: "%" }], labels: true, columns: 6, rows: 2 };
  }

  static getConfigForm() {
    const number = (label: string) => ({ label, selector: { number: { step: "any", mode: "box" } } });
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "gauges",
          selector: {
            object: {
              multiple: true,
              label_field: "entity",
              description_field: "name",
              fields: {
                entity: { label: "Entity", selector: { entity: {} } },
                attribute: { label: "Attribute", selector: { text: {} } },
                name: { label: "Name", selector: { text: {} } },
                unit: { label: "Unit", selector: { text: {} } },
                min: number("Minimum"),
                max: number("Maximum"),
                step: number("Step"),
                interval: number("Small ticks every"),
                major: number("Thick ticks (numbers) every"),
                setpoint: { label: "Setpoint entity", selector: { entity: {} } },
                setpoint_value: number("Setpoint (fixed)"),
                value: number("Value (fixed)"),
              },
            },
          },
        },
        { name: "interactive", selector: { boolean: {} } },
        {
          type: "grid",
          name: "",
          schema: [
            dropdown("orientation", [["horizontal", "Horizontal"], ["vertical", "Vertical"]]),
            dropdown("title_position", [["below", "Below"], ["above", "Above"], ["left", "Left"], ["right", "Right"]]),
          ],
        },
        { name: "labels", selector: { boolean: {} } },
        dropdown("scale_side", [["normal", "Left, or below"], ["other", "Right, or above"], ["outside", "Outside: mirrored"]]),
        { name: "reverse", selector: { boolean: {} } },
        { name: "number", selector: { boolean: {} } },
        { name: "centre", selector: { boolean: {} } },
        ...layoutFields(),
        ...actionFields(),
      ],
      computeLabel,
      computeHelper,
    };
  }

  /** The scales. A gauge from before (one entity, set on the card itself) is one scale. */
  private tracks(): GaugeTrack[] {
    const c = this.config!;
    if (c.gauges?.length) return c.gauges;
    return [{ entity: c.entity, attribute: c.attribute, name: c.name, unit: c.unit, min: c.min, max: c.max, step: c.step, interval: c.interval, major: c.major, setpoint: c.setpoint ?? c.target_entity, setpoint_attribute: c.target_attribute, setpoint_value: c.setpoint_value, value: c.value }];
  }

  private view(t: GaugeTrack) {
    const d = defaultRange(this.hass, t.entity);
    const min = t.min ?? d.min, max = t.max ?? d.max, step = t.step ?? d.step;
    const span = max - min;
    const steps = t.interval && t.interval > 0 && span > 0 ? Math.min(200, Math.max(1, Math.round(span / t.interval))) : 20;
    return { min, max, step, span, steps };
  }

  private frac(v: number | undefined, min: number, max: number): number | undefined {
    return v === undefined ? undefined : Math.min(1, Math.max(0, (v - min) / (max - min)));
  }

  private fromPointer(e: PointerEvent, el: HTMLElement, t: GaugeTrack) {
    const r = this.view(t);
    const box = el.getBoundingClientRect();
    const raw = this.config?.orientation === "vertical"
      ? Math.min(1, Math.max(0, 1 - (e.clientY - box.top) / box.height))
      : Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
    const f = this.config?.reverse ? 1 - raw : raw;
    return clamp(r.min + f * (r.max - r.min), r);
  }

  private onDown(e: PointerEvent, i: number, t: GaugeTrack) {
    if (!this.config?.interactive) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    this.drag = { i, v: this.fromPointer(e, el, t) };
  }
  private onMove(e: PointerEvent, i: number, t: GaugeTrack) {
    if (this.drag?.i !== i) return;
    this.drag = { i, v: this.fromPointer(e, e.currentTarget as HTMLElement, t) };
  }
  /** The browser took the gesture (for example to scroll): drop the drag, write nothing. */
  private onCancel = () => {
    this.drag = undefined;
  };
  /** Lets go: the value goes to the entity of the scale that was touched, and to no other. */
  private onUp(t: GaugeTrack) {
    if (this.drag !== undefined && this.hass && t.entity) void writeNumber(this.hass, t.entity, this.drag.v);
    this.drag = undefined;
  }

  /** Whether this scale has its numbers and ticks on the other side. */
  private flipped(i: number, n: number): boolean {
    const side = this.config?.scale_side;
    if (side === "other") return true;
    if (side !== "outside") return false;
    return this.config?.orientation === "vertical" ? i >= Math.ceil(n / 2) : i < Math.floor(n / 2);
  }

  private lab(v: number): string {
    return `${v > 0 && this.config?.centre ? "+" : ""}${Math.round(v * 100) / 100}`;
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

  /** Gives each slot the size of the barrel and its own offset in it, so the metal's highlights line up. */
  private alignSlots(): void {
    const barrel = this.renderRoot.querySelector<HTMLElement>(".wrap.barrel");
    if (!barrel) return;
    const b = barrel.getBoundingClientRect();
    this.renderRoot.querySelectorAll<HTMLElement>(".slot").forEach((sl) => {
      const r = sl.getBoundingClientRect();
      sl.style.setProperty("--ww", `${b.width}px`);
      sl.style.setProperty("--wh", `${b.height}px`);
      sl.style.setProperty("--sx", `${r.left - b.left + sl.clientLeft}px`);
      sl.style.setProperty("--sy", `${r.top - b.top + sl.clientTop}px`);
    });
  }

  /** The scales with their numbers are the object: centred in the cell, the title attached to it by the cell rules. */
  private measure(): void {
    const vertical = (x: RulerConfig) => x.orientation === "vertical";
    const c = this.config;
    const el = this.renderRoot.querySelector<HTMLElement>(".cell");
    if (!c || !el) return;
    this.alignSlots();
    const wrap = this.renderRoot.querySelector<HTMLElement>(".frm");
    const probe = this.renderRoot.querySelector<HTMLElement>(".probe");
    const gap = parseFloat(getComputedStyle(this).getPropertyValue("--_gap")) || 8;
    const title = c.title?.trim() ? (c.title_position ?? "below") : undefined;
    // a title next to the black display keeps a little more air than one next to the other frames
    const sp = c.frame === "black" ? 8 : 4;
    const next = layoutCell({
      width: el.clientWidth,
      height: el.clientHeight,
      gap,
      shape: "fill",
      text: title,
      textWidth: probe ? Math.ceil(probe.getBoundingClientRect().width) + 2 : 0,
      objectHeight: c.orientation === "vertical" ? undefined : wrap?.offsetHeight,
    });
    // An exception to the cell rules (decided 29 Nov, as for the dial): a horizontal gauge does not mirror its bands. Title above or below,
    // scales and numbers are one group, centred in the cell, so a gauge with a title fits one and a half rows instead of two and a half.
    if (!vertical(c) && wrap && (title === "above" || title === "below")) {
      const H = el.clientHeight, W = el.clientWidth, wh = wrap.offsetHeight, TB = 12 + sp;
      const y0 = Math.max(0, (H - wh - TB) / 2);
      next.key = { x: 0, y: title === "above" ? y0 + TB : y0, w: W, h: wh };
      next.text = { x: 0, y: title === "above" ? y0 : y0 + wh + sp, w: W, h: 12, align: "center" };
    } else if (!vertical(c) && wrap) {
      next.key = { ...next.key, y: Math.max(0, (el.clientHeight - wrap.offsetHeight) / 2), h: wrap.offsetHeight };
    }
    if (JSON.stringify(next) !== JSON.stringify(this.cell)) this.cell = next;
    // Never spill out of the cell: when the scales, their numbers and a title need more than the rows given, ask the panel for more.
    if (!vertical(c) && wrap) {
      const band = title === "above" || title === "below" ? 12 + sp : 0;
      const need = this.rowsFor(wrap.offsetHeight + band);
      this.reportRows(Math.max(need, this.rowsSet() ?? 1));
    }
  }

  /** One scale: its ticks, numbers, pointer or centre bar, and setpoint triangle. */
  private scale(t: GaugeTrack, i: number, value: number | undefined, flip: boolean): TemplateResult {
    const c = this.config!;
    const { min, max, span, steps } = this.view(t);
    const f = this.frac(value, min, max);
    const sp = t.setpoint ? readNumber(this.hass, t.setpoint, t.setpoint_attribute) : t.setpoint_value;
    const tf = this.frac(sp, min, max);
    const ticks = Array.from({ length: steps + 1 }, (_, n) => n / steps);
    const isMajor = (x: number) => (t.major && t.major > 0 ? Math.abs(Math.round((x * span) / t.major) * t.major - x * span) < span * 1e-6 || x === 0 || x === 1 : x === 0 || x === 0.5 || x === 1);
    const vertical = c.orientation === "vertical";
    // along the scale: left for horizontal, bottom for vertical
    const side = vertical ? "bottom" : "left";
    const pos = (x: number) => (c.reverse ? 1 - x : x);
    const at = (x: number) => `${side}:${pos(x) * 100}%`;
    const bar = f === undefined || !c.centre ? nothing
      : html`<div class="bar" style="${side}:${Math.min(pos(f), 0.5) * 100}%;${vertical ? "height" : "width"}:${Math.abs(f - 0.5) * 100}%"></div>`;
    const barrel = c.frame === "black";
    const fill = !barrel || c.centre || f === undefined ? nothing
      : html`<div class="fill" style="${c.reverse ? (vertical ? "top" : "right") : side}:0;${vertical ? "height" : "width"}:${f * 100}%"></div>`;
    // vertical: the room left of the axis for the numbers and right of it for the pointer (and the setpoint triangle)
    const widest = c.labels ? Math.max(0, ...ticks.filter(isMajor).map((x) => this.lab(min + x * span).length)) : 0;
    const nums = widest ? Math.ceil(widest * 6.5) + 12 : 10;
    const ptr = tf === undefined ? (barrel ? 14 : 10) : 19;
    const room = `--L:${flip ? ptr : nums}px; --R:${flip ? nums : ptr}px`;
    return html`<div class="scale ${c.interactive ? "interactive" : ""} ${flip ? "flip" : ""}" style=${room}
      @pointerdown=${(e: PointerEvent) => this.onDown(e, i, t)} @pointermove=${(e: PointerEvent) => this.onMove(e, i, t)}
      @pointerup=${() => this.onUp(t)} @pointercancel=${this.onCancel}>
      ${barrel ? html`<div class="slot"></div><div class="line"></div>` : nothing}
      ${fill}
      <div class="axis"></div>
      ${ticks.map((x) => html`<div class="tick ${isMajor(x) ? "major" : ""}" style="${at(x)}"></div>`)}
      ${c.labels ? ticks.filter(isMajor).map((x) => html`<span class="lab" style="${at(x)}">${this.lab(min + x * span)}</span>`) : nothing}
      ${bar}
      ${tf === undefined ? nothing : html`<div class="sp" style="${at(tf)}"></div>`}
      ${f === undefined || c.centre ? nothing : html`<div class="pointer" style="${at(f)}"></div>`}
    </div>`;
  }

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const vertical = c.orientation === "vertical";
    const frame = c.frame ?? "none";
    const black = frame === "black";
    const cls = [vertical ? "v" : "h", frame !== "none" && !black ? "framed" : "", black ? "barrel" : "", !c.labels ? "nolabels" : ""].filter(Boolean).join(" ");
    const tracks = this.tracks();
    const parts = tracks.map((t, i) => {
      const flip = this.flipped(i, tracks.length);
      const value = this.drag?.i === i ? this.drag.v : t.entity ? readNumber(this.hass, t.entity, t.attribute) : t.value;
      const head = t.name?.trim() || t.unit || "";
      const text = value === undefined ? nothing : html`${value > 0 && c.centre ? "+" : ""}${shownNumber(this.hass, t.entity, t.attribute, value, this.drag?.i === i)}${t.unit && t.name?.trim() ? html`<span class="unit">${t.unit}</span>` : nothing}`;
      const scale = this.scale(t, i, value, flip);
      if (vertical) return html`<div class="col"><div class="hd">${head}</div>${scale}${c.number ? html`<div class="hd rd">${text}</div>` : nothing}</div>`;
      return html`<div class="hd ${flip ? "flip" : ""}">${head}${c.number ? html`<span class="rd">${text}</span>` : nothing}</div>${scale}`;
    });
    const title = c.title?.trim() ?? "";
    const L = this.cell;
    const box = (r: { x: number; y: number; w: number; h: number }) => `left:${r.x}px; top:${r.y}px; width:${r.w}px; height:${r.h}px`;
    const objStyle = L ? (vertical ? box(L.key) : `left:${L.key.x}px; top:${L.key.y}px; width:${L.key.w}px`) : "left:0; top:0; right:0; visibility:hidden";
    return html`<div class="cell">
      ${title ? html`<span class="probe">${title}</span>` : nothing}
      ${title && L?.text ? html`<span class="outer ${L.text.align}" style=${box(L.text)}>${title}</span>` : nothing}
      <div class="obj" style=${objStyle}><div class="frm ${black ? "black" : ""} ${vertical ? "fv" : ""}"><div class="wrap ${cls}">${parts}</div></div></div>
    </div>`;
  }
}
