<template>
  <div>
    <nav class="navbar">
      <div class="container">
        <h1 class="logo">Vue.js Playground</h1>
        <ul class="nav-links">
          <li><router-link to="/">ホーム</router-link></li>
          <li><router-link to="/about">About</router-link></li>
          <li><router-link to="/blog">ブログ</router-link></li>
          <li><router-link to="/users">ユーザー</router-link></li>
        </ul>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
    <footer class="footer">
      <p>&copy; 2024 Vue.js Playground - 学習用サンプルアプリケーション</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
