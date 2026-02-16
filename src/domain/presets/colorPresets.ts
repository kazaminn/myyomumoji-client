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
    foreground: "#1B1B1B",
    background: "#FFF6E5"
  },
  {
    id: "sky",
    name: "Sky",
    mode: "light",
    foreground: "#0B1F3A",
    background: "#EAF4FF"
  },
  {
    id: "leaf",
    name: "Leaf",
    mode: "light",
    foreground: "#0F2A1D",
    background: "#F1FBF4"
  },
  {
    id: "lavender",
    name: "Lavender",
    mode: "light",
    foreground: "#2A144E",
    background: "#F6F1FF"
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
    foreground: "#EDE7DF",
    background: "#1A1A1A"
  },
  {
    id: "nightSky",
    name: "NightSky",
    mode: "dark",
    foreground: "#EAF2FF",
    background: "#0B1220"
  },
  {
    id: "deepForest",
    name: "DeepForest",
    mode: "dark",
    foreground: "#E9FFF5",
    background: "#071A12"
  },
  {
    id: "darkPlum",
    name: "DarkPlum",
    mode: "dark",
    foreground: "#FFE7D6",
    background: "#140B1F"
  }
];

export const getColorPresetById = (id: ColorPresetId) =>
  colorPresets.find((p) => p.id === id);
