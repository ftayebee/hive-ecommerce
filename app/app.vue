<script setup lang="ts">
import { site } from '~/data/site'

// Enable motion initial-states only when JS runs and motion is allowed.
// Safety net: if the client bundle fails to boot within 4s, reveal everything.
useHead({
  // Append the brand only when it keeps the title within ~65 characters (SERP width).
  titleTemplate: (t?: string) => {
    if (!t) return 'Hive Ecommerce'
    const base = t.replace(/\s*\|\s*Hive Ecommerce$/, '')
    if (t.includes('Hive Ecommerce') && t.length <= 65) return t
    return `${base} | Hive Ecommerce`.length <= 65 ? `${base} | Hive Ecommerce` : base
  },
  script: [
    {
      key: 'motion-flag',
      tagPosition: 'head',
      innerHTML:
        "(function(d){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__hiveMotion){d.classList.remove('js-motion')}},4000)}}catch(e){}})(document.documentElement)",
    },
  ],
})

useSchemaOrg([
  defineOrganization({
    name: site.name,
    description: site.description,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    sameAs: Object.values(site.social).filter(Boolean) as string[],
  }),
  defineWebSite({ name: site.name, description: site.description }),
])
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
