<template>
  <div class="card">
    <h3>カウンター (リアクティブコンポーネント)</h3>
    <p style="font-size: 2rem; margin: 1rem 0; text-align: center; color: #42b883">
      {{ count }}
    </p>
    <div style="display: flex; gap: 1rem; justify-content: center">
      <button
        @click="count--"
        class="button button-secondary"
        style="min-width: 80px"
      >
        -1
      </button>
      <button
        @click="count = 0"
        class="button button-secondary"
        style="min-width: 80px"
      >
        リセット
      </button>
      <button
        @click="count++"
        class="button"
        style="min-width: 80px"
      >
        +1
      </button>
    </div>
    <p style="margin-top: 1rem; font-size: 0.9rem; color: #666">
      このコンポーネントは Vue 3 の Composition API を使用しており、
      リアクティブな状態管理とイベントハンドラを持っています。
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<style scoped>
</style>
