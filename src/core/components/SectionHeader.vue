<template>
  <div v-reveal class="section-header">
    <div class="section-header-text">
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2 :id="titleId" class="section-title"><Emphasis :text="title" /></h2>
      <p v-if="lead" class="lead">{{ lead }}</p>
    </div>
    <slot />
  </div>
</template>

<script setup>
import Emphasis from './Emphasis.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title:   { type: String, required: true },
  titleId: { type: String, default: undefined },
  lead:    { type: String, default: '' },
})
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-5) var(--space-7);
  margin-bottom: clamp(var(--space-8), 5vw, 56px);
}
.section-header-text {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
}
</style>
