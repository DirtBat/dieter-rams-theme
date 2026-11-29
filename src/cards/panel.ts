import { css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { cssColour, Piece } from "../shared/piece";
import { Press } from "../shared/press";
import { tokens } from "../shared/styles";
import type { PieceConfig } from "../shared/types";
import { loadPanelEditor } from "./panel-editor";

export interface PanelConfig extends PieceConfig {
  /** Number of equal columns on this panel's grid. */
  columns?: number;
  /** Space between pieces and around them, in px. The corner radius follows it. */
  spacing?: number;
  title?: string;
  /** A screw in each corner of the plate. The plate's padding grows so the pieces never touch them. Not on a panel inside a panel. */
  screws?: boolean;
  /** Columns share the full width instead of being square studs (a column as wide as half a row). */
  stretch?: boolean;
  cards?: PieceConfig[];
}

const BASE_GAP = 8;
/** Every card on the dashboard has this corner (theme token rams-card-radius); the plate keeps it, the pieces inside get it less the margin and border. */
const CARD_RADIUS = 17;

@customElement("rams-panel")
export class RamsPanel extends Piece<PanelConfig> {
  protected defaultFrame = "raised" as const;
  protected hostFrame = false;

  private press = new Press(this, () => this.config);

  static styles = [
    tokens,
    css`
      .plate { display: flex; flex-direction: column; justify-content: flex-start; box-sizing: border-box; height: 100%; padding: var(--_gap); border-radius: max(var(--_card-radius), calc(var(--_radius) + var(--_gap) + 1px)); } /* + the 1 px border: the pieces inside are gap + 1 px in, so all corners share one centre */
      .plate.f-outline, .plate.f-recessed, .plate.f-black, .plate.f-raised { background: var(--_plate); border: var(--_border); }
      .plate.f-recessed { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); --rams-ink: var(--_lcd-ink); --rams-muted: var(--_lcd-muted); box-shadow: var(--_inset); }
      .plate.f-black { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); --rams-ink: var(--_led-ink); --rams-muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); text-shadow: 0 0 6px color-mix(in srgb, var(--_led-ink) 40%, transparent); }
      .plate.f-raised { box-shadow: var(--_raised); }
      .plate.screwed { position: relative; padding: calc(var(--_gap) + 18px); }
      .screw { position: absolute; width: 11px; height: 11px; border-radius: 50%; box-sizing: border-box; pointer-events: none;
        background: radial-gradient(circle at 38% 30%, color-mix(in srgb, var(--_cap) 70%, #fff), color-mix(in srgb, var(--_cap) 85%, #000) 80%);
        box-shadow: 0 0 0 1px color-mix(in srgb, var(--_ink) 30%, transparent), 0 1px 1px rgba(255, 255, 255, 0.7), inset 0 -1px 1px rgba(0, 0, 0, 0.18); }
      .screw::before, .screw::after { content: ""; position: absolute; left: 50%; top: 50%; width: 7px; height: 1.5px; margin: -0.75px 0 0 -3.5px; border-radius: 1px; background: color-mix(in srgb, var(--_ink) 78%, transparent); transform: rotate(45deg); }
      .screw::after { transform: rotate(-45deg); }
      .screw.tl { top: 9px; left: 9px; } .screw.tr { top: 9px; right: 9px; } .screw.bl { bottom: 9px; left: 9px; } .screw.br { bottom: 9px; right: 9px; }
      .plate.f-none { padding: 0; border-radius: 0; }
      /* the title takes exactly one half row and its gap, so the grid below stays on the outer grid's lines */
      .title { flex: none; box-sizing: border-box; height: calc((var(--_row) - var(--_gap)) / 2); margin-bottom: var(--_gap); padding: 0; display: flex; align-items: center; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); }
      /* the plate always fills the card HA gives it; the body (title and pieces) sits inside, and shrinks evenly when it does not fit */
      .plate { position: relative; }
      .body { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
      .body.scaled { position: absolute; flex: none; transform-origin: 0 0; }
      /* square studs: the pieces are as wide as their columns and sit centred in the plate */
      .plate.studs .body:not(.scaled) { width: max-content; max-width: 100%; margin-inline: auto; }
      /* height left to the content (auto): the plate is exactly as tall as its content, so the margin is the same on all four sides;
         if it is ever taller (a neighbour in the same row), the pieces sit in the middle. A height you set leaves the space below. */
      .plate.centred .grid { margin-block: auto; }
      .plate.centred .title { margin-top: auto; }
      .plate.centred .title + .grid { margin-top: 0; }
      /* the grid counts in half rows: two of them and the gap between make one row, so a label (half a row) and a whole row line up */
      .grid { --rams-card-radius: var(--_radius); --_half: calc((var(--_row) - var(--_gap)) / 2); display: grid; gap: var(--_gap); grid-auto-rows: var(--_half); }
      /* A panel inside a panel draws its frame in the surrounding gap, so its grid continues the outer grid's lines. */
      :host([nested]) .plate { width: auto; max-width: none; margin: calc(var(--_gap) / -2); padding: calc(var(--_gap) / 2 - 1px); height: calc(100% + var(--_gap)); border-radius: calc(var(--_radius) + var(--_gap) / 2); }
      :host([nested]) .plate.f-none { margin: 0; padding: 0; height: 100%; }
      :host([nested]) .plate.studs .body { width: auto; margin-inline: 0; }
      hui-card { min-width: 0; }
    `,
  ];

  static getStubConfig(): PanelConfig {
    // A small example that shows the pieces working together; delete what you do not need.
    const cards: unknown[] = [
      { type: "custom:rams-label", text: "Living room", line: "below", columns: 12 },
      { type: "custom:rams-display", title: "Temperature", text: "21.5", unit: "\u00b0C", size: "large", frame: "recessed", columns: 8, rows: 2 },
      { type: "custom:rams-dial", title: "Target", value: 21, min: 10, max: 30, interval: 1, major: 5, unit: "\u00b0C", start_angle: -120, end_angle: 120, columns: 4, rows: 3 },
      { type: "custom:rams-ruler", value: 40, min: 0, max: 100, interval: 5, major: 25, labels: true, columns: 8, rows: 1 },
      { type: "custom:rams-button", name: "Rewind", icon: "mdi:rewind", shape: "wide", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Play", icon: "mdi:play", shape: "wide", tone: "orange", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Stop", icon: "mdi:stop", shape: "wide", columns: 4, rows: 1 },
      { type: "custom:rams-button", name: "Lamp", icon: "mdi:lightbulb-outline", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Fan", icon: "mdi:fan", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Scene", icon: "mdi:palette-outline", shape: "round", columns: 3, rows: 2 },
      { type: "custom:rams-button", name: "Alarm", icon: "mdi:shield-outline", shape: "round", tone: "green", columns: 3, rows: 2 },
    ];
    return { type: "custom:rams-panel", columns: 12, cards: cards as PieceConfig[] };
  }

  static async getConfigElement(): Promise<HTMLElement> {
    return loadPanelEditor();
  }

  /** The most rows the content needs, measured by fit(): HA's Layout tab will not offer fewer. */
  private needed = 1;

  getGridOptions() {
    return { columns: 12, rows: "auto", min_rows: this.needed };
  }

  /** One base radius and one gap: both come from the panel's spacing, so the corners stay concentric. */
  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (!changed.has("config")) return;
    this.applySpacing();
  }

  /** A panel inside a panel takes the outer panel's gap, so its grid continues the outer grid; only the outermost panel sets it. */
  private applySpacing(): void {
    if (this.hasAttribute("nested")) {
      this.style.removeProperty("--rams-gap");
      this.style.removeProperty("--rams-radius");
      return;
    }
    const gap = this.config?.spacing ?? BASE_GAP;
    this.style.setProperty("--rams-gap", `${gap}px`);
    // One centre for every corner: the plate keeps its outer radius, the pieces inside get that radius less the margin.
    const card = parseFloat(getComputedStyle(this).getPropertyValue("--rams-card-radius")) || CARD_RADIUS;
    this.style.setProperty("--rams-radius", `${Math.max(0, card - 1 - gap)}px`);
  }

  /** True when this panel sits inside another panel (through hui-card and shadow roots). */
  private isNested(): boolean {
    let n: Node | null = this.parentNode;
    while (n) {
      n = n instanceof ShadowRoot ? n.host : n;
      if ((n as HTMLElement).localName === "rams-panel") return true;
      n = n.parentNode ?? (n as ShadowRoot).host ?? null;
    }
    return false;
  }

  /** A height you set leaves the spare space below; otherwise the pieces sit in the middle. On a dashboard the height is HA's Layout tab
   * (grid_options rows); inside a panel it is the panel's own rows. The panel's own rows do not anchor a panel on the dashboard. */
  private heightSet(): boolean {
    return this.hasAttribute("nested") ? typeof this.config?.rows === "number" : typeof this.config?.grid_options?.rows === "number";
  }

  private watcher?: ResizeObserver;

  /**
   * HA sizes a section in whole rows. Round the plate up to an exact number of rows (rows x row height + gaps),
   * so the height HA measures converts back to the same number of rows and never overlaps the next card.
   */
  private fit = (): void => {
    const plate = this.shadowRoot?.querySelector<HTMLElement>(".plate");
    const grid = this.shadowRoot?.querySelector<HTMLElement>(".grid");
    if (!plate || !grid) return;
    const cs = getComputedStyle(plate);
    const px = (v: string) => parseFloat(v) || 0;
    const title = this.shadowRoot?.querySelector<HTMLElement>(".title")?.offsetHeight ?? 0;
    const nested = this.isNested();
    if (nested !== this.hasAttribute("nested")) {
      this.toggleAttribute("nested", nested);
      this.applySpacing();
      this.requestUpdate(); // screws and studs depend on it
    }
    const row = px(cs.getPropertyValue("--_row")) || 56;
    const gap = px(cs.getPropertyValue("--_gap")) || 8;
    const half = (row - gap) / 2;
    const titled = title ? title + gap : 0;
    // the grid's own height (its tracks and gaps), not the height it is stretched to when spare space is shared out
    const tracks = getComputedStyle(grid).gridTemplateRows.split(" ").map(px).filter((v) => v > 0);
    const gridH = tracks.length ? tracks.reduce((a, b) => a + b, 0) + (tracks.length - 1) * px(getComputedStyle(grid).rowGap) : grid.offsetHeight;
    if (nested) {
      // Inside a panel: the frame sits in the gap, so the content alone counts, in half rows. Rows set by the user are exact.
      const halves = Math.max(1, Math.round(((titled + gridH) + gap) / (half + gap)));
      const span = typeof this.config?.rows === "number" ? this.config.rows : halves / 2;
      this.needed = span;
      this.reportRows(span);
      const framed = (this.config?.frame ?? this.defaultFrame) !== "none";
      const h = `${2 * span * half + (2 * span - 1) * gap + (framed ? gap : 0)}px`;
      if (plate.style.minHeight !== h) plate.style.minHeight = h;
      return;
    }
    // HA's own grid: its gap between rows (8 px), not the panel's spacing, decides how heights convert to rows.
    const haGap = px(getComputedStyle(this).getPropertyValue("--row-gap")) || BASE_GAP;
    const body = this.shadowRoot!.querySelector<HTMLElement>(".body")!;
    const padX = px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
    const padY = px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth);
    const content = titled + gridH; // unscaled: a transform does not change layout sizes
    const innerW = Math.max(0, this.clientWidth - padX);
    // Square studs: the pieces want their columns' width; on a card too narrow they shrink evenly, so cells stay square.
    const cols = this.config?.columns ?? 12;
    const studsW = cols * (half + gap) - gap;
    let scale = 1;
    if (!this.config?.stretch && innerW > 0 && innerW < studsW - 0.5) scale = innerW / studsW;
    // A height set in HA's layout (grid_options rows): the plate fills it; content too tall for it shrinks evenly to fit.
    const set = this.config?.grid_options?.rows;
    const fixed = typeof set === "number" ? set * row + (set - 1) * haGap : 0;
    if (fixed && padY + content * scale > fixed + 0.5) scale = Math.max(0.1, (fixed - padY) / content);
    // HA's sections grid: a set height is whole rows (HA fixes the card's height); with rows auto the card is as tall as its content
    // (grid-auto-rows: auto in hui-grid-section), so the plate takes exactly its content plus the margin, with no spare height.
    const drawn = fixed || Math.ceil(padY + content * scale);
    this.needed = typeof set === "number" ? set : Math.max(1, Math.ceil((drawn - 0.5 + haGap) / (row + haGap)));
    const h = `${drawn}px`;
    if (plate.style.minHeight !== h) plate.style.minHeight = h;
    if (plate.style.zoom) plate.style.zoom = "";
    // The shrink is a scale transform on the body, not CSS zoom: the pieces lay out at full size, every browser measures them the same,
    // and the frame still fills the card. Stretched columns lay out wide enough to fill the width once scaled; studs keep their width.
    const shrink = scale < 1 && innerW > 0;
    body.classList.toggle("scaled", shrink);
    const set_ = (k: string, v: string) => { if (body.style.getPropertyValue(k) !== v) body.style.setProperty(k, v); };
    const w = this.config?.stretch ? innerW / scale : studsW;
    const innerH = drawn - padY;
    const top = this.heightSet() ? 0 : (innerH - content * scale) / 2;
    set_("width", shrink ? `${w}px` : "");
    set_("height", shrink ? `${content}px` : "");
    set_("left", shrink ? `${px(cs.paddingLeft) + px(cs.borderLeftWidth) + (innerW - w * scale) / 2}px` : "");
    set_("top", shrink ? `${px(cs.paddingTop) + px(cs.borderTopWidth) + Math.max(0, top)}px` : "");
    set_("transform", shrink ? `scale(${scale})` : "");
  };

  protected updated(): void {
    const grid = this.shadowRoot?.querySelector<HTMLElement>(".grid");
    if (grid && !this.watcher) {
      this.watcher = new ResizeObserver(this.fit);
      this.watcher.observe(grid);
      this.watcher.observe(this);
    }
    this.fit();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.watcher?.disconnect();
    this.watcher = undefined;
  }

  /** Rows a card takes: what it says, else one (a label: half a row). */
  private rowsOf(card: PieceConfig): number {
    return typeof card.rows === "number" ? card.rows : card.type === "custom:rams-label" ? 0.5 : 1;
  }

  /** A data-driven piece reports its row count; set the span on its hui-card wrapper. */
  /** Gauges in one panel (nested panels included) show their centre value at one size: the smallest any of them can fit. */
  private valueSizes = new Map<HTMLElement, number>();
  private onValueSize = (e: Event) => {
    if (this.hasAttribute("nested")) return; // the outermost panel gathers them all
    const dial = e.composedPath()[0] as HTMLElement & { valueCap?: number };
    this.valueSizes.set(dial, (e as CustomEvent<{ size: number }>).detail.size);
    for (const d of [...this.valueSizes.keys()]) if (!d.isConnected) this.valueSizes.delete(d);
    const cap = Math.min(...this.valueSizes.values());
    for (const d of this.valueSizes.keys()) if ((d as { valueCap?: number }).valueCap !== cap) (d as { valueCap?: number }).valueCap = cap;
    e.stopPropagation();
  };

  private onRows = (e: Event) => {
    const card = e.composedPath().find((n) => (n as HTMLElement).localName === "hui-card") as HTMLElement | undefined;
    if (card) card.style.gridRow = `span ${(e as CustomEvent<{ rows: number }>).detail.rows * 2}`;
    e.stopPropagation(); // a nested panel's own pieces must not reach the outer panel
  };

  /** The panel's own action fires only when the press did not land on a piece that has its own. */
  private fits = (e: Event) => !e.composedPath().some((n) => n !== this && (n as HTMLElement).hasAttribute?.("actionable"));
  private onClick = (e: Event) => { if (this.fits(e)) this.press.click(); };
  private onDown = (e: Event) => { if (this.fits(e)) this.press.down(); };

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const cols = c.columns ?? 12;
    const frame = c.frame ?? this.defaultFrame;
    const screws = !!c.screws && frame !== "none" && !this.hasAttribute("nested");
    const studs = !c.stretch;
    const centred = !this.heightSet();
    return html`<div style=${cssColour(c.background) && frame !== "none" ? `background: ${cssColour(c.background)}` : ""} class="plate f-${frame} ${screws ? "screwed" : ""} ${studs ? "studs" : ""} ${centred ? "centred" : ""}" @rams-rows=${this.onRows} @rams-value-size=${this.onValueSize} @click=${this.onClick} @pointerdown=${this.onDown} @pointerup=${this.press.up} @pointerleave=${this.press.up}>
      ${screws ? html`<i class="screw tl"></i><i class="screw tr"></i><i class="screw bl"></i><i class="screw br"></i>` : nothing}
      <div class="body">
      ${c.title ? html`<div class="title">${c.title}</div>` : nothing}
      <div class="grid" style="grid-template-columns: repeat(${cols}, ${studs ? "minmax(0, var(--_half))" : "minmax(0, 1fr)"})">
        ${(c.cards ?? []).map(
          (card) => html`<hui-card
            .config=${card}
            .hass=${this.hass}
            style="grid-column: ${card.columns ? `span ${Math.min(card.columns, cols)}` : "1 / -1"}; grid-row: span ${Math.max(1, Math.round(2 * this.rowsOf(card)))}"
          ></hui-card>`,
        )}
      </div>
      </div>
    </div>`;
  }
}
