<template>
  <div class="app-layout">
    <header class="app-header">
      <div class="app-header__left">
        <NuxtLink to="/" class="app-header__logo">F</NuxtLink>
        <NuxtLink to="/" class="app-header__title">フリーランス検索</NuxtLink>
        <nav class="app-header__nav">
          <NuxtLink to="/">トップ</NuxtLink>
          <NuxtLink to="/freelancers">フリーランス一覧</NuxtLink>
        </nav>
      </div>
      <div class="app-header__right">
        <button
          type="button"
          class="btn btn--ghost btn--sm"
          aria-label="ダークモード切替"
          @click="toggleDark"
        >
          {{ isDark ? '☀️' : '🌙' }}
        </button>
        <template v-if="user">
          <span class="app-header__user">{{ user.name }}</span>
          <button type="button" class="btn btn--ghost btn--sm" @click="logout">
            ログアウト
          </button>
        </template>
        <template v-else>
          <NuxtLink to="/register" class="btn btn--outline btn--sm">新規登録</NuxtLink>
          <NuxtLink to="/login" class="btn btn--primary btn--sm">ログイン</NuxtLink>
        </template>
      </div>
    </header>

    <main class="app-main">
      <div class="app-main__inner">
        <slot />
      </div>
    </main>

    <footer class="app-footer">
      <p class="app-footer__text">
        フリーランス検索 • © {{ new Date().getFullYear() }}
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import type { User } from '~/types'

const user = useState<User | null>('user')

const isDark = ref(false)

onMounted(() => {
  if (import.meta.client) {
    isDark.value = document.documentElement.classList.contains('dark')
  }
})

function toggleDark() {
  document.documentElement.classList.toggle('dark')
  isDark.value = document.documentElement.classList.contains('dark')
}

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  user.value = null
  await navigateTo('/')
}
</script>
