<!-- Icône d'application (image) ou, à défaut, pictogramme du projet dans une tuile -->
<template>
  <span class="plogo" :class="[`plogo-${size}`, { 'has-image': project.logo }]" aria-hidden="true">
    <img v-if="project.logo" :src="project.logo" alt="" width="96" height="96" loading="lazy" decoding="async" />
    <Icon v-else :name="project.icon" :size="iconSize" />
  </span>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  project: { type: Object, required: true },
  size:    { type: String, default: 'md' },   // sm | md | lg | xl
})

const iconSize = computed(() => ({ sm: 18, md: 20, lg: 26, xl: 34 })[props.size])
</script>

<style scoped>
.plogo {
  --s: 44px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: var(--s);
  height: var(--s);
  overflow: hidden;
  border-radius: calc(var(--s) * 0.24);
  border: 1px solid var(--line-strong);
  background: var(--surface-2);
  color: var(--text-2);
}
.plogo-sm { --s: 36px; }
.plogo-lg { --s: 60px; }
.plogo-xl { --s: 80px; }
.plogo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.has-image {
  border-color: var(--line);
}
</style>
