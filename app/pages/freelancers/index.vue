<script setup lang="ts">
import type { Freelancer } from '~/types'

interface FreelancersResponse {
  freelancers: Freelancer[]
  total: number
}

const skillFilter = ref('')
const { data, pending, error } = await useFetch<FreelancersResponse>(
  () => `/api/freelancers?skill=${encodeURIComponent(skillFilter.value)}`,
  { watch: [skillFilter] }
)

const freelancers = computed(() => data.value?.freelancers ?? [])
const total = computed(() => data.value?.total ?? 0)

function formatYen(value: number) {
  return `¥${value.toLocaleString()}/h`
}

function initial(name: string) {
  return name.charAt(0)
}
</script>

<template>
  <div class="container" style="padding-top: 2rem; padding-bottom: 2rem;">
    <div class="page-header">
      <h1 class="page-header__title">フリーランス一覧</h1>
      <p class="page-header__desc">
        登録されているフリーランスを検索・閲覧できます。
      </p>
    </div>

    <div class="space-y-6">
      <div class="flex flex-wrap items-end gap-4">
        <div class="form-field min-w-220" style="margin-bottom: 0;">
          <label class="form-field__label" for="skill">スキルで絞り込み</label>
          <input
            id="skill"
            v-model="skillFilter"
            type="text"
            class="input"
            placeholder="例: Vue, TypeScript"
          />
        </div>
        <span class="form-field__label pb-2" style="margin-bottom: 0;">{{ total }} 件</span>
      </div>

      <div v-if="error" class="alert alert--error" role="alert">
        <strong>一覧の取得に失敗しました</strong><br>
        {{ error.message }}
      </div>

      <div v-if="pending" class="grid">
        <div v-for="i in 6" :key="i" class="skeleton-card">
          <div class="skeleton" style="height: 1.5rem; width: 50%; margin-bottom: 1rem;" />
          <div class="skeleton" style="height: 1rem; margin-bottom: 1rem;" />
          <div class="skeleton" style="height: 1rem; width: 66%;" />
        </div>
      </div>

      <div v-else-if="freelancers.length === 0" class="empty-state">
        <p>該当するフリーランスはいません。</p>
        <p>スキル検索を変えてみてください。</p>
      </div>

      <div v-else class="grid">
        <article
          v-for="f in freelancers"
          :key="f.id"
          class="freelancer-card card--hover"
        >
          <div class="freelancer-card__accent" />
          <div class="freelancer-card__content">
            <div class="freelancer-card__meta">
              <div class="freelancer-card__avatar">{{ initial(f.name) }}</div>
              <div class="flex-1 min-w-0">
                <h3 class="freelancer-card__name">{{ f.name }}</h3>
                <p class="freelancer-card__title">{{ f.title }}</p>
                <p class="freelancer-card__sub">{{ f.location }} • 経験 {{ f.experience }}</p>
              </div>
            </div>
            <p class="freelancer-card__bio">{{ f.bio }}</p>
            <div class="freelancer-card__skills">
              <span v-for="s in f.skills" :key="s" class="badge">{{ s }}</span>
            </div>
            <div class="freelancer-card__footer">
              {{ formatYen(f.hourlyRate) }}
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>
