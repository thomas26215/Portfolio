<!-- Grande présentation d'un projet phare (accueil), visuel à droite ou à gauche -->
<template>
  <article class="feature" :class="{ reverse }" :aria-labelledby="`feature-${project.id}`">
    <div class="feature-text">
      <div class="feature-head">
        <ProjectLogo :project="project" size="lg" />
        <div>
          <p class="feature-meta">
            <StatusBadge :status="project.status" />
            <span aria-hidden="true">·</span>
            <span>{{ project.year }}</span>
          </p>
          <h3 :id="`feature-${project.id}`" class="feature-title">{{ project.title }}</h3>
        </div>
      </div>

      <p class="feature-sub">{{ project.subtitle }}</p>
      <p class="feature-desc">{{ project.summary }}</p>

      <ul v-if="points.length" class="feature-points">
        <li v-for="h in points" :key="h.label">
          <Icon name="check" :size="16" :stroke-width="2.25" />{{ h.label }}
        </li>
      </ul>

      <ul class="tags" aria-label="Technologies">
        <li v-for="t in project.tech.slice(0, 5)" :key="t" class="tag">{{ t }}</li>
      </ul>

      <div class="feature-actions">
        <RouterLink :to="`/projets/${project.id}`" class="btn btn-primary">
          Voir le projet <Icon name="arrow-right" :size="16" />
        </RouterLink>
        <ProjectLinks :project="project" :limit="2" />
      </div>
    </div>

    <RouterLink :to="`/projets/${project.id}`" class="feature-media" tabindex="-1" aria-hidden="true">
      <ProjectMedia :project="project" variant="feature" />
    </RouterLink>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import ProjectLogo from './ProjectLogo.vue'
import ProjectMedia from './ProjectMedia.vue'
import ProjectLinks from './ProjectLinks.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  project: { type: Object, required: true },
  reverse: { type: Boolean, default: false },
})

const points = computed(() => (props.project.highlights ?? []).slice(0, 3))
</script>

<style scoped>
.feature {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  overflow: hidden;
  border-radius: var(--r-xl);
  border: 1px solid var(--line);
  background: var(--surface);
}
.feature.reverse .feature-text {
  order: 2;
}

.feature-text {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: var(--space-4);
  padding: clamp(var(--space-7), 4vw, var(--space-9));
}
.feature-head {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.feature-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px var(--space-2);
  font-size: var(--fs-xs);
  color: var(--text-3);
}
.feature-title {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 650;
  letter-spacing: -0.035em;
  line-height: 1.1;
}
.feature-sub {
  font-size: var(--fs-md);
  font-weight: 550;
  color: var(--text-1);
  letter-spacing: -0.01em;
}
.feature-desc {
  max-width: 52ch;
  margin-top: calc(-1 * var(--space-2));
  line-height: 1.7;
}
.feature-points {
  display: grid;
  gap: var(--space-2);
  font-size: var(--fs-sm);
  color: var(--text-1);
}
.feature-points li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
}
.feature-points .icon {
  margin-top: 2px;
  color: var(--accent);
}
.feature-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-2);
}
.feature-actions .btn {
  padding: 0 14px;
}

.feature-media {
  display: block;
  min-height: 100%;
  border-left: 1px solid var(--line);
}
.feature.reverse .feature-media {
  border-left: none;
  border-right: 1px solid var(--line);
}
.feature-media :deep(.screen),
.feature-media :deep(.wide) {
  transition: transform 0.6s var(--ease);
}
.feature-media:hover :deep(.screen) {
  transform: translateY(-6px);
}
.feature-media:hover :deep(.wide) {
  transform: scale(1.015);
}

@media (max-width: 900px) {
  .feature,
  .feature.reverse {
    grid-template-columns: minmax(0, 1fr);
  }
  .feature.reverse .feature-text {
    order: 0;
  }
  .feature-media,
  .feature.reverse .feature-media {
    order: -1;
    border: none;
    border-bottom: 1px solid var(--line);
  }
  .feature-media :deep(.media-feature) {
    min-height: 0;
    aspect-ratio: 16 / 11;
  }
  .feature-media :deep(.media-feature.media-wide) {
    aspect-ratio: auto;
  }
}
</style>
