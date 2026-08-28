<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode, type LocalizedRoute } from '~/utils/localized-routes'

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const isFrench = computed(() => locale.value === 'fr')
const currentLocale = computed<LocaleCode>(() => isFrench.value ? 'fr' : 'en')
const logoPath = `${appBaseURL}entrevoix-waveform-64.png`
const englishPath = getLocalizedAppPath('home', 'en', appBaseURL)
const frenchPath = getLocalizedAppPath('home', 'fr', appBaseURL)
const normalizedBaseURL = appBaseURL.endsWith('/') ? appBaseURL.slice(0, -1) : appBaseURL
const sitePath = (path: string) => `${normalizedBaseURL}${path}`
const localizedSitePath = (path: string) => sitePath(isFrench.value ? `/fr${path}` : path)
type NavigationItem = { label: string, route: LocalizedRoute } | { label: string, href: string }

const navigation = computed<NavigationItem[]>(() => [
  { route: 'macDictation' as const, label: t('nav.macDictation') },
  { href: '/fonctionnalites/nettoyage-du-texte/', label: t('nav.features') },
  { href: '/tarifs/', label: t('nav.pricing') },
  { route: 'privacy' as const, label: t('nav.privacy') },
  { route: 'download' as const, label: t('nav.download') }
])

function navigationPath(item: NavigationItem) {
  return 'route' in item ? getLocalizedAppPath(item.route, currentLocale.value, appBaseURL) : localizedSitePath(item.href)
}
</script>

<template>
  <header class="border-b border-default bg-default/90 backdrop-blur">
    <UContainer class="flex min-h-18 items-center justify-between gap-4 py-3">
      <a
        :href="getLocalizedAppPath('home', currentLocale, appBaseURL)"
        class="flex shrink-0 items-center gap-3 font-semibold tracking-tight"
      >
        <img
          :src="logoPath"
          alt=""
          class="size-8"
          aria-hidden="true"
        >
        <span>Entrevoix</span>
      </a>

      <nav
        :aria-label="t('nav.label')"
        class="hidden items-center gap-1 md:flex"
      >
        <UButton
          v-for="item in navigation"
          :key="item.label"
          :href="navigationPath(item)"
          external
          color="neutral"
          variant="ghost"
          size="sm"
        >
          {{ item.label }}
        </UButton>
      </nav>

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
          :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
          external
          class="hidden sm:inline-flex"
          size="sm"
        >
          {{ t('nav.download') }}
        </UButton>
      </div>
    </UContainer>
  </header>
</template>
