<script setup lang="ts">
import type { User } from '~/types'

const user = useState<User | null>('user')
</script>

<template>
  <div class="page">
    <section class="hero">
      <div class="container">
        <div class="hero__inner">
          <h1 class="hero__title">フリーランス検索</h1>
          <p class="hero__desc">
            日本語のフリーランスを検索し、スキルや単価で比較できます。
          </p>
          <div class="hero__actions">
            <NuxtLink to="/freelancers" class="btn btn--primary btn--xl">
              一覧を見る →
            </NuxtLink>
            <template v-if="!user">
              <NuxtLink to="/register" class="btn btn--outline btn--xl">
                新規登録
              </NuxtLink>
              <NuxtLink to="/login" class="btn btn--outline btn--xl">
                ログイン
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__grid">
          <div class="feature">
            <div class="feature__icon" aria-hidden="true">🔍</div>
            <h2 class="feature__title">検索</h2>
            <p class="feature__text">スキルで絞り込み</p>
          </div>
          <div class="feature">
            <div class="feature__icon" aria-hidden="true">👤</div>
            <h2 class="feature__title">プロフィール</h2>
            <p class="feature__text">経験・単価を確認</p>
          </div>
          <div class="feature">
            <div class="feature__icon" aria-hidden="true">✨</div>
            <h2 class="feature__title">マッチング</h2>
            <p class="feature__text">最適な人材を発見</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
