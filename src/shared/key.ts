import { css } from "lit";

/**
 * The key, drawn once: a beige-grey cap with a recessed dish, an optional dot (the colour a state rule gives it),
 * a warning lamp above and the printed name below. Buttons, switches and the keypad share it.
 *
 * A key is a square, or a whole number of squares (1x2, 4x1, 2x2 ...): the card's box decides how many fit and the
 * key never stretches off-square. The dish is a circle on a square key; the wide key is a light pill with no dish.
 */
export const keyStyles = css`
  /* The key, its lamp and its name are one group, at the top of whatever room the card has: spare room goes
     below the group, never between the key and its name. One gap (5px) everywhere. */
  .cell { height: 100%; min-height: var(--_min, var(--_row)); box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; min-width: 0; }
  .grp { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; max-width: 100%; }
  .grp.above { flex-direction: column-reverse; }
  .grp.left { flex-direction: row-reverse; }
  .grp.right { flex-direction: row; }
  .stack { flex: none; display: flex; flex-direction: column; align-items: center; gap: 5px; }
  /* beside the key the text lines up with the key itself, not with the lamp above it */
  .grp.left .txt, .grp.right .txt { max-width: 45%; }
  .grp.has-led.left .txt, .grp.has-led.right .txt { margin-top: 13px; }
  .grp.left .txt { text-align: right; } .grp.right .txt { text-align: left; }
  .led.off { visibility: hidden; }
  .led.on.orange { --_alert: var(--_orange); } .led.on.blue { --_alert: var(--_blue); } .led.on.green { --_alert: var(--_green); } .led.on.grey { --_alert: var(--_grey); }
  .led { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--_lens); box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.35); }
  .led.on { background: var(--_alert); box-shadow: 0 0 max(var(--_glow), 5px) 1px color-mix(in srgb, var(--_alert) 85%, transparent), inset 0 0 2px rgba(255, 255, 255, 0.6); }
  .txt { flex: none; min-height: 12px; max-width: 100%; box-sizing: border-box; padding: 0 2px; font-size: 10px; line-height: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_muted); text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* the key's room. In a card (.cell) its size is set from the fit, so the group stays compact; in the keypad it fills its grid cell. */
  .cell .keyarea { flex: none; min-height: 0; width: auto; position: relative; align-items: center; }
  /* A square key sits in a black cut-out in the panel. The cut-out is square-cornered (no dips where plates meet) and reaches half a gap past the key at the sides and 3px above and below, so keys side by side
     share one black block: the black between two keys is twice the black round the outside. */
  .plate { position: absolute; top: 0; bottom: 0; left: calc(var(--_gap, 8px) / -2); right: calc(var(--_gap, 8px) / -2); border-radius: 0; background: var(--_cutout); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7), 0 1px 0 var(--_cutout-edge); pointer-events: none; }
  .key.sq { flex: none; border-radius: 3px; margin: auto; }
  .keyarea { flex: 1; min-height: 24px; min-width: 0; width: 100%; display: flex; justify-content: center; container-type: size; }
  .key {
    position: relative; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; padding: 0;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid var(--_key-edge); border-radius: var(--_radius);
    background: linear-gradient(180deg, var(--_cap), color-mix(in srgb, var(--_cap) 92%, #000));
    box-shadow: var(--_raised); color: var(--_ink);
    font: inherit; font-size: 14px; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
  }
  /* down: the key stays in while active */
  .key.down, .key:active { background: var(--_down); box-shadow: var(--_pressed); transform: translateY(1px); }

  /* the dish: a circle on a square key, a pill on a long (n > 1) one. --u is the key's unit square. */
  .key::before {
    content: ""; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
    height: calc(var(--u, 56px) * 0.86); aspect-ratio: 1; border-radius: 50%;
    /* hollow: shaded at the top edge, catching the light at the bottom */
    background: radial-gradient(circle at 50% 80%, color-mix(in srgb, var(--_cap) 78%, #fff) 0%, var(--_dish) 72%);
    box-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.3), inset 0 -1px 1px rgba(255, 255, 255, 0.55), 0 1px 0 rgba(255, 255, 255, 0.45);
  }
  .key:not([data-n="1"])::before { width: calc(100% - var(--u) * 0.14); aspect-ratio: auto; border-radius: 999px; }
  .key:not([data-m="1"])::before { height: calc(100% - var(--u) * 0.14); width: calc(var(--u) * 0.86); aspect-ratio: auto; border-radius: 999px; }
  /* text printed on the key sits on a pill-shaped dish */
  .key:has(.legend):not(.round)::before { height: calc(var(--u, 56px) * 0.7); width: calc(100% - 10px); aspect-ratio: auto; border-radius: 999px; }
  .key > * { position: relative; z-index: 1; }
  /* icons scale with the key: --u is the key's height (a wide key is three of them wide) */
  .ico { --mdc-icon-size: max(20px, calc(var(--u, 78px) * 0.4)); flex: none; }
  .ico.tinted { color: var(--t); }
  .key.round .ico { --mdc-icon-size: max(18px, calc(var(--u, 56px) * 0.45)); }
  .key:has(.legend) { flex-direction: column; gap: 2px; }
  .legend { max-width: 86%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; line-height: 1.1; }

  /* wide: the same light cap as the other keys, as a pill three times as wide as high (ends rounded to half its height), like the transport keys of a cassette deck. No dish, no cut-out. It is down, toned and lit like any other key. */
  .key.wide { border-radius: 999px; }
  .key.wide::before { display: none; }
  .key.wide .ico { --mdc-icon-size: max(18px, calc(var(--u, 45px) * 0.55)); }
  .key.wide .legend { font-size: 10px; }

  /* a toned key: the whole key takes the colour */
  .key.filled { --c: var(--t); color: var(--_ink-on); }
  .key.filled:not(.round) { background: linear-gradient(180deg, color-mix(in srgb, var(--c) 92%, #fff), var(--c)); box-shadow: var(--_raised), 0 0 var(--_glow) 1px color-mix(in srgb, var(--c) 45%, transparent); }
  .key.filled:not(.round)::before { background: radial-gradient(circle at 50% 80%, color-mix(in srgb, var(--c) 88%, #fff) 0%, color-mix(in srgb, var(--c) 76%, #000) 75%); }

  /* round: a dome on a dark ring, like a calculator key. Always a circle: the biggest that fits. */
  .key.round {
    --dome: radial-gradient(circle at 38% 28%, color-mix(in srgb, var(--c, var(--_cap)) 78%, #fff) 0%, var(--c, var(--_cap)) 52%, color-mix(in srgb, var(--c, var(--_cap)) 78%, #000) 100%);
    flex: none; align-self: center; width: calc(min(100cqw, 100cqh) - 6px); height: calc(min(100cqw, 100cqh) - 6px); border: 0; border-radius: 50%;
    background: var(--dome);
    box-shadow: 0 0 0 3px var(--_ring), 0 2px 4px rgba(0, 0, 0, 0.35), inset 0 -2px 3px rgba(0, 0, 0, 0.22), inset 0 1px 1px rgba(255, 255, 255, 0.45);
  }
  .key.round.filled { box-shadow: 0 0 0 3px var(--_ring), 0 2px 4px rgba(0, 0, 0, 0.35), 0 0 var(--_glow) 1px color-mix(in srgb, var(--c) 55%, transparent), inset 0 -2px 3px rgba(0, 0, 0, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.5); }
  .key.round::before { display: none; }
  .key.round .legend { text-transform: none; letter-spacing: 0; font-size: 11px; font-weight: 500; }
  .key.round.down, .key.round:active { background: var(--dome); filter: brightness(0.88); transform: translateY(1px); }

  .red { --t: var(--_red); } .orange { --t: var(--_orange); } .blue { --t: var(--_blue); } .green { --t: var(--_green); } .grey { --t: var(--_grey); }
`;
