# MyYomuMoji Client Design Specification

Version: Sprint-4
Audience: 実装担当
Status: Implementation-Ready

---

## 0. この文書の目的

この文書は、MyYomuMoji Client（Webフロントエンド）のUI/UX・ビジュアル仕様を定義する。
実装担当者は、この文書だけを読んで以下を実装できることを目標とする。

- `/create`（作成フォーム＋プレビュー）
- `/p/:id`（共有ページ：IDカード＋プレビュー）
- アプリUIの light/dark/system テーマ切替（手動トグル＋OS追従）
- UIコンポーネント（Button/Card/Input/Slider/Toggle/Segmented/Toast）

---

## 1. プロダクト概要（UIが達成すべき体験）

MyYomuMoji Cardは、視覚障害者が自分の見え方の設定（フォントサイズ、行間、好みの配色など）を「カード」として生成し、URLとして共有できるプラットフォームである。
本人の視覚設定を支援者・家族・友人と共有することで、より良いコミュニケーションと合理的配慮を実現する。

### 重要な前提（UI設計に影響する）

- 認証なし
- 編集・削除なし（設定を変えたい場合は再作成）
- `/create` で作成し、成功すると `/p/:id` に遷移する
- `/p/:id` は「共有ページ」として第三者が閲覧する前提

---

## 2. デザイン原則

### 2.1 Mobile-first

最小画面（スマホ）で破綻しないことを最優先し、画面が広い場合に拡張する。

### 2.2 Accessibility-first

- キーボード操作のみで完走できる
- フォーカスは常に可視（:focus-visible を消さない）
- 重要情報を色だけで伝えない（Hex値・状態テキストを併記）
- Toastは視覚表示だけでなく live region として機能する

### 2.3 UIテーマと生成テーマの分離

- アプリ操作UI（ボタンやフォーム等）はアプリテーマ（CSS変数）で統一
- 生成された「見え方設定」はプレビュー領域にのみ inline style で適用
- この2つを混ぜない（UIテーマの変数で生成テーマを表現しない）

---

## 3. レイアウト仕様

### 3.1 ブレークポイント

- `< 768px`：単一カラム（縦に並ぶ）
- `>= 768px`：2カラム（左：フォーム / 右：プレビュー）

---

### 3.2 `/create`（作成ページ）構造

#### モバイル（単一カラム）

上から順に以下を配置する。

1. ページヘッダー（H1）
2. 説明文（1段落）
3. 基本設定（必須：ここだけで完結）
4. 詳細設定（折りたたみ。初期は閉）
5. 作成ボタン（幅100%）
6. プレビュー（見出し＋本文＋リンク等）

#### デスクトップ（2カラム）

- 左：1〜5（フォーム）
- 右：6（プレビュー。高さはビューポートに合わせ、内部スクロール可）

---

### 3.3 `/p/:id`（共有ページ）構造（モバイル基準）

1. ページヘッダー（H1）
2. MyYomuMoji IDカード（profileId / publicUrl / コピー / 新規作成導線）
3. プレビュー（生成設定を適用）

デスクトップでは単純に余白が増えるだけでよい（2カラムにする必須要件はない）。

---

## 4. 生成設定UI（フォーム）仕様

### 4.1 基本設定（/create）

基本設定だけで必ず作成できること（初心者向け）。

- フォントプリセット（5択）
  - ゴシック（OS標準）
  - 明朝（OS標準）
  - ゴシック（UDフォント）
  - 明朝（UDフォント）
  - 丸ゴシック（M PLUS Rounded 1c）

- 文字サイズ（スライダー）
  - 範囲：12–36px
  - step: 1
  - 現在値を `18px` のようにテキスト表示

- 太字（トグル）
  - OFF=400 / ON=700

- 行間（segmented control）
  - 狭め / 普通 / 広め
  - 内部値は 1.3 / 1.6 / 2.0（実装側でマッピング）

- 色プリセット（10択）
  - Light×5 / Dark×5（名前は英語、値は暫定）
  - 各項目に必ず以下を表示
    - 名前（英語）
    - foreground / background のHex
    - 小プレビュー（短い文）

- nickname（任意）
  - 入力欄はあってもよいが、必須にしない

---

### 4.2 詳細設定（折りたたみ）

詳細設定は「詳しい人が微調整したい場合」にのみ使用する。初期は閉。

- fontFamily（検索付き選択）
- fontSize（数値入力：8–128）
- fontWeight（100–900）
- lineHeight（数値：1.0–3.0）
- foreground/background（Hex入力）

#### 同期ルール

- 基本設定で変更した値は詳細設定にも反映される
- 詳細設定を変更した場合、基本設定側は「カスタム」表示（またはプリセット選択が維持できない状態）に遷移してよい
  ※実装簡略化のため、初期バージョンでは「詳細を触ったらプリセット表示を 'Custom' にする」だけでよい

---

## 5. 色プリセット（生成テーマ：暫定）

名前は英語のまま実装し、後で調整する（この段階では検証を後回し）。

Light:

1. Pure: fg `#111111` / bg `#FFFFFF`
2. Paper: fg `#1B1B1B` / bg `#FFF6E5`
3. Sky: fg `#0B1F3A` / bg `#EAF4FF`
4. Leaf: fg `#0F2A1D` / bg `#F1FBF4`
5. Lavender: fg `#2A144E` / bg `#F6F1FF`

Dark:

Midnight: fg `#F5F5F5` / bg `#0B0B0B` 7. Charcoal: fg `#EDE7DF` / bg `#1A1A1A` 8. NightSky: fg `#EAF2FF` / bg `#0B1220` 9. DeepForest: fg `#E9FFF5` / bg `#071A12` 10. DarkPlum: fg `#FFE7D6` / bg `#140B1F`

表示ルール：

- 色カードにはHexを必ず併記（色だけで判断させない）

---

## 6. UIテーマ（アプリ操作UI）

アプリ操作UIのテーマは light/dark/system をサポートする。

### 6.1 モード

- system（OS追従）
- light
- dark

### 6.2 切替UI

- 3状態の切替（Radioまたは3ボタン）を推奨
  2値スイッチは system を表現しづらいので避ける

### 6.3 実装ルール（デザイン要件）

- system時はOS変更にも追従
- 手動設定は localStorage に保存
- DOMには `data-theme="light" | "dark"` を付与し、systemは属性を外す

---

## 7. UIコンポーネント仕様（components/UI）

ここで定義するのは「見た目＋インタラクション要件」。細かいCSSはトークンで調整する。

### 7.1 Button

- Primary / Secondary を用意
- タップ領域：最低44px相当
- disabledは視覚的に判別可能
- focus-visibleでリング表示

### 7.2 Card

- 背景：surface
- 枠線：border
- 余白：16px相当
- 角丸：md

### 7.3 Input

- ラベル必須（placeholderは補助）
- エラーは入力の直下に表示
- エラー時はaria-describedbyで紐付け

### 7.4 Slider

- キーボード矢印操作対応
- 現在値（px）を必ず表示
- `aria-valuemin/max/now` を付与

### 7.5 Toggle

- Space/Enterで切替
- `aria-pressed` を使用

### 7.6 Segmented

- 3択（狭め/普通/広め）
- キーボードで選択可能
- `aria-pressed` または RadioGroup を使用

### 7.7 Toast

- 画面下部固定
- `role="status"` + `aria-live="polite"`
- コピー成功、作成成功、API失敗を通知
- motionは最小、reduced-motionで無効

---

## 8. プレビュー仕様（最重要）

プレビューは「生成設定がどう見えるか」を確認する領域である。

### 8.1 内容（固定文言でOK）

- 見出し
- 本文（2〜3文）
- リンク（下線あり）
- ボタン風要素
- 引用（blockquote）

### 8.2 適用スタイル

生成設定はプレビューにのみ inline style で適用する。

- fontFamily
- fontSize
- fontWeight
- lineHeight
- color（foreground）
- backgroundColor（background）

UIテーマのCSS変数を使って“生成テーマを表現”しない。

### 8.3 情報の併記

プレビューの上部または下部に、現在設定値をテキストで表示する。

例：

- Font: ゴシック（UDフォント）
- Size: 18px
- Bold: ON/OFF
- Line height: 普通（1.6）
- Colors: fg #111111 / bg #FFFFFF

---

## 9. アクセシビリティ要件（UIの受け入れ条件）

- `/create` で Tab を進めて全操作に到達できる
- 送信エラー時：
  - 画面上部にエラーサマリーが出る
  - 該当フィールドに紐付く（aria-describedby）

- Toastはスクリーンリーダーで読める（role="status"）
- focus-visibleが視認できる
- reduced-motion対応

---

## 10. コンポーネントアナトミー

※ 上記内容との矛盾があった場合、この項目を正としてください

```
App
├── ThemeProvider (data-theme 管理、独自実装)
│
├── /create ── CreatePage
│   ├── Header
│   │   ├── Logo (span)
│   │   └── ThemeSwitch ← RadioGroup
│   │       ├── Radio [light] (アイコン)
│   │       ├── Radio [system] (アイコン)
│   │       └── Radio [dark] (アイコン)
│   │
│   ├── MobileTabBar ← Tabs (768px未満のみ表示)
│   │   ├── TabList
│   │   │   ├── Tab [設定]
│   │   │   └── Tab [プレビュー]
│   │   ├── TabPanel [設定] ── CreateForm
│   │   └── TabPanel [プレビュー] ── CardPreview
│   │
│   ├── DesktopLayout (768px以上、Tabs不要)
│   │   ├── CreateForm (左カラム)
│   │   └── CardPreview (右カラム、sticky)
│   │
│   └── CreateForm ← Form
│       ├── FormSection "フォント" ── RadioGroup
│       │   ├── Label
│       │   └── Radio x5 ── FontChip (カスタムレンダリング)
│       │
│       ├── FormSection "文字サイズ" ── Slider
│       │   ├── Label
│       │   ├── SliderTrack
│       │   │   └── SliderThumb
│       │   └── SliderOutput (現在値表示)
│       │
│       ├── FormSection "太字" ── Switch
│       │   ├── Label
│       │   └── SwitchIndicator
│       │
│       ├── FormSection "行間" ── RadioGroup
│       │   ├── Label
│       │   └── Radio x3 ── LineHeightChip
│       │
│       ├── FormSection "配色" ── RadioGroup
│       │   ├── Label
│       │   ├── Group "Light"
│       │   │   └── Radio x5 ── ColorChip
│       │   ├── Group "Dark"
│       │   │   └── Radio x5 ── ColorChip
│       │   └── SelectedInfo (選択中の名前+Hex表示)
│       │
│       ├── FormSection "ニックネーム" ── TextField
│       │   ├── Label
│       │   ├── Input
│       │   └── Text (説明文, slot="description")
│       │
│       ├── Disclosure "詳細設定"
│       │   ├── DisclosureButton (トリガー)
│       │   └── DisclosurePanel
│       │       └── 各フィールド (TextField,　NumberField, ColorFileldを検討してもよい)
│       │
│       └── Button [カードを作成する] (primary)
│
├── /p/:id ── SharePage
│   ├── Header (同上)
│   │
│   ├── CardPreview ── MeishiCard
│   │
│   ├── IdUrlSection (Card, 独自div)
│   │   ├── ProfileId + Button [IDをコピー]
│   │   └── ShareUrl + Button [URLをコピー] (primary)
│   │
│   ├── ActionGroup
│   │   ├── Button [画像で保存]
│   │   ├── Button [SNSでシェア]
│   │   └── Button [新しいカードを作成する]
│   │
│   └── ToastRegion ← Toast
│       └── Toast "コピーしました"
│
└── 独自コンポーネント (React Aria不要)
    ├── MeishiCard (純粋な表示コンポーネント、インタラクションなし)
    ├── CardPreview (MeishiCard のラッパー、背景グラデーション)
    ├── FormSection (FormRow の実装版、Label統一用)
    ├── FontChip / ColorChip / LineHeightChip (Radio のカスタム描画)
    └── SelectedColorInfo (選択中プリセットの情報パネル)
```

※ 配色選択の RadioGroup は Light/Dark の2グループに分かれますが、React Aria の RadioGroup は1つの `value` で管理するので、視覚的にグループ分けしつつ RadioGroup 自体は1つで包む構造が適切です。

**詳細設定のコンポーネント構成**

```
Disclosure "詳細設定"
├── fontFamily ── Select (Autocomplete付き)
│   ├── Label, Description, FieldError ← Field
│   ├── Button (トリガー)
│   ├── Popover
│   │   ├── SearchField (フィルタリング)
│   │   └── ListBox
│   │       ├── ListBoxSection (OSごとのグループ)
│   │       │   ├── Header ("Windows標準" / "macOS標準" 等)
│   │       │   └── ListBoxItem x N
│   │       └── ...
│   └── (初期はCSS直書き、後でOS判定+プリセット読込)
│
├── fontSize ── NumberField
│   ├── Label
│   ├── Group
│   │   ├── Input
│   │   ├── Button [increment]
│   │   └── Button [decrement]
│   └── FieldError
│
├── fontWeight ── NumberField (同上、step=100, min=100, max=900)
│
├── lineHeight ── NumberField (step=0.1, min=1.0, max=3.0)
│
├── foreground ── ColorField + ColorPicker
│   ├── ColorField (Hex入力)
│   │   ├── Label
│   │   └── Input (#RRGGBB)
│   └── ColorPicker (ビジュアル選択)
│       ├── Button (トリガー、ColorSwatch表示)
│       └── Popover
│           ├── ColorArea
│           └── ColorSlider (Hue等)
│
└── background ── ColorField + ColorPicker (同上)
```

**状態管理の連動ポイント**について補足します。

基本設定と詳細設定の同期が設計上の要所です。foreground / background は、基本設定の配色プリセット（RadioGroup）と詳細設定の ColorField + ColorPicker が同じ状態を参照する必要があります。react-aria の `ColorField` は `parseColor` で Color オブジェクトを扱うので、プリセットの Hex 文字列との変換レイヤーが必要です。具体的には、プリセット選択時に `parseColor(preset.fg)` で Color に変換して詳細側に渡し、逆に ColorPicker で変更されたら `color.toString('hex')` でプリセット側を「Custom」に切り替える、という流れです。

```
// 状態の持ち方のイメージ
const [fgColor, setFgColor] = useState(parseColor(presets[0].fg));
const [bgColor, setBgColor] = useState(parseColor(presets[0].bg));
const [presetIdx, setPresetIdx] = useState(0); // null = Custom

// プリセット選択時
const handlePresetChange = (idx) => {
  setPresetIdx(idx);
  setFgColor(parseColor(colorPresets[idx].fg));
  setBgColor(parseColor(colorPresets[idx].bg));
};

// 詳細設定で色を直接変更時
const handleFgChange = (color) => {
  setFgColor(color);
  setPresetIdx(null); // → "Custom"
};
```

**NumberField の注意点**として、fontWeight は step=100 にすると 100/200/.../900 の9段階で自然に動きます。lineHeight は step=0.1 だと 1.0, 1.1, 1.2... になりますが、仕様上のプリセット値が 1.3 / 1.6 / 2.0 なので問題ありません。

この計画で問題なく進められると思います。Select の Autocomplete 付き実装は react-aria-components だと ComboBox の方が近い構造になる可能性があるので、OS判定+プリセット読込を実装する段階で ComboBox も選択肢に入れておくとよいかもしれません。

---

## 11. 完成条件（Design DoD）

- mobile-firstで崩れない
- dark/light/system切替がUI上で完結する
- 基本設定だけで作成できる
- `/p/:id` が共有ページとして成立（ID/URLコピー＋プレビュー）
- 生成テーマとUIテーマが混ざっていない
