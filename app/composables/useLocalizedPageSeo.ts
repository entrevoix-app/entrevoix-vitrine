import { getLocalizedCanonicalUrl, type LocalizedRoute, type LocaleCode } from '~/utils/localized-routes'

interface LocalizedPageSeoOptions {
  route: LocalizedRoute
  title: () => string
  description: () => string
}

export function useLocalizedPageSeo({ route, title, description }: LocalizedPageSeoOptions) {
  const { locale } = useI18n()
  const appBaseURL = useRuntimeConfig().app.baseURL
  const siteUrl = useRuntimeConfig().public.siteUrl
  const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')

  useHead(() => ({
    htmlAttrs: { lang: locale.value },
    link: [
      { rel: 'icon', type: 'image/png', href: `${appBaseURL}entrevoix-waveform.png` },
      { rel: 'canonical', href: getLocalizedCanonicalUrl(route, currentLocale.value, siteUrl) },
      { rel: 'alternate', hreflang: 'en', href: getLocalizedCanonicalUrl(route, 'en', siteUrl) },
      { rel: 'alternate', hreflang: 'fr', href: getLocalizedCanonicalUrl(route, 'fr', siteUrl) },
      { rel: 'alternate', hreflang: 'x-default', href: getLocalizedCanonicalUrl(route, 'en', siteUrl) }
    ]
  }))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: '/entrevoix-waveform.png',
    twitterCard: 'summary'
  })
}
