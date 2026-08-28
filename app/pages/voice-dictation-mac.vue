<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

definePageMeta({
  i18n: {
    paths: {
      en: '/voice-dictation-mac/',
      fr: '/dictee-vocale-mac/'
    }
  }
})

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')
const resultItems = computed(() => [
  t('macDictation.resultItems.0'),
  t('macDictation.resultItems.1'),
  t('macDictation.resultItems.2'),
  t('macDictation.resultItems.3')
])

useLocalizedPageSeo({
  route: 'macDictation',
  title: () => t('seo.macDictation.title'),
  description: () => t('seo.macDictation.description')
})
</script>

<template>
  <div class="min-h-screen bg-default text-highlighted">
    <SiteHeader />

    <main>
      <UContainer>
        <section class="max-w-4xl py-16 sm:py-24 lg:py-32">
          <UBadge
            color="primary"
            variant="subtle"
            size="lg"
          >
            {{ t('macDictation.eyebrow') }}
          </UBadge>
          <h1 class="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
            {{ t('macDictation.title') }}
          </h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            {{ t('macDictation.intro') }}
          </p>
          <div class="mt-9 flex flex-wrap gap-3">
            <UButton
              :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
              external
              size="xl"
            >
              {{ t('macDictation.downloadCta') }}
            </UButton>
            <UButton
              :href="getLocalizedAppPath('privacy', currentLocale, appBaseURL)"
              external
              size="xl"
              color="neutral"
              variant="outline"
            >
              {{ t('macDictation.privacyCta') }}
            </UButton>
          </div>
        </section>

        <section class="grid gap-8 border-y border-default py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              Entrevoix
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('macDictation.resultTitle') }}
            </h2>
            <p class="mt-5 leading-7 text-muted">
              {{ t('macDictation.resultDescription') }}
            </p>
          </div>
          <ul class="space-y-4">
            <li
              v-for="item in resultItems"
              :key="item"
              class="flex gap-3 rounded-2xl border border-default p-5"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-0.5 size-5 shrink-0 text-primary"
              />
              <span class="leading-7">{{ item }}</span>
            </li>
          </ul>
        </section>

        <section class="py-16 sm:py-24">
          <UCard class="bg-elevated">
            <div class="p-2 sm:p-6">
              <h2 class="text-3xl font-semibold tracking-tight">
                {{ t('macDictation.fitTitle') }}
              </h2>
              <p class="mt-5 max-w-3xl leading-7 text-muted">
                {{ t('macDictation.fitDescription') }}
              </p>
            </div>
          </UCard>
        </section>
      </UContainer>
    </main>

    <SiteFooter />
  </div>
</template>
