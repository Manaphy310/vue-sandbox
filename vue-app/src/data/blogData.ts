export interface BlogPost {
  id: number
  title: string
  excerpt?: string
  content: string
  date: string
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Vue.jsの始め方',
    excerpt: 'Vue.jsを使ってモダンなWebアプリケーションを構築する方法を学びましょう。',
    date: '2024-01-15',
    author: 'Taro Yamada',
    content: `
Vue.jsは、ユーザーインターフェースを構築するためのプログレッシブフレームワークで、モダンなWebアプリケーションを構築するための強力なツールです。

## なぜVue.jsを使うのか？

1. **リアクティビティシステム**
   - データの変更が自動的にUIに反映される
   - 効率的な更新メカニズム
   - 開発者体験の向上

2. **Composition API**
   - ロジックの再利用性が高い
   - TypeScriptとの親和性が良い
   - コードの整理がしやすい

3. **単一ファイルコンポーネント**
   - template、script、styleを1つのファイルに
   - コンポーネントの可読性が高い

## セットアップ方法

Vue.jsプロジェクトを始めるのは簡単です：

\`\`\`bash
npm create vite@latest my-app -- --template vue-ts
cd my-app
npm install
npm run dev
\`\`\`

これだけで開発サーバーが起動します！
    `
  },
  {
    id: 2,
    title: 'Composition APIとは？',
    excerpt: 'Vue 3のComposition APIの概念と、その利点について解説します。',
    date: '2024-01-20',
    author: 'Hanako Suzuki',
    content: `
Composition APIは、Vue 3で導入された新しいAPIスタイルです。

## Composition APIの利点

### 1. ロジックの再利用性
関連するロジックをまとめて管理でき、composablesとして再利用できます：

\`\`\`typescript
import { ref, computed } from 'vue'

export function useCounter() {
  const count = ref(0)
  const double = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, double, increment }
}
\`\`\`

### 2. TypeScriptとの親和性
型推論が効きやすく、型安全な開発が可能です。

### 3. コードの整理
関連するロジックをまとめて記述できるため、可読性が向上します。

## Options API との比較

- **Composition API**: ロジック単位でコードを整理
- **Options API**: オプション単位（data, methods, computedなど）でコードを整理

どちらも有効ですが、大規模なアプリケーションではComposition APIが推奨されます。
    `
  },
  {
    id: 3,
    title: '動的ルーティングの活用',
    excerpt: 'Vue Routerの動的ルーティング機能を使って、柔軟なURLを設計する方法を紹介します。',
    date: '2024-01-25',
    author: 'Taro Yamada',
    content: `
Vue Routerの動的ルーティングを使用すると、柔軟でスケーラブルなURLを設計できます。

## 基本的な動的ルーティング

\`router/index.ts\` で動的なパスを定義できます：

\`\`\`typescript
{
  path: '/blog/:id',
  component: () => import('./views/BlogPost.vue')
}
\`\`\`

コンポーネント内では：

\`\`\`typescript
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
\`\`\`

## 複数の動的セグメント

より複雑なURLも簡単に作成できます：

- \`/blog/:category/:id\`
- URL例: \`/blog/tech/123\`

## ルートマッチング

正規表現を使用したカスタムマッチングも可能です：

\`\`\`typescript
{
  path: '/users/:id(\\\\d+)',  // 数字のみマッチ
  component: UserDetail
}
\`\`\`

動的ルーティングは、ブログ、ドキュメント、ECサイトなど、様々な場面で活用できます！
    `
  },
  {
    id: 4,
    title: 'Vue.jsでのAPI連携',
    excerpt: 'Vue.jsでAPIと連携し、データの取得・送信を行う方法を学びます。',
    date: '2024-02-01',
    author: 'Jiro Tanaka',
    content: `
Vue.jsでは、fetch APIやaxiosを使用してAPIと連携できます。

## 基本的なデータ取得

Composition APIを使用した例：

\`\`\`typescript
import { ref, onMounted } from 'vue'

const users = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await fetch('/api/users')
    users.value = await response.json()
  } catch (error) {
    console.error('Error:', error)
  } finally {
    loading.value = false
  }
})
\`\`\`

## エラーハンドリング

適切なエラーハンドリングを実装することが重要です：

\`\`\`typescript
const error = ref(null)

try {
  const response = await fetch('/api/users')
  if (!response.ok) {
    throw new Error('Failed to fetch')
  }
  users.value = await response.json()
} catch (err) {
  error.value = err.message
}
\`\`\`

## POSTリクエスト

データの送信も簡単です：

\`\`\`typescript
const createUser = async (userData) => {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  })
  return response.json()
}
\`\`\`

APIとの連携をマスターして、動的なアプリケーションを構築しましょう！
    `
  }
]
