<!-- Ligne compacte d'une liste de projets (projets académiques) -->
<template>
  <RouterLink v-spotlight :to="`/projets/${project.id}`" class="prow">
    <span class="prow-icon" aria-hidden="true"><Icon :name="project.icon" :size="20" /></span>
    <span class="prow-main">
      <span class="prow-title">{{ project.title }}</span>
      <span class="prow-sub">{{ project.subtitle }}</span>
    </span>
    <span class="prow-tech">{{ project.tech.slice(0, 3).join(' · ') }}</span>
    <span class="prow-year">{{ project.year }}</span>
    <Icon name="arrow-up-right" :size="18" class="prow-arrow" />
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<style scoped>
.prow {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) minmax(0, 220px) 56px 20px;
  align-items: center;
  gap: var(--space-4);
  min-height: 72px;
  padding: var(--space-3) var(--space-5) var(--space-3) var(--space-3);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--fill-1);
  transition: background-color 0.25s, border-color 0.25s;
}
.prow:hover {
  background: var(--fill-2);
  border-color: var(--border-strong);
}
.prow-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: 1px solid var(--border-strong);
  background: linear-gradient(160deg, var(--navy-700), var(--navy-900));
  color: var(--text-1);
}
.prow-main {
  display: grid;
  min-width: 0;
}
.prow-title {
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--text-1);
  transition: color 0.2s;
}
.prow:hover .prow-title {
  color: var(--accent);
}
.prow-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.prow-tech {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-sm);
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
  transition: color 0.2s, transform 0.25s var(--ease-out);
}
.prow:hover .prow-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}

@media (max-width: 760px) {
  .prow {
    grid-template-columns: 44px minmax(0, 1fr) 20px;
    grid-template-areas:
      'icon main arrow'
      'icon meta arrow';
    row-gap: 2px;
  }
  .prow-icon  { grid-area: icon; }
  .prow-main  { grid-area: main; }
  .prow-arrow { grid-area: arrow; }
  .prow-tech  { grid-area: meta; }
  .prow-year  { display: none; }
}
</style>
