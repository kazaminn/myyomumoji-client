# MyYomuMoji Client 実装計画

## 概要

DemoPageByClaude.tsx（インラインスタイルのプロトタイプ）を、Tailwind CSS + React Aria コンポーネントで再現する。
CLAUDE.md の T01〜T14 に沿って実装し、各タスクを独立したコミットで積む。

---

## Phase 1: 基盤レイヤー（並行作業可能）

### Step 1-1: `src/domain/mapping.ts` (T01)

**目的**: フォーム状態 → API ペイロード変換の純関数

**ファイル**: `src/domain/mapping.ts`

```ts
// フォーム状態の型
export interface CreateFormState {
  fontPresetId: FontPresetId;
  fontSize: number;
  bold: boolean;
  lineHeightPresetId: LineHeightPresetId;
  colorPresetId: ColorPresetId | null; // null = Custom
  nickname: string;
  // 詳細設定で直接指定された値（Custom時に使用）
  custom?: {
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: number;
    lineHeight?: number;
    foreground?: string;
    background?: string;
  };
}

export function toCreatePayload(state: CreateFormState): CreateProfileInput
```

**変換ロジック**:
- `fontPresetId` → `getFontPresetById(id).fontFamily`
- `bold` → `fontWeight: 400 | 700`
- `lineHeightPresetId` → `getLineHeightPresetById(id).value`
- `colorPresetId` → `getColorPresetById(id).foreground/background`
- `colorPresetId === null` の場合 → `custom.foreground/background` を使用
- 詳細設定で上書きされた値がある場合はそちらを優先

**注意点**:
- API の nickname は必須（min=1）だが、UI では任意。空の場合は "名無し" などのデフォルト値を入れるか、スキーマとの整合性を確認する必要あり
  → 実際の API リクエスト例を見ると `nickname: "たろう"` が必須。空欄時のフォールバックを決める必要あり
- `createProfileSchema` の nickname は `min(1)` なので、空の場合はデフォルト値 `"名無し"` を使う

**コミット**: `✨ feat(domain): add toCreatePayload mapping function`

---

### Step 1-2: `src/api/http.ts` + `src/api/profiles.ts` (T02)

**ファイル**: `src/api/http.ts`

```ts
// 統一エラー型
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public details?: Array<{ field: string; message: string }>
  ) { ... }
}

// fetch ラッパー
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T>
```

**ロジック**:
- `VITE_API_BASE` 環境変数からベースURL取得
- レスポンスの `success: false` の場合 → `ApiError` を throw
- 4xx/5xx → `ApiError(status, error.code, error.details)` を throw

**ファイル**: `src/api/profiles.ts`

```ts
export async function createProfile(payload: CreateProfileInput): Promise<ProfileResponse>
export async function getProfile(id: string): Promise<ProfileResponse>
```

**注意**: API レスポンス形式は `{ success: true, data: {...} }` でラップされている。
実際のレスポンスの `data` のフィールド名は:
- `id` (not `profileId`)
- `nickname`
- `preferences`
- `createdAt`, `updatedAt`

→ `ProfileResponse` 型とAPIレスポンスの間にズレがある可能性。
  型定義側の `profileId` vs APIの `id`、`metadata.publicUrl` の有無を確認して変換するか、型を修正する。
  → API実レスポンスに合わせてマッピングするアダプタを `profiles.ts` 内で対応。

**コミット**: `✨ feat(api): add http client and profiles API`

---

### Step 1-3: `src/hooks/useDarkMode.ts` (T03)

**ファイル**: `src/hooks/useDarkMode.ts`

```ts
type ThemeMode = "system" | "light" | "dark";

export function useDarkMode(): {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
}
```

**ロジック**:
1. 初期値: `localStorage.getItem("theme")` → なければ `"system"`
2. `setMode`:
   - localStorage に保存
   - `light` / `dark` → `document.documentElement.setAttribute("data-theme", mode)`
   - `system` → `document.documentElement.removeAttribute("data-theme")`
3. `system` 時: `window.matchMedia("(prefers-color-scheme: dark)")` を監視
   - 変更時に `data-theme` を付与/削除
   - **ただし** globals.css の `@custom-variant dark` は `[data-theme=dark]` を見ている
   - system モード時は OS に追従する必要があるため、system の場合も `data-theme="dark"` or `data-theme="light"` を解決して付与する設計が適切
   - → `data-theme` を常に付与する方式にする（system の場合はメディアクエリの結果を反映）

**コミット**: `✨ feat(hooks): add useDarkMode hook with system/light/dark support`

---

### Step 1-4: `src/components/ui/MeishiCard.tsx` (T05)

**目的**: DemoPageByClaude の `MeishiCard` を独立コンポーネント化（Tailwind + inline style ハイブリッド）

**Props**:
```ts
interface MeishiCardProps {
  fontFamily: string;
  fontDisplayName: string;
  fontSize: number;
  bold: boolean;
  lineHeight: number;
  fg: string;
  bg: string;
  accent?: string;
  nickname?: string;
  compact?: boolean;
}
```

**レイアウト（DemoPageByClaude から移植）**:
- 外枠: `w-[340px] h-[214px]`（compact: `280x172`）、`rounded-[14px]`、inline style で `background`, `color`, `fontFamily`, `fontWeight`, `lineHeight`
- 装飾: 右上の半透明円（absolute、accent 色、opacity 0.07）
- Header: `MyYomuMoji Card` テキスト（opacity 0.35, 9px）
- Body: 固定メッセージ（flex-1）、fontSize はスケール（compact: `max(fontSize*0.6, 11)`, 通常: `max(fontSize*0.78, 13)`）
- Footer 左: fontDisplayName + 設定サマリー（`文字 Xpx / 太字 / 行間 広め`）
- Footer 右: nickname（あれば、ellipsis）

**重要**: 生成テーマ（fg/bg/fontFamily 等）は **inline style** で適用。Tailwind のユーティリティはレイアウト・構造にのみ使用。

**コミット**: `✨ feat(ui): add MeishiCard display component`

---

### Step 1-5: `src/components/ui/FontChip.tsx` + `ColorChip.tsx` + `LineHeightChip.tsx` (T07)

**方針**: React Aria の `Radio` の render props を使い、`isSelected` / `isFocusVisible` 等でスタイルを切り替える。
デモページのスタイルを Tailwind クラスに変換する。

**FontChip.tsx**:
- `Radio` の children に render props を使用
- 「あ」サンプル（fontFamily inline style）+ ラベル + サブラベル
- グリッド配置は親側（RadioGroup を包む div に `grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))]`）
- 選択時: `border-2 border-primary bg-primary/5` 的なスタイル
- フォーカス: `focusRing` は Radio 側で自動

**ColorChip.tsx**:
- 48x48、`rounded-[10px]`
- 背景色は inline style（bg → preset.bg）、fg 色で "Aa" テキスト
- 選択時: `scale-[1.08]` + チェックバッジ（absolute 右上）
- aria-label: `${name}: 文字色 ${fg}、背景色 ${bg}`

**LineHeightChip.tsx**:
- SVG アイコン（3本線、gap が異なる）+ ラベル
- flex: 1 で3等分
- 選択時: accent border + accent アイコン色

**コミット**: `✨ feat(ui): add FontChip, ColorChip, LineHeightChip components`

---

## Phase 2: レイアウト・ラッパー

### Step 2-1: `src/components/layout/AppLayout.tsx` (T04)

**ファイル**: `src/components/layout/AppLayout.tsx`

**構造**:
```
<div className="min-h-screen bg-base text-body">
  <header>  // border-b, flex justify-between
    <span>MyYomuMoji</span>  // ロゴ
    <ThemeSwitch />          // 3択 RadioGroup (light/system/dark)
  </header>
  <main>
    <Outlet />
  </main>
</div>
```

**ThemeSwitch**:
- React Aria の RadioGroup + Radio を使用
- 3つのアイコン（Sun / Monitor / Moon）← lucide-react の `Sun`, `Monitor`, `Moon`
- DemoPage の ThemeSwitch のスタイルを Tailwind 化
- `useDarkMode()` を使用

**main.tsx の変更**:
```tsx
<Routes>
  <Route element={<AppLayout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/create" element={<CreatePage />} />
    <Route path="/p/:id" element={<ProfilePage />} />
  </Route>
  <Route path="/demo" element={<DemoPageByClaude />} />
  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>
```

**コミット**: `✨ feat(layout): add AppLayout with ThemeSwitch`

---

### Step 2-2: `src/components/ui/CardPreview.tsx` (T06)

**構造**:
```
<div className="rounded-2xl border border-main p-7 md:p-10"
     style={{ background: `linear-gradient(135deg, ...)` }}>
  <div className="flex items-center justify-center min-h-[280px] md:min-h-[340px]">
    <MeishiCard {...props} compact={isMobile} />
  </div>
</div>
```

**コミット**: `✨ feat(ui): add CardPreview wrapper component`

---

## Phase 3: フォーム

### Step 3-1: `src/components/form/AdvancedSettings.tsx` (T09)

**構造**:
```
<Disclosure>
  <DisclosureHeader>詳細設定</DisclosureHeader>
  <DisclosurePanel>
    <div className="grid grid-cols-2 gap-3">
      <TextField label="fontFamily" value={fontFamily} isReadOnly />
      <NumberField label="fontSize" value={fontSize} minValue={8} maxValue={128} onChange={...} />
      <NumberField label="fontWeight" value={fontWeight} minValue={100} maxValue={900} step={100} onChange={...} />
      <NumberField label="lineHeight" value={lineHeight} minValue={1.0} maxValue={3.0} step={0.1} onChange={...} />
      <ColorField label="foreground" value={fg} onChange={...} />
      <ColorField label="background" value={bg} onChange={...} />
    </div>
  </DisclosurePanel>
</Disclosure>
```

**同期ルール（コールバック props で実装）**:
- 親の CreateForm が状態を管理
- 詳細設定の変更 → `onAdvancedChange(field, value)` → 親で `colorPresetId = null`（Custom）等に切替

**コミット**: `✨ feat(form): add AdvancedSettings disclosure component`

---

### Step 3-2: `src/components/form/CreateForm.tsx` (T08)

**状態管理** (`useState` で十分、Redux 不要):
```ts
const [fontPresetId, setFontPresetId] = useState<FontPresetId>("gothic-os");
const [fontSize, setFontSize] = useState(18);
const [bold, setBold] = useState(false);
const [lineHeightPresetId, setLineHeightPresetId] = useState<LineHeightPresetId>("normal");
const [colorPresetId, setColorPresetId] = useState<ColorPresetId | null>("pure");
const [nickname, setNickname] = useState("");

// 詳細設定で直接変更された値
const [customFontFamily, setCustomFontFamily] = useState<string | null>(null);
const [customFontWeight, setCustomFontWeight] = useState<number | null>(null);
// ... etc
```

**フォームセクション構成**:
1. **フォント** — `<RadioGroup>` + `<FontChip>` x5（grid 配置）
2. **文字サイズ** — `<Slider minValue={12} maxValue={36} step={1}>` + 現在値表示
3. **太字** — `<Switch>` + ON/OFF テキスト
4. **行間** — `<RadioGroup orientation="horizontal">` + `<LineHeightChip>` x3
5. **配色** — `<RadioGroup>` + Light/Dark グループ分け + `<ColorChip>` x10 + SelectedColorInfo パネル
6. **ニックネーム** — `<TextField>` + description
7. **詳細設定** — `<AdvancedSettings />`（Disclosure）
8. **送信ボタン** — `<Button variant="primary">カードを作成する</Button>`

**送信フロー**:
1. `toCreatePayload(formState)` で API ペイロードに変換
2. `createProfile(payload)` を呼び出し
3. 成功 → `navigate(\`/p/${response.id}\`)` （react-router）
4. 失敗 → Toast でエラー通知 + ボタンの isPending 解除

**Props（プレビューとの連携用）**:
```ts
interface CreateFormProps {
  onStateChange: (state: PreviewState) => void;
  // PreviewState = { fontFamily, fontSize, bold, lineHeight, fg, bg, accent?, nickname }
}
```

**コミット**: `✨ feat(form): add CreateForm with all setting sections`

---

## Phase 4: ページ

### Step 4-1: `src/pages/CreatePage.tsx` (T10)

**レスポンシブレイアウト**:

```
// モバイル (<768px): Tabs で切替
<Tabs>
  <TabList>
    <Tab id="settings">設定</Tab>
    <Tab id="preview">プレビュー</Tab>
  </TabList>
  <TabPanels>
    <TabPanel id="settings"><CreateForm /></TabPanel>
    <TabPanel id="preview"><CardPreview /></TabPanel>
  </TabPanels>
</Tabs>

// デスクトップ (>=768px): 2カラム
<div className="flex gap-7">
  <div className="flex-1 min-w-[300px]">
    <h1>あなたの読みやすさカードをつくる</h1>
    <p>...</p>
    <CreateForm />
  </div>
  <div className="flex-1 min-w-[300px] sticky top-5">
    <CardPreview />
  </div>
</div>
```

**切替判定**: Tailwind の `md:hidden` / `hidden md:flex` で CSS ベースで切替（JS 判定不要）

**コミット**: `✨ feat(pages): implement CreatePage with responsive layout`

---

### Step 4-2: `src/pages/ProfilePage.tsx` (T11)

**構造**:
```
<div className="max-w-[560px] mx-auto px-4 py-7">
  {loading && <LoadingSkeleton />}
  {error && <ErrorState />}       // 404: メッセージ + 新規作成リンク
  {profile && (
    <>
      <CardPreview ... />
      <IdUrlSection profileId={...} publicUrl={...} />
      <ActionGroup />
    </>
  )}
</div>
```

**データ取得**: `useEffect` + `getProfile(id)` で取得。

**IdUrlSection**:
- ID表示 + コピーボタン
- URL表示（code 要素）+ コピーボタン（primary）
- コピー → `navigator.clipboard.writeText()` → Toast（`queue.add()`）

**ActionGroup**:
- 画像で保存: `html2canvas` → PNG ダウンロード（`pnpm add html2canvas` が必要）
- SNSでシェア: `navigator.share()` → 非対応時は URL コピーにフォールバック
- 新しいカードを作成する: `navigate("/create")`

**404 ハンドリング**:
- `ApiError` の `status === 404` を判定
- エラーメッセージ + `<Link to="/create">新しいカードを作成する</Link>`

**コミット**: `✨ feat(pages): implement ProfilePage with sharing features`

---

### Step 4-3: `src/pages/HomePage.tsx` (T12)

**構造**（シンプルに）:
```
<div className="max-w-lg mx-auto px-4 py-16 text-center">
  <h1>MyYomuMoji</h1>
  <p>あなたの「読みやすさ」をカードにして、大切な人に伝えましょう。</p>
  <Button onPress={() => navigate("/create")}>
    新しいカードを作成する
  </Button>
</div>
```

**コミット**: `✨ feat(pages): implement HomePage with CTA`

---

## Phase 5: 統合

### Step 5-1: Toast 統合 (T13)

- `MyToastRegion` を `AppLayout.tsx` に配置
- 各ページで `queue.add({ title: "..." })` を呼び出し
- パターン:
  - コピー成功: `queue.add({ title: "コピーしました" }, { timeout: 3000 })`
  - 作成成功: `queue.add({ title: "カードを作成しました" })`
  - APIエラー: `queue.add({ title: "エラーが発生しました", description: error.message })`

**コミット**: `✨ feat(toast): integrate toast notifications across pages`

---

### Step 5-2: 環境変数 + 仕上げ

- `.env` に `VITE_API_BASE=https://api-bt5zbwzelq-uc.a.run.app` を設定
- `html2canvas` の依存追加（ProfilePage 用）
- 全体動作確認

**コミット**: `🧹 chore: add environment variables and html2canvas dependency`

---

## Phase 6: テスト (T14)

### Step 6-1: Unit テスト
- `src/domain/__tests__/mapping.test.ts` — `toCreatePayload` の変換テスト
  - 各フォントプリセット → fontFamily
  - bold → fontWeight 400/700
  - 各 lineHeightPreset → 数値
  - 各 colorPreset → fg/bg
  - Custom（null）の場合のフォールバック
  - Zod スキーマを通ること

### Step 6-2: Integration テスト（MSW 使用）
- `src/pages/__tests__/CreatePage.test.tsx`
  - 初期表示: H1、基本設定、プレビュー、作成ボタンが存在
  - 作成成功フロー: フォーム入力 → POST → /p/:id に遷移
  - API エラー: Toast 表示
- `src/pages/__tests__/ProfilePage.test.tsx`
  - 正常: GET → ID/URL/プレビュー表示
  - 404: エラーメッセージ + 新規作成リンク
  - コピー: clipboard + Toast

### Step 6-3: テーマ切替テスト
- `src/hooks/__tests__/useDarkMode.test.ts`
  - localStorage 永続化
  - data-theme 属性の付与/削除
  - system モードの OS 追従

### Step 6-4: アクセシビリティテスト
- axe-core で重大違反ゼロ確認
- キーボード Tab 完走確認

**コミット**: `🧪 test: add unit, integration, and a11y tests`

---

## 依存関係グラフ（実装順序）

```
Phase 1 （全て並行可能）
├── Step 1-1: mapping.ts
├── Step 1-2: api/http.ts + profiles.ts
├── Step 1-3: useDarkMode.ts
├── Step 1-4: MeishiCard.tsx
└── Step 1-5: FontChip + ColorChip + LineHeightChip

Phase 2 （Phase 1 完了後）
├── Step 2-1: AppLayout.tsx  ← 依存: useDarkMode
└── Step 2-2: CardPreview.tsx ← 依存: MeishiCard

Phase 3 （Phase 1+2 完了後）
├── Step 3-1: AdvancedSettings.tsx
└── Step 3-2: CreateForm.tsx ← 依存: mapping, Chips, AdvancedSettings

Phase 4 （Phase 2+3 完了後）
├── Step 4-1: CreatePage.tsx ← 依存: CreateForm, CardPreview, AppLayout
├── Step 4-2: ProfilePage.tsx ← 依存: API, MeishiCard, AppLayout
└── Step 4-3: HomePage.tsx ← 依存: AppLayout

Phase 5 （Phase 4 完了後）
├── Step 5-1: Toast 統合
└── Step 5-2: 環境変数 + 仕上げ

Phase 6 （全完了後）
└── テスト
```

---

## 技術的な判断ポイント

### 1. globals.css の dark テーマと useDarkMode の整合性
現在 `@custom-variant dark` は `[data-theme=dark]` を参照している。
→ system モードでも OS の結果に基づいて `data-theme="light"` or `data-theme="dark"` を**常に付与**する方式が最もシンプル。
`data-theme` 属性を削除する方式（design.md の記述）だと、globals.css の dark variant が効かない。

### 2. ColorPreset に accent がない
`colorPresets.ts` には `accent` プロパティがないが、DemoPage では accent を使用。
→ MeishiCard の装飾円は `accent || fg` でフォールバックしているので、accent なしでも動く。
→ 必要なら colorPresets に accent を追加する PR を別途出すが、初期実装では fg をフォールバックとして使う。

### 3. ProfileResponse 型と API レスポンスの差異
型定義の `profileId` vs API の `id`、`metadata.publicUrl` の有無。
→ `profiles.ts` 内でレスポンスを型に変換するアダプタを書く。

### 4. nickname の必須/任意
`createProfileSchema` は `min(1)` だが、UI では任意。
→ 空の場合は nickname を送らない or デフォルト値を入れる。APIが実際にどう動くか確認が必要。
→ 安全策: 空の場合は "名無しさん" をデフォルトとし、ユーザーに確認する。

### 5. html2canvas の導入
ProfilePage の「画像で保存」機能に必要。`pnpm add html2canvas` で追加。
→ 初期実装では html2canvas を使い、将来的に html-to-image 等への切替も可能。

---

## ファイル作成一覧

新規作成:
- `src/domain/mapping.ts`
- `src/api/http.ts`
- `src/api/profiles.ts`
- `src/hooks/useDarkMode.ts`
- `src/components/layout/AppLayout.tsx`
- `src/components/ui/MeishiCard.tsx`
- `src/components/ui/CardPreview.tsx`
- `src/components/ui/FontChip.tsx`
- `src/components/ui/ColorChip.tsx`
- `src/components/ui/LineHeightChip.tsx`
- `src/components/ui/SelectedColorInfo.tsx`
- `src/components/form/CreateForm.tsx`
- `src/components/form/AdvancedSettings.tsx`
- `.env`

既存ファイルの変更:
- `src/main.tsx` — AppLayout でルートをラップ
- `src/pages/HomePage.tsx` — 実装
- `src/pages/CreatePage.tsx` — 実装
- `src/pages/ProfilePage.tsx` — 実装
