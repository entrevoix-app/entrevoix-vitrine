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
  const normalizedSiteUrl = computed(() => siteUrl.replace(/\/$/, ''))
  const canonicalUrl = computed(() => getLocalizedCanonicalUrl(route, currentLocale.value, siteUrl))
  const downloadUrl = computed(() => getLocalizedCanonicalUrl('download', currentLocale.value, siteUrl))
  const imageUrl = computed(() => `${normalizedSiteUrl.value}/entrevoix-waveform.png`)

  useHead(() => ({
    htmlAttrs: { lang: locale.value },
    link: [
      { rel: 'icon', type: 'image/png', href: `${appBaseURL}entrevoix-waveform-64.png` },
      { rel: 'canonical', href: canonicalUrl.value },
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
    ogImage: imageUrl,
    twitterCard: 'summary',
    twitterImage: imageUrl
  })

  useHead(() => ({
    script: [
      {
        key: 'software-application',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          'name': 'Entrevoix',
          'description': description(),
          'applicationCategory': 'UtilitiesApplication',
          'operatingSystem': 'macOS',
          'inLanguage': currentLocale.value,
          'url': canonicalUrl.value,
          'downloadUrl': downloadUrl.value,
          'image': imageUrl.value
        })
      }
    ]
  }))
}
