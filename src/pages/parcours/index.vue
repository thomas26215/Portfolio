<template>
  <div class="parcours-page">
    <PageHero
      eyebrow="Parcours"
      title="Formation & *expériences*"
      lead="Trois ans de BUT Informatique à l'IUT2 de Grenoble, jalonnés de projets et de deux stages en entreprise."
    />

    <div class="container layout">
      <div>
        <div v-reveal="160" class="filters" role="group" aria-label="Filtrer par type">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            class="filter"
            :aria-pressed="type === f.key"
            @click="type = f.key"
          >
            {{ f.label }} <span class="count">{{ countFor(f.key) }}</span>
          </button>
        </div>

        <ol class="timeline">
          <li v-for="item in items" :key="item.id" v-reveal class="tl-item" :class="{ current: item.current }">
            <span class="tl-marker" aria-hidden="true"><Icon :name="item.icon" :size="18" /></span>
            <article v-spotlight class="tl-card">
              <p class="tl-period">
                <Icon name="calendar" :size="14" />
                {{ item.period }}
                <span v-if="item.current" class="tl-current">En cours</span>
              </p>
              <h2 class="tl-title">{{ item.title }}</h2>
              <p class="tl-org">{{ item.org }}</p>
              <p class="tl-desc">{{ item.desc }}</p>

              <div v-if="techTags(item.tags).length || hasProjects(item.sem)" class="tl-foot">
                <ul v-if="techTags(item.tags).length" class="chip-list" aria-label="Technologies">
                  <li v-for="t in techTags(item.tags)" :key="t" class="chip chip-sm">{{ tagLabels[t] }}</li>
                </ul>
                <RouterLink
                  v-if="hasProjects(item.sem)"
                  :to="{ path: '/projets', query: { cat: 'acad', sem: item.sem } }"
                  class="link-arrow"
                >
                  Voir les projets du {{ item.sem }} <Icon name="arrow-right" :size="16" />
                </RouterLink>
              </div>
            </article>
          </li>
        </ol>
      </div>

      <aside class="side">
        <div v-reveal="200" class="card skills-card">
          <h2 class="mini-title">Compétences par période</h2>
          <ol class="steps">
            <li v-for="s in skillTimeline" :key="s.label" class="step">
              <p class="step-label">{{ s.label }}</p>
              <ul class="chip-list">
                <li v-for="k in s.skills" :key="k" class="chip chip-sm">{{ k }}</li>
              </ul>
            </li>
          </ol>
        </div>

        <div v-reveal="260" class="card side-cta">
          <p class="side-cta-title">Une question sur mon parcours&nbsp;?</p>
          <RouterLink to="/contact" class="btn btn-primary">
            Me contacter <Icon name="arrow-right" :size="16" />
          </RouterLink>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import PageHero from '@/core/components/PageHero.vue'
import { parcours, projects, skillTimeline, parcoursTypes, tagLabels, techTags } from '@/data'

const filters = [{ key: 'all', label: 'Tout' }, ...Object.entries(parcoursTypes).map(([key, label]) => ({ key, label }))]
const type = ref('all')

const countFor = key => (key === 'all' ? parcours.length : parcours.filter(p => p.type === key).length)
const items = computed(() => (type.value === 'all' ? parcours : parcours.filter(p => p.type === type.value)))

const semestersWithProjects = new Set(projects.map(p => p.semester).filter(Boolean))
const hasProjects = sem => semestersWithProjects.has(sem)
</script>

<style scoped>
.parcours-page {
  padding-bottom: var(--section-y);
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  gap: clamp(var(--space-7), 5vw, var(--space-10));
}

.filters {
  margin-bottom: var(--space-7);
}

/* Timeline */
.timeline {
  position: relative;
  display: grid;
  gap: var(--space-4);
}
.timeline::before {
  content: '';
  position: absolute;
  left: 21px;
  top: 28px;
  bottom: 28px;
  width: 1px;
  background: linear-gradient(180deg, var(--accent-border), var(--border-strong) 25%, var(--border) 90%, transparent);
}
.tl-item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 18px;
}
.tl-marker {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-top: 14px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--text-3);
}
.tl-item.current .tl-marker {
  border-color: var(--accent-border);
  background: var(--surface-2);
  color: var(--accent);
  box-shadow: 0 0 0 5px var(--accent-faint);
}

.tl-card {
  position: relative;
  isolation: isolate;
  padding: var(--space-5) var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: linear-gradient(180deg, var(--fill-2), transparent 60%), var(--surface);
  transition: border-color 0.2s, background-color 0.2s;
}
.tl-card:hover {
  border-color: var(--border-strong);
  background: var(--fill-2);
}
.tl-item.current .tl-card {
  border-color: var(--accent-border);
  background: linear-gradient(180deg, var(--accent-faint), transparent 70%), var(--fill-1);
}

.tl-period {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--text-3);
}
.tl-current {
  padding: 2px 9px;
  border-radius: var(--r-full);
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
  letter-spacing: 0;
}
.tl-title {
  font-size: var(--fs-md);
}
.tl-org {
  margin-top: 2px;
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.tl-desc {
  margin-top: var(--space-3);
  font-size: var(--fs-text);
  line-height: 1.7;
  color: var(--text-2);
}
.tl-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2) var(--space-3);
  margin-top: var(--space-3);
}

/* Colonne latérale */
.side {
  position: sticky;
  top: calc(var(--nav-h) + var(--space-4));
  display: grid;
  gap: var(--space-4);
}
.skills-card {
  padding: var(--space-6);
}
.skills-card .mini-title {
  margin-bottom: var(--space-5);
}
.steps {
  display: grid;
  gap: 18px;
}
.step {
  position: relative;
  padding-left: var(--space-6);
}
.step::before {
  content: '';
  position: absolute;
  left: 0;
  top: 5px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: var(--surface);
}
.step::after {
  content: '';
  position: absolute;
  left: 4.5px;
  top: 19px;
  bottom: -14px;
  width: 1px;
  background: var(--border-strong);
}
.step:last-child::after {
  display: none;
}
.step-label {
  margin-bottom: var(--space-2);
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}

.side-cta {
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: 22px var(--space-6);
}
.side-cta-title {
  font-weight: 600;
  color: var(--text-1);
}

@media (max-width: 960px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .side {
    position: static;
  }
}
@media (max-width: 560px) {
  .timeline::before {
    left: 17px;
  }
  .tl-item {
    grid-template-columns: 36px minmax(0, 1fr);
    gap: var(--space-3);
  }
  .tl-marker {
    width: 36px;
    height: 36px;
  }
  .tl-card {
    padding: var(--space-4) 18px;
  }
}
</style>
