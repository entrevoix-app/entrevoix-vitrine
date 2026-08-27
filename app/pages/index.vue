<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')
const features = computed(() => [
  { icon: 'i-lucide-key-round', title: t('features.shortcut.title'), description: t('features.shortcut.description') },
  { icon: 'i-lucide-sparkles', title: t('features.cleanup.title'), description: t('features.cleanup.description') },
  { icon: 'i-lucide-send', title: t('features.delivery.title'), description: t('features.delivery.description') }
])
const proof = computed(() => [
  { icon: 'i-lucide-user-round-x', title: t('proof.account.title'), description: t('proof.account.description') },
  { icon: 'i-lucide-sliders-horizontal', title: t('proof.provider.title'), description: t('proof.provider.description') },
  { icon: 'i-lucide-clipboard-check', title: t('proof.delivery.title'), description: t('proof.delivery.description') }
])
const steps = computed(() => [t('how.steps.capture'), t('how.steps.transcribe'), t('how.steps.deliver')])
const faqs = computed(() => [
  { question: t('faq.privacy.question'), answer: t('faq.privacy.answer') },
  { question: t('faq.local.question'), answer: t('faq.local.answer') },
  { question: t('faq.price.question'), answer: t('faq.price.answer') }
])

useLocalizedPageSeo({
  route: 'home',
  title: () => t('seo.title'),
  description: () => t('seo.description')
})
</script>

<template>
  <div class="min-h-screen bg-default text-highlighted">
    <SiteHeader />

    <main>
      <UContainer>
        <section class="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-32">
          <div>
            <UBadge
              color="primary"
              variant="subtle"
              size="lg"
              class="mb-6"
            >
              {{ t('hero.eyebrow') }}
            </UBadge>
            <h1 class="max-w-3xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {{ t('hero.title') }}
            </h1>
            <p class="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              {{ t('hero.description') }}
            </p>
            <div class="mt-9 flex flex-wrap gap-3">
              <UButton
                :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
                external
                size="xl"
                trailing-icon="i-lucide-arrow-right"
              >
                {{ t('hero.downloadCta') }}
              </UButton>
              <UButton
                :href="getLocalizedAppPath('macDictation', currentLocale, appBaseURL)"
                external
                size="xl"
                color="neutral"
                variant="outline"
              >
                {{ t('hero.learnCta') }}
              </UButton>
            </div>
          </div>
          <UCard class="hero-card overflow-hidden border-primary/20 bg-primary/5 shadow-2xl shadow-primary/10">
            <div class="flex min-h-72 flex-col items-center justify-center text-center sm:min-h-80">
              <img
                src="/entrevoix-waveform.png"
                alt=""
                class="size-32 drop-shadow-xl"
                aria-hidden="true"
              >
              <p class="mt-7 max-w-xs text-lg font-medium">
                {{ t('hero.card') }}
              </p>
            </div>
          </UCard>
        </section>
      </UContainer>

      <section class="border-y border-default bg-elevated/50">
        <UContainer class="py-16 sm:py-24">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              {{ t('proof.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('proof.title') }}
            </h2>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            <UCard
              v-for="item in proof"
              :key="item.title"
              class="h-full"
            >
              <UIcon
                :name="item.icon"
                class="size-6 text-primary"
              />
              <h3 class="mt-5 text-lg font-semibold">
                {{ item.title }}
              </h3>
              <p class="mt-2 leading-7 text-muted">
                {{ item.description }}
              </p>
            </UCard>
          </div>
        </UContainer>
      </section>

      <UContainer>
        <section class="py-16 sm:py-24">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              {{ t('features.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('features.title') }}
            </h2>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            <UCard
              v-for="feature in features"
              :key="feature.title"
              class="h-full"
            >
              <UIcon
                :name="feature.icon"
                class="size-6 text-primary"
              />
              <h3 class="mt-5 text-lg font-semibold">
                {{ feature.title }}
              </h3>
              <p class="mt-2 leading-7 text-muted">
                {{ feature.description }}
              </p>
            </UCard>
          </div>
        </section>

        <section class="py-16 sm:py-24">
          <div class="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p class="text-sm font-semibold tracking-wide text-primary uppercase">
                {{ t('how.eyebrow') }}
              </p>
              <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {{ t('how.title') }}
              </h2>
              <p class="mt-5 leading-7 text-muted">
                {{ t('how.description') }}
              </p>
            </div>
            <ol class="space-y-5">
              <li
                v-for="(step, index) in steps"
                :key="step"
                class="flex gap-5 rounded-2xl border border-default p-5 sm:p-6"
              >
                <span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">0{{ index + 1 }}</span>
                <p class="pt-1 leading-7">
                  {{ step }}
                </p>
              </li>
            </ol>
          </div>
        </section>
      </UContainer>

      <section class="bg-primary text-white">
        <UContainer class="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div>
            <p class="text-sm font-semibold tracking-wide text-primary-100 uppercase">
              {{ t('platforms.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('platforms.title') }}
            </h2>
            <p class="mt-5 max-w-2xl text-lg leading-8 text-primary-100">
              {{ t('platforms.description') }}
            </p>
          </div>
          <div class="flex flex-wrap gap-3">
            <UBadge
              size="lg"
              color="neutral"
              variant="subtle"
              icon="i-lucide-monitor"
            >
              {{ t('platforms.macos') }}
            </UBadge>
            <UBadge
              size="lg"
              color="neutral"
              variant="subtle"
              icon="i-lucide-smartphone"
            >
              {{ t('platforms.ios') }}
            </UBadge>
            <UBadge
              size="lg"
              color="neutral"
              variant="subtle"
              icon="i-lucide-tablet"
            >
              {{ t('platforms.ipados') }}
            </UBadge>
          </div>
        </UContainer>
      </section>

      <UContainer>
        <section class="py-16 sm:py-24">
          <div class="max-w-2xl">
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              {{ t('faq.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('faq.title') }}
            </h2>
          </div>
          <div class="mt-10 grid gap-4 lg:grid-cols-3">
            <UCard
              v-for="faq in faqs"
              :key="faq.question"
              class="h-full"
            >
              <h3 class="text-lg font-semibold">
                {{ faq.question }}
              </h3>
              <p class="mt-3 leading-7 text-muted">
                {{ faq.answer }}
              </p>
            </UCard>
          </div>
        </section>

        <section class="pb-16 sm:pb-24">
          <UCard class="overflow-hidden bg-elevated">
            <div class="grid gap-8 p-6 md:grid-cols-[1.2fr_.8fr] md:items-center sm:p-10">
              <div>
                <h2 class="text-3xl font-semibold tracking-tight">
                  {{ t('finalCta.title') }}
                </h2>
                <p class="mt-4 max-w-2xl leading-7 text-muted">
                  {{ t('finalCta.description') }}
                </p>
              </div>
              <div class="md:text-right">
                <UButton
                  :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
                  external
                  size="xl"
                >
                  {{ t('finalCta.cta') }}
                </UButton>
              </div>
            </div>
          </UCard>
        </section>
      </UContainer>
    </main>

    <SiteFooter />
  </div>
</template>
