<script setup lang="ts">
import type { User } from '~/types'

definePageMeta({
  layout: 'blank'
})

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const error = ref('')
const loading = ref(false)
const user = useState<User | null>('user')

function validate(): string | null {
  if (!name.value.trim()) return '名前を入力してください'
  if (!email.value.trim()) return 'メールアドレスを入力してください'
  if (!password.value) return 'パスワードを入力してください'
  if (password.value.length < 6) return 'パスワードは6文字以上にしてください'
  if (password.value !== passwordConfirm.value) return 'パスワードが一致しません'
  return null
}

async function onSubmit(e: Event) {
  e.preventDefault()
  error.value = ''
  const err = validate()
  if (err) {
    error.value = err
    return
  }
  loading.value = true
  try {
    const { user: registered } = await $fetch<{ user: User }>('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.value.trim(),
        email: email.value.trim(),
        password: password.value
      }
    })
    user.value = registered
    await navigateTo('/freelancers')
  } catch (e: unknown) {
    const err = e as { data?: { message?: string }; message?: string }
    error.value = err.data?.message ?? err.message ?? '登録に失敗しました'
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
          新規登録
        </h1>
        <p class="hero__desc" style="font-size: 0.875rem; margin: 0;">
          アカウントを作成してフリーランス検索を利用する
        </p>
      </div>
      <form class="card__body" @submit="onSubmit">
        <div class="form-field">
          <label class="form-field__label" for="register-name">名前</label>
          <input
            id="register-name"
            v-model="name"
            type="text"
            class="input"
            placeholder="山田 太郎"
            autocomplete="name"
            :disabled="loading"
          />
        </div>
        <div class="form-field">
          <label class="form-field__label" for="register-email">メールアドレス</label>
          <input
            id="register-email"
            v-model="email"
            type="email"
            class="input"
            placeholder="example@example.com"
            autocomplete="email"
            :disabled="loading"
          />
        </div>
        <div class="form-field">
          <label class="form-field__label" for="register-password">パスワード</label>
          <input
            id="register-password"
            v-model="password"
            type="password"
            class="input"
            placeholder="6文字以上"
            autocomplete="new-password"
            :disabled="loading"
          />
        </div>
        <div class="form-field">
          <label class="form-field__label" for="register-password-confirm">パスワード（確認）</label>
          <input
            id="register-password-confirm"
            v-model="passwordConfirm"
            type="password"
            class="input"
            placeholder="もう一度入力"
            autocomplete="new-password"
            :disabled="loading"
          />
        </div>
        <div v-if="error" class="alert alert--error mb-3" role="alert">
          {{ error }}
        </div>
        <button type="submit" class="btn btn--primary btn--lg btn--block" :disabled="loading">
          {{ loading ? '登録中...' : '登録する' }}
        </button>
      </form>
      <div class="card__footer login-card__footer-link">
        <p style="margin: 0 0 0.5rem;">
          <NuxtLink to="/login">すでにアカウントがある方はログイン</NuxtLink>
        </p>
        <p style="margin: 0;">
          <NuxtLink to="/">トップに戻る</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
