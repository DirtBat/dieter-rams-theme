import { LitElement, type PropertyValues } from "lit";
import { property } from "lit/decorators.js";
import type { Frame, Hass, PieceConfig } from "./types";

/**
 * Base class for every piece. Holds hass and config, reflects the frame to the host,
 * and reports data-driven heights to the enclosing panel.
 */
/** A colour from the picker ([r, g, b]) or written by hand (any CSS colour), as CSS; undefined when unset. */
export function cssColour(v: unknown): string | undefined {
  if (Array.isArray(v) && v.length >= 3) return `rgb(${v[0]}, ${v[1]}, ${v[2]})`;
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

export abstract class Piece<C extends PieceConfig> extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) protected config?: C;

  /** Frame used when the config sets none. */
  protected defaultFrame: Frame = "none";
  /** False when the piece draws its own box (buttons). */
  protected hostFrame = true;
  /** True for pieces with no height of their own: they take `rows` (default 1) as a minimum, so they never collapse in an editor preview. */
  protected minRows = false;
  /** True for pieces that need a height from their `rows` to draw at all (a scale, a picture): alone, with no grid around them, they would collapse. */
  protected honourRows = false;

  setConfig(config: C): void {
    // The green backlit display was dropped (unused): a stored "backlit" shows as the day/night display.
    this.config = (config as { frame?: string })?.frame === "backlit" ? ({ ...config, frame: "recessed" } as C) : config;
  }

  /** True when this piece handles taps itself, so the panel's own action stays out of the way. */
  protected actionable(): boolean {
    const c = this.config;
    return [c?.tap_action, c?.hold_action].some((a) => a && a.action !== "none");
  }

  /** Pieces that can signal a state override this: a tone fills the piece (see the shared styles). */
  protected signal(): string | undefined {
    return undefined;
  }

  protected willUpdate(changed: PropertyValues): void {
    const signal = this.signal();
    if (signal) this.setAttribute("signal", signal);
    else this.removeAttribute("signal");
    if (!changed.has("config")) return;
    this.setAttribute("frame", this.hostFrame ? (this.config?.frame ?? this.defaultFrame) : "none");
    this.toggleAttribute("actionable", this.actionable());
    // Your own background: on the host for pieces that draw their frame on it, on the face for the others (set in face styles).
    const bg = cssColour(this.config?.background);
    this.toggleAttribute("bg", !!bg);
    this.toggleAttribute("faced", !this.hostFrame);
    if (bg) this.style.setProperty("--_bgc", bg);
    else this.style.removeProperty("--_bgc");
    if (this.minRows || (this.honourRows && this.rowsSet() !== undefined)) {
      const n = this.rowsSet() ?? 1;
      const min = `calc(var(--_row) * ${n} + var(--_gap) * ${n - 1})`;
      this.style.minHeight = min;
      this.style.setProperty("--_min", min);
    }
  }

  /** The rows the user gave this card: in the YAML (rows) or in the Layout tab (grid_options). */
  protected rowsSet(): number | undefined {
    const c = this.config;
    if (typeof c?.rows === "number") return c.rows;
    const g = c?.grid_options?.rows;
    return typeof g === "number" ? g : undefined;
  }

  private lastRows = 0;

  /** Tell the enclosing panel how many grid rows this piece needs (data-driven height). */
  protected reportRows(rows: number): void {
    if (rows === this.lastRows) return;
    this.lastRows = rows;
    this.dispatchEvent(new CustomEvent("rams-rows", { detail: { rows }, bubbles: true, composed: true }));
  }

  /** Convert a measured pixel height to grid rows in half-row steps (1, 1.5, 2...), using the row and gap tokens. */
  protected rowsFor(px: number): number {
    const style = getComputedStyle(this);
    const row = parseFloat(style.getPropertyValue("--_row")) || 56;
    const gap = parseFloat(style.getPropertyValue("--_gap")) || 8;
    const half = (row - gap) / 2;
    return Math.max(1, Math.ceil((px - 0.5 + gap) / (half + gap)) / 2);
  }

  /** Tells HA's Layout tab this card can be resized, and its smallest size. Defaults apply until the user sets a size. */
  getGridOptions(): Record<string, unknown> {
    return { columns: 6, rows: this.minRows ? 1 : "auto", min_columns: 1, min_rows: 1 };
  }

  getCardSize(): number {
    return this.config?.rows ?? 1;
  }
}
