<template>
  <div class="container">
    <h1 class="page-title">Vue.jsへようこそ！</h1>
    <p class="page-description">
      このアプリケーションは、Vue.jsの主要な機能を学習するためのサンプルプログラムです。
    </p>

    <div class="grid">
      <div class="card">
        <h2>📄 ページルーティング</h2>
        <p>
          Vue Routerを使用したルーティングを体験できます。
          <code>router/index.ts</code>でルート定義を行い、柔軟なナビゲーションが可能です。
        </p>
        <router-link to="/about" class="button" style="margin-top: 1rem">
          Aboutページへ
        </router-link>
      </div>

      <div class="card">
        <h2>🔗 動的ルーティング</h2>
        <p>
          URLパラメータを使った動的なページ生成を学べます。
          ブログ記事やユーザープロフィールなど、動的なコンテンツに最適です。
        </p>
        <router-link to="/blog" class="button" style="margin-top: 1rem">
          ブログページへ
        </router-link>
      </div>

      <div class="card">
        <h2>🌐 API連携</h2>
        <p>
          Vue.jsでAPIと連携する方法を学べます。
          fetchやaxiosを使用して、データの取得・送信が可能です。
        </p>
        <router-link to="/users" class="button" style="margin-top: 1rem">
          ユーザーページを見る
        </router-link>
      </div>

      <div class="card">
        <h2>⚡ Composition API</h2>
        <p>
          Vue 3のComposition APIを使用したコンポーネント設計を体験できます。
          リアクティブな状態管理とロジックの再利用性に優れています。
        </p>
        <code style="display: block; margin-top: 0.5rem">
          script setup で簡潔に記述
        </code>
      </div>

      <div class="card">
        <h2>🎨 スタイリング</h2>
        <p>
          Scoped CSSやグローバルスタイルを使用したスタイリング方法を学べます。
          Tailwind CSSなど、お好みのスタイリング手法も簡単に導入できます。
        </p>
      </div>

      <div class="card">
        <h2>📦 リアクティビティ</h2>
        <p>
          ref、reactive、computed、watchなどのリアクティブAPIを使用した
          状態管理とデータフローを学べます。
        </p>
      </div>
    </div>

    <section style="margin-top: 3rem; padding: 2rem; background-color: white; border-radius: 8px">
      <h2>学習のポイント</h2>
      <ul style="margin-left: 1.5rem; margin-top: 1rem; line-height: 2">
        <li><strong>Vue Router:</strong> <code>router/index.ts</code>でルート定義を行います</li>
        <li><strong>Composition API:</strong> <code>script setup</code>で簡潔にコンポーネントを定義します</li>
        <li><strong>動的ルート:</strong> <code>:id</code>のような記法で動的なパスを作成できます</li>
        <li><strong>リアクティビティ:</strong> <code>ref</code>や<code>reactive</code>でリアクティブな状態を管理します</li>
        <li><strong>単一ファイルコンポーネント:</strong> template、script、styleを1つのファイルに記述します</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
