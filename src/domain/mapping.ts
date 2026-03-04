import type { CreateProfileInput } from "@/types/profile";
import {
  type ColorPresetId,
  getColorPresetById,
} from "@/domain/presets/colorPresets";
import {
  type FontPresetId,
  type LineHeightPresetId,
  getFontPresetById,
  getLineHeightPresetById,
} from "@/domain/presets/typographyPresets";

export interface CreateFormState {
  fontPresetId: FontPresetId;
  fontSize: number;
  bold: boolean;
  lineHeightPresetId: LineHeightPresetId;
  colorPresetId: ColorPresetId | null;
  nickname: string;
  /** 詳細設定で直接指定された値（プリセット上書き時に使用） */
  custom?: {
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: number;
    lineHeight?: number;
    foreground?: string;
    background?: string;
  };
}

/**
 * フォーム状態を API リクエスト用の CreateProfileInput に変換する
 */
export function toCreatePayload(state: CreateFormState): CreateProfileInput {
  const fontPreset = getFontPresetById(state.fontPresetId);
  const lineHeightPreset = getLineHeightPresetById(state.lineHeightPresetId);
  const colorPreset =
    state.colorPresetId != null
      ? getColorPresetById(state.colorPresetId)
      : undefined;

  const fontFamily =
    state.custom?.fontFamily ?? fontPreset?.fontFamily ?? "sans-serif";
  const fontSize = state.custom?.fontSize ?? state.fontSize;
  const fontWeight =
    state.custom?.fontWeight ?? (state.bold ? 700 : 400);
  const lineHeight =
    state.custom?.lineHeight ?? lineHeightPreset?.value ?? 1.6;

  const foreground =
    state.custom?.foreground ?? colorPreset?.foreground ?? "#111111";
  const background =
    state.custom?.background ?? colorPreset?.background ?? "#FFFFFF";

  return {
    nickname: state.nickname || "名無しさん",
    preferences: {
      typography: {
        fontFamily,
        fontSize,
        fontWeight,
        lineHeight,
      },
      colors: {
        foreground,
        background,
      },
    },
  };
}
