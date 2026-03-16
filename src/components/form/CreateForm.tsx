import { useEffect, useMemo, useState } from "react";
import { RadioGroup } from "react-aria-components";
import { Label } from "@/components/aria/Field";
import { Slider } from "@/components/aria/Slider";
import { Switch } from "@/components/aria/Switch";
import { TextField } from "@/components/aria/TextField";
import { Button } from "@/components/aria/Button";
import { FontChip } from "@/components/ui/FontChip";
import { ColorChip } from "@/components/ui/ColorChip";
import { LineHeightChip } from "@/components/ui/LineHeightChip";
import {
  AdvancedSettings,
  type AdvancedValues,
} from "@/components/form/AdvancedSettings";
import {
  fontPresets,
  lineHeightPresets,
  getFontPresetById,
  getLineHeightPresetById,
  type FontPresetId,
  type LineHeightPresetId,
} from "@/domain/presets/typographyPresets";
import {
  colorPresets,
  type ColorPresetId,
} from "@/domain/presets/colorPresets";
import { toCreatePayload, type CreateFormState } from "@/domain/mapping";

/** フォント表示名マッピング（DemoPage準拠） */
const fontDisplayNames: Record<FontPresetId, { label: string; sub: string; displayName: string }> = {
  "gothic-os": { label: "ゴシック", sub: "OS標準", displayName: "ゴシック体" },
  "mincho-os": { label: "明朝", sub: "OS標準", displayName: "明朝体" },
  "gothic-ud": { label: "ゴシック", sub: "UDフォント", displayName: "UDゴシック" },
  "mincho-ud": { label: "明朝", sub: "UDフォント", displayName: "UD明朝" },
  rounded: { label: "丸ゴシック", sub: "M PLUS", displayName: "丸ゴシック" },
};

/** 行間表示名マッピング */
const lineHeightDisplayNames: Record<LineHeightPresetId, string> = {
  tight: "狭め",
  normal: "普通",
  loose: "広め",
};

/** プレビュー用の設定値 */
export interface PreviewState {
  fontFamily: string;
  fontDisplayName: string;
  fontSize: number;
  bold: boolean;
  lineHeight: number;
  fg: string;
  bg: string;
  nickname: string;
}

interface CreateFormProps {
  onStateChange: (state: PreviewState) => void;
  onSubmit: (payload: ReturnType<typeof toCreatePayload>) => void;
  isPending?: boolean;
}

export function CreateForm({ onStateChange, onSubmit, isPending }: CreateFormProps) {
  const [fontPresetId, setFontPresetId] = useState<FontPresetId>("gothic-os");
  const [fontSize, setFontSize] = useState(18);
  const [bold, setBold] = useState(false);
  const [lineHeightPresetId, setLineHeightPresetId] = useState<LineHeightPresetId>("normal");
  const [colorPresetId, setColorPresetId] = useState<ColorPresetId | null>("pure");
  const [nickname, setNickname] = useState("");

  // 詳細設定で上書きされた値
  const [customOverrides, setCustomOverrides] = useState<Partial<AdvancedValues>>({});

  // 現在の解決済み値を計算
  const fontPreset = getFontPresetById(fontPresetId)!;
  const lineHeightPreset = getLineHeightPresetById(lineHeightPresetId)!;
  const colorPreset = colorPresetId != null
    ? colorPresets.find((p) => p.id === colorPresetId)!
    : null;

  const resolved = useMemo(() => ({
    fontFamily: customOverrides.fontFamily ?? fontPreset.fontFamily,
    fontSize: customOverrides.fontSize ?? fontSize,
    fontWeight: customOverrides.fontWeight ?? (bold ? 700 : 400),
    lineHeight: customOverrides.lineHeight ?? lineHeightPreset.value,
    foreground: customOverrides.foreground ?? colorPreset?.foreground ?? "#111111",
    background: customOverrides.background ?? colorPreset?.background ?? "#FFFFFF",
  }), [
    bold,
    colorPreset?.background,
    colorPreset?.foreground,
    customOverrides.background,
    customOverrides.fontFamily,
    customOverrides.fontSize,
    customOverrides.fontWeight,
    customOverrides.foreground,
    customOverrides.lineHeight,
    fontPreset.fontFamily,
    fontSize,
    lineHeightPreset.value,
  ]);

  const previewState: PreviewState = useMemo(() => ({
    fontFamily: resolved.fontFamily,
    fontDisplayName: fontDisplayNames[fontPresetId].displayName,
    fontSize: resolved.fontSize,
    bold: resolved.fontWeight >= 700,
    lineHeight: resolved.lineHeight,
    fg: resolved.foreground,
    bg: resolved.background,
    nickname,
  }), [
    fontPresetId,
    nickname,
    resolved.background,
    resolved.fontFamily,
    resolved.fontSize,
    resolved.fontWeight,
    resolved.foreground,
    resolved.lineHeight,
  ]);

  useEffect(() => {
    onStateChange(previewState);
  }, [onStateChange, previewState]);

  // 基本設定変更時: カスタム上書きをリセット
  const handleFontPresetChange = (id: string) => {
    setFontPresetId(id as FontPresetId);
    setCustomOverrides((prev) => ({ ...prev, fontFamily: undefined }));
  };

  const handleFontSizeChange = (v: number) => {
    setFontSize(v);
    setCustomOverrides((prev) => ({ ...prev, fontSize: undefined }));
  };

  const handleBoldChange = (v: boolean) => {
    setBold(v);
    setCustomOverrides((prev) => ({ ...prev, fontWeight: undefined }));
  };

  const handleLineHeightChange = (id: string) => {
    setLineHeightPresetId(id as LineHeightPresetId);
    setCustomOverrides((prev) => ({ ...prev, lineHeight: undefined }));
  };

  const handleColorPresetChange = (id: string) => {
    setColorPresetId(id as ColorPresetId);
    setCustomOverrides((prev) => ({
      ...prev,
      foreground: undefined,
      background: undefined,
    }));
  };

  const handleNicknameChange = (v: string) => {
    setNickname(v);
  };

  // 詳細設定変更
  const handleAdvancedChange = (field: keyof AdvancedValues, value: string | number) => {
    setCustomOverrides((prev) => ({ ...prev, [field]: value }));
    // 色を直接変更した場合はプリセットを Custom に
    if (field === "foreground" || field === "background") {
      setColorPresetId(null);
    }
  };

  const handleSubmit = () => {
    const formState: CreateFormState = {
      fontPresetId,
      fontSize,
      bold,
      lineHeightPresetId,
      colorPresetId,
      nickname,
      custom: Object.keys(customOverrides).length > 0
        ? {
            fontFamily: customOverrides.fontFamily,
            fontSize: customOverrides.fontSize,
            fontWeight: customOverrides.fontWeight,
            lineHeight: customOverrides.lineHeight,
            foreground: customOverrides.foreground,
            background: customOverrides.background,
          }
        : undefined,
    };
    onSubmit(toCreatePayload(formState));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* フォント */}
      <section>
        <RadioGroup
          aria-label="フォント"
          value={fontPresetId}
          onChange={handleFontPresetChange}
          className="flex flex-col gap-2"
        >
          <Label>フォント</Label>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-2">
            {fontPresets.map((p) => {
              const display = fontDisplayNames[p.id];
              return (
                <FontChip
                  key={p.id}
                  value={p.id}
                  label={display.label}
                  sub={display.sub}
                  fontFamily={p.fontFamily}
                />
              );
            })}
          </div>
        </RadioGroup>
      </section>

      {/* 文字サイズ */}
      <section>
        <Slider
          label="文字サイズ"
          value={resolved.fontSize}
          onChange={(v) => handleFontSizeChange(v as number)}
          minValue={12}
          maxValue={36}
          step={1}
          className="w-full max-w-full"
        />
      </section>

      {/* 太字 */}
      <section>
        <Switch
          isSelected={bold}
          onChange={handleBoldChange}
        >
          太字
        </Switch>
      </section>

      {/* 行間 */}
      <section>
        <RadioGroup
          aria-label="行間"
          value={lineHeightPresetId}
          onChange={handleLineHeightChange}
          orientation="horizontal"
          className="flex flex-col gap-2"
        >
          <Label>行間</Label>
          <div className="flex gap-2">
            {lineHeightPresets.map((p) => (
              <LineHeightChip
                key={p.id}
                value={p.id}
                label={lineHeightDisplayNames[p.id]}
                lineHeightValue={p.value}
              />
            ))}
          </div>
        </RadioGroup>
      </section>

      {/* 配色 */}
      <section>
        <RadioGroup
          aria-label="配色"
          value={colorPresetId ?? ""}
          onChange={handleColorPresetChange}
          className="flex flex-col gap-2"
        >
          <Label>配色</Label>
          {/* Light */}
          <div className="mb-2">
            <div className="mb-1.5 text-xs font-medium text-muted">Light</div>
            <div className="flex flex-wrap gap-2">
              {colorPresets
                .filter((p) => p.mode === "light")
                .map((p) => (
                  <ColorChip
                    key={p.id}
                    value={p.id}
                    name={p.name}
                    fg={p.foreground}
                    bg={p.background}
                  />
                ))}
            </div>
          </div>
          {/* Dark */}
          <div className="mb-3">
            <div className="mb-1.5 text-xs font-medium text-muted">Dark</div>
            <div className="flex flex-wrap gap-2">
              {colorPresets
                .filter((p) => p.mode === "dark")
                .map((p) => (
                  <ColorChip
                    key={p.id}
                    value={p.id}
                    name={p.name}
                    fg={p.foreground}
                    bg={p.background}
                  />
                ))}
            </div>
          </div>
          {/* 選択中の色情報 */}
          <SelectedColorInfo
            name={colorPreset?.name ?? "Custom"}
            fg={resolved.foreground}
            bg={resolved.background}
          />
        </RadioGroup>
      </section>

      {/* ニックネーム */}
      <section>
        <TextField
          label="ニックネーム"
          description="カードに表示する名前です。空欄でも作成できます。"
          placeholder="例: たろう"
          value={nickname}
          onChange={handleNicknameChange}
        />
      </section>

      {/* 詳細設定 */}
      <section>
        <AdvancedSettings
          values={{
            fontFamily: resolved.fontFamily,
            fontSize: resolved.fontSize,
            fontWeight: resolved.fontWeight,
            lineHeight: resolved.lineHeight,
            foreground: resolved.foreground,
            background: resolved.background,
          }}
          onChange={handleAdvancedChange}
        />
      </section>

      {/* 送信ボタン */}
      <Button
        variant="primary"
        onPress={handleSubmit}
        isPending={isPending}
        className="w-full py-3 text-[15px]"
      >
        カードを作成する
      </Button>
    </div>
  );
}

/** 選択中プリセットの情報パネル */
function SelectedColorInfo({
  name,
  fg,
  bg,
}: {
  name: string;
  fg: string;
  bg: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-main bg-surface p-2.5 text-xs">
      <div
        className="flex h-8 w-8 items-center justify-center rounded-md border border-main"
        style={{ background: bg }}
      >
        <span style={{ color: fg }} className="text-[13px] font-bold">
          A
        </span>
      </div>
      <div>
        <div className="font-semibold text-body">{name}</div>
        <div className="font-mono text-[10px] text-muted">
          fg {fg} / bg {bg}
        </div>
      </div>
    </div>
  );
}
