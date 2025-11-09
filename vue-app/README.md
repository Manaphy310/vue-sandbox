# Vue.js Playground

Next.js Playground を Vue.js に移植したサンプルアプリケーションです。Vue.js の主要な機能を学習するためのプロジェクトです。

## 技術スタック

- **Vue.js 3** - プログレッシブフレームワーク
- **Vue Router 4** - 公式ルーター
- **TypeScript** - 型安全な開発
- **Vite** - 高速ビルドツール

## プロジェクト構成

```
src/
├── assets/          # 静的アセット
├── components/      # 再利用可能なコンポーネント
│   └── Counter.vue  # カウンターコンポーネント
├── data/            # サンプルデータ
│   ├── blogData.ts  # ブログ記事データ
│   └── userData.ts  # ユーザーデータ
├── layouts/         # レイアウトコンポーネント
│   └── AppLayout.vue
├── router/          # Vue Router 設定
│   └── index.ts
├── views/           # ページコンポーネント
│   ├── HomePage.vue
│   ├── AboutPage.vue
│   ├── BlogPage.vue
│   ├── BlogPostPage.vue
│   ├── UsersPage.vue
│   └── UserDetailPage.vue
├── App.vue          # ルートコンポーネント
├── main.ts          # エントリーポイント
└── style.css        # グローバルスタイル
```

## 主な機能

### 1. Vue Router によるルーティング
- ファイルベースではなく、`router/index.ts` で定義されたルート
- 動的ルーティング（`:id` パラメータ）
- `router-link` による宣言的なナビゲーション

### 2. Composition API
- `<script setup>` による簡潔な記述
- `ref`, `reactive`, `computed` などのリアクティブAPI
- カスタムフック（composables）の作成が容易

### 3. 単一ファイルコンポーネント (SFC)
- `<template>`, `<script>`, `<style>` を1ファイルに
- Scoped CSS によるスタイルのカプセル化

### 4. TypeScript サポート
- 完全な型安全性
- エディタの強力な補完機能

## セットアップと実行

### インストール
```bash
npm install
```

### 開発サーバーの起動
```bash
npm run dev
```

ブラウザで http://localhost:5173/ を開きます。

### ビルド
```bash
npm run build
```

### プレビュー
```bash
npm run preview
```

## ページ一覧

- **/** - ホームページ（機能の概要）
- **/about** - アプリケーションの説明
- **/blog** - ブログ記事一覧
- **/blog/:id** - ブログ記事詳細（動的ルーティング）
- **/users** - ユーザー一覧
- **/users/:id** - ユーザー詳細（動的ルーティング、CRUD操作デモ）

## Next.js との違い

| 項目 | Next.js | Vue.js (このプロジェクト) |
|------|---------|---------------------------|
| ルーティング | ファイルベース (`app/` ディレクトリ) | 設定ベース (`router/index.ts`) |
| コンポーネント記法 | JSX/TSX | 単一ファイルコンポーネント (SFC) |
| リアクティビティ | React Hooks | Composition API (ref, reactive) |
| スタイリング | CSS Modules, Global CSS | Scoped CSS, Global CSS |
| ビルドツール | Next.js (Turbopack) | Vite |
| サーバー機能 | API Routes, Server Components | 別途バックエンドが必要 |

## 学習のポイント

### Vue Router
```typescript
// ルート定義
{
  path: '/blog/:id',
  component: () => import('./views/BlogPostPage.vue')
}

// コンポーネント内で使用
import { useRoute } from 'vue-router'
const route = useRoute()
const id = route.params.id
```

### Composition API
```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>
```

### リアクティブデータバインディング
```vue
<template>
  <input v-model="message" />
  <p>{{ message }}</p>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const message = ref('Hello Vue!')
</script>
```

## 今後の拡張案

- [ ] Pinia による状態管理
- [ ] 実際のバックエンドAPI連携
- [ ] 認証機能の追加
- [ ] Tailwind CSS の導入
- [ ] Vitest によるテスト
- [ ] ESLint/Prettier のセットアップ

## ライセンス

このプロジェクトは学習目的で作成されたものです。
