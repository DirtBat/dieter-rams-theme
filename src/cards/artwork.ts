import { css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { Piece } from "../shared/piece";
import "./button";
import { fireAction } from "../shared/actions";
import { tokens } from "../shared/styles";
import { faceStyles } from "../shared/face";
import { actionFields, computeLabel, computeHelper, dropdown, layoutFields } from "../shared/form";
import { pick } from "../shared/stub";
import type { Hass, PieceConfig } from "../shared/types";

export interface ArtworkConfig extends PieceConfig {
  /** Entity whose picture is shown (media player, camera ...). */
  entity?: string;
  /** Fixed picture, used when no entity is set or the entity has none. */
  image?: string;
  caption?: string;
  /** Show the LED while this entity is playing (defaults to `entity`). */
  playing_entity?: string;
  /** Media player entity: show previous / play-pause / next keys on the picture. */
  controls?: boolean;
  /** Width to height of the picture. Square when not set. */
  proportion?: "square" | "4:3" | "3:2" | "16:9" | "3:4" | "2:3";
  /** Stream a camera live instead of showing its still. Each live camera keeps a connection open: prefer a still and tap for the live view. */
  live?: boolean;
  /** A camera still is fetched again every this many seconds (default 10; 0 = only when HA changes the picture). */
  refresh?: number;
  /** Frame the picture like a CRT screen: black bezel, tinted glass. */
  screen?: boolean;
}

const RATIO: Record<string, number> = { square: 1, "4:3": 4 / 3, "3:2": 3 / 2, "16:9": 16 / 9, "3:4": 3 / 4, "2:3": 2 / 3 };

@customElement("rams-artwork")
export class RamsArtwork extends Piece<ArtworkConfig> {
  protected defaultFrame = "raised" as const;
  /** The frame goes round the picture only; the caption is a label under it. */
  protected hostFrame = false;
  protected honourRows = true;
  static styles = [
    tokens,
    faceStyles,
    css`
      :host { --_fpad: 0px; overflow: hidden; }
      .art { position: relative; box-sizing: border-box; height: 100%; min-height: var(--_min, 0px); background: var(--_field) center / cover no-repeat; cursor: pointer; }
      .art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .art.screen { border: 9px solid var(--_bezel); border-radius: var(--_card-radius); background-color: #8a9a88; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08), inset 0 0 18px rgba(0, 0, 0, 0.45); overflow: hidden; }
      .art.screen::after { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: max(0px, calc(var(--_card-radius) - 9px)); background: linear-gradient(160deg, rgba(150, 175, 150, 0.28), rgba(90, 110, 95, 0.22)); mix-blend-mode: multiply; box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.4); }
      /* the caption is a label like any other: a 16 px band under the picture, centred */
      .aw { height: 100%; display: flex; flex-direction: column; min-height: 0; }
      .aw > .art { flex: 1; min-height: 0; height: auto; }
      .art.face { padding: 0; background-position: center; background-size: cover; background-repeat: no-repeat; }
      .cap { flex: none; display: block; box-sizing: border-box; height: 16px; padding-top: 4px; line-height: 12px; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; text-align: center; color: var(--_muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      /* the transport keys are the Rams wide keys, on the picture */
      .ctl { position: absolute; left: 8px; right: 8px; bottom: 8px; display: flex; gap: 8px; justify-content: center; }
      .ctl > span { flex: 1; max-width: 96px; height: 30px; display: block; }
      .ctl rams-button { height: 100%; }
      .led { position: absolute; top: 6px; right: 6px; width: 8px; height: 8px; border-radius: 50%; background: var(--_active); box-shadow: 0 0 var(--_glow) color-mix(in srgb, var(--_active) 80%, transparent); }
    `,
  ];

  /** The cover of a media player that has one, with transport keys; else an empty frame with a caption. */
  static getStubConfig(hass?: Hass): ArtworkConfig {
    const e = pick(hass, ["media_player"], (x) => typeof x.attributes.entity_picture === "string");
    return e ? { type: "custom:rams-artwork", entity: e.entity_id, controls: true, columns: 4, rows: 3 } : { type: "custom:rams-artwork", caption: "Now playing", columns: 4, rows: 3 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "caption", selector: { text: {} } },
        { name: "entity", selector: { entity: {} } },
        { name: "image", selector: { text: {} } },
        { name: "playing_entity", selector: { entity: {} } },
        { name: "live", selector: { boolean: {} } },
        { name: "refresh", selector: { number: { min: 0, max: 600, step: 1, mode: "box", unit_of_measurement: "s" } } },
        { name: "controls", selector: { boolean: {} } },
        dropdown("proportion", [["square", "Square"], ["4:3", "4:3"], ["3:2", "3:2"], ["16:9", "16:9"], ["3:4", "3:4 portrait"], ["2:3", "2:3 portrait"]]),
        { name: "screen", selector: { boolean: {} } },
        ...layoutFields(true, false),
        ...actionFields(),
      ],
      computeLabel,
      computeHelper,
    };
  }

  /** The camera still on screen: a new one is loaded in the background and swapped in once it has arrived, so it never blinks. */
  private still = "";
  private timer?: number;
  private onVisible = () => this.schedule();

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisible);
    this.schedule();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisible);
    window.clearInterval(this.timer);
    this.timer = undefined;
    this.observer?.disconnect();
  }

  private cameraStill(): string {
    const c = this.config;
    if (!c?.entity?.startsWith("camera.") || c.live) return "";
    return (this.hass?.states[c.entity]?.attributes.entity_picture as string | undefined) ?? "";
  }

  /** Refresh the still while the page is visible; a hidden tab or a closed view fetches nothing. */
  private schedule(): void {
    window.clearInterval(this.timer);
    this.timer = undefined;
    const every = this.config?.refresh ?? 10;
    if (!this.isConnected || document.hidden || every <= 0 || !this.cameraStill()) return;
    this.load();
    this.timer = window.setInterval(() => this.load(), every * 1000);
  }

  private load(): void {
    const base = this.cameraStill();
    if (!base) return;
    const url = `${base}${base.includes("?") ? "&" : "?"}_t=${Date.now()}`;
    const img = new Image();
    img.onload = () => {
      this.still = url;
      this.requestUpdate();
    };
    img.src = url;
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (changed.has("config") || (changed.has("hass") && !this.timer && !document.hidden && this.cameraStill())) this.schedule();
  }

  private onTap = () => {
    if (this.config) fireAction(this, this.config, "tap");
  };

  protected actionable(): boolean {
    return !!this.config?.entity || super.actionable();
  }

  /** Without a height, the artwork is square: its height in rows follows its width. */
  private observer?: ResizeObserver;
  protected firstUpdated(_c: PropertyValues): void {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this);
  }
  protected updated(_c: PropertyValues): void {
    this.fit();
  }
  private fit(): void {
    if (this.config && typeof this.config.rows !== "number") this.reportRows(this.rowsFor(this.offsetWidth / (RATIO[this.config.proportion ?? "square"] ?? 1) + (this.config.caption ? 16 : 0)));
  }

  /** One transport key: a Rams wide key that runs a media_player service on the entity. Pressed while the player plays, when it is the play key. */
  private key(icon: string, title: string, service: string, lit = false): TemplateResult {
    const entity = this.config?.entity;
    const config = {
      type: "custom:rams-button",
      icon,
      name: "",
      shape: "wide",
      light: "none",
      label_position: "inside",
      rows: 0.5,
      ...(lit ? { entity: this.config?.playing_entity ?? entity, selected_when: ["playing"] } : {}),
      tap_action: { action: "perform-action", perform_action: `media_player.${service}`, target: { entity_id: entity } },
    };
    return html`<span title=${title}><rams-button .hass=${this.hass} .config=${config}></rams-button></span>`;
  }

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const picture = (c.entity && (this.hass?.states[c.entity]?.attributes.entity_picture as string | undefined)) || c.image || "";
    const playing = this.hass?.states[c.playing_entity ?? c.entity ?? ""]?.state === "playing";
    const stream = c.live && c.entity?.startsWith("camera.") && picture ? picture.replace("/camera_proxy/", "/camera_proxy_stream/") : "";
    const frame = c.frame ?? this.defaultFrame;
    const shown = (this.cameraStill() && this.still) || picture;
    return html`<div class="aw"><div class="art ${c.screen ? "screen" : ""} ${frame === "none" ? "" : `face ${frame}`}" style=${shown && !stream ? `background-image:url('${shown}')` : ""} @click=${this.onTap}>
      ${stream ? html`<img src=${stream} alt="" />` : nothing}
      ${playing ? html`<span class="led"></span>` : nothing}
      ${c.controls ? html`<div class="ctl" @click=${(e: Event) => e.stopPropagation()}>
        ${this.key("mdi:skip-previous", "Previous", "media_previous_track")}
        ${this.key(playing ? "mdi:pause" : "mdi:play", playing ? "Pause" : "Play", "media_play_pause", true)}
        ${this.key("mdi:skip-next", "Next", "media_next_track")}
      </div>` : nothing}
    </div>${c.caption ? html`<span class="cap">${c.caption}</span>` : nothing}</div>`;
  }
}
