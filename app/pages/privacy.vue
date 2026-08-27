<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

definePageMeta({
  i18n: {
    paths: {
      en: '/privacy/',
      fr: '/confidentialite/'
    }
  }
})

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')
const facts = computed(() => [
  { icon: 'i-lucide-key-round', title: t('privacyPage.facts.keys.title'), description: t('privacyPage.facts.keys.description') },
  { icon: 'i-lucide-trash-2', title: t('privacyPage.facts.audio.title'), description: t('privacyPage.facts.audio.description') },
  { icon: 'i-lucide-route', title: t('privacyPage.facts.remote.title'), description: t('privacyPage.facts.remote.description') },
  { icon: 'i-lucide-laptop-minimal-check', title: t('privacyPage.facts.local.title'), description: t('privacyPage.facts.local.description') }
])

useLocalizedPageSeo({
  route: 'privacy',
  title: () => t('seo.privacy.title'),
  description: () => t('seo.privacy.description')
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
            {{ t('privacyPage.eyebrow') }}
          </UBadge>
          <h1 class="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
            {{ t('privacyPage.title') }}
          </h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            {{ t('privacyPage.intro') }}
          </p>
        </section>

        <section class="grid gap-4 border-y border-default py-16 sm:grid-cols-2 sm:py-24">
          <UCard
            v-for="fact in facts"
            :key="fact.title"
            class="h-full"
          >
            <UIcon
              :name="fact.icon"
              class="size-6 text-primary"
            />
            <h2 class="mt-5 text-xl font-semibold">
              {{ fact.title }}
            </h2>
            <p class="mt-3 leading-7 text-muted">
              {{ fact.description }}
            </p>
          </UCard>
        </section>

        <section class="py-16 sm:py-24">
          <UCard class="bg-elevated">
            <div class="p-2 sm:p-6">
              <h2 class="text-3xl font-semibold tracking-tight">
                {{ t('privacyPage.boundaryTitle') }}
              </h2>
              <p class="mt-5 max-w-3xl leading-7 text-muted">
                {{ t('privacyPage.boundaryDescription') }}
              </p>
              <UButton
                :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
                external
                class="mt-8"
                size="lg"
              >
                {{ t('privacyPage.downloadCta') }}
              </UButton>
            </div>
          </UCard>
        </section>
      </UContainer>
    </main>

    <SiteFooter />
  </div>
</template>
