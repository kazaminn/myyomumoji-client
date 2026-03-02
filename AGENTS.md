# HANDOFF.md -- MyYomuMoji Client 実装引き継ぎ

## 現在の状況

- 日時: 2026/3/2(日)
- 締切: 3/16
- 環境構築完了（Vite / Tailwind v4 / React Router / Vitest / Husky）
- React Aria Starter Kit のコンポーネント色置換済み（kazaminn-ui デザイントークン適用）
- ESLint の暗黙 any 型修正済み（eslint/typecheck は現在 disabled）
- API（サーバー側）は完成済み:
  - APIの叩き方は `docs\how-to-use-api.md` を参照すること
- ルーティング設定済み: `/`, `/create`, `/p/:id`, `/demo`

## リポジトリ構成の把握

### 完成しているもの

- `src/components/aria/` -- Starter Kit ベースの React Aria ラッパー群（デザイントークン置換済み）
  - Button, Switch, Slider, TextField, RadioGroup, Tabs, Disclosure, NumberField
  - ColorField, ColorPicker, ColorArea, ColorSlider, ColorSwatch, ColorSwatchPicker
  - ComboBox, SearchField, Popover, Dialog, ListBox, Form, Separator, Toast
- `src/lib/tv.ts` -- tailwind-variants + twMerge のユーティリティ
- `src/lib/variants.ts` -- focusRing, fieldBorderStyles 等の共有バリアント
- `src/domain/presets/colorPresets.ts` -- 色プリセット10個（型定義 + データ）
- `src/domain/presets/typographyPresets.ts` -- フォント5個 + 行間3個（型定義 + データ）
- `src/domain/presets/fonts.css` -- Google Fonts インポート（BIZ UDPGothic, BIZ UDPMincho, M PLUS Rounded 1c）
- `src/schemas/profile.ts` -- Zod バリデーション（createProfileSchema, profileIdSchema）
- `src/schemas/common.ts` -- hexColorSchema
- `src/types/profile.ts` -- ProfileResponse, CreateProfileInput 等の型定義
- `src/globals.css` -- @theme によるデザイントークン（light/dark 両対応）
- `src/pages/DemoPageByClaude.tsx` -- インラインスタイルによるデザインモック（`/demo` でアクセス可能、実装の視覚的リファレンス）

### 空のプレースホルダー

- `src/pages/HomePage.tsx` -- `<h1>Hello World</h1>` のみ
- `src/pages/CreatePage.tsx` -- 同上
- `src/pages/ProfilePage.tsx` -- 同上

### 未作成

- `src/api/` -- API クライアント（http.ts, profiles.ts）
- `src/components/layout/` -- AppLayout
- `src/components/form/` -- CreateForm, AdvancedSettings, PreviewPane
- `src/components/ui/` -- MeishiCard, CardPreview, FontChip, ColorChip, LineHeightChip 等
- `src/domain/mapping.ts` -- プリセット → API ペイロード変換
- `src/hooks/useDarkMode.ts` -- テーマ管理フック

## デザインリファレンス

- `docs/design.md` -- デザイン仕様書（コンポーネントアナトミーツリー含む）
- `docs/architecture.md` -- アーキテクチャ仕様
- `docs/test.md` -- テスト仕様
- `src/pages/DemoPageByClaude.tsx` -- 動くビジュアルモック（`/demo`）。インラインスタイルで書かれたプロトタイプ。ここの見た目を Tailwind + React Aria で再現するのがゴール

## 注意事項

- UIテーマ（CSS変数 via `globals.css`）と生成テーマ（カードプレビューの inline style）は混ぜない
- `:focus-visible` を消さない
- タップ領域は最低44px
- 色だけで情報を伝えない（Hex値を併記）
- React Aria の RenderProps パターンに注意。Starter Kit のコンポーネントは `tv()` + `composeProps()` で className を合成している（`src/lib/tv.ts` 参照）
- コミットは CONTRIBUTING.md に従う（絵文字 + type(scope): subject）

---

## 実装タスク一覧

凡例: 各タスクは独立してコミット可能な単位。依存関係は矢印で示す。

### T01: domain/mapping.ts -- プリセット → API ペイロード変換

純関数 `toCreatePayload(formState) => CreateProfileInput` を実装。

- fontPresetId → fontFamily 文字列
- lineHeightPresetId → 数値
- bold → fontWeight (400/700)
- colorPresetId → foreground/background

依存: `domain/presets/*`, `types/profile.ts`, `schemas/profile.ts`
テスト: 各プリセットの変換が正しいこと、Zod スキーマを通ること

### T02: api/http.ts + api/profiles.ts -- API クライアント

- `http.ts`: fetch ラッパー。JSON パース、4xx/5xx を統一エラー型で throw
- `profiles.ts`:
  - `createProfile(payload: CreateProfileInput): Promise<ProfileResponse>`
  - `getProfile(id: string): Promise<ProfileResponse>`

依存: `types/profile.ts`
環境変数: `VITE_API_BASE`

### T03: hooks/useDarkMode.ts -- テーマ管理

- 3状態: system / light / dark
- localStorage 永続化
- system 時は `prefers-color-scheme` に追従
- `document.documentElement` に `data-theme` 属性を付与/削除

依存: なし

### T04: components/layout/AppLayout.tsx -- 共通レイアウト

- Header: ロゴ（`<span>`）+ ThemeSwitch
- ThemeSwitch: RadioGroup 3択（light/system/dark、アイコン付き）
- `useDarkMode` を使用
- `<Outlet />` で子ページを描画
- main.tsx のルーティングを `<AppLayout>` でラップ

依存: T03, `components/aria/RadioGroup`

### T05: components/ui/MeishiCard.tsx -- 名刺カード（純表示）

DemoPageByClaude の MeishiCard を Tailwind 化。props のみ、インタラクションなし。

Props: fontFamily, fontDisplayName, fontSize, bold, lineHeight, fg, bg, accent, nickname, compact?

レイアウト:

- Header: "MyYomuMoji Card"（控えめロゴ）
- Body: 「わたしはこの文字の設定が読みやすいです。書類やメッセージをこの設定にしてもらえると助かります。」
- Footer 左: フォント名 + 「文字 20px / 太字 / 行間 広め」
- Footer 右: ニックネーム（空なら非表示）

**重要**: 生成テーマはインラインスタイルで適用（CSS変数を使わない）

依存: なし

### T06: components/ui/CardPreview.tsx -- カードプレビューラッパー

MeishiCard を背景グラデーション付きのコンテナで包む。

依存: T05

### T07: components/ui/FontChip.tsx + ColorChip.tsx + LineHeightChip.tsx -- カスタムチップ

RadioGroup の Radio をカスタム描画するコンポーネント群。

- FontChip: 「あ」サンプル + ラベル + サブラベル。グリッド配置（`repeat(auto-fill, minmax(80px, 1fr))`）
- ColorChip: 48x48、背景色に fg 色で "Aa"、選択時チェックバッジ
- LineHeightChip: SVG アイコン + ラベル、3択 flex

各チップは `react-aria-components` の `Radio` の render props でスタイルを切り替える。

依存: `components/aria/RadioGroup`

### T08: components/form/CreateForm.tsx -- 作成フォーム

フォーム全体の状態管理 + 各セクションの配置。

状態:

```
fontPresetId: FontPresetId
fontSize: number (12-36)
bold: boolean
lineHeightPresetId: LineHeightPresetId
colorPresetId: ColorPresetId | null (null = Custom)
nickname: string
```

セクション構成（docs/design.md のアナトミーに準拠）:

1. フォント -- RadioGroup + FontChip x5
2. 文字サイズ -- Slider (12-36, step 1)
3. 太字 -- Switch
4. 行間 -- RadioGroup + LineHeightChip x3
5. 配色 -- RadioGroup + ColorChip x10 (Light/Dark グループ分け) + SelectedColorInfo
6. ニックネーム -- TextField (任意)
7. 詳細設定 -- Disclosure (T09)
8. 送信 -- Button [カードを作成する]

送信時: `toCreatePayload()` で変換 → `createProfile()` → 成功で `/p/:id` に遷移

依存: T01, T02, T07, T09, `components/aria/*`

### T09: components/form/AdvancedSettings.tsx -- 詳細設定

Disclosure 内に配置。初期は閉じた状態。

フィールド:

- fontFamily: 初期版は readonly TextField（後日 Select/ComboBox に差し替え）
- fontSize: NumberField (min=8, max=128)
- fontWeight: NumberField (step=100, min=100, max=900)
- lineHeight: NumberField (step=0.1, min=1.0, max=3.0)
- foreground: ColorField（Hex 直入力）。余裕があれば ColorPicker
- background: ColorField（同上）

同期ルール:

- 基本設定変更 → 詳細設定に反映
- 詳細設定変更 → 基本設定のプリセット表示を "Custom" に

依存: `components/aria/Disclosure`, `components/aria/NumberField`, `components/aria/ColorField`

### T10: pages/CreatePage.tsx -- 作成ページ

レスポンシブレイアウト:

- モバイル (<768px): Tabs で「設定」「プレビュー」切替
- デスクトップ (>=768px): 2カラム（左 CreateForm / 右 CardPreview sticky）

依存: T04, T06, T08

### T11: pages/ProfilePage.tsx -- 共有ページ (/p/:id)

- API GET でプロフィール取得 → MeishiCard 表示
- ID/URL セクション + コピーボタン (navigator.clipboard + Toast)
- アクションボタン:
  - 画像で保存 (html2canvas → PNG ダウンロード、要 `pnpm add html2canvas`)
  - SNSでシェア (Web Share API、非対応時は URL コピーにフォールバック)
  - 新しいカードを作成する (→ /create)
- 404 時: エラーメッセージ + 新規作成リンク

依存: T02, T04, T05, `components/aria/Button`, `components/aria/Toast`

### T12: pages/HomePage.tsx -- トップページ

- プロダクト説明（短く）
- 「新規作成」ボタン → /create
- テーマ切替は AppLayout 側で処理済み

依存: T04

### T13: Toast 統合

- `components/aria/Toast.tsx` の `queue` を各ページから呼び出し
- `MyToastRegion` を AppLayout に配置
- パターン: コピー成功 / 作成成功 / APIエラー

依存: T04, `components/aria/Toast`

### T14: テスト

docs/test.md に準拠。優先順:

1. Unit: mapping.ts（プリセット変換）
2. Integration: /create 成功フロー（MSW でAPIモック）
3. Integration: /p/:id 表示
4. コピー + Toast
5. テーマ切替
6. axe（重大違反ゼロ）

依存: 全タスク完了後

---

## 推奨実装順序

```
T01 (mapping)  ─┐
T02 (API)      ─┤
T03 (darkMode) ─┤
T05 (MeishiCard)┤
                ├→ T04 (AppLayout) → T06 (CardPreview)
T07 (Chips)    ─┤                    T09 (AdvancedSettings)
                ├→ T08 (CreateForm) → T10 (CreatePage)
                ├→ T11 (ProfilePage)
                ├→ T12 (HomePage)
                ├→ T13 (Toast統合)
                └→ T14 (テスト)
```

T01, T02, T03, T05, T07 は並行作業可能。
