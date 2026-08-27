export const localizedRoutes = {
  home: {
    en: '/',
    fr: '/fr/'
  },
  macDictation: {
    en: '/voice-dictation-mac/',
    fr: '/fr/dictee-vocale-mac/'
  },
  privacy: {
    en: '/privacy/',
    fr: '/fr/confidentialite/'
  },
  download: {
    en: '/download/',
    fr: '/fr/telecharger/'
  }
} as const

export type LocaleCode = keyof typeof localizedRoutes.home
export type LocalizedRoute = keyof typeof localizedRoutes

export function getLocalizedPath(route: LocalizedRoute, locale: LocaleCode) {
  return localizedRoutes[route][locale]
}

export function getLocalizedAppPath(route: LocalizedRoute, locale: LocaleCode, appBaseURL = '/') {
  const normalizedBaseURL = appBaseURL.endsWith('/') ? appBaseURL.slice(0, -1) : appBaseURL

  return `${normalizedBaseURL}${getLocalizedPath(route, locale)}` || '/'
}

export function getLocalizedCanonicalUrl(route: LocalizedRoute, locale: LocaleCode, siteUrl: string) {
  return `${siteUrl.replace(/\/$/, '')}${localizedRoutes[route][locale]}`
}
