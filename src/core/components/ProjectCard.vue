<template>
  <RouterLink :to="`/projets/${project.id}`" class="pcard" :class="{ 'has-media': hasMedia }">
    <ProjectMedia v-if="hasMedia" :project="project" variant="card" class="pcard-media" />

    <div class="pcard-body">
      <div class="pcard-head">
        <ProjectLogo :project="project" :size="hasMedia ? 'sm' : 'md'" />
        <div class="pcard-heading">
          <h3 class="pcard-title">{{ project.title }}</h3>
          <p class="pcard-sub">{{ project.subtitle }}</p>
        </div>
        <Icon name="arrow-up-right" :size="18" class="pcard-arrow" />
      </div>
      <p class="pcard-desc">{{ project.summary }}</p>

      <ul class="tags pcard-tech" aria-label="Technologies">
        <li v-for="t in shownTech" :key="t" class="tag">{{ t }}</li>
        <li v-if="hiddenTech" class="tag pcard-more">+{{ hiddenTech }}</li>
      </ul>

      <p class="pcard-meta">
        <span>{{ project.semester ? `${project.semester} · ${project.year}` : project.year }}</span>
        <StatusBadge :status="project.status" />
      </p>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import ProjectMedia from './ProjectMedia.vue'
import ProjectLogo from './ProjectLogo.vue'
import StatusBadge from './StatusBadge.vue'

const MAX_TECH = 3

const props = defineProps({ project: { type: Object, required: true } })

const hasMedia   = computed(() => !!props.project.media?.items?.length)
const shownTech  = computed(() => props.project.tech.slice(0, MAX_TECH))
const hiddenTech = computed(() => Math.max(0, props.project.tech.length - MAX_TECH))
</script>

<style scoped>
.pcard {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 5px;
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
  transition: border-color 0.25s, background-color 0.25s;
}
.pcard:hover {
  border-color: var(--line-hover);
  background: var(--surface-2);
}
.pcard-media :deep(.screen),
.pcard-media :deep(.wide) {
  transition: transform 0.5s var(--ease);
}
.pcard:hover .pcard-media :deep(.screen) {
  transform: translateY(-4px);
}
.pcard:hover .pcard-media :deep(.wide) {
  transform: scale(1.02);
}

.pcard-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-4) var(--space-4) var(--space-3);
}
.pcard:not(.has-media) .pcard-body {
  padding-top: var(--space-5);
}
.pcard-head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  margin-bottom: var(--space-1);
}
.pcard-heading {
  display: grid;
  gap: 2px;
  flex: 1;
  min-width: 0;
}
.pcard-title {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}
.pcard-arrow {
  margin-top: 2px;
  color: var(--text-3);
  transition: color 0.2s, transform 0.25s var(--ease);
}
.pcard:hover .pcard-arrow {
  color: var(--accent);
  transform: translate(2px, -2px);
}
.pcard-sub {
  font-size: var(--fs-sm);
  color: var(--text-3);
  line-height: 1.45;
}
.pcard-desc {
  margin-top: var(--space-1);
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--text-2);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pcard-tech {
  margin-top: auto;
  padding-top: var(--space-3);
}
.pcard-more {
  color: var(--text-3);
}
.pcard-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--line);
  font-size: var(--fs-xs);
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
</style>
