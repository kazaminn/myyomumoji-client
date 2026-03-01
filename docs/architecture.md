# MyYomuMoji Client Architecture

Version: Sprint-4
Audience: 実装担当（Codex/Claude Code含む）
Status: Implementation-Ready

---

## 1. プロダクト概要

MyYomuMoji Cardは、視覚障害者が自分の見え方の設定（フォントサイズ、行間、好みの配色など）をCard形式で生成し、URLとして共有できるプラットフォームです。
本人の視覚設定を支援者・家族・友人と共有することで、より良いコミュニケーションと合理的配慮を実現します。

---

## 2. 仕様の前提（重要）

- 認証なし
- 編集（PATCH）なし
- 削除（DELETE）なし
- 再作成モデル：変更したければ「新規作成」して新しいURLを共有する
- `/create` で作成 → `/p/:id` で共有ページ表示
- APIレスポンスにはアクセシビリティ指標が含まれるが、UIには当面表示しない

---

## 3. 技術スタック（実装方針）

- React + TypeScript
- Router: React Router（/create と /p/:id が必須）
- Styling: Tailwind CSS v4（`@theme` によるCSS変数トークン）
- Forms: React Hook Form + Zod（入力検証）
- Test: Vitest + Testing Library + user-event + vitest-axe
- API: fetch（薄いラッパーを1つだけ作る）
- Toast: 自前コンポーネント（`role="status"` の live region 付き）

複雑な状態管理（Redux等）は不要。

Initial Commitに含まれるデータは変更しない。
ユーザー指定: ESLint + Prettier

---

## 4. ディレクトリ構成（最小・実装十分）

```
src/
  api/
    profiles.ts
    http.ts
    types.ts
  pages/
    HomePage.tsx
    CreatePage.tsx
    ProfilePage.tsx
  components/
    layout/
      AppLayout.tsx
    form/
      CreateForm.tsx
      AdvancedSettings.tsx
      PreviewPane.tsx
    ui/ - 独自実装のコンポーネント
    aria/ - React Aria Wrapper
  domain/
    presets.ts
    mapping.ts
    schema.ts
  hooks/
    useDarkMode.ts
  test/
    setup.ts
    handlers.ts
    msw.ts
  globals.css
```

ポイント：

- `components/` にUI部品とページ内コンポーネントを置く
- `domain/` は “小さく” 保つ（プリセットと変換とschemaのみ）
- `theme/useDarkMode.ts` は必須（light/dark/system）

---

## 5. 画面と責務

### 5.1 HomePage (`/`)

- 目的説明（短く）
- 「新規作成」ボタン → `/create`
- テーマ切替UI（system/light/dark）

### 5.2 CreatePage (`/create`)

- 1ページフォーム（基本設定＋詳細設定折りたたみ）
- 常時プレビュー（モバイルでは下、デスクトップでは右）
- 送信 → POST `/api/profiles` → 成功したら `/p/:id` に遷移
- toastで通知（作成成功、エラー）

nicknameは任意。

### 5.3 ProfilePage (`/p/:id`)

- GET `/api/profiles/:id`
- 「MyYomuMoji ID」カード表示（profileId/publicUrl/コピー）
- 共有ページとしてプレビューを表示
- 404は説明＋「新規作成」導線

---

## 6. データモデルと変換

### 6.1 UI State（フォーム用）

```
type CreateFormState = {
  nickname?: string;

  fontPreset: "gothic-os" | "mincho-os" | "ud-gothic" | "ud-mincho" | "rounded";
  fontSize: number;          // 12..36 (slider)
  bold: boolean;             // false->400, true->700
  lineHeightPreset: "tight" | "normal" | "loose"; // 1.3 / 1.6 / 2.0

  colorPreset: "pure" | "paper" | ...; // 10種（暫定）
};
```

### 6.2 API Payload（POST用）

```
{
  nickname?: string,
  preferences: {
    typography: {
      fontFamily: string,
      fontSize: number,
      fontWeight: number,
      lineHeight: number
    },
    colors: {
      foreground: string,
      background: string
    }
  }
}
```

変換関数：

- `domain/mapping.ts` に `toCreatePayload(state)` を実装する（純関数）
- フォントプリセット→fontFamilyスタック、色プリセット→fg/bg をここで確定

---

## 7. API設計（クライアント側）

### 7.1 profiles.ts

- `createProfile(payload)` → `{ profileId, publicUrl, ... }`
- `getProfile(id)` → `{ profileId, publicUrl, preferences, ... }`

### 7.2 http.ts

- fetch wrapper
- JSON parse
- 4xx/5xx は統一エラー型にして投げる

---

## 8. テーマ（light/dark/system）設計

### 8.1 Token（Tailwind v4 @theme）

- `styles/theme.css` に `@theme` でCSS変数を定義
- `:root[data-theme="light"]` と `:root[data-theme="dark"]` で上書き
- `:root:not([data-theme])` は OS設定に追従（prefers-color-scheme）

### 8.2 `useDarkMode`（必須 hook）

目的：

- ユーザー選択を `localStorage` に保存
- 3状態：`system | light | dark`
- system選択時のみOS変更に追従
- DOMには `data-theme` を付与/削除して反映

インターフェース（例）：

```
type ThemeMode = "system" | "light" | "dark";

function useDarkMode(): {
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
}
```

初期化は `AppLayout` か `main.tsx` で一度だけ実行する。

---

## 9. アクセシビリティ要件（アーキテクチャ上の制約）

- すべての操作がキーボードのみで完結
- `:focus-visible` を潰さない（theme.cssでリング定義）
- フォームエラーは
  - 画面上部のエラーサマリー
  - 各フィールドへの `aria-describedby` 紐付け

- Toastは視覚表示だけでなく `role="status"` のlive regionとして動作
- `prefers-reduced-motion` でアニメーション依存しない

---

## 11. Doneの判定（最低限）

- `/create` で作成し `/p/:id` が表示される
- `/p/:id` のID/URLがコピーでき、toastが読める
- light/dark/system が切り替わり、再訪問でも保持される
- axeで重大違反が出ない
