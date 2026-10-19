<template>
  <header class="page-hero container">
    <p v-if="eyebrow" v-reveal class="eyebrow">{{ eyebrow }}</p>
    <h1 v-reveal="60" class="page-title">{{ title }}</h1>
    <p v-if="lead" v-reveal="120" class="lead">{{ lead }}</p>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title:   { type: String, required: true },
  lead:    { type: String, default: '' },
})
</script>

<style scoped>
.page-hero {
  padding-top: calc(var(--nav-h) + clamp(var(--space-8), 7vw, 88px));
  padding-bottom: clamp(var(--space-7), 5vw, 56px);
}
.eyebrow {
  margin-bottom: var(--space-5);
}
.lead {
  margin-top: var(--space-5);
}
</style>
