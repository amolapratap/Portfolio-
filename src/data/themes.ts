export type ThemeId = "obsidian" | "cyber" | "nebula" | "light";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  shortLabel: string;
  mode: "dark" | "light";
  swatch: string;
  canvas: string;
  accentRgb: string;
  secondaryRgb: string;
  nodeRgb: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: "obsidian",
    label: "Obsidian Lime",
    shortLabel: "Obsidian",
    mode: "dark",
    swatch: "#c8ff2e",
    canvas: "#050608",
    accentRgb: "200, 255, 46",
    secondaryRgb: "34, 211, 238",
    nodeRgb: "244, 245, 247",
  },
  {
    id: "cyber",
    label: "Cyber Cyan",
    shortLabel: "Cyber",
    mode: "dark",
    swatch: "#22d3ee",
    canvas: "#030811",
    accentRgb: "34, 211, 238",
    secondaryRgb: "56, 189, 248",
    nodeRgb: "238, 246, 255",
  },
  {
    id: "nebula",
    label: "Nebula Violet",
    shortLabel: "Nebula",
    mode: "dark",
    swatch: "#a78bfa",
    canvas: "#07060d",
    accentRgb: "167, 139, 250",
    secondaryRgb: "34, 211, 238",
    nodeRgb: "243, 240, 255",
  },
  {
    id: "light",
    label: "Editorial Light",
    shortLabel: "Light",
    mode: "light",
    swatch: "#3f6212",
    canvas: "#f5f7fa",
    accentRgb: "63, 98, 18",
    secondaryRgb: "14, 116, 144",
    nodeRgb: "15, 23, 42",
  },
];

export const DEFAULT_THEME: ThemeId = "obsidian";
export const THEME_STORAGE_KEY = "amolpratap-theme";

export function isValidTheme(value: string | null | undefined): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function getThemeMeta(id: ThemeId): ThemeOption {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
