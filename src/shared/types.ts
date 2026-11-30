/** Minimal Home Assistant types. We only declare what the cards use. */
export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

/** The parts of HA's entity, device and area registries the list reads. Not all HA versions fill every field. */
export interface HassRegistryEntity {
  entity_id: string;
  device_id?: string | null;
  area_id?: string | null;
  platform?: string;
  hidden?: boolean;
  labels?: string[];
}
export interface HassRegistryDevice {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  area_id?: string | null;
  labels?: string[];
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassRegistryEntity>;
  devices?: Record<string, HassRegistryDevice>;
  areas?: Record<string, { name: string }>;
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<void>;
  formatEntityState?(entity: HassEntity): string;
  formatEntityAttributeValue?(entity: HassEntity, attribute: string): string;
  localize?(key: string): string;
  config?: { time_zone?: string };
}

export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

/** How a piece's own box is drawn. The same four values everywhere. */
export type Frame = "none" | "outline" | "recessed" | "black" | "raised";

/** Fields every piece accepts: its size on the panel grid, its frame and its actions. */
export interface PieceConfig {
  type: string;
  /** Width in grid units. Default: the full width of the panel. */
  columns?: number;
  /** Height in grid units. */
  rows?: number;
  /** Written by the Home Assistant Layout tab: the size the user gave this card in a sections view. */
  grid_options?: { rows?: number | string; columns?: number | string };
  frame?: Frame;
  /** Your own colour for the piece's box (its frame or face), from the colour picker: [r, g, b]. */
  background?: [number, number, number] | string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}
