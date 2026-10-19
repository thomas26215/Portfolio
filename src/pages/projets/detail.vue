<template>
  <article v-if="project" class="detail">
    <header class="detail-header container">
      <a :href="backHref" class="back-link" @click="goBack">
        <Icon name="arrow-left" :size="16" /> Tous les projets
      </a>

      <ProjectCover v-reveal :project="project" size="lg" class="detail-cover" />

      <div v-reveal class="detail-meta">
        <span class="chip chip-sm">{{ categoryLabels[project.category] }}</span>
        <span v-if="project.semester" class="chip chip-sm">{{ semesterLabels[project.semester] }}</span>
        <span class="chip chip-sm">{{ project.year }}</span>
        <StatusBadge :status="project.status" />
      </div>

      <h1 v-reveal="60" class="page-title detail-title">{{ project.title }}</h1>
      <p v-reveal="120" class="lead">{{ project.subtitle }}</p>

      <div v-if="project.link || project.github || storeLinks.length" v-reveal="180" class="detail-actions">
        <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <Icon name="globe" :size="17" /> Voir en ligne <Icon name="arrow-up-right" :size="16" />
        </a>
        <a v-for="s in storeLinks" :key="s.label" :href="s.href" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          <Icon name="smartphone" :size="17" /> {{ s.label }}
        </a>
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
          <Icon name="github" :size="17" /> Code source
        </a>
      </div>
    </header>

    <div class="container">
      <dl v-if="project.saasStats" v-reveal class="kpis">
        <div v-for="s in project.saasStats" :key="s.label">
          <dt>{{ s.label }}</dt>
          <dd>{{ s.value }}</dd>
        </div>
      </dl>

      <section v-if="project.screenshots?.length" v-reveal class="shots" aria-labelledby="shots-title">
        <h2 id="shots-title" class="block-title">Captures</h2>
        <ul class="shots-list">
          <li v-for="s in project.screenshots" :key="s.src">
            <a :href="s.src" target="_blank" rel="noopener" class="shot" :aria-label="`${s.alt} (agrandir)`">
              <img :src="s.src" :alt="s.alt" loading="lazy" decoding="async" />
            </a>
          </li>
        </ul>
      </section>

      <div class="detail-layout">
        <div v-reveal class="detail-main">
          <section aria-labelledby="about-project">
            <h2 id="about-project" class="block-title">Le projet</h2>
            <p class="prose">{{ project.longDesc || project.desc }}</p>
          </section>

          <section v-if="project.highlights" aria-labelledby="features">
            <h2 id="features" class="block-title">Fonctionnalités clés</h2>
            <ul class="checks">
              <li v-for="h in project.highlights" :key="h.label">
                <span class="check-icon" aria-hidden="true"><Icon :name="h.icon" :size="18" /></span>{{ h.label }}
              </li>
            </ul>
          </section>
        </div>

        <div v-reveal="100" class="detail-aside">
          <section class="card aside-card" aria-labelledby="stack-title">
            <h2 id="stack-title" class="mini-title">Stack technique</h2>
            <ul class="chip-list">
              <li v-for="t in project.tech" :key="t" class="chip">{{ t }}</li>
            </ul>
          </section>
        </div>
      </div>

      <nav class="pager" aria-label="Projet précédent et suivant">
        <RouterLink v-if="prev" :to="`/projets/${prev.id}`" class="pager-link">
          <span class="pager-dir"><Icon name="arrow-left" :size="14" /> Précédent</span>
          <span class="pager-title">{{ prev.title }}</span>
        </RouterLink>
        <RouterLink v-if="next" :to="`/projets/${next.id}`" class="pager-link pager-next">
          <span class="pager-dir">Suivant <Icon name="arrow-right" :size="14" /></span>
          <span class="pager-title">{{ next.title }}</span>
        </RouterLink>
      </nav>

      <section v-if="related.length" class="related" aria-labelledby="related-title">
        <h2 id="related-title" v-reveal class="section-title">Projets similaires</h2>
        <ProjectGrid :projects="related" />
      </section>
    </div>
  </article>

  <NotFound v-else title="Projet *introuvable*" message="Ce projet n'existe pas ou a été renommé." />
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import StatusBadge from '@/core/components/StatusBadge.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import ProjectCover from '@/core/components/ProjectCover.vue'
import NotFound from '@/pages/not-found/index.vue'
import { setHead } from '@/core/head.js'
import { orderedProjects, categoryLabels, semesterLabels, byRecency, storeLinksOf } from '@/data'

const route = useRoute()
const router = useRouter()

const project    = computed(() => orderedProjects.find(p => p.id === route.params.id))
const storeLinks = computed(() => (project.value ? storeLinksOf(project.value) : []))

watchEffect(() => {
  setHead({ title: project.value?.title ?? 'Projet introuvable', path: route.path, noindex: !project.value })
})

// Retour : si on vient de la liste (éventuellement filtrée), on y revient
// via l'historique pour retrouver filtres et position de défilement.
const previous = window.history.state?.back
const fromList = typeof previous === 'string' && /^\/projets(\?|$)/.test(previous)
const backHref = router.resolve(fromList ? previous : '/projets').href
function goBack(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  if (fromList) router.back()
  else router.push('/projets')
}

const index = computed(() => orderedProjects.indexOf(project.value))
const prev  = computed(() => orderedProjects[index.value - 1])
const next  = computed(() => orderedProjects[index.value + 1])

// Projets liés : technos en commun, puis même catégorie / même semestre
const related = computed(() => {
  const p = project.value
  const techs = new Set(p.tech.map(t => t.toLowerCase()))
  return orderedProjects
    .filter(o => o.id !== p.id)
    .map(o => ({
      o,
      score: o.tech.filter(t => techs.has(t.toLowerCase())).length * 2
        + (o.category === p.category ? 1 : 0)
        + (o.semester && o.semester === p.semester ? 1 : 0),
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || byRecency(a.o, b.o))
    .slice(0, 3)
    .map(x => x.o)
})
</script>

<style scoped>
.detail {
  padding-bottom: var(--section-y);
}

.detail-header {
  padding-top: calc(var(--nav-h) + clamp(28px, 5vw, 56px));
  padding-bottom: clamp(var(--space-7), 5vw, 52px);
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap);
  margin-bottom: var(--space-5);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-3);
  transition: color 0.2s;
}
.back-link .icon {
  transition: transform 0.25s var(--ease-out);
}
.back-link:hover {
  color: var(--accent);
}
.back-link:hover .icon {
  transform: translateX(-3px);
}

.detail-cover {
  margin-bottom: var(--space-8);
}
.detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) 10px;
  margin-bottom: 22px;
}
.detail-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
}
.lead {
  margin-top: var(--space-4);
}
.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: 30px;
}

.kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3);
  margin-bottom: clamp(var(--space-8), 6vw, 56px);
}
.kpis > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 6px;
  padding: var(--space-5) 22px;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--surface);
}
.kpis dd {
  font-size: clamp(1.5rem, 2.6vw, 2.25rem);
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
.kpis dt {
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-3);
}

/* Captures */
.shots {
  margin-bottom: clamp(var(--space-8), 6vw, 56px);
}
.shots-list {
  display: flex;
  gap: var(--space-4);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: var(--space-2);
}
.shots-list li {
  flex: 0 0 min(44%, 220px);
  scroll-snap-align: start;
}
.shot {
  display: block;
  aspect-ratio: 9 / 19.5;
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid var(--border-strong);
  background: var(--navy-950);
  transition: border-color 0.2s, transform 0.3s var(--ease-out);
}
.shot:hover {
  border-color: var(--accent-border);
  transform: translateY(-3px);
}
.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  align-items: start;
  gap: clamp(var(--space-7), 5vw, var(--space-10));
}
.detail-main {
  display: grid;
  gap: 44px;
}
.block-title {
  margin-bottom: var(--space-4);
}
.prose {
  max-width: 68ch;
  font-size: var(--fs-md);
  line-height: 1.8;
  color: var(--text-2);
}
.checks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-3);
}
.checks li {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4) var(--space-3) var(--space-3);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--fill-1);
  font-size: var(--fs-text);
  color: var(--text-1);
}
.check-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
}

.detail-aside {
  align-self: stretch;
}
.aside-card {
  position: sticky;
  top: calc(var(--nav-h) + var(--space-4));
  padding: var(--space-6);
}
.aside-card .mini-title {
  margin-bottom: 14px;
}

.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: clamp(56px, 8vw, 88px);
}
.pager-link {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-5) 22px;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--fill-1);
  transition: border-color 0.2s, background-color 0.2s;
}
.pager-link:hover {
  border-color: var(--border-strong);
  background: var(--fill-2);
}
.pager-next {
  grid-column: 2;
  align-items: flex-end;
  text-align: right;
}
.pager-dir {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-3);
}
.pager-dir .icon {
  transition: transform 0.25s var(--ease-out);
}
.pager-link:hover .icon-arrow-left  { transform: translateX(-3px); }
.pager-link:hover .icon-arrow-right { transform: translateX(3px); }
.pager-title {
  font-weight: 600;
  color: var(--text-1);
  transition: color 0.2s;
}
.pager-link:hover .pager-title {
  color: var(--accent);
}

.related {
  margin-top: clamp(56px, 8vw, 96px);
}
.related .section-title {
  margin-bottom: 28px;
}

@media (max-width: 900px) {
  .detail-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .aside-card {
    position: static;
  }
  .kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .pager {
    grid-template-columns: minmax(0, 1fr);
  }
  .pager-next {
    grid-column: auto;
  }
}
</style>
