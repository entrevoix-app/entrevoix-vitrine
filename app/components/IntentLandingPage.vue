<script setup lang="ts">
import { getIntentPage, type IntentPageKey } from '~/data/intent-pages'

const props = defineProps<{ page: IntentPageKey }>()
const { locale } = useI18n()
const content = computed(() => getIntentPage(locale.value, props.page))
const config = useRuntimeConfig()
const route = useRoute()
const normalizedBaseURL = config.app.baseURL.endsWith('/') ? config.app.baseURL.slice(0, -1) : config.app.baseURL
const canonicalPath = computed(() => route.path.endsWith('/') ? route.path : `${route.path}/`)
const englishPath = computed(() => canonicalPath.value.startsWith('/fr/') ? canonicalPath.value.slice(3) : canonicalPath.value)
const frenchPath = computed(() => canonicalPath.value.startsWith('/fr/') ? canonicalPath.value : `/fr${canonicalPath.value}`)
const canonicalUrl = computed(() => `${config.public.siteUrl}${canonicalPath.value}`)
const ctaHref = computed(() => {
  if (content.value.cta.href.startsWith('http')) return content.value.cta.href
  const localizedPath = locale.value === 'fr'
    ? ({ '/macos/': '/fr/dictee-vocale-mac/', '/telecharger/': '/fr/telecharger/', '/confidentialite/': '/fr/confidentialite/', '/fonctionnalites/confidentialite/': '/fr/fonctionnalites/confidentialite/' }[content.value.cta.href] ?? `/fr${content.value.cta.href}`)
    : content.value.cta.href
  return `${normalizedBaseURL}${localizedPath}`
})
const labels = computed(() => locale.value === 'fr' ? { demo: 'Démonstration', placeholder: 'Emplacement réservé à une démonstration réellement produite et vérifiée — aucune capture produit n’est simulée ici.', faq: 'Questions fréquentes', sources: 'Sources officielles' } : { demo: 'Demonstration', placeholder: 'Reserved for a real, verified demonstration — no product screenshot is simulated here.', faq: 'Frequently asked questions', sources: 'Official sources' })

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    { rel: 'alternate', hreflang: 'en', href: `${config.public.siteUrl}${englishPath.value}` },
    { rel: 'alternate', hreflang: 'fr', href: `${config.public.siteUrl}${frenchPath.value}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${config.public.siteUrl}${englishPath.value}` }
  ],
  script: [
    {
      key: 'breadcrumb-list',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Entrevoix',
            'item': locale.value === 'fr' ? `${config.public.siteUrl}/fr/` : `${config.public.siteUrl}/`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': content.value.title,
            'item': canonicalUrl.value
          }
        ]
      })
    }
  ]
}))
useSeoMeta({ title: () => `${content.value.title} — Entrevoix`, description: () => content.value.description, ogTitle: () => content.value.title, ogDescription: () => content.value.description, twitterCard: 'summary' })
</script>

<template>
  <div class="min-h-screen bg-default text-highlighted">
    <SiteHeader />
    <main id="main-content">
      <UContainer>
        <section class="max-w-4xl py-16 sm:py-24 lg:py-28">
          <p class="section-label">
            {{ content.eyebrow }}
          </p><h1 class="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {{ content.title }}
          </h1><p class="mt-6 max-w-3xl text-lg leading-8 text-muted sm:text-xl">
            {{ content.description }}
          </p><UButton
            :href="ctaHref"
            external
            size="xl"
            class="mt-9"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ content.cta.label }}
          </UButton><p
            v-if="content.note"
            class="mt-5 max-w-3xl text-sm leading-6 text-muted"
          >
            {{ content.note }}
          </p>
        </section>
        <section class="border-y border-default py-16 sm:py-20">
          <h2 class="text-3xl font-semibold tracking-tight">
            {{ content.proofTitle }}
          </h2><ul class="mt-8 grid gap-4 md:grid-cols-3">
            <li
              v-for="item in content.proof"
              :key="item"
              class="rounded-2xl border border-default bg-elevated/40 p-5 leading-7"
            >
              <UIcon
                name="i-lucide-check"
                class="mb-4 size-5 text-primary"
              />{{ item }}
            </li>
          </ul>
        </section>
        <section class="py-16 sm:py-20">
          <div class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p class="section-label">
                {{ labels.demo }}
              </p><h2 class="mt-3 text-3xl font-semibold tracking-tight">
                {{ content.demoTitle }}
              </h2><p class="mt-5 leading-7 text-muted">
                {{ content.demoBrief }}
              </p>
            </div><figure class="rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 sm:p-10">
              <UIcon
                name="i-lucide-image-plus"
                class="size-9 text-primary"
              /><figcaption class="mt-5 text-lg font-semibold">
                {{ content.demoPlaceholder }}
              </figcaption><p class="mt-3 text-sm leading-6 text-muted">
                {{ labels.placeholder }}
              </p>
            </figure>
          </div>
        </section>
        <section
          v-if="content.comparison"
          class="py-16 sm:py-20"
        >
          <div class="overflow-x-auto rounded-2xl border border-default">
            <table class="min-w-[680px] w-full text-left text-sm">
              <thead class="bg-elevated text-muted">
                <tr>
                  <th
                    v-for="header in content.comparison.headers"
                    :key="header"
                    class="p-4 font-semibold"
                  >
                    {{ header }}
                  </th>
                </tr>
              </thead><tbody>
                <tr
                  v-for="row in content.comparison.rows"
                  :key="row[0]"
                  class="border-t border-default align-top"
                >
                  <th class="p-4 font-medium">
                    {{ row[0] }}
                  </th><td
                    v-for="cell in row.slice(1)"
                    :key="cell"
                    class="p-4 leading-6 text-muted"
                  >
                    {{ cell }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section class="border-t border-default py-16 sm:py-20">
          <p class="section-label">
            {{ labels.faq }}
          </p><div class="mt-6 grid gap-4 lg:grid-cols-2">
            <UCard
              v-for="item in content.faq"
              :key="item.question"
              class="h-full"
            >
              <h2 class="text-lg font-semibold">
                {{ item.question }}
              </h2><p class="mt-3 leading-7 text-muted">
                {{ item.answer }}
              </p>
            </UCard>
          </div>
        </section>
        <section
          v-if="content.sources?.length"
          class="border-t border-default pb-16 pt-10 sm:pb-20"
        >
          <h2 class="text-xl font-semibold">
            {{ labels.sources }}
          </h2><ul class="mt-4 space-y-2 text-sm">
            <li
              v-for="source in content.sources"
              :key="source.href"
            >
              <a
                :href="source.href"
                target="_blank"
                rel="noreferrer"
                class="text-primary underline underline-offset-4"
              >{{ source.label }}</a>
            </li>
          </ul>
        </section>
      </UContainer>
    </main>
    <SiteFooter />
  </div>
</template>
