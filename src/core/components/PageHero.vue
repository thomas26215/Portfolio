<template>
  <header class="page-hero container">
    <p v-if="eyebrow" v-reveal class="eyebrow">{{ eyebrow }}</p>
    <h1 v-reveal="60" class="page-title"><Emphasis :text="title" /></h1>
    <p v-if="lead" v-reveal="120" class="lead">{{ lead }}</p>
  </header>
</template>

<script setup>
import Emphasis from './Emphasis.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title:   { type: String, required: true },
  lead:    { type: String, default: '' },
})
</script>

<style scoped>
.page-hero {
  display: grid;
  justify-items: start;
  gap: var(--space-6);
  padding-top: calc(var(--nav-h) + clamp(var(--space-9), 8vw, 104px));
  padding-bottom: clamp(var(--space-8), 6vw, var(--space-10));
}
</style>
