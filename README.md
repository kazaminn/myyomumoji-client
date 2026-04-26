# MyYomuMoji Client

「自分が読みやすい文字設定」を名刺カードのように作って共有できる Web アプリのクライアントです。
フォント・文字サイズ・太さ・行間・配色を選び、固有 URL で他の人に渡せます。

> ディスレクシア・ロービジョン・加齢による視機能低下など、読みやすさの好みは人それぞれです。
> MyYomuMoji は「この設定で書いてもらえると助かる」を共有するためのツールです。

## 関連リポジトリ

- **MyYomuMoji Client**（本リポジトリ） — フロントエンド
- MyYomuMoji API — サーバーサイド（別リポジトリ）

## 技術スタック

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- React Aria Components（アクセシビリティ重視のヘッドレス UI）
- React Router v7
- React Hook Form + Zod
- Vitest / Testing Library / jest-axe

## セットアップ

```bash
pnpm install
cp .env.example .env
pnpm dev
```

`pnpm@9.15.9` を使用しています（`packageManager` フィールド指定）。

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

- `/` — トップ
- `/create` — カード作成
- `/p/:id` — 共有ページ
- `/demo` — デザインモック（インラインスタイルのリファレンス）

## API

API の利用方法は [`docs/how-to-use-api.md`](docs/how-to-use-api.md) を参照してください。

## コントリビュート

[CONTRIBUTING.md](CONTRIBUTING.md) を参照。コミットメッセージは `<emoji> <type>(<scope>): <subject>` 形式で、`commitlint` で検証されます。

## ライセンス

[MIT License](LICENSE) © kazaminn
