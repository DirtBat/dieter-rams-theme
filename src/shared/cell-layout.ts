/**
 * The cell: one object (a key), an optional lamp and an optional text, placed by the framework rules
 * (docs: "Rams cards: modular layout framework").
 *
 * - Bands are 12 px: a lamp (8 px and 4 px space) or one line of text (10 px caps on a 12 px line).
 * - Above and below, bands are mirrored, so the object stays in the dead centre of the cell; lamp and text sit on the band edges, so they line up across a row.
 * - Text left or right splits the cell: a square key part and a text part (lamp next to the key, then the text).
 * - Order outward from the object is always object, lamp, text.
 * - A square key's cut-out fills its key part and reaches half a gap further wherever no band sits,
 *   so neighbouring keys form one black field.
 */

export const BAND = 12;
export type Side = "above" | "below" | "left" | "right";
/** "fill" is a box (a display) that fills its room. */
export type Shape = "square" | "wide" | "round" | "fill";
export interface Box { x: number; y: number; w: number; h: number }

export interface CellInput {
  width: number;
  height: number;
  gap: number;
  shape: Shape;
  /** Where the text sits; undefined for no text, "inside" for a legend on the key. */
  text?: Side | "inside";
  /** Where the lamp sits; undefined for no lamp. */
  lamp?: Side;
  /** Black frame round a square key inside its cut-out. */
  frame?: number;
  /** For a "fill" object: its own height, when it is shorter than its room (a scale); it then sits centred and its text attaches to it. */
  objectHeight?: number;
  /** For a "fill" object with side text: the text's width in px (it gets at most 40 % of the cell). */
  textWidth?: number;
  /** Height of a text band above or below (default 16 px: 4 px space and a 12 px line). */
  textBand?: number;
  /** Space between the object and its lamp, and between the lamp and side text (default 8 px). */
  space?: number;
}

export interface CellLayout {
  key: Box;
  /** The key's size unit: its height (a wide key is three units wide). */
  u: number;
  cut?: Box;
  lamp?: { cx: number; cy: number };
  text?: Box & { align: "left" | "center" | "right" };
}

const vertical = (s?: string) => s === "above" || s === "below";
const sideways = (s?: string) => s === "left" || s === "right";

export function layoutCell(i: CellInput): CellLayout {
  const { width: W, height: H, gap: G, shape } = i;
  const frame = shape === "square" ? (i.frame ?? 3) : 0;
  const text = i.text === "inside" ? undefined : i.text;
  const lamp = i.lamp;

  // vertical bands, mirrored
  const TB = i.textBand ?? 16; // 4 px space, then a 12 px line
  const S = i.space ?? 8;
  const LB = 8 + S; // the lamp band: space, then the 8 px lamp
  const band = (side: Side) => (text === side ? TB : 0) + (lamp === side ? LB : 0);
  const vb = Math.max(band("above"), band("below"));
  const bodyY = vb;
  const bodyH = Math.max(0, H - 2 * vb);

  // a lamp to the side, away from the text: a mirrored 12 px band on both sides of the key
  const hb = sideways(lamp) && lamp !== text ? LB : 0;

  // key part: the whole width, or a square split off when the text is beside the key
  let kpx = 0;
  let kpw = W;
  if (sideways(text) && shape === "fill") {
    kpw = Math.max(0, W - Math.min(W * 0.4, (i.textWidth ?? 0) + S));
    kpx = text === "left" ? W - kpw : 0;
  } else if (sideways(text)) {
    kpw = Math.min(W, bodyH + 2 * hb);
    kpx = text === "left" ? W - kpw : 0;
  }
  const area: Box = { x: kpx + hb, y: bodyY, w: Math.max(0, kpw - 2 * hb), h: bodyH };

  // the key, dead centre of its area
  let key: Box;
  let u: number;
  if (shape === "fill") {
    const h = i.objectHeight !== undefined ? Math.min(area.h, i.objectHeight) : area.h;
    u = h;
    key = { x: area.x, y: area.y + (area.h - h) / 2, w: area.w, h };
  } else if (shape === "wide") {
    u = Math.max(0, Math.min(area.h, area.w / 3));
    key = { x: area.x + (area.w - 3 * u) / 2, y: area.y + (area.h - u) / 2, w: 3 * u, h: u };
  } else if (shape === "round") {
    u = Math.max(0, Math.min(area.w, area.h) - 6);
    key = { x: area.x + (area.w - u) / 2, y: area.y + (area.h - u) / 2, w: u, h: u };
  } else {
    // a square key grows into the gap wherever its cut-out does, so two neighbours are only two frames apart
    const l = hb === 0 && text !== "left" ? G / 2 : 0;
    const r = hb === 0 && text !== "right" ? G / 2 : 0;
    const t = vb === 0 ? G / 2 : 0;
    const room = { x: area.x - l, y: area.y - t, w: area.w + l + r, h: area.h + 2 * t };
    u = Math.max(0, Math.min(room.w, room.h) - 2 * frame);
    key = { x: room.x + (room.w - u) / 2, y: room.y + (room.h - u) / 2, w: u, h: u };
  }

  // the cut-out: across, the key part (half a gap further wherever no band sits); down, the key with its frame,
  // or the whole height and half a gap more when nothing sits above or below, so stacked keys join
  let cut: Box | undefined;
  if (shape === "square") {
    const l = hb === 0 && text !== "left" ? G / 2 : 0;
    const r = hb === 0 && text !== "right" ? G / 2 : 0;
    // the cut-out hugs the key and its frame; on a side where the key fills its room it reaches the room's edge,
    // so neighbouring keys that fill their cells join into one black field, and the frame round each key stays square
    const t = vb === 0 ? G / 2 : 0;
    const room = { x: area.x - l, y: area.y - t, w: area.w + l + r, h: area.h + 2 * t };
    const fillsW = key.w + 2 * frame >= room.w - 0.5;
    const fillsH = key.h + 2 * frame >= room.h - 0.5;
    const x = fillsW ? room.x : key.x - frame;
    const w = fillsW ? room.w : key.w + 2 * frame;
    const y = fillsH ? room.y : key.y - frame;
    const h = fillsH ? room.h : key.h + 2 * frame;
    cut = { x, y, w, h };
  }

  // the object's outline that the lamp and text attach to (a square key includes its frame)
  const obj: Box = { x: key.x - frame, y: key.y - frame, w: key.w + 2 * frame, h: key.h + 2 * frame };
  const cx = obj.x + obj.w / 2;
  const cy = obj.y + obj.h / 2;

  const out: CellLayout = { key, u, cut };
  // Above and below, lamp and text sit on the area's edges, not the key's: the bands are the same in every cell of a row,
  // so labels line up whatever the key (round, wide, square, a display face). A scale (fill with its own height) keeps its text close.
  const edge = shape === "fill" && i.objectHeight !== undefined ? obj : area;
  const top = edge.y;
  const bottom = edge.y + edge.h;

  if (lamp) {
    if (lamp === "above") out.lamp = { cx, cy: top - S - 4 };
    else if (lamp === "below") out.lamp = { cx, cy: bottom + S + 4 };
    // 4 px space next to the object, then the 8 px lamp
    else if (lamp === text) out.lamp = { cx: lamp === "left" ? kpx - S - 4 : kpx + kpw + S + 4, cy };
    else out.lamp = { cx: lamp === "left" ? area.x - S - 4 : area.x + area.w + S + 4, cy };
  }

  if (text) {
    const lampHere = lamp === text ? LB : 0;
    if (vertical(text)) {
      const y = text === "above" ? top - lampHere - TB : bottom + lampHere + (TB - BAND);
      out.text = { x: 0, y, w: W, h: BAND, align: "center" };
    } else if (text === "left") {
      out.text = { x: 0, y: cy - BAND / 2, w: Math.max(0, kpx - lampHere - S), h: BAND, align: "right" };
    } else {
      const x = kpx + kpw + lampHere + S;
      out.text = { x, y: cy - BAND / 2, w: Math.max(0, W - x), h: BAND, align: "left" };
    }
  }
  return out;
}
