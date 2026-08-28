<script setup lang="ts">
const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')

useHead({
  script: [
    {
      key: 'organization',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'Entrevoix',
        'url': siteUrl,
        'sameAs': ['https://github.com/entrevoix-app']
      })
    }
  ]
})
</script>

<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>
