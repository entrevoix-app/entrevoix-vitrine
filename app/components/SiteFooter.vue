<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

const { t, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')
const normalizedBaseURL = appBaseURL.endsWith('/') ? appBaseURL.slice(0, -1) : appBaseURL
const sitePath = (path: string) => `${normalizedBaseURL}${path}`
const localizedSitePath = (path: string) => sitePath(currentLocale.value === 'fr' ? `/fr${path}` : path)
</script>

<template>
  <footer class="border-t border-default">
    <UContainer class="flex flex-col gap-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {{ new Date().getFullYear() }} Entrevoix</p>
      <nav
        :aria-label="t('footer.label')"
        class="flex flex-wrap gap-x-5 gap-y-2"
      >
        <a
          :href="getLocalizedAppPath('macDictation', currentLocale, appBaseURL)"
          class="hover:text-highlighted"
        >{{ t('nav.macDictation') }}</a>
        <a
          :href="getLocalizedAppPath('privacy', currentLocale, appBaseURL)"
          class="hover:text-highlighted"
        >{{ t('nav.privacy') }}</a>
        <a
          :href="getLocalizedAppPath('download', currentLocale, appBaseURL)"
          class="hover:text-highlighted"
        >{{ t('nav.download') }}</a>
        <a
          :href="localizedSitePath('/aide/')"
          class="hover:text-highlighted"
        >{{ t('nav.help') }}</a>
        <a
          :href="localizedSitePath('/changelog/')"
          class="hover:text-highlighted"
        >{{ t('nav.changelog') }}</a>
        <NuxtLink
          to="https://github.com/entrevoix-app"
          target="_blank"
          class="hover:text-highlighted"
        >{{ t('footer.github') }}</NuxtLink>
      </nav>
    </UContainer>
  </footer>
</template>
