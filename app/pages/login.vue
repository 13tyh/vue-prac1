<script setup lang="ts">
import type { User } from '~/types'

definePageMeta({
  layout: 'blank'
})

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const user = useState<User | null>('user')

async function onSubmit(e: Event) {
  e.preventDefault()
  error.value = ''
  loading.value = true
  try {
    const { user: loggedIn } = await $fetch<{ user: User }>('/api/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value }
    })
    user.value = loggedIn
    await navigateTo('/freelancers')
  } catch (e: unknown) {
    const err = e as { data?: { message?: string }; message?: string }
    error.value = err.data?.message ?? err.message ?? 'ログインに失敗しました'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="card login-card">
      <div class="card__accent" />
      <div class="card__header text-center pt-2">
        <h1 class="hero__title" style="font-size: 1.5rem; margin-bottom: 0.25rem;">
          フリーランス検索
        </h1>
        <p class="hero__desc" style="font-size: 0.875rem; margin: 0;">
          アカウントでログイン
        </p>
      </div>
      <form class="card__body" @submit="onSubmit">
        <div class="form-field">
          <label class="form-field__label" for="email">メールアドレス</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="input"
            placeholder="demo@example.com"
            autocomplete="email"
            :disabled="loading"
          />
        </div>
        <div class="form-field">
          <label class="form-field__label" for="password">パスワード</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="input"
            placeholder="••••••••"
            autocomplete="current-password"
            :disabled="loading"
          />
        </div>
        <p class="login-card__hint">
          モック: demo@example.com または test@example.com でログインできます
        </p>
        <div v-if="error" class="alert alert--error mb-3" role="alert">
          {{ error }}
        </div>
        <button type="submit" class="btn btn--primary btn--lg btn--block" :disabled="loading">
          {{ loading ? 'ログイン中...' : 'ログイン' }}
        </button>
      </form>
      <div class="card__footer login-card__footer-link">
        <p style="margin: 0 0 0.5rem;">
          <NuxtLink to="/register">アカウントをお持ちでない方は新規登録</NuxtLink>
        </p>
        <p style="margin: 0;">
          <NuxtLink to="/">トップに戻る</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
