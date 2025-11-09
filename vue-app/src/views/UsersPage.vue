<template>
  <div class="container">
    <h1 class="page-title">ユーザー一覧</h1>
    <p class="page-description">
      サンプルのユーザーデータを表示しています
    </p>

    <div class="card" style="margin-bottom: 2rem">
      <h3>💡 このページの仕組み</h3>
      <p style="margin-top: 0.5rem">
        このページはVue 3のComposition APIを使用しています。
        <code>data/userData.ts</code>からデータを取得し、表示しています。
      </p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; line-height: 2">
        <li><strong>ref:</strong> リアクティブな状態を管理</li>
        <li><strong>computed:</strong> 派生データの計算</li>
        <li><strong>router-link:</strong> ルーターを使用したナビゲーション</li>
      </ul>
    </div>

    <ul class="user-list">
      <li v-for="user in users" :key="user.id" class="user-item">
        <div>
          <strong>{{ user.name }}</strong>
          <div style="font-size: 0.9rem; color: #666">
            {{ user.email }} • {{ user.role }}
          </div>
        </div>
        <router-link :to="`/users/${user.id}`" class="button">
          詳細を見る
        </router-link>
      </li>
    </ul>

    <div class="card" style="margin-top: 2rem; background-color: #f0f8ff">
      <h3>🔌 実際のアプリケーションでは</h3>
      <p style="margin-top: 0.5rem">実際のアプリケーションでは、以下のようにAPIからデータを取得します：</p>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; line-height: 2">
        <li>
          <code>GET /api/users</code> - 全ユーザーを取得
        </li>
        <li>
          <code>GET /api/users/:id</code> - 特定のユーザーを取得
        </li>
        <li>
          <code>POST /api/users</code> - 新しいユーザーを作成
        </li>
        <li>
          <code>PUT /api/users/:id</code> - ユーザー情報を更新
        </li>
        <li>
          <code>DELETE /api/users/:id</code> - ユーザーを削除
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { users } from '../data/userData'
</script>

<style scoped>
</style>
