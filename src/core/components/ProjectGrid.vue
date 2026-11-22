<template>
  <ul class="project-grid" :class="`cols-${columns}`">
    <li v-for="(p, i) in projects" :key="p.id" v-reveal="(i % columns) * 60">
      <ProjectCard :project="p" />
    </li>
    <slot />
  </ul>
</template>

<script setup>
import ProjectCard from './ProjectCard.vue'

defineProps({
  projects: { type: Array, required: true },
  columns:  { type: Number, default: 3 },
})
</script>

<style scoped>
.project-grid {
  display: grid;
  gap: var(--space-4);
}
.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }

@media (max-width: 980px) {
  .cols-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 620px) {
  .project-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
