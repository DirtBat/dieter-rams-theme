import { svg, type TemplateResult } from "lit";

/**
 * A 5 × 7 dot-matrix font, like a character LCD or a departure board. Drawn for these cards.
 * Each glyph is seven rows of five; "#" is a lit dot. Lower case is shown as upper case.
 */
const G: Record<string, string> = {
  A: ".###.#...##...#######...##...##...#", B: "####.#...##...#####.#...##...#####.", C: ".###.#...##....#....#....#...#.###.",
  D: "###..#..#.#...##...##...##..#.###..", E: "######....#....####.#....#....#####", F: "######....#....####.#....#....#....",
  G: ".###.#...##....#.####...##...#.####", H: "#...##...##...#######...##...##...#", I: ".###...#....#....#....#....#...###.",
  J: "..###...#....#....#....##..#..##...", K: "#...##..#.#.#..##...#.#..#..#.#...#", L: "#....#....#....#....#....#....#####",
  M: "#...###.###.#.##.#.##...##...##...#", N: "#...##...###..##.#.##..###...##...#", O: ".###.#...##...##...##...##...#.###.",
  P: "####.#...##...#####.#....#....#....", Q: ".###.#...##...##...##.#.##..#..##.#", R: "####.#...##...#####.#.#..#..#.#...#",
  S: ".#####....#.....###.....#....#####.",
  T: "#####..#....#....#....#....#....#..", U: "#...##...##...##...##...##...#.###.", V: "#...##...##...##...##...#.#.#...#..",
  W: "#...##...##...##.#.##.#.##.#.#.#.#.", X: "#...##...#.#.#...#...#.#.#...##...#", Y: "#...##...#.#.#...#....#....#....#..",
  Z: "#####....#...#...#...#...#....#####",
  "0": ".###.#...##..###.#.###..##...#.###.", "1": "..#...##....#....#....#....#...###.", "2": ".###.#...#....#...#...#...#...#####",
  "3": "#####...#...#.....#.....##...#.###.", "4": "...#...##..#.#.#..#.#####...#....#.", "5": "######....####.....#....##...#.###.",
  "6": "..##..#...#....####.#...##...#.###.", "7": "#####....#...#...#...#....#....#...", "8": ".###.#...##...#.###.#...##...#.###.",
  "9": ".###.#...##...#.####....#...#..##..",
  " ": "...................................", ".": "..............................##...", ",": ".....................##....#...#...",
  ";": "......##...##........##....#...#...", ":": ".....##...##.........##...##.......", "-": "...............#####...............", "+": ".......#....#..#####..#....#.......",
  "/": ".........#...#...#...#...#.........", "%": "##...##..#...#...#...#...#..##...##", "°": ".##..#..#..##......................",
  "!": "..#....#....#....#....#.........#..", "?": ".###.#...#....#...#...#.........#..", "(": "...#...#...#....#....#.....#.....#.",
  ")": ".#.....#.....#....#....#...#...#...", "<": "...#...#...#...#.....#.....#.....#.", ">": ".#.....#.....#.....#...#...#...#...",
  "=": "..........#####.....#####..........", "'": "..#....#...#.......................", "_": "..............................#####",
};

/** Punctuation is narrow, as on a real matrix display: only its own columns, not a full five. */
const NARROW = new Set([".", ",", ":", ";", "'", "!", "°", " "]);

/** The columns a glyph takes: all five, or for narrow ones the columns that hold a dot (a space takes two). */
function span(ch: string, g: string): [number, number] {
  if (!NARROW.has(ch)) return [0, 5];
  if (ch === " ") return [0, 2];
  const cols = [0, 1, 2, 3, 4].filter((c) => [0, 1, 2, 3, 4, 5, 6].some((r) => g[r * 5 + c] === "#"));
  return [cols[0], cols[cols.length - 1] + 1];
}

/** Width of a text in dot columns, narrow punctuation included. */
export function dotColumns(text: string): number {
  const chars = [...text.toUpperCase()];
  return Math.max(0, chars.reduce((n, ch) => { const [a, b] = span(ch, G[ch] ?? G["?"]); return n + b - a + 1; }, 0) - 1);
}

/**
 * The text as dots. `pitch` is the distance between dot centres in px; dark dots are drawn faintly, as on a real matrix.
 * The svg is as high as seven dots and takes the current colour.
 */
export function dotText(text: string, pitch: number): TemplateResult {
  const chars = [...text.toUpperCase()];
  const r = pitch * 0.4;
  const on: string[] = [];
  const off: string[] = [];
  let col = 0;
  chars.forEach((ch, i) => {
    const g = G[ch] ?? G["?"];
    const [from, to] = span(ch, g);
    for (let c = from; c < to; c++) {
      for (let row = 0; row < 7; row++) {
        const x = (col + c - from + 0.5) * pitch;
        const y = (row + 0.5) * pitch;
        (g[row * 5 + c] === "#" ? on : off).push(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`);
      }
    }
    col += to - from + (i < chars.length - 1 ? 1 : 0);
  });
  const w = Math.max(1, col) * pitch;
  return svg`<svg class="dots" width=${w} height=${7 * pitch} viewBox="0 0 ${w} ${7 * pitch}" aria-label=${text} role="img">
    <path d=${off.join("")} fill="currentColor" opacity="0.07"></path><path d=${on.join("")} fill="currentColor"></path></svg>`;
}
