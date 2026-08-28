<script setup lang="ts">
import { getLocalizedAppPath, type LocaleCode } from '~/utils/localized-routes'

type Card = { icon: string, title: string, description: string }

const { t, tm, rt, locale } = useI18n()
const appBaseURL = useRuntimeConfig().app.baseURL
const currentLocale = computed<LocaleCode>(() => locale.value === 'fr' ? 'fr' : 'en')

function message(value: unknown) {
  return rt(value as never)
}

function cards(key: string): Card[] {
  return (tm(key) as unknown as Record<string, unknown>[]).map(item => ({
    icon: message(item.icon),
    title: message(item.title),
    description: message(item.description)
  }))
}

const rapidProof = computed(() => cards('landing.rapidProof.items'))
const demoSteps = computed(() => (tm('landing.demo.steps') as unknown[]).map(message))
const benefits = computed(() => cards('landing.benefits.items'))
const useCases = computed(() => cards('landing.useCases.items'))
const workflow = computed(() => (tm('landing.workflow.steps') as unknown as Record<string, unknown>[]).map(item => ({
  title: message(item.title),
  description: message(item.description)
})))
const privacyFacts = computed(() => cards('landing.privacy.items'))
const comparison = computed(() => (tm('landing.comparison.rows') as unknown as Record<string, unknown>[]).map(item => ({
  criterion: message(item.criterion),
  entrevoix: message(item.entrevoix),
  apple: message(item.apple),
  alternatives: message(item.alternatives)
})))
const trust = computed(() => cards('landing.trust.items'))
const faqs = computed(() => (tm('landing.faq.items') as unknown as Record<string, unknown>[]).map(item => ({
  question: message(item.question),
  answer: message(item.answer)
})))
const downloadPath = computed(() => getLocalizedAppPath('download', currentLocale.value, appBaseURL))
const privacyPath = computed(() => getLocalizedAppPath('privacy', currentLocale.value, appBaseURL))

useLocalizedPageSeo({
  route: 'home',
  title: () => t('seo.title'),
  description: () => t('seo.description')
})
</script>

<template>
  <div class="min-h-screen bg-default text-highlighted">
    <SiteHeader />

    <main id="main-content">
      <UContainer>
        <section class="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:py-28">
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
            <div class="mt-8 flex flex-wrap gap-3">
              <UBadge
                icon="i-lucide-monitor"
                color="neutral"
                variant="subtle"
                size="lg"
              >
                {{ t('landing.hero.platform') }}
              </UBadge>
              <UBadge
                icon="i-lucide-languages"
                color="neutral"
                variant="subtle"
                size="lg"
              >
                {{ t('landing.hero.languages') }}
              </UBadge>
              <UBadge
                icon="i-lucide-lock-keyhole"
                color="neutral"
                variant="subtle"
                size="lg"
              >
                {{ t('landing.hero.privacy') }}
              </UBadge>
            </div>
            <div class="mt-9 flex flex-wrap gap-3">
              <UButton
                :href="downloadPath"
                external
                size="xl"
                trailing-icon="i-lucide-arrow-right"
              >
                {{ t('hero.downloadCta') }}
              </UButton>
              <UButton
                href="#demonstration"
                size="xl"
                color="neutral"
                variant="outline"
                trailing-icon="i-lucide-play"
              >
                {{ t('landing.hero.demoCta') }}
              </UButton>
            </div>
            <p class="mt-4 text-sm text-muted">
              {{ t('landing.hero.note') }}
            </p>
          </div>

          <div class="hero-window rounded-3xl border border-primary/20 p-3 shadow-2xl shadow-primary/10">
            <div class="rounded-2xl border border-default bg-default p-5 sm:p-7">
              <div class="flex items-center justify-between gap-3">
                <div
                  class="flex items-center gap-2"
                  aria-hidden="true"
                >
                  <span class="size-2.5 rounded-full bg-red-400" />
                  <span class="size-2.5 rounded-full bg-amber-400" />
                  <span class="size-2.5 rounded-full bg-emerald-400" />
                </div>
                <span class="text-xs font-medium text-muted">{{ t('landing.demo.app') }}</span>
              </div>
              <div class="mt-10 flex items-center gap-4">
                <span class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                  <UIcon
                    name="i-lucide-mic"
                    class="size-7"
                  />
                </span>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-primary">
                    {{ t('landing.hero.listening') }}
                  </p>
                  <div
                    class="mt-3 flex gap-1"
                    aria-hidden="true"
                  >
                    <span
                      v-for="height in [3, 6, 9, 5, 11, 7, 4]"
                      :key="height"
                      class="wave-bar"
                      :style="{ height: `${height * 2}px` }"
                    />
                  </div>
                </div>
              </div>
              <p class="mt-8 text-lg leading-8">
                {{ t('landing.demo.cleaned') }}
              </p>
              <div class="mt-8 flex items-center gap-3 rounded-xl bg-elevated px-4 py-3 text-sm text-muted">
                <UIcon
                  name="i-lucide-arrow-right-to-line"
                  class="size-5 text-primary"
                />
                <span>{{ t('landing.hero.inserted') }}</span>
              </div>
            </div>
          </div>
        </section>
      </UContainer>

      <section class="border-y border-default bg-elevated/40">
        <UContainer class="py-12 sm:py-16">
          <div class="grid gap-5 md:grid-cols-4">
            <div
              v-for="item in rapidProof"
              :key="item.title"
              class="flex gap-3 border-l-2 border-primary/30 pl-4"
            >
              <UIcon
                :name="item.icon"
                class="mt-0.5 size-5 shrink-0 text-primary"
              />
              <div>
                <p class="font-semibold">
                  {{ item.title }}
                </p>
                <p class="mt-1 text-sm leading-6 text-muted">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>
        </UContainer>
      </section>

      <UContainer>
        <section
          id="demonstration"
          class="scroll-mt-8 py-18 sm:py-28"
        >
          <div class="max-w-3xl">
            <p class="section-label">
              {{ t('landing.demo.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.demo.title') }}
            </h2>
            <p class="mt-5 text-lg leading-8 text-muted">
              {{ t('landing.demo.intro') }}
            </p>
          </div>
          <div class="mt-12 grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
            <ol
              class="space-y-3"
              :aria-label="t('landing.demo.stepsLabel')"
            >
              <li
                v-for="(step, index) in demoSteps"
                :key="step"
                class="demo-step"
              >
                <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{{ index + 1 }}</span>
                <span>{{ step }}</span>
              </li>
            </ol>
            <figure class="overflow-hidden rounded-3xl border border-default bg-elevated p-5 shadow-xl shadow-slate-950/5 sm:p-8">
              <figcaption class="sr-only">
                {{ t('landing.demo.caption') }}
              </figcaption>
              <div class="flex items-center justify-between gap-4 border-b border-default pb-5">
                <div class="flex items-center gap-3">
                  <span class="flex size-10 items-center justify-center rounded-xl bg-primary text-white"><UIcon
                    name="i-lucide-mic"
                    class="size-5"
                  /></span>
                  <div>
                    <p class="font-semibold">
                      Entrevoix
                    </p>
                    <p class="text-sm text-muted">
                      {{ t('landing.demo.status') }}
                    </p>
                  </div>
                </div>
                <UBadge
                  color="primary"
                  variant="subtle"
                >
                  {{ t('landing.demo.complete') }}
                </UBadge>
              </div>
              <div class="grid gap-4 py-6 sm:grid-cols-2">
                <div class="rounded-2xl border border-default bg-default p-5">
                  <p class="text-xs font-bold tracking-wider text-muted uppercase">
                    {{ t('landing.demo.rawLabel') }}
                  </p>
                  <p class="mt-4 leading-7 text-muted">
                    “{{ t('landing.demo.raw') }}”
                  </p>
                </div>
                <div class="rounded-2xl bg-primary p-5 text-white">
                  <p class="text-xs font-bold tracking-wider text-primary-100 uppercase">
                    {{ t('landing.demo.resultLabel') }}
                  </p>
                  <p class="mt-4 whitespace-pre-line leading-7">
                    {{ t('landing.demo.cleaned') }}
                  </p>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-primary/35 bg-default px-4 py-3 text-sm">
                <UIcon
                  name="i-lucide-mail"
                  class="size-5 text-primary"
                />
                <span>{{ t('landing.demo.delivery') }}</span>
              </div>
              <p class="mt-5 text-sm leading-6 text-muted">
                {{ t('landing.demo.accessibilityNote') }}
              </p>
            </figure>
          </div>
        </section>

        <section class="py-18 sm:py-28">
          <div class="max-w-3xl">
            <p class="section-label">
              {{ t('landing.benefits.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.benefits.title') }}
            </h2>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            <UCard
              v-for="benefit in benefits"
              :key="benefit.title"
              class="h-full"
            >
              <UIcon
                :name="benefit.icon"
                class="size-6 text-primary"
              />
              <h3 class="mt-5 text-xl font-semibold">
                {{ benefit.title }}
              </h3>
              <p class="mt-3 leading-7 text-muted">
                {{ benefit.description }}
              </p>
            </UCard>
          </div>
        </section>

        <section class="py-18 sm:py-28">
          <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div class="max-w-3xl">
              <p class="section-label">
                {{ t('landing.useCases.eyebrow') }}
              </p>
              <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                {{ t('landing.useCases.title') }}
              </h2>
            </div>
            <p class="max-w-md leading-7 text-muted">
              {{ t('landing.useCases.description') }}
            </p>
          </div>
          <div class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div
              v-for="item in useCases"
              :key="item.title"
              class="rounded-2xl border border-default p-5"
            >
              <UIcon
                :name="item.icon"
                class="size-5 text-primary"
              />
              <h3 class="mt-4 font-semibold">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm leading-6 text-muted">
                {{ item.description }}
              </p>
            </div>
          </div>
        </section>
      </UContainer>

      <section class="bg-slate-950 text-white">
        <UContainer class="py-18 sm:py-28">
          <div class="max-w-3xl">
            <p class="text-sm font-semibold tracking-wide text-primary-200 uppercase">
              {{ t('landing.workflow.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.workflow.title') }}
            </h2>
            <p class="mt-5 text-lg leading-8 text-slate-300">
              {{ t('landing.workflow.description') }}
            </p>
          </div>
          <ol class="mt-12 grid gap-5 md:grid-cols-3">
            <li
              v-for="(step, index) in workflow"
              :key="step.title"
              class="rounded-2xl border border-white/15 bg-white/5 p-6"
            >
              <span class="text-sm font-bold text-primary-200">0{{ index + 1 }}</span>
              <h3 class="mt-8 text-xl font-semibold">
                {{ step.title }}
              </h3>
              <p class="mt-3 leading-7 text-slate-300">
                {{ step.description }}
              </p>
            </li>
          </ol>
        </UContainer>
      </section>

      <UContainer>
        <section class="py-18 sm:py-28">
          <div class="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p class="section-label">
                {{ t('landing.privacy.eyebrow') }}
              </p>
              <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                {{ t('landing.privacy.title') }}
              </h2>
              <p class="mt-5 leading-8 text-muted">
                {{ t('landing.privacy.description') }}
              </p>
              <UButton
                :href="privacyPath"
                external
                color="neutral"
                variant="outline"
                class="mt-7"
                trailing-icon="i-lucide-arrow-right"
              >
                {{ t('landing.privacy.cta') }}
              </UButton>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="item in privacyFacts"
                :key="item.title"
                class="rounded-2xl border border-default bg-elevated/50 p-5"
              >
                <UIcon
                  :name="item.icon"
                  class="size-5 text-primary"
                />
                <h3 class="mt-4 font-semibold">
                  {{ item.title }}
                </h3>
                <p class="mt-2 text-sm leading-6 text-muted">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="py-18 sm:py-28">
          <div class="max-w-3xl">
            <p class="section-label">
              {{ t('landing.comparison.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.comparison.title') }}
            </h2>
            <p class="mt-5 leading-8 text-muted">
              {{ t('landing.comparison.description') }}
            </p>
          </div>
          <div class="mt-10 overflow-x-auto rounded-2xl border border-default">
            <table class="min-w-[700px] w-full text-left text-sm">
              <thead class="bg-elevated text-muted">
                <tr>
                  <th class="p-4 font-semibold">
                    {{ t('landing.comparison.headers.criterion') }}
                  </th>
                  <th class="p-4 font-semibold text-primary">
                    Entrevoix
                  </th>
                  <th class="p-4 font-semibold">
                    {{ t('landing.comparison.headers.apple') }}
                  </th>
                  <th class="p-4 font-semibold">
                    {{ t('landing.comparison.headers.alternatives') }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="row in comparison"
                  :key="row.criterion"
                  class="border-t border-default align-top"
                >
                  <th class="p-4 font-medium">
                    {{ row.criterion }}
                  </th>
                  <td class="p-4 leading-6">
                    {{ row.entrevoix }}
                  </td>
                  <td class="p-4 leading-6 text-muted">
                    {{ row.apple }}
                  </td>
                  <td class="p-4 leading-6 text-muted">
                    {{ row.alternatives }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4 text-sm leading-6 text-muted">
            {{ t('landing.comparison.note') }}
          </p>
        </section>

        <section class="py-18 sm:py-28">
          <div class="max-w-3xl">
            <p class="section-label">
              {{ t('landing.trust.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.trust.title') }}
            </h2>
            <p class="mt-5 leading-8 text-muted">
              {{ t('landing.trust.description') }}
            </p>
          </div>
          <div class="mt-10 grid gap-4 md:grid-cols-3">
            <UCard
              v-for="item in trust"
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
        </section>

        <section class="py-18 sm:py-28">
          <div class="rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-10">
            <div class="grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-center">
              <div>
                <p class="section-label">
                  {{ t('landing.pricing.eyebrow') }}
                </p>
                <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
                  {{ t('landing.pricing.title') }}
                </h2>
                <p class="mt-5 max-w-2xl leading-8 text-muted">
                  {{ t('landing.pricing.description') }}
                </p>
              </div>
              <div class="rounded-2xl bg-default p-6 shadow-lg shadow-primary/5">
                <p class="text-sm font-semibold text-primary">
                  {{ t('landing.pricing.plan') }}
                </p>
                <p class="mt-3 text-4xl font-semibold">
                  {{ t('landing.pricing.price') }}
                </p>
                <p class="mt-3 text-sm leading-6 text-muted">
                  {{ t('landing.pricing.detail') }}
                </p>
                <UButton
                  :href="downloadPath"
                  external
                  block
                  class="mt-6"
                  trailing-icon="i-lucide-arrow-right"
                >
                  {{ t('landing.pricing.cta') }}
                </UButton>
              </div>
            </div>
          </div>
        </section>

        <section class="py-18 sm:py-28">
          <div class="max-w-3xl">
            <p class="section-label">
              {{ t('landing.faq.eyebrow') }}
            </p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {{ t('landing.faq.title') }}
            </h2>
          </div>
          <div class="mt-10 grid gap-4 lg:grid-cols-2">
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

        <section class="pb-18 sm:pb-28">
          <div class="overflow-hidden rounded-3xl bg-primary p-7 text-white sm:p-12">
            <div class="grid gap-8 md:grid-cols-[1.2fr_.8fr] md:items-center">
              <div>
                <h2 class="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {{ t('finalCta.title') }}
                </h2>
                <p class="mt-4 max-w-2xl leading-7 text-primary-100">
                  {{ t('finalCta.description') }}
                </p>
              </div>
              <div class="md:text-right">
                <UButton
                  :href="downloadPath"
                  external
                  size="xl"
                  color="neutral"
                >
                  {{ t('hero.downloadCta') }}
                </UButton>
              </div>
            </div>
          </div>
        </section>
      </UContainer>
    </main>

    <SiteFooter />
  </div>
</template>
