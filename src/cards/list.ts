import { css, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { readState, TONE_OPTIONS, TONE_VAR, valueRulesField, type Tone, type ValueRule } from "../shared/state-rules";
import { Piece } from "../shared/piece";
import "./button";
import { fireAction } from "../shared/actions";
import { formatValue } from "../shared/entity-value";
import { tokens } from "../shared/styles";
import { computeLabel, computeHelper, dropdown, layoutFields, num } from "../shared/form";
import { numeric, pickAll } from "../shared/stub";
import type { Hass, HassEntity, PieceConfig } from "../shared/types";

/** Where the rows come from: your own list, or filled by the card. */
export type ListSource = "entities" | "offline" | "battery";

/** What a row prints: name and value (default), only one of them, or neither (an icon and a lamp is enough). */
export type RowShow = "all" | "name" | "value" | "none";

export interface ListRow {
  entity: string;
  name?: string;
  /** A coloured dot before the name (a fixed category, not a state). */
  category?: Tone;
  /** An icon before the name. */
  icon?: string;
  /** A small lamp that lights on a warning (see alert_when). */
  lamp?: boolean;
  /** Colour of the lit lamp. Default red. */
  lamp_tone?: Tone;
  /** States that light the lamp, one or several separated by commas. Default: automatic for problem-type binary sensors. */
  alert_when?: string | string[];
  show?: RowShow;
  /** Fixed small line under the name (filled by the card for offline and battery lists). */
  sub?: string;
  /** Fixed text in place of the state (filled by the card for offline lists). */
  text?: string;
}

/** A row: just an entity id, or an entity with its own name, icon, lamp and category. */
export type ListEntry = string | ListRow;

export interface ListConfig extends PieceConfig {
  title?: string;
  /** entities: the list below. offline: devices whose entities are all unavailable. battery: battery sensors, lowest first. */
  source?: ListSource;
  /** Columns the rows are spread over. Default 1. */
  list_columns?: number;
  /** Battery list: only batteries below this level (%). Empty: all of them. */
  only_below?: number;
  /** Skip entities, and entities of devices, that carry one of these labels. Offline and battery lists. */
  exclude_labels?: string[];
  /** Skip entities of these integrations, comma separated. Offline and battery lists. */
  exclude_integrations?: string;
  /** The entities to list: name and state per row. A dot shows only for rows with a category. */
  entities?: ListEntry[];
  size?: "small" | "medium" | "large";
  /** Small line under the name: the entity's device class, or this attribute. */
  attribute?: string;
  /** Optional key on every row: toggle, or up/down for covers. */
  keys?: "none" | "toggle" | "cover";
  max_items?: number;
  empty_text?: string;
  /** Print this attribute of each entity as its value, instead of the state (e.g. temperature or current_temperature of a thermostat). */
  value_attribute?: string;
  /** Text after the value, such as °. Only with value_attribute. */
  unit?: string;
  /** Compact rows: no small line (device class or attribute) above the name. */
  compact?: boolean;
  /** A lamp before every row (a row's own lamp setting wins). */
  lamp?: boolean;
  /** States that light every row's lamp, one or several separated by commas. */
  alert_when?: string | string[];
  /** A lamp colour per number, for every row: above or below a value. With these, a number that matches none lights the lamp grey. */
  value_colours?: ValueRule[];
}

/** One reader for both entry forms. */
const parse = (e: ListEntry): ListRow => (typeof e === "string" ? { entity: e } : e);
const states = (a: ListRow["alert_when"]): string[] | undefined => {
  const l = (Array.isArray(a) ? a : (a ?? "").split(",")).map((x) => String(x).trim()).filter(Boolean);
  return l.length ? l : undefined;
};

@customElement("rams-list")
export class RamsList extends Piece<ListConfig> {
  protected hostFrame = false;
  static styles = [
    tokens,
    css`
      :host { --sz: 14px; }
      :host([size="small"]) { --sz: 12px; }
      :host([size="large"]) { --sz: 18px; }
      /* the list has no box of its own, so its text is inset by one gap from the plate edge; the extra 6 px keep a lit lamp's glow inside the clipped area */
      .list { display: grid; grid-template-columns: repeat(var(--cols, 1), minmax(0, 1fr)); column-gap: calc(var(--_gap) * 2); align-content: start; height: 100%; overflow: hidden; padding: 0 calc(6px + var(--_gap)); margin: 0 -6px; font-size: var(--sz); }
      .title, .empty, .more { grid-column: 1 / -1; }
      /* the title takes one half row and its gap; every row takes the same pitch (half a row and a gap, 32 px), with or without keys, so rows line up with the grid beside the list */
      .title { box-sizing: border-box; height: calc((var(--_row) - var(--_gap)) / 2); margin-bottom: var(--_gap); display: flex; align-items: center; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); flex: none; }
      /* a column of values only: its title sits over the numbers */
      .list.valonly .title { text-align: right; }
      .row { display: flex; align-items: center; gap: var(--_gap); box-sizing: border-box; height: calc((var(--_row) + var(--_gap)) / 2); padding: 0; cursor: pointer; flex: none; }
      .list.valonly .title { justify-content: flex-end; }
      .dot.spacer, .lamp.spacer { background: none; box-shadow: none; }
      .lamp { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
      .lamp.on { background: var(--l); box-shadow: 0 0 max(var(--_glow), 5px) 1px color-mix(in srgb, var(--l) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
      .ico { --mdc-icon-size: 1.1em; flex: none; color: var(--_ink); }
      .ico.spacer { display: inline-block; width: 1.1em; }
      .row[hidden], .more[hidden] { display: none; }
      .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--c); }
      .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .name small { display: block; font-size: 0.72em; letter-spacing: 0.06em; text-transform: uppercase; color: var(--_muted); line-height: 1.3; }
      .val { color: var(--_muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .val.alert { color: var(--_alert); }
      /* the row keys are small round Rams keys */
      .k { flex: none; width: 32px; height: 28px; display: block; }
      .k rams-button { height: 100%; }
      .empty, .more { font-size: 0.85em; color: var(--_muted); padding: 4px 0; flex: none; }
    `,
  ];

  /** Up to four of your lights with a switch key on each (else number sensors), so the preview shows a live list. */
  static getStubConfig(hass?: Hass): ListConfig {
    const lights = pickAll(hass, ["light", "switch"], 4);
    if (lights.length) return { type: "custom:rams-list", title: "Lights", entities: lights.map((e) => e.entity_id), keys: "toggle", compact: true, columns: 6, rows: 3 };
    const sensors = pickAll(hass, ["sensor"], 4, numeric);
    return { type: "custom:rams-list", title: sensors.length ? "Sensors" : undefined, entities: sensors.map((e) => e.entity_id), empty_text: "Add entities", columns: 6, rows: 3 };
  }

  static getConfigForm() {
    return {
      schema: [
        dropdown("source", [["entities", "Entities listed below"], ["offline", "Offline devices"], ["battery", "Batteries, lowest first"]]),
        { name: "title", selector: { text: {} } },
        {
          name: "entities",
          selector: {
            object: {
              multiple: true,
              label_field: "entity",
              fields: {
                entity: { required: true, selector: { entity: {} } },
                name: { selector: { text: {} } },
                icon: { selector: { icon: {} } },
                show: { label: "show", selector: { select: { mode: "dropdown", options: [{ value: "all", label: "Name and value" }, { value: "name", label: "Name only" }, { value: "value", label: "Value only" }, { value: "none", label: "Icon and lamp only" }] } } },
                lamp: { label: "lamp", selector: { boolean: {} } },
                alert_when: { label: "lamp lights when", selector: { text: {} } },
                lamp_tone: { label: "lamp colour", selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
                category: { selector: { select: { mode: "dropdown", options: TONE_OPTIONS } } },
              },
            },
          },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "attribute", selector: { text: {} } },
            { name: "value_attribute", selector: { text: {} } },
            { name: "unit", selector: { text: {} } },
            num("max_items", 1, 200),
            num("list_columns", 1, 6),
            num("only_below", 0, 100),
            { name: "empty_text", selector: { text: {} } },
            dropdown("size", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]]),
            dropdown("keys", [["none", "None"], ["toggle", "Toggle key"], ["cover", "Up / down keys"]]),
            { name: "compact", selector: { boolean: {} } },
          ],
        },
        { name: "exclude_labels", selector: { label: { multiple: true } } },
        { name: "exclude_integrations", selector: { text: {} } },
        { name: "lamp", label: "lamp on every row", selector: { boolean: {} } },
        { name: "alert_when", label: "lamp lights when", selector: { text: {} } },
        valueRulesField("lamp colour by number"),
        ...layoutFields(false),
      ],
      computeLabel,
      computeHelper,
    };
  }

  private more(entity: string): void {
    fireAction(this, { entity, tap_action: { action: "more-info" } }, "tap");
  }

  /** A small round Rams key on a row. It runs the service on the entity; pressed while the entity is on, when `lit`. */
  private key(icon: string, title: string, domain: string, service: string, entity: string, lit = false): TemplateResult {
    const config = {
      type: "custom:rams-button",
      icon,
      name: "",
      shape: "round",
      light: "none",
      label_position: "inside",
      rows: 0.5,
      ...(lit ? { entity } : {}),
      tap_action: { action: "perform-action", perform_action: `${domain}.${service}`, target: { entity_id: entity } },
    };
    // a press on a key must not also open the row's more-info
    return html`<span class="k" title=${title} @click=${(e: Event) => e.stopPropagation()}><rams-button .hass=${this.hass} .config=${config}></rams-button></span>`;
  }

  private value(hass: Hass, e: HassEntity): string {
    const a = this.config?.value_attribute;
    if (a) {
      const v = e.attributes[a];
      if (v === undefined || v === null || v === "") return "–";
      return `${formatValue(hass, e.entity_id, a)}${this.config?.unit ?? ""}`;
    }
    return hass.formatEntityState ? hass.formatEntityState(e) : `${e.state}${e.attributes.unit_of_measurement ? ` ${e.attributes.unit_of_measurement}` : ""}`;
  }

  private observer?: ResizeObserver;
  protected firstUpdated(): void {
    this.observer = new ResizeObserver(() => this.fit());
    this.observer.observe(this);
  }
  disconnectedCallback(): void {
    this.observer?.disconnect();
    super.disconnectedCallback();
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    if (changed.has("config")) this.setAttribute("size", this.config?.size ?? "medium");
    if (changed.has("config") || changed.has("hass")) this.entries = this.build();
  }

  /** The rows to print: the configured entities, or the ones the card finds itself. Rebuilt when the config or the states change. */
  private entries: ListEntry[] = [];

  private build(): ListEntry[] {
    const c = this.config;
    const hass = this.hass;
    const source = c?.source ?? "entities";
    if (!c || source === "entities") return c?.entities ?? [];
    if (!hass) return [];
    const labels = new Set(c.exclude_labels ?? []);
    const integrations = new Set((c.exclude_integrations ?? "").split(",").map((x) => x.trim()).filter(Boolean));
    const reg = hass.entities ?? {};
    const dev = hass.devices ?? {};
    const skip = (id: string): boolean => {
      const r = reg[id];
      if (!r) return false;
      if (r.hidden) return true;
      if (r.platform && integrations.has(r.platform)) return true;
      if (r.labels?.some((l) => labels.has(l))) return true;
      const d = r.device_id ? dev[r.device_id] : undefined;
      return !!d?.labels?.some((l) => labels.has(l));
    };
    const friendly = (e: HassEntity): string => String(e.attributes.friendly_name ?? e.entity_id);
    const all = Object.values(hass.states);

    if (source === "battery") {
      return all
        .filter((e) => e.entity_id.startsWith("sensor.") && e.attributes.device_class === "battery" && numeric(e) && (c.only_below == null || Number(e.state) < c.only_below) && !skip(e.entity_id))
        .sort((a, b) => Number(a.state) - Number(b.state) || friendly(a).localeCompare(friendly(b)))
        .map((e) => ({ entity: e.entity_id, name: friendly(e).replace(/ battery$/i, ""), sub: "" }));
    }

    // offline: a device is offline when every entity it has (that is not left out) is unavailable
    const byDevice = new Map<string, HassEntity[]>();
    for (const e of all) {
      const deviceId = reg[e.entity_id]?.device_id;
      if (!deviceId || skip(e.entity_id)) continue;
      const list = byDevice.get(deviceId) ?? [];
      list.push(e);
      byDevice.set(deviceId, list);
    }
    const rows: Array<ListRow & { name: string }> = [];
    for (const [deviceId, ents] of byDevice) {
      if (!ents.every((e) => e.state === "unavailable")) continue;
      const d = dev[deviceId];
      const areaId = d?.area_id ?? ents.map((e) => reg[e.entity_id]?.area_id).find(Boolean);
      rows.push({ entity: ents[0].entity_id, name: d?.name_by_user ?? d?.name ?? friendly(ents[0]), sub: (areaId && hass.areas?.[areaId]?.name) || "", text: "offline" });
    }
    return rows.sort((a, b) => a.name.localeCompare(b.name));
  }

  protected updated(): void {
    this.fit();
  }

  /** No height set: report the content height to the panel. Height set: clip what does not fit and say how many are hidden. */
  private fit(): void {
    const list = this.renderRoot.querySelector(".list") as HTMLElement | null;
    if (!list) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>(".row"));
    const more = list.querySelector(".more") as HTMLElement | null;
    rows.forEach((r) => (r.hidden = false));
    if (more) more.hidden = true;
    if (typeof this.config?.rows !== "number") {
      list.style.height = "auto";
      this.reportRows(this.rowsFor(list.offsetHeight + 2));
      return;
    }
    list.style.height = "100%";
    if (list.scrollHeight <= list.clientHeight + 1 || !more) return;
    more.hidden = false;
    more.textContent = "+0 more";
    let hidden = 0;
    for (let i = rows.length - 1; i >= 0 && list.scrollHeight > list.clientHeight + 1; i--) {
      rows[i].hidden = true;
      hidden++;
      more.textContent = `+${hidden} more`;
    }
  }

  /** When some rows have a category dot, the others keep the same indent so the names stay aligned. */
  private get categorised(): boolean {
    return this.entries.some((e) => !!parse(e).category);
  }

  private any(key: "icon" | "lamp"): boolean {
    if (key === "lamp" && this.config?.lamp) return true;
    return this.entries.some((e) => !!parse(e)[key]);
  }

  private row(entry: ListEntry): TemplateResult {
    const c = this.config!;
    const r = parse(entry);
    const { entity: id, name: own, category } = r;
    const show = r.show ?? "all";
    const e = this.hass?.states[id];
    const dot = category && TONE_VAR[category] ? html`<span class="dot" style="--c:${TONE_VAR[category]}"></span>` : this.categorised ? html`<span class="dot spacer"></span>` : nothing;
    const icon = r.icon ? html`<ha-icon class="ico" .icon=${r.icon}></ha-icon>` : this.any("icon") ? html`<span class="ico spacer"></span>` : nothing;
    if (!this.hass || !e) return html`<div class="row">${dot}${icon}<span class="name">${own || id}</span><span class="val">\u2013</span></div>`;
    const name = own || String(e.attributes.friendly_name ?? id);
    const small = r.sub !== undefined ? r.sub : c.compact ? "" : c.attribute ? String(e.attributes[c.attribute] ?? "") : String(e.attributes.device_class ?? "");
    const view = readState(this.hass, id, { alert_when: states(r.alert_when ?? c.alert_when), value_colours: c.value_colours });
    const alert = r.text !== undefined ? true : view.alert;
    const numeric = !!c.value_colours?.length && e.state !== "" && !Number.isNaN(Number(e.state));
    const tone = view.tone ?? (alert ? (r.lamp_tone ?? "red") : numeric ? "grey" : undefined);
    const lamp = (r.lamp ?? c.lamp) ? html`<i class="lamp ${tone ? "on" : ""}" style="--l:${TONE_VAR[tone ?? "red"] ?? TONE_VAR.red}"></i>` : this.any("lamp") ? html`<i class="lamp spacer"></i>` : nothing;
    const keys = c.keys === "toggle"
      ? this.key("mdi:power", "Toggle", "homeassistant", "toggle", id, true)
      : c.keys === "cover"
        ? html`${this.key("mdi:arrow-up", "Open", "cover", "open_cover", id)}${this.key("mdi:arrow-down", "Close", "cover", "close_cover", id)}`
        : nothing;
    return html`<div class="row" actionable @click=${() => this.more(id)}>
      ${dot}${icon}${lamp}
      ${show === "all" || show === "name" ? html`<span class="name">${small ? html`<small>${small.replace(/_/g, " ")}</small>` : nothing}${name}</span>` : nothing}
      ${show === "all" || show === "value" ? html`<span class="val ${alert ? "alert" : ""}" style=${show === "value" ? "margin-left:auto" : ""}>${r.text ?? this.value(this.hass, e)}</span>` : nothing}${keys}
    </div>`;
  }

  protected render(): TemplateResult | typeof nothing {
    const c = this.config;
    if (!c) return nothing;
    const all = this.entries;
    const shown = all.slice(0, c.max_items ?? all.length);
    const valonly = all.length > 0 && all.every((e) => parse(e).show === "value");
    const empty = c.empty_text ?? (c.source === "offline" && this.hass ? "All devices online" : undefined);
    const cols = Math.min(6, Math.max(1, Math.round(c.list_columns ?? 1)));
    return html`<div class="list ${valonly ? "valonly" : ""}" style="--cols:${cols}">
      ${c.title ? html`<div class="title">${c.title}</div>` : nothing}
      ${shown.length === 0 && empty ? html`<div class="empty">${empty}</div>` : nothing}
      ${shown.map((id) => this.row(id))}
      <div class="more" hidden></div>
      ${all.length > shown.length ? html`<div class="more">+${all.length - shown.length} more</div>` : nothing}
    </div>`;
  }
}
