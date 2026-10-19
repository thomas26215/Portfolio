<template>
  <RouterLink :to="`/projets/${project.id}`" class="pcard">
    <div class="pcard-meta">
      <span class="pcard-context">
        <span v-if="project.saas" class="pcard-saas">SaaS</span>
        {{ categoryLabels[project.category] }}<template v-if="project.semester"> · {{ project.semester }}</template> · {{ project.year }}
      </span>
      <StatusBadge :status="project.status" />
    </div>

    <h3 class="pcard-title">{{ project.title }}</h3>
    <p class="pcard-sub">{{ project.subtitle }}</p>
    <p class="pcard-desc">{{ project.desc }}</p>

    <ul class="chip-list pcard-tech" aria-label="Technologies">
      <li v-for="t in shownTech" :key="t" class="chip chip-sm">{{ t }}</li>
      <li v-if="hiddenTech" class="chip chip-sm pcard-more">+{{ hiddenTech }}</li>
    </ul>

    <div class="pcard-foot">
      <span v-if="project.link || project.github" class="pcard-links">
        <span v-if="project.link"><Icon name="globe" :size="14" />En ligne</span>
        <span v-if="project.github"><Icon name="github" :size="14" />Code</span>
      </span>
      <span class="pcard-cta">Voir le projet <Icon name="arrow-up-right" :size="16" /></span>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import StatusBadge from './StatusBadge.vue'
import { categoryLabels } from '@/data'

const MAX_TECH = 4

const props = defineProps({ project: { type: Object, required: true } })

const shownTech  = computed(() => props.project.tech.slice(0, MAX_TECH))
const hiddenTech = computed(() => Math.max(0, props.project.tech.length - MAX_TECH))
</script>

<style scoped>
.pcard {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 22px 18px;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: linear-gradient(180deg, var(--fill-1), transparent 50%), var(--surface);
  box-shadow: var(--shadow-card);
  transition: transform 0.35s var(--ease-out), border-color 0.25s, box-shadow 0.35s;
}
.pcard::after {
  content: '';
  position: absolute;
  inset: -1px var(--space-6) auto;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.pcard:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-pop);
}
.pcard:hover::after {
  opacity: 0.8;
}

.pcard-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px var(--space-3);
}
.pcard-context {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--fs-xs);
  font-weight: 500;
  color: var(--text-3);
}
.pcard-saas {
  padding: 1px var(--space-2);
  border-radius: var(--r-full);
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.pcard-title {
  margin-top: 6px;
  font-size: 1.125rem;
  line-height: 1.3;
  transition: color 0.2s;
}
.pcard:hover .pcard-title {
  color: var(--accent);
}
.pcard-sub {
  margin-top: -6px;
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.pcard-desc {
  font-size: var(--fs-text);
  line-height: 1.6;
  color: var(--text-2);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pcard-tech {
  margin-top: var(--space-1);
}
.pcard-more {
  color: var(--text-3);
}

.pcard-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  font-size: var(--fs-xs);
}
.pcard-links {
  display: inline-flex;
  gap: 14px;
  color: var(--text-3);
}
.pcard-links > span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.pcard-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-left: auto;
  font-weight: 600;
  color: var(--text-2);
  transition: color 0.2s;
}
.pcard-cta .icon {
  transition: transform 0.25s var(--ease-out);
}
.pcard:hover .pcard-cta {
  color: var(--accent);
}
.pcard:hover .pcard-cta .icon {
  transform: translate(2px, -2px);
}
</style>
