<!-- Ligne compacte d'une liste de projets (projets de formation) -->
<template>
  <RouterLink :to="`/projets/${project.id}`" class="prow">
    <ProjectLogo :project="project" size="sm" />
    <span class="prow-main">
      <span class="prow-title">{{ project.title }}</span>
      <span class="prow-sub">{{ project.subtitle }}</span>
    </span>
    <span class="prow-tech">{{ project.tech.slice(0, 3).join(' · ') }}</span>
    <span class="prow-year">{{ project.year }}</span>
    <Icon name="chevron-right" :size="18" class="prow-arrow" />
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import ProjectLogo from './ProjectLogo.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<style scoped>
.prow {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) minmax(0, 240px) 44px 18px;
  align-items: center;
  gap: var(--space-4);
  min-height: 68px;
  padding: var(--space-3) var(--space-4);
  transition: background-color 0.2s;
}
.prow:hover {
  background: var(--fill-1);
}
.prow-main {
  display: grid;
  min-width: 0;
}
.prow-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 550;
  letter-spacing: -0.01em;
  color: var(--text-1);
  transition: color 0.2s;
}
.prow:hover .prow-title {
  color: var(--accent);
}
.prow-sub,
.prow-tech {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.prow-tech {
  color: var(--text-2);
}
.prow-year {
  font-size: var(--fs-sm);
  color: var(--text-3);
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.prow-arrow {
  color: var(--text-3);
  transition: color 0.2s, transform 0.25s var(--ease);
}
.prow:hover .prow-arrow {
  color: var(--accent);
  transform: translateX(2px);
}

@media (max-width: 760px) {
  .prow {
    grid-template-columns: 36px minmax(0, 1fr) 18px;
    grid-template-areas:
      'icon main arrow'
      'icon tech arrow';
    row-gap: 2px;
  }
  .prow > :first-child { grid-area: icon; }
  .prow-main  { grid-area: main; }
  .prow-tech  { grid-area: tech; font-size: var(--fs-xs); }
  .prow-arrow { grid-area: arrow; }
  .prow-year  { display: none; }
}
</style>
