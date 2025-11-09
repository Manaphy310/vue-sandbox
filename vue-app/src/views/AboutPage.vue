<template>
  <div class="container">
    <h1 class="page-title">About</h1>
    <p class="page-description">このページについて</p>

    <div class="card">
      <h2>このアプリケーションについて</h2>
      <p>
        Vue.js Playgroundは、Vue.jsのフレームワークを学習するために作成された
        サンプルアプリケーションです。以下の主要な機能を含んでいます:
      </p>
      <ul style="margin-left: 1.5rem; margin-top: 1rem; line-height: 2">
        <li>Vue Routerを使用したモダンなルーティング</li>
        <li>Composition APIを使用したコンポーネント設計</li>
        <li>動的ルーティング</li>
        <li>API連携</li>
        <li>レスポンシブデザイン</li>
      </ul>
    </div>

    <div class="card" style="margin-top: 1.5rem">
      <h2>Vue.jsとは？</h2>
      <p>
        Vue.jsは、ユーザーインターフェースを構築するためのプログレッシブフレームワークです。
        以下のような特徴があります:
      </p>
      <ul style="margin-left: 1.5rem; margin-top: 1rem; line-height: 2">
        <li><strong>リアクティビティシステム:</strong> データの変更が自動的にUIに反映される</li>
        <li><strong>コンポーネントベース:</strong> 再利用可能なコンポーネントで構築</li>
        <li><strong>Composition API:</strong> ロジックの再利用性と型安全性が向上</li>
        <li><strong>単一ファイルコンポーネント:</strong> template、script、styleを1ファイルに</li>
        <li><strong>高性能:</strong> Virtual DOMによる効率的な更新</li>
        <li><strong>TypeScriptサポート:</strong> 型安全な開発が可能</li>
      </ul>
    </div>

    <div class="card" style="margin-top: 1.5rem">
      <h2>技術スタック</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem">
        <div>
          <h3 style="color: #42b883; margin-bottom: 0.5rem">フロントエンド</h3>
          <ul style="margin-left: 1rem; line-height: 1.8">
            <li>Vue.js 3</li>
            <li>Vue Router 4</li>
            <li>TypeScript</li>
            <li>Vite</li>
          </ul>
        </div>
        <div>
          <h3 style="color: #42b883; margin-bottom: 0.5rem">スタイリング</h3>
          <ul style="margin-left: 1rem; line-height: 1.8">
            <li>CSS (グローバル)</li>
            <li>Scoped CSS対応</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
