export type FontPresetId =
  | "gothic-os"
  | "mincho-os"
  | "gothic-ud"
  | "mincho-ud"
  | "rounded";

export type LineHeightPresetId =
  | "tight"
  | "normal"
  | "loose";

export interface FontPreset {
  id: FontPresetId;
  name: string;
  fontFamily: string;
}

export interface LineHeightPreset {
  id: LineHeightPresetId;
  name: string;
  value: number;
}

/**
 * フォントプリセット
 * OS標準 → UDフォント → フォールバック
 * Windows/Mac両対応を意識
 */
export const fontPresets: FontPreset[] = [
  {
    id: "gothic-os",
    name: "Gothic (OS)",
    fontFamily: `"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif`
  },
  {
    id: "mincho-os",
    name: "Mincho (OS)",
    fontFamily: `"Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", serif`
  },
  {
    id: "gothic-ud",
    name: "Gothic (UD)",
    fontFamily: `"BIZ UDPGothic",sans-serif`
  },
  {
    id: "mincho-ud",
    name: "Mincho (UD)",
    fontFamily: `"BIZ UDPMincho",sans-serif`
  },
  {
    id: "rounded",
    name: "Rounded",
    fontFamily: `"M PLUS Rounded 1c", sans-serif`
  }
];

/**
 * 行間プリセット
 */
export const lineHeightPresets: LineHeightPreset[] = [
  {
    id: "tight",
    name: "Tight",
    value: 1.3
  },
  {
    id: "normal",
    name: "Normal",
    value: 1.6
  },
  {
    id: "loose",
    name: "Loose",
    value: 2.0
  }
];

export const getFontPresetById = (id: FontPresetId) =>
  fontPresets.find((p) => p.id === id);

export const getLineHeightPresetById = (id: LineHeightPresetId) =>
  lineHeightPresets.find((p) => p.id === id);
