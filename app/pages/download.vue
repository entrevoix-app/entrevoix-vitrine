<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

definePageMeta({
  i18n: {
    paths: {
      en: '/download/',
      fr: '/telecharger/'
    }
  }
})

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')
const iphonePath = computed(() => `${appBaseURL}${currentLocale.value === 'fr' ? 'fr/' : ''}iphone/`)
const requirements = computed(() => [
  t('downloadPage.requirements.0'),
  t('downloadPage.requirements.1'),
  t('downloadPage.requirements.2'),
  t('downloadPage.requirements.3')
])
const firstSteps = computed(() => [
  t('downloadPage.firstSteps.0'),
  t('downloadPage.firstSteps.1'),
  t('downloadPage.firstSteps.2')
])
const releaseUrl = 'https://github.com/entrevoix-app/entrevoix-macos/releases/latest'
const sourceUrl = 'https://github.com/entrevoix-app/entrevoix-macos'

useLocalizedPageSeo({
  route: 'download',
  title: () => t('seo.download.title'),
  description: () => t('seo.download.description')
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
            {{ t('downloadPage.eyebrow') }}
          </UBadge>
          <h1 class="mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
            {{ t('downloadPage.title') }}
          </h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            {{ t('downloadPage.intro') }}
          </p>
          <UButton
            :to="releaseUrl"
            target="_blank"
            size="xl"
            trailing-icon="i-lucide-external-link"
            class="mt-9"
          >
            {{ t('downloadPage.downloadCta') }}
          </UButton>
        </section>

        <section class="border-t border-default py-12 sm:py-16">
          <div class="grid gap-6 rounded-3xl border border-default bg-elevated/40 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <p class="text-sm font-semibold tracking-wide text-primary uppercase">
                iPhone
              </p>
              <h2 class="mt-2 text-2xl font-semibold tracking-tight">
                {{ t('downloadPage.iphoneTitle') }}
              </h2>
              <p class="mt-3 max-w-2xl leading-7 text-muted">
                {{ t('downloadPage.iphoneDescription') }}
              </p>
            </div>
            <UButton
              :href="iphonePath"
              external
              color="neutral"
              variant="outline"
            >
              {{ t('downloadPage.iphoneCta') }}
            </UButton>
          </div>
        </section>

        <section class="grid gap-8 border-y border-default py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              macOS
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight">
              {{ t('downloadPage.requirementsTitle') }}
            </h2>
            <ul class="mt-6 space-y-4">
              <li
                v-for="item in requirements"
                :key="item"
                class="flex gap-3"
              >
                <UIcon
                  name="i-lucide-check"
                  class="mt-1 size-5 shrink-0 text-primary"
                />
                <span class="leading-7 text-muted">{{ item }}</span>
              </li>
            </ul>
          </div>
          <div>
            <p class="text-sm font-semibold tracking-wide text-primary uppercase">
              01
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight">
              {{ t('downloadPage.firstTitle') }}
            </h2>
            <ol class="mt-6 space-y-4">
              <li
                v-for="(step, index) in firstSteps"
                :key="step"
                class="flex gap-3"
              >
                <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">{{ index + 1 }}</span>
                <span class="leading-7 text-muted">{{ step }}</span>
              </li>
            </ol>
          </div>
        </section>

        <section class="py-16 sm:py-24">
          <UCard class="bg-elevated">
            <div class="grid gap-8 p-2 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
              <div>
                <h2 class="text-3xl font-semibold tracking-tight">
                  {{ t('downloadPage.measurementTitle') }}
                </h2>
                <p class="mt-5 max-w-3xl leading-7 text-muted">
                  {{ t('downloadPage.measurementDescription') }}
                </p>
              </div>
              <div class="flex flex-wrap gap-3 sm:justify-end">
                <UButton
                  :to="sourceUrl"
                  target="_blank"
                  color="neutral"
                  variant="outline"
                  icon="i-simple-icons-github"
                >
                  {{ t('downloadPage.sourceCta') }}
                </UButton>
                <UButton
                  :href="getLocalizedAppPath('privacy', currentLocale, appBaseURL)"
                  external
                  color="neutral"
                  variant="ghost"
                >
                  {{ t('nav.privacy') }}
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
