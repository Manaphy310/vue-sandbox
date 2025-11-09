<template>
  <div class="container">
    <h1 class="page-title">ブログ</h1>
    <p class="page-description">Vue.jsに関する記事を紹介しています</p>

    <div class="grid">
      <article v-for="post in blogPosts" :key="post.id" class="card">
        <h2>{{ post.title }}</h2>
        <div style="font-size: 0.9rem; color: #666; margin-bottom: 0.5rem">
          <span>{{ post.date }}</span> • <span>{{ post.author }}</span>
        </div>
        <p>{{ post.excerpt }}</p>
        <router-link
          :to="`/blog/${post.id}`"
          class="button"
          style="margin-top: 1rem"
        >
          続きを読む
        </router-link>
      </article>
    </div>

    <div class="card" style="margin-top: 2rem; background-color: #f0f8ff">
      <h3>💡 動的ルーティングについて</h3>
      <p style="margin-top: 0.5rem">
        このブログページから個別の記事ページへのリンクは、動的ルーティングを使用しています。
        <code>:id</code>というパラメータで動的なパスを受け取ることができます。
      </p>
      <p style="margin-top: 0.5rem">
        例: <code>/blog/:id</code> → <code>/blog/1</code>, <code>/blog/2</code>, etc.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { blogPosts } from '../data/blogData'
</script>

<style scoped>
</style>
