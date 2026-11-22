<!-- En-tête de section : étiquette, titre, introduction, action facultative à droite -->
<template>
  <div v-reveal class="section-head">
    <div class="section-head-text">
      <p v-if="label" class="label label-accent">{{ label }}</p>
      <h2 :id="titleId" class="title-2">{{ title }}</h2>
      <p v-if="lead" class="lead">{{ lead }}</p>
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  label:   { type: String, default: '' },
  title:   { type: String, required: true },
  titleId: { type: String, default: undefined },
  lead:    { type: String, default: '' },
})
</script>

<style scoped>
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-7);
  margin-bottom: clamp(var(--space-7), 4vw, var(--space-9));
}
.section-head-text {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
  max-width: 720px;
}
</style>
