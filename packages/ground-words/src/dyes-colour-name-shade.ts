// A colour by the name a person gives it: its hue, light or dark; none is ever a code. Where each hue ends, by its degrees round the wheel.
const BASE: readonly (readonly [number, string])[] = /* @__PURE__ */ Object.freeze([
  /* @__PURE__ */ Object.freeze([12, 'red'] as const), /* @__PURE__ */ Object.freeze([42, 'orange'] as const), /* @__PURE__ */ Object.freeze([68, 'yellow'] as const),
  /* @__PURE__ */ Object.freeze([165, 'green'] as const), /* @__PURE__ */ Object.freeze([258, 'blue'] as const), /* @__PURE__ */ Object.freeze([300, 'purple'] as const),
  /* @__PURE__ */ Object.freeze([342, 'pink'] as const), /* @__PURE__ */ Object.freeze([361, 'red'] as const),
]);
// The names in French and Spanish. (Frozen: the made script of the sentences has a copy of its own.)
export const COLOUR_FR: Readonly<Record<string, string>> = /* @__PURE__ */ Object.freeze({ red: "rouge", orange: "orange", yellow: "jaune", green: "vert", blue: "bleu", purple: "violet", pink: "rose", brown: "brun", grey: "gris", black: "noir", white: "blanc" });
export const COLOUR_ES: Readonly<Record<string, string>> = /* @__PURE__ */ Object.freeze({ red: "rojo", orange: "naranja", yellow: "amarillo", green: "verde", blue: "azul", purple: "morado", pink: "rosa", brown: "marrón", grey: "gris", black: "negro", white: "blanco" });

export function colourCalled(hex: unknown): string {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ''));
  if (!m) return 'this colour';
  const r = parseInt(m[1]!, 16) / 255, g = parseInt(m[2]!, 16) / 255, b = parseInt(m[3]!, 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (l > 0.97) return 'white';
  if (l < 0.07 || (l < 0.15 && s < 0.5)) return 'black';
  if (s < 0.12) return l > 0.75 ? 'light grey' : l < 0.35 ? 'dark grey' : 'grey';
  const h = (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  const n = BASE.filter((x) => h < x[0])[0]![1];
  if (n === 'orange' && l < 0.4) return 'brown';
  return (l > 0.78 ? 'light ' : l < 0.28 ? 'dark ' : '') + n;
}
