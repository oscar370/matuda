import {
  COLOR_SCHEMAS as COLOR_SCHEMA_VALUES,
  MODES as MODE_VALUES,
  PREFER_VALUES,
  RESIZE_FILTERS as RESIZE_FILTER_VALUES,
} from "@/lib/bindings";

function toOptions<T extends string>(
  values: readonly T[],
  labels: Record<T, string>,
) {
  return values.map((value) => ({ value, label: labels[value] }));
}

export const COLOR_SCHEMAS = toOptions(COLOR_SCHEMA_VALUES, {
  "scheme-content": "Content",
  "scheme-expressive": "Expressive",
  "scheme-fidelity": "Fidelity",
  "scheme-fruit-salad": "Fruit Salad",
  "scheme-monochrome": "Monochrome",
  "scheme-neutral": "Neutral",
  "scheme-rainbow": "Rainbow",
  "scheme-tonal-spot": "Tonal Spot",
  "scheme-vibrant": "Vibrant",
});

export const RESIZE_FILTERS = toOptions(RESIZE_FILTER_VALUES, {
  nearest: "Nearest",
  triangle: "Triangle",
  "catmull-rom": "Catmull-Rom",
  gaussian: "Gaussian",
  lanczos3: "Lanczos3",
});

export const GOOD_PREFER_COLORS = toOptions(PREFER_VALUES, {
  darkness: "Darkness",
  lightness: "Lightness",
  saturation: "Saturation",
  "less-saturation": "Less saturation",
  value: "Value",
  "closest-to-fallback": "Closest to fallback",
});

export const MODES = toOptions(MODE_VALUES, {
  dark: "Dark",
  light: "Light",
});
