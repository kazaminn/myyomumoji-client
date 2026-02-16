export type ColorPresetId =
  | "pure"
  | "paper"
  | "sky"
  | "leaf"
  | "lavender"
  | "midnight"
  | "charcoal"
  | "nightSky"
  | "deepForest"
  | "darkPlum";

export interface ColorPreset {
  id: ColorPresetId;
  name: string;
  mode: "light" | "dark";
  foreground: string;
  background: string;
}

export const colorPresets: ColorPreset[] = [
  {
    id: "pure",
    name: "Pure",
    mode: "light",
    foreground: "#111111",
    background: "#FFFFFF"
  },
  {
    id: "paper",
    name: "Paper",
    mode: "light",
    foreground: "#2A241A",
    background: "#FFF1C7"
  },
  {
    id: "sky",
    name: "Sky",
    mode: "light",
    foreground: "#17324D",
    background: "#E6F2FF"
  },
  {
    id: "leaf",
    name: "Leaf",
    mode: "light",
    foreground: "#173323",
    background: "#EAF8EE"
  },
  {
    id: "lavender",
    name: "Lavender",
    mode: "light",
    foreground: "#3B245C",
    background: "#F2EAFE"
  },
  {
    id: "midnight",
    name: "Midnight",
    mode: "dark",
    foreground: "#F5F5F5",
    background: "#0B0B0B"
  },
  {
    id: "charcoal",
    name: "Charcoal",
    mode: "dark",
    foreground: "#F6E7D2",
    background: "#332A22"
  },
  {
    id: "nightSky",
    name: "NightSky",
    mode: "dark",
    foreground: "#DCEBFF",
    background: "#1A2E4A"
  },
  {
    id: "deepForest",
    name: "DeepForest",
    mode: "dark",
    foreground: "#DDF7E7",
    background: "#1A3526"
  },
  {
    id: "darkPlum",
    name: "DarkPlum",
    mode: "dark",
    foreground: "#F9DDF6",
    background: "#40244A"
  }
];

export const getColorPresetById = (id: ColorPresetId) =>
  colorPresets.find((p) => p.id === id);
