# MyYomuMoji Client Test Specification

Version: Sprint-4
Audience: 実装担当（会話コンテキストなし）
Status: Implementation-Ready

---

# 0. この文書の目的

本ドキュメントは、MyYomuMoji Client のテスト戦略および具体的な検証項目を定義する。

対象：

- `/create`（設定作成ページ）
- `/p/:id`（共有ページ）
- テーマ切替（light / dark / system）
- UIコンポーネント群
- アクセシビリティ要件

この文書を読めば、テスト環境を構築し、必要なテストを網羅できることを目的とする。

---

# 1. テスト対象の概要

## 1.1 プロダクト概要

MyYomuMoji Cardは、視覚障害者が自分の見え方の設定（フォントサイズ、行間、配色など）を生成し、URLとして共有できるWebアプリケーションである。

主なフロー：

1. `/create` で設定を入力
2. POST `/api/profiles`
3. `/p/:id` に遷移
4. GET `/api/profiles/:id`
5. IDカードとプレビューを表示

認証・編集・削除は存在しない。

---

# 2. テスト戦略

テストは以下の4層で構成する。

1. Unit Test（純ロジック）
2. Component Test（UI単体）
3. Integration Test（ページ＋APIモック）
4. Accessibility Test（axe）

E2Eは任意（必須ではない）。

---

# 3. テスト環境

## 3.1 使用ツール

- Vitest
- @testing-library/react
- @testing-library/user-event
- @testing-library/jest-dom
- MSW（Mock Service Worker）
- vitest-axe（axe-core）

## 3.2 セットアップ

- MSWで `/api/profiles` と `/api/profiles/:id` をモックする
- onUnhandledRequestは "error" に設定（未モックAPIを許可しない）
- test環境で localStorage が使用可能であること

---

# 4. Unit Test（domain層）

対象：

- presets.ts
- mapping.ts
- schema.ts

---

## 4.1 プリセット → API Payload 変換

入力：

```
{
  fontPreset: "ud-gothic",
  fontSize: 18,
  bold: true,
  lineHeightPreset: "normal",
  colorPreset: "pure"
}
```

期待：

- fontFamily が正しいスタックになる
- fontWeight が 700 になる
- lineHeight が 1.6 になる
- colors.foreground/background が正しく変換される

---

## 4.2 行間マッピング

- tight → 1.3
- normal → 1.6
- loose → 2.0

---

## 4.3 Zodバリデーション

- fontSize が範囲外の場合エラー
- Hexが不正な場合エラー
- nicknameは任意である（空文字OK）

---

# 5. Component Test（UI単体）

---

## 5.1 Slider

- 初期値が表示される
- 矢印キーで値が変わる
- aria-valuemin/max/now が正しい

---

## 5.2 Toggle

- クリックで状態変化
- Spaceキーで状態変化
- aria-pressedが正しく更新

---

## 5.3 Segmented

- クリックで選択状態変更
- キーボード操作可能
- 選択状態が視覚的にわかる

---

## 5.4 Toast

- 表示時にDOMに出現
- role="status" が付与されている
- aria-live="polite" が設定されている

---

# 6. Integration Test（ページレベル）

---

## 6.1 `/create` 初期表示

確認：

- H1が表示される
- 基本設定が表示される
- プレビューが表示される
- 作成ボタンが存在する

---

## 6.2 キーボード完走

Tab操作で：

- フォント
- サイズ
- 太字
- 行間
- 色
- 作成ボタン

まで到達できること。

---

## 6.3 作成成功フロー

1. 入力を変更
2. 作成ボタン押下
3. POSTが呼ばれる
4. `/p/:id` に遷移
5. GETが呼ばれる
6. IDカードが表示される

---

## 6.4 作成失敗（APIエラー）

POSTが400を返した場合：

- エラーサマリーが表示される
- フォームはリセットされない

POSTが500を返した場合：

- 汎用エラー表示
- 二重送信されない

---

## 6.5 `/p/:id` 正常表示

GET成功時：

- profileId表示
- publicUrl表示
- プレビュー表示

---

## 6.6 `/p/:id` 404

GETが404を返す場合：

- エラーメッセージ表示
- 新規作成へのリンク表示

---

## 6.7 コピー動作

- Copyボタン押下
- navigator.clipboard.writeText が呼ばれる
- toastが表示される
- live regionが更新される

---

# 7. テーマ切替テスト

---

## 7.1 初期状態

- localStorageに値がない場合、systemが適用される
- data-theme属性が付与されていない（system）

---

## 7.2 light選択

- data-theme="light" が付与される
- localStorageに保存される

---

## 7.3 dark選択

- data-theme="dark" が付与される
- localStorageに保存される

---

## 7.4 system選択

- data-theme属性が削除される
- OS設定変更に追従する

---

# 8. Accessibility Test（axe）

対象：

- `/create`
- `/p/:id`

条件：

- 重大（serious / critical）違反がゼロ
- ラベルと入力が関連付いている
- ボタンに適切なrole
- 色コントラストの明らかな違反がない

---

# 9. Definition of Test Done

以下を満たすこと：

- Unit Test全通過
- `/create` → `/p/:id` フローが安定
- コピー動作が成功する
- テーマ切替が保持される
- axe重大違反ゼロ
- キーボードのみで完走可能

---

# 10. 優先順位（実装順）

1. Unit（mapping / presets）
2. `/create` 成功フロー
3. `/p/:id` 表示
4. コピー＋toast
5. テーマ切替
6. axe
