<template>
  <div class="container">
    <h1 class="page-title">ユーザー詳細</h1>

    <div v-if="user" class="card">
      <template v-if="!isEditing">
        <h2>{{ user.name }}</h2>
        <div style="margin-top: 1rem; line-height: 2">
          <p><strong>ID:</strong> {{ user.id }}</p>
          <p><strong>メールアドレス:</strong> {{ user.email }}</p>
          <p><strong>役割:</strong> {{ user.role }}</p>
        </div>

        <div style="margin-top: 2rem; display: flex; gap: 1rem">
          <button @click="isEditing = true" class="button">
            編集
          </button>
          <button @click="handleDelete" class="button button-secondary">
            削除
          </button>
        </div>
      </template>

      <form v-else @submit.prevent="handleUpdate">
        <h2>ユーザー情報を編集</h2>
        <div style="margin-top: 1rem">
          <div style="margin-bottom: 1rem">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">
              名前
            </label>
            <input
              v-model="editForm.name"
              type="text"
              style="width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem"
              required
            />
          </div>

          <div style="margin-bottom: 1rem">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">
              メールアドレス
            </label>
            <input
              v-model="editForm.email"
              type="email"
              style="width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem"
              required
            />
          </div>

          <div style="margin-bottom: 1rem">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: bold">
              役割
            </label>
            <input
              v-model="editForm.role"
              type="text"
              style="width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem"
              required
            />
          </div>

          <div style="display: flex; gap: 1rem">
            <button type="submit" class="button">
              保存
            </button>
            <button
              type="button"
              @click="cancelEdit"
              class="button button-secondary"
            >
              キャンセル
            </button>
          </div>
        </div>
      </form>
    </div>

    <div v-else class="error">
      ユーザーが見つかりません
    </div>

    <div style="margin-top: 2rem">
      <router-link to="/users" class="button button-secondary">
        ← ユーザー一覧に戻る
      </router-link>
    </div>

    <div class="card" style="margin-top: 2rem; background-color: #f0f8ff">
      <h3>💡 このページで学べること</h3>
      <ul style="margin-left: 1.5rem; margin-top: 0.5rem; line-height: 2">
        <li><strong>動的ルーティング:</strong> URLパラメータ（<code>{{ route.params.id }}</code>）を使用</li>
        <li><strong>リアクティブな状態管理:</strong> ref, reactiveを使用したデータ管理</li>
        <li><strong>フォーム処理:</strong> v-modelを使用した双方向バインディング</li>
        <li><strong>条件付きレンダリング:</strong> v-ifを使用した表示の切り替え</li>
        <li><strong>イベントハンドリング:</strong> @clickや@submitを使用したイベント処理</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { users } from '../data/userData'

const route = useRoute()
const router = useRouter()

const user = computed(() => {
  const id = parseInt(route.params.id as string)
  return users.find(u => u.id === id)
})

const isEditing = ref(false)
const editForm = reactive({
  name: '',
  email: '',
  role: ''
})

const cancelEdit = () => {
  if (user.value) {
    editForm.name = user.value.name
    editForm.email = user.value.email
    editForm.role = user.value.role
  }
  isEditing.value = false
}

const handleUpdate = () => {
  // 実際のアプリケーションではAPIを呼び出します
  alert('実際のアプリケーションでは、ここでAPIを呼び出してユーザー情報を更新します')
  console.log('Updated data:', editForm)
  isEditing.value = false
}

const handleDelete = () => {
  if (confirm('本当に削除しますか？（デモなので実際には削除されません）')) {
    alert('実際のアプリケーションでは、ここでAPIを呼び出してユーザーを削除します')
    router.push('/users')
  }
}

// フォームを初期化
if (user.value) {
  editForm.name = user.value.name
  editForm.email = user.value.email
  editForm.role = user.value.role
}
</script>

<style scoped>
</style>
