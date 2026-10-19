<template>
  <div v-reveal class="section-header">
    <div>
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2 :id="titleId" class="section-title">{{ title }}</h2>
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title:   { type: String, required: true },
  titleId: { type: String, default: undefined },
})
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-7);
  margin-bottom: clamp(var(--space-7), 4vw, 44px);
}
.eyebrow {
  margin-bottom: 14px;
}
</style>
