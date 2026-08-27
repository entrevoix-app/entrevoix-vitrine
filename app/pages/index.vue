<script setup lang="ts">
import { getLocalizedAppPath, getLocalizedCanonicalUrl, type LocaleCode } from '~/utils/localized-routes'

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const siteUrl = useRuntimeConfig().public.siteUrl

const isFrench = computed(() => locale.value === 'fr')
const currentLocale = computed<LocaleCode>(() => isFrench.value ? 'fr' : 'en')
const englishPath = getLocalizedAppPath('home', 'en', appBaseURL)
const frenchPath = getLocalizedAppPath('home', 'fr', appBaseURL)
const features = computed(() => [
  { icon: 'i-lucide-key-round', title: t('features.choice.title'), description: t('features.choice.description') },
  { icon: 'i-lucide-shield-check', title: t('features.privacy.title'), description: t('features.privacy.description') },
  { icon: 'i-lucide-sparkles', title: t('features.flow.title'), description: t('features.flow.description') }
])
const steps = computed(() => [
  t('how.steps.capture'),
  t('how.steps.transcribe'),
  t('how.steps.deliver')
])

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  link: [
    { rel: 'icon', type: 'image/png', href: `${appBaseURL}entrevoix-waveform.png` },
    { rel: 'canonical', href: getLocalizedCanonicalUrl('home', currentLocale.value, siteUrl) },
    { rel: 'alternate', hreflang: 'en', href: getLocalizedCanonicalUrl('home', 'en', siteUrl) },
    { rel: 'alternate', hreflang: 'fr', href: getLocalizedCanonicalUrl('home', 'fr', siteUrl) },
    { rel: 'alternate', hreflang: 'x-default', href: getLocalizedCanonicalUrl('home', 'en', siteUrl) }
  ]
}))

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
  ogImage: '/entrevoix-waveform.png',
  twitterCard: 'summary'
})
</script>

<template>
  <div class="min-h-screen bg-default text-highlighted">
    <UContainer>
      <header class="flex items-center justify-between py-5 sm:py-6">
        <a
          :href="isFrench ? frenchPath : englishPath"
          class="flex items-center gap-3 font-semibold tracking-tight"
        >
          <img
            src="/entrevoix-waveform.png"
            alt=""
            class="size-9"
            aria-hidden="true"
          >
          <span>Entrevoix</span>
        </a>
        <div class="flex items-center gap-1">
          <UButton
            :href="englishPath"
            external
            :variant="isFrench ? 'ghost' : 'soft'"
            color="neutral"
            size="sm"
            :aria-label="t('nav.switchToEnglish')"
            :aria-current="isFrench ? undefined : 'page'"
          >
            EN
          </UButton>
          <UButton
            :href="frenchPath"
            external
            :variant="isFrench ? 'soft' : 'ghost'"
            color="neutral"
            size="sm"
            :aria-label="t('nav.switchToFrench')"
            :aria-current="isFrench ? 'page' : undefined"
          >
            FR
          </UButton>
          <UButton
            to="https://github.com/entrevoix-app"
            target="_blank"
            icon="i-simple-icons-github"
            color="neutral"
            variant="ghost"
            :aria-label="t('nav.github')"
          />
        </div>
      </header>
    </UContainer>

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
                to="#privacy"
                size="xl"
                trailing-icon="i-lucide-arrow-down"
              >
                {{ t('hero.privacyCta') }}
              </UButton>
              <UButton
                to="https://github.com/entrevoix-app/entrevoix-macos"
                target="_blank"
                size="xl"
                color="neutral"
                variant="outline"
                icon="i-simple-icons-github"
              >
                {{ t('hero.githubCta') }}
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
        </UContainer>
      </section>

      <UContainer>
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

      <section
        id="privacy"
        class="bg-primary text-white"
      >
        <UContainer class="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div>
            <p class="text-sm font-semibold tracking-wide text-primary-100 uppercase">
              {{ t('privacy.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {{ t('privacy.title') }}
            </h2>
            <p class="mt-5 max-w-2xl text-lg leading-8 text-primary-100">
              {{ t('privacy.description') }}
            </p>
          </div>
          <ul class="space-y-4">
            <li
              v-for="item in [t('privacy.items.keys'), t('privacy.items.audio'), t('privacy.items.control')]"
              :key="item"
              class="flex gap-3 text-primary-50"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-1 size-5 shrink-0"
              />
              <span class="leading-7">{{ item }}</span>
            </li>
          </ul>
        </UContainer>
      </section>

      <UContainer>
        <section class="py-16 sm:py-24">
          <UCard class="overflow-hidden bg-elevated">
            <div class="grid gap-8 p-2 md:grid-cols-[1.2fr_.8fr] md:items-center">
              <div class="p-5 sm:p-8">
                <p class="text-sm font-semibold tracking-wide text-primary uppercase">
                  {{ t('platforms.eyebrow') }}
                </p>
                <h2 class="mt-3 text-3xl font-semibold tracking-tight">
                  {{ t('platforms.title') }}
                </h2>
                <p class="mt-4 leading-7 text-muted">
                  {{ t('platforms.description') }}
                </p>
              </div>
              <div class="flex flex-wrap gap-3 p-5 sm:p-8">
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
            </div>
          </UCard>
        </section>
      </UContainer>
    </main>

    <footer class="border-t border-default">
      <UContainer class="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} Entrevoix</p>
        <NuxtLink
          to="https://github.com/entrevoix-app"
          target="_blank"
          class="hover:text-highlighted"
        >{{ t('footer.github') }}</NuxtLink>
      </UContainer>
    </footer>
  </div>
</template>
