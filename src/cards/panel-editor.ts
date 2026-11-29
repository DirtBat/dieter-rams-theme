/**
 * Panel editor. Reuses Home Assistant's own stack-card editor to add, move and configure the pieces.
 * That component is internal to HA (not a documented API), so all contact with it lives in this file.
 * If it is missing, the editor falls back to a plain notice and the YAML editor stays available.
 */
import { html, LitElement, nothing, type TemplateResult } from "lit";
import { property } from "lit/decorators.js";
import { actionFields, computeLabel, dropdown, FRAMES, num } from "../shared/form";
import type { Hass, PieceConfig } from "../shared/types";
import type { PanelConfig } from "./panel";

interface CardHelpers {
  createCardElement(config: unknown): HTMLElement;
}

class RamsPanelEditor extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ attribute: false }) lovelace?: unknown;
  @property({ attribute: false }) private config?: PanelConfig;
  private stackOk = !!customElements.get("hui-stack-card-editor");

  setConfig(config: PanelConfig): void {
    this.config = config;
  }

  private emit(config: PanelConfig): void {
    this.lastCards = config.cards;   // the stack editor already shows these
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  private columnsChanged = (e: CustomEvent) => {
    e.stopPropagation();
    const original = this.config as unknown as Record<string, unknown>;
    const value = { ...(e.detail.value as Record<string, unknown>) };
    // The form shows defaults as values; do not write them into the YAML unless they were already there.
    for (const [key, def] of Object.entries({ columns: 12, spacing: 8, frame: "raised" })) if (value[key] === def && !(key in original)) delete value[key];
    // the form holds the whole config: a key it dropped was cleared (a colour removed), so do not bring it back from the old config
    this.emit({ ...(value as Partial<PanelConfig>), type: this.config!.type, cards: this.config!.cards } as PanelConfig);
  };

  private cardsChanged = (e: CustomEvent) => {
    e.stopPropagation();
    this.emit({ ...this.config!, cards: (e.detail.config.cards ?? []) as PieceConfig[] });
  };

  private lastCards?: PieceConfig[];

  /** Hand the current pieces to HA's stack editor, only when they changed from outside it. */
  protected updated(): void {
    const editor = this.renderRoot.querySelector("hui-stack-card-editor") as unknown as { setConfig(c: unknown): void; shadowRoot?: ShadowRoot } | null;
    this.hideStackTitle(editor?.shadowRoot);
    const cards = this.config?.cards ?? [];
    if (editor && cards !== this.lastCards) {
      this.lastCards = cards;
      editor.setConfig({ type: "vertical-stack", cards });
    }
  }

  /** The stack editor brings its own "Title" field; the panel has a real one, so hide the stray copy. */
  private hideStackTitle(root?: ShadowRoot | null): void {
    if (!root || root.querySelector("style[data-rams]")) return;
    const style = document.createElement("style");
    style.dataset.rams = "";
    style.textContent = "ha-form { display: none; }";
    root.append(style);
  }

  /** The panel's columns double as its width when it sits inside another panel. */
  private helper = (s: { name: string }): string | undefined =>
    s.name === "spacing" ? "Space between pieces, in px. A panel inside another panel uses the outer panel's spacing, so its pieces stay on the same grid; with frame None it behaves as if it were not nested." : s.name === "stretch" ? "Off: every column is as wide as half a row, so cells are square and the panel is centred. On: the columns share the full width." : s.name === "screws" ? "A screw in each corner, not on a panel inside a panel. The panel gets a wider margin so the pieces keep clear of them." : s.name === "columns" ? "Inside another panel this is also the panel's width, in the parent's grid units." : s.name === "rows" ? "Only used inside another panel: the height in the parent's grid units. Left empty, it takes what its content needs." : undefined;

  protected render(): TemplateResult | typeof nothing {
    if (!this.config || !this.hass) return nothing;
    const c = this.config;
    const schema = [
      { name: "title", selector: { text: {} } },
      { type: "grid", name: "", schema: [num("columns", 1, 24), num("spacing", 0, 24), dropdown("frame", FRAMES)] },
      { name: "background", selector: { color_rgb: {} } },
      { name: "screws", selector: { boolean: {} } },
      { name: "stretch", label: "Stretch to the full width", selector: { boolean: {} } },
      {
        type: "expandable",
        name: "",
        title: "Size in panel",
        schema: [num("rows", 0.5, 24, { step: 0.5 })],
      },
      ...actionFields(),
    ];
    const data = { ...c, columns: c.columns ?? 12, spacing: c.spacing ?? 8, frame: c.frame ?? "raised" };
    return html`
      <ha-form .hass=${this.hass} .data=${data} .schema=${schema} .computeLabel=${(s: { name: string }) => (s.name === "columns" ? "grid columns" : computeLabel(s))} .computeHelper=${this.helper} @value-changed=${this.columnsChanged}></ha-form>
      ${this.stackOk
        ? html`<hui-stack-card-editor
            .hass=${this.hass}
            .lovelace=${this.lovelace}
            @config-changed=${this.cardsChanged}
          ></hui-stack-card-editor>`
        : html`<p>The visual piece editor is not available in this Home Assistant version. Use "Show code editor" to edit the cards.</p>`}
    `;
  }
}

if (!customElements.get("rams-panel-editor")) customElements.define("rams-panel-editor", RamsPanelEditor);

/** Make HA load its stack editor (it is lazy-loaded) before our editor is shown. */
export async function loadPanelEditor(): Promise<HTMLElement> {
  try {
    const helpers: CardHelpers = await (window as unknown as { loadCardHelpers(): Promise<CardHelpers> }).loadCardHelpers();
    helpers.createCardElement({ type: "vertical-stack", cards: [] });
    await customElements.whenDefined("hui-vertical-stack-card");
    await (customElements.get("hui-vertical-stack-card") as unknown as { getConfigElement(): Promise<unknown> }).getConfigElement();
    await customElements.whenDefined("hui-stack-card-editor");
  } catch {
    /* fall through: the editor shows its fallback notice */
  }
  return document.createElement("rams-panel-editor");
}
