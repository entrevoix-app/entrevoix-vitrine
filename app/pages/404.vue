<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('notFound.title'),
  robots: 'noindex, nofollow'
})
</script>

<template>
  <UContainer class="flex min-h-screen items-center justify-center py-12 text-center">
    <div class="max-w-md">
      <p class="text-sm font-semibold text-primary">
        404
      </p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight">
        {{ t('notFound.title') }}
      </h1>
      <p class="mt-4 leading-7 text-muted">
        {{ t('notFound.description') }}
      </p>
      <UButton
        :to="localePath('/')"
        class="mt-8"
      >
        {{ t('notFound.cta') }}
      </UButton>
    </div>
  </UContainer>
</template>
