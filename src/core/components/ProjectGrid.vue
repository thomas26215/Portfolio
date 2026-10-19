<template>
  <div class="project-grid" :class="layout">
    <ProjectCard v-for="(p, i) in projects" :key="p.id" v-reveal="(i % 3) * 70" :project="p" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProjectCard from './ProjectCard.vue'

const props = defineProps({ projects: { type: Array, required: true } })

// La grille s'adapte au nombre de cartes : 1 → carte seule, 2 et 4 → deux colonnes, sinon trois
const layout = computed(() => {
  const n = props.projects.length
  return n === 1 ? 'is-single' : n === 2 || n === 4 ? 'is-pairs' : 'is-thirds'
})
</script>

<style scoped>
.project-grid {
  display: grid;
  gap: var(--space-4);
}
.is-single { grid-template-columns: minmax(0, 560px); }
.is-pairs  { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.is-thirds { grid-template-columns: repeat(3, minmax(0, 1fr)); }

@media (max-width: 1000px) {
  .is-thirds { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .project-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
