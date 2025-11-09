<template>
  <div class="container">
    <article v-if="post">
      <header style="margin-bottom: 2rem">
        <h1 class="page-title">{{ post.title }}</h1>
        <div style="font-size: 1rem; color: #666; margin-bottom: 1rem">
          <span>{{ post.date }}</span> • <span>著者: {{ post.author }}</span>
        </div>
      </header>

      <div class="card" style="line-height: 1.8">
        <div style="white-space: pre-wrap">
          {{ post.content }}
        </div>
      </div>

      <div style="margin-top: 2rem">
        <router-link to="/blog" class="button button-secondary">
          ← ブログ一覧に戻る
        </router-link>
      </div>
    </article>

    <div v-else class="error">
      記事が見つかりません
    </div>

    <div class="card" style="margin-top: 2rem; background-color: #f0f8ff">
      <h3>💡 動的ルーティングの仕組み</h3>
      <p style="margin-top: 0.5rem">
        このページは <code>views/BlogPostPage.vue</code> から生成されています。
        URLの <code>:id</code> 部分が <code>route.params.id</code> として渡されます。
      </p>
      <p style="margin-top: 0.5rem">
        現在のID: <code>{{ route.params.id }}</code>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { blogPosts } from '../data/blogData'

const route = useRoute()
const post = computed(() => {
  const id = parseInt(route.params.id as string)
  return blogPosts.find(p => p.id === id)
})
</script>

<style scoped>
</style>
