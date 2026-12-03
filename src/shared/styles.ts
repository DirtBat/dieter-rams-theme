import { css } from "lit";

/**
 * Design tokens as roles. A HA theme may set any --rams-* variable; the fallback is the light theme.
 * Components use the internal --_ names only, never a raw colour.
 *
 * Rounding comes from one base radius: key = radius, panel plate = radius + gap, so the corners share a centre.
 */
export const tokens = css`
  :host {
    --_plate: var(--rams-plate, #f5f4f0);
    --_cap: var(--rams-cap, #e6e3da);
    --_field: var(--rams-field, #eae9e3);
    --_ink: var(--rams-ink, #261201);
    --_ink-on: var(--rams-ink-on, #ffffff);
    --_muted: var(--rams-muted, #736356);
    --_red: var(--rams-red, #c8362b);
    --_orange: var(--rams-orange, #e8801a);
    --_blue: var(--rams-blue, #2f5fa8);
    --_green: var(--rams-green, #3e8e5a);
    --_grey: var(--rams-grey, #8a8a86);
    --_active: var(--rams-active, var(--_orange));
    --_honey: var(--rams-honey, var(--_orange));
    --_alert: var(--rams-alert, var(--_red));
    --_border: var(--rams-border, 1px solid rgba(38, 18, 1, 0.18));
    --_raised: var(--rams-raised, 0 2px 3px rgba(38, 18, 1, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.8));
    --_pressed: var(--rams-pressed, inset 0 2px 3px rgba(38, 18, 1, 0.25));
    --_inset: var(--rams-inset, inset 0 2px 3px rgba(38, 18, 1, 0.12));
    --_radius: var(--rams-radius, 6px);
    /* the corner of a card on the dashboard (a panel, a camera): one radius for all; inside a panel it is the panel's inner radius */
    --_card-radius: var(--rams-card-radius, 17px);
    --_row: var(--rams-row, 56px);
    --_down: var(--rams-down, #cfcbc1);
    --_key-edge: var(--rams-key-edge, rgba(38, 18, 1, 0.35));
    --_cutout: var(--rams-cutout, #17110c);
    --_bezel: var(--rams-bezel, #1e1f20);
    --_cutout-edge: var(--rams-cutout-edge, rgba(255, 255, 255, 0.5));
    --_lens: var(--rams-lens, #b9b3a6);
    --_ring: var(--rams-ring, color-mix(in srgb, var(--_plate) 82%, #000));
    --_slot: var(--rams-slot, #2b2118);
    --_dish: color-mix(in srgb, var(--_cap) 88%, #000);
    --_gap: var(--rams-gap, 8px);
    /* night role: day value makes it invisible */
    --_glow: var(--rams-glow, 0px);
    --_lcd-bg: var(--rams-lcd-bg, var(--_field));
    --_lcd-ink: var(--rams-lcd-ink, var(--rams-ink, #261201));
    --_lcd-muted: color-mix(in srgb, var(--_lcd-ink) 72%, transparent);
    /* the black display: a black field with yellow-green lights, like a vintage radio tuner */
    --_led-bg: var(--rams-led-bg, linear-gradient(180deg, #0a0b08 0%, #12140e 100%));
    --_led-ink: var(--rams-led-ink, #c6e63c);
    /* the light over a barrel (the gauge on a black display): four LEDs above it, in the display's own colour, like the LCD's backlight */
    --_barrel-glow: var(--rams-barrel-glow, radial-gradient(ellipse 16% 70% at 12.5% -12%, rgba(255, 255, 220, 0.16), rgba(198, 230, 60, 0) 72%), radial-gradient(ellipse 16% 70% at 37.5% -12%, rgba(255, 255, 220, 0.16), rgba(198, 230, 60, 0) 72%), radial-gradient(ellipse 16% 70% at 62.5% -12%, rgba(255, 255, 220, 0.16), rgba(198, 230, 60, 0) 72%), radial-gradient(ellipse 16% 70% at 87.5% -12%, rgba(255, 255, 220, 0.16), rgba(198, 230, 60, 0) 72%));
    --_barrel-shade: var(--rams-barrel-shade, transparent);
    font-family: var(--rams-font, "Helvetica Neue", Helvetica, Arial, sans-serif);
    color: var(--_ink);
    display: block;
    height: 100%;
    min-width: 0;
    box-sizing: border-box;
  }
  /* Frame: the piece's own box. The base class reflects config.frame to the host attribute. */
  :host([frame="outline"]),
  :host([frame="recessed"]),
  :host([frame="black"]),
  :host([frame="raised"]) {
    border: var(--_border);
    border-radius: var(--_radius);
    padding: 0 var(--_fpad, var(--_gap));
  }
  /* Your own background on a piece that draws its frame on the host. */
  :host([bg]:not([faced])) { background: var(--_bgc); border-radius: var(--_radius); }
  /* A signalled piece takes the tone as --_sig; the piece itself decides what to fill (the display fills its face). */
  :host([signal="red"]) { --_sig: var(--_alert); }
  :host([signal="orange"]) { --_sig: var(--_orange); }
  :host([signal="blue"]) { --_sig: var(--_blue); }
  :host([signal="green"]) { --_sig: var(--_green); }
  :host([signal="grey"]) { --_sig: var(--_grey); }
  :host([actionable]) { cursor: pointer; }
  :host([frame="recessed"]) { background: var(--_lcd-bg); color: var(--_lcd-ink); --_ink: var(--_lcd-ink); --_muted: var(--_lcd-muted); box-shadow: var(--_inset); }
  :host([frame="raised"]) { background: var(--_cap); box-shadow: var(--_raised); }
  :host([frame="black"]) { background: var(--_led-bg); color: var(--_led-ink); --_ink: var(--_led-ink); --_muted: color-mix(in srgb, var(--_led-ink) 62%, transparent); --_lcd-ink: var(--_led-ink); box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.35); text-shadow: 0 0 6px color-mix(in srgb, var(--_led-ink) 40%, transparent); }
`;
