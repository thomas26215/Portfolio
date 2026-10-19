<template>
  <RouterLink v-spotlight :to="`/projets/${project.id}`" class="pcard">
    <div class="pcard-media">
      <ProjectCover :project="project" />
      <span class="pcard-tag">
        <span v-if="project.saas" class="pcard-saas">SaaS</span>
        {{ categoryLabels[project.category] }}<template v-if="project.semester"> · {{ project.semester }}</template>
      </span>
      <span class="pcard-go" aria-hidden="true"><Icon name="arrow-up-right" :size="18" /></span>
    </div>

    <div class="pcard-body">
      <div class="pcard-meta">
        <span>{{ project.year }}</span>
        <StatusBadge :status="project.status" />
      </div>
      <h3 class="pcard-title">{{ project.title }}</h3>
      <p class="pcard-sub">{{ project.subtitle }}</p>
      <p class="pcard-desc">{{ project.desc }}</p>
      <ul class="chip-list pcard-tech" aria-label="Technologies">
        <li v-for="t in shownTech" :key="t" class="chip chip-sm">{{ t }}</li>
        <li v-if="hiddenTech" class="chip chip-sm pcard-more">+{{ hiddenTech }}</li>
      </ul>
      <p v-if="project.link || project.github" class="pcard-links">
        <span v-if="project.link"><Icon name="globe" :size="14" />En ligne</span>
        <span v-if="project.github"><Icon name="github" :size="14" />Code source</span>
      </p>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import ProjectCover from './ProjectCover.vue'
import StatusBadge from './StatusBadge.vue'
import { categoryLabels } from '@/data'

const MAX_TECH = 3

const props = defineProps({ project: { type: Object, required: true } })

const shownTech  = computed(() => props.project.tech.slice(0, MAX_TECH))
const hiddenTech = computed(() => Math.max(0, props.project.tech.length - MAX_TECH))
</script>

<style scoped>
.pcard {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  padding: 6px;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: linear-gradient(180deg, var(--fill-2), transparent 50%), var(--surface);
  box-shadow: var(--shadow-card);
  transition: transform 0.4s var(--ease-out), border-color 0.25s, box-shadow 0.4s;
}
.pcard:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-pop);
}

.pcard-media {
  position: relative;
}
.pcard:hover .pcard-media :deep(.cover-watermark) {
  transform: translateY(-50%) rotate(-4deg) scale(1.06);
}
.pcard-tag {
  position: absolute;
  top: var(--space-3);
  left: var(--space-3);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 0 var(--space-3);
  border-radius: var(--r-full);
  border: 1px solid var(--border-strong);
  background: var(--nav-bg-solid);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-1);
}
.pcard-saas {
  color: var(--accent);
  font-weight: 700;
  letter-spacing: 0.06em;
}
.pcard-go {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--nav-bg-solid);
  color: var(--text-1);
  transition: background-color 0.25s, color 0.25s, transform 0.35s var(--ease-spring);
}
.pcard:hover .pcard-go {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
  transform: rotate(45deg);
}

.pcard-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-2);
  padding: 18px var(--space-4) var(--space-4);
}
.pcard-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--fs-xs);
  font-weight: 500;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
.pcard-title {
  margin-top: var(--space-1);
  font-size: 1.1875rem;
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.25;
  transition: color 0.2s;
}
.pcard:hover .pcard-title {
  color: var(--accent);
}
.pcard-sub {
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.pcard-desc {
  margin-top: var(--space-1);
  font-size: var(--fs-text);
  line-height: 1.6;
  color: var(--text-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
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
.pcard-links {
  display: flex;
  gap: 14px;
  padding-top: var(--space-1);
  font-size: var(--fs-xs);
  color: var(--text-3);
}
.pcard-links span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
</style>
