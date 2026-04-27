# MyYomuMoji Client

「自分が読みやすい文字設定」を名刺カードのように作って共有できる Web アプリのクライアントです。フォント・文字サイズ・太さ・行間・配色を選び、固有 URL で他の人に渡せます。

ディスレクシア・ロービジョン・加齢による視機能低下など、読みやすさの好みは人それぞれです。MyYomuMoji は「この設定だと読みやすいな」をまわりの人に共有するためのツールです。

## 機能

- フォント・文字サイズ・太字・行間・配色のカスタマイズ
- リアルタイムプレビュー
- 固有 URL での共有
- ライト／ダーク／システムテーマ対応

## 関連リポジトリ

- **MyYomuMoji Client**（本リポジトリ） — フロントエンド
- [kazaminn/myyomumoji-api](https://github.com/kazaminn/myyomumoji-api) — バックエンド（別リポジトリ）

## 技術スタック

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- React Aria Components（アクセシビリティ重視のヘッドレス UI）
- React Router v7
- React Hook Form + Zod
- Vitest / Testing Library / jest-axe

## セットアップ

必要環境: Node.js 20+ / pnpm 10（`packageManager` フィールドで固定。Corepack 利用推奨）

```bash
pnpm install
cp .env.example .env
pnpm dev
```

### 環境変数

| 変数 | 用途 |
| --- | --- |
| `VITE_API_BASE` | MyYomuMoji API のベース URL |

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバー起動 |
| `pnpm build` | 型チェック + 本番ビルド |
| `pnpm preview` | ビルド成果物のプレビュー |
| `pnpm test` | Vitest 実行 |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm lint` | ESLint |
| `pnpm format` | Prettier 整形 |

## ルーティング

| パス | 内容 |
| --- | --- |
| `/` | トップ |
| `/create` | カード作成 |
| `/p/:id` | 共有ページ |
| `/about` | 使い方 |
| `/privacy` | プライバシーポリシー |
| `*` | 404 ページ |

## API

API の利用方法は [`docs/how-to-use-api.md`](docs/how-to-use-api.md) を参照してください。

## コントリビュート

[CONTRIBUTING.md](CONTRIBUTING.md) を参照。コミットメッセージは `<emoji> <type>(<scope>): <subject>` 形式で、`commitlint` で検証されます。

## ライセンス

[MIT License](LICENSE) © kazaminn
