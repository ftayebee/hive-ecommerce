<script setup lang="ts">
// Placeholder dashboard; the dashboard task replaces this page.
useHead({ title: 'Dashboard · Hive Admin' })
const auth = useAuth()
</script>

<template>
  <div>
    <p class="hx-eyebrow">Dashboard</p>
    <h1 class="hx-h1 mt-2">Welcome back<span v-if="auth.user.value">, <span class="hx-accent">{{ auth.user.value.name.split(' ')[0] }}</span></span></h1>
    <p class="text-slate mt-3">Leads, forms and publishing live in the sidebar.</p>
  </div>
</template>
