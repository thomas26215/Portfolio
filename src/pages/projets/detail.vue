<template>
  <article v-if="project" class="detail">
    <header class="container detail-head">
      <a :href="backHref" class="back-link" @click="goBack">
        <Icon name="arrow-left" :size="16" /> Tous les projets
      </a>

      <div v-reveal class="detail-title">
        <ProjectLogo :project="project" size="xl" />
        <div>
          <p class="detail-meta">
            <span>{{ frame }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ project.period || project.year }}</span>
            <span aria-hidden="true">·</span>
            <StatusBadge :status="project.status" />
          </p>
          <h1 class="title-1">{{ project.title }}</h1>
          <p class="detail-sub">{{ project.subtitle }}</p>
        </div>
      </div>

      <p v-reveal="60" class="lead">{{ project.summary }}</p>

      <div v-if="hasLinks" v-reveal="120" class="detail-actions">
        <ProjectLinks :project="project" large />
      </div>
    </header>

    <!-- ── Captures ── -->
    <section v-if="shots.length" v-reveal class="detail-media" :class="`media-${project.media.kind}`" aria-labelledby="media-title">
      <h2 id="media-title" class="sr-only">Captures</h2>

      <template v-if="project.media.kind === 'phone'">
        <div class="container gallery-head">
          <p class="gallery-hint">{{ shots.length }} écrans · touchez une capture pour l’agrandir</p>
          <div class="gallery-nav">
            <button type="button" class="icon-btn" aria-label="Faire défiler vers la gauche" @click="scrollShots(-1)">
              <Icon name="chevron-left" :size="18" />
            </button>
            <button type="button" class="icon-btn" aria-label="Faire défiler vers la droite" @click="scrollShots(1)">
              <Icon name="chevron-right" :size="18" />
            </button>
          </div>
        </div>
        <ul ref="scroller" class="phone-shots">
          <li v-for="(s, i) in shots" :key="s.src">
            <button type="button" class="shot" :aria-label="`Agrandir : ${s.alt}`" @click="lightbox.open(i)">
              <img :src="s.src" :alt="s.alt" :width="s.w" :height="s.h" loading="lazy" decoding="async" />
            </button>
          </li>
        </ul>
      </template>

      <ul v-else class="container wide-shots">
        <li v-for="(s, i) in shots" :key="s.src">
          <button type="button" class="shot" :aria-label="`Agrandir : ${s.alt}`" @click="lightbox.open(i)">
            <img :src="s.src" :alt="s.alt" :width="s.w" :height="s.h" :loading="i ? 'lazy' : undefined" decoding="async" />
          </button>
        </li>
      </ul>
    </section>

    <div class="container">
      <dl v-if="project.kpis" v-reveal class="kpis">
        <div v-for="k in project.kpis" :key="k.label">
          <dt>{{ k.label }}</dt>
          <dd>{{ k.value }}</dd>
        </div>
      </dl>

      <div class="detail-layout">
        <div class="detail-main">
          <section v-reveal aria-labelledby="about-project">
            <h2 id="about-project" class="title-3">Présentation</h2>
            <div class="prose">
              <p v-for="(paragraph, i) in project.body" :key="i">{{ paragraph }}</p>
            </div>
          </section>

          <section v-if="project.highlights" v-reveal aria-labelledby="features">
            <h2 id="features" class="title-3">{{ project.category === 'perso' ? 'Fonctionnalités clés' : 'Points clés' }}</h2>
            <ul class="points">
              <li v-for="h in project.highlights" :key="h.label">
                <span class="point-icon" aria-hidden="true"><Icon :name="h.icon" :size="18" /></span>
                {{ h.label }}
              </li>
            </ul>
          </section>

          <section v-if="project.history" v-reveal aria-labelledby="history">
            <h2 id="history" class="title-3">Historique</h2>
            <ol class="history">
              <li v-for="h in project.history" :key="h.year">
                <span class="history-year">{{ h.year }}</span>
                <span>{{ h.label }}</span>
              </li>
            </ol>
          </section>

          <p v-if="project.credits" class="credits">
            <Icon name="award" :size="16" />
            <span><strong>Crédits.</strong> {{ project.credits }}</span>
          </p>
        </div>

        <aside v-reveal="100" class="detail-aside" aria-label="Fiche du projet">
          <dl class="sheet">
            <div v-if="project.role">
              <dt>Rôle</dt>
              <dd>{{ project.role }}</dd>
            </div>
            <div v-if="project.team">
              <dt>Équipe</dt>
              <dd>{{ project.team }}</dd>
            </div>
            <div>
              <dt>Période</dt>
              <dd>{{ project.period || project.year }}</dd>
            </div>
            <div>
              <dt>Cadre</dt>
              <dd>{{ frame }}</dd>
            </div>
            <div v-if="project.platforms">
              <dt>Plateformes</dt>
              <dd>{{ project.platforms }}</dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>
                <ul class="tags">
                  <li v-for="t in project.tech" :key="t" class="tag">{{ t }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </aside>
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
        <h2 id="related-title" v-reveal class="title-3">Projets similaires</h2>
        <ProjectGrid :projects="related" />
      </section>
    </div>

    <Lightbox v-if="shots.length" ref="lightbox" :items="shots" :kind="project.media.kind" />
  </article>

  <NotFound v-else title="Projet introuvable" message="Ce projet n’existe pas ou a été renommé." />
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import StatusBadge from '@/core/components/StatusBadge.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import ProjectLogo from '@/core/components/ProjectLogo.vue'
import ProjectLinks from '@/core/components/ProjectLinks.vue'
import Lightbox from '@/core/components/Lightbox.vue'
import NotFound from '@/pages/not-found/index.vue'
import { setHead } from '@/core/head.js'
import { orderedProjects, semesterLabels, byRecency, linksOf } from '@/data'

const route = useRoute()
const router = useRouter()
const lightbox = ref(null)
const scroller = ref(null)

const project  = computed(() => orderedProjects.find(p => p.id === route.params.id))
const shots    = computed(() => project.value?.media?.items ?? [])
const hasLinks = computed(() => !!project.value && linksOf(project.value).length > 0)
const frame    = computed(() => {
  const p = project.value
  if (p.category === 'perso') return 'Projet personnel'
  if (p.category === 'stage') return 'Stage en entreprise'
  return `BUT Informatique · ${semesterLabels[p.semester]}`
})

watchEffect(() => {
  setHead({
    title: project.value?.title ?? 'Projet introuvable',
    description: project.value?.summary,
    path: route.path,
    noindex: !project.value,
  })
})

// Retour : si on vient de la liste (éventuellement filtrée), on y revient
// par l'historique pour retrouver filtres et position de défilement.
const previous = window.history.state?.back
const fromList = typeof previous === 'string' && /^\/projets(\?|$)/.test(previous)
const backHref = router.resolve(fromList ? previous : '/projets').href
function goBack(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  if (fromList) router.back()
  else router.push('/projets')
}

function scrollShots(direction) {
  const el = scroller.value
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
}

const index = computed(() => orderedProjects.indexOf(project.value))
const prev  = computed(() => orderedProjects[index.value - 1])
const next  = computed(() => orderedProjects[index.value + 1])

// Projets liés : technologies en commun, puis même catégorie et même semestre
const related = computed(() => {
  const p = project.value
  const techs = new Set(p.tech.map(t => t.toLowerCase()))
  return orderedProjects
    .filter(o => o.id !== p.id)
    .map(o => ({
      o,
      score: o.tech.filter(t => techs.has(t.toLowerCase())).length * 2
        + (o.category === p.category ? 1 : 0)
        + (o.semester && o.semester === p.semester ? 1 : 0)
        + (o.media ? 0.5 : 0),
    }))
    .filter(x => x.score >= 2)
    .sort((a, b) => b.score - a.score || byRecency(a.o, b.o))
    .slice(0, 3)
    .map(x => x.o)
})
</script>

<style scoped>
.detail {
  padding-bottom: var(--section-y);
}

.detail-head {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  padding-top: calc(var(--nav-h) + clamp(var(--space-7), 4vw, 56px));
  padding-bottom: clamp(var(--space-8), 5vw, 56px);
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap);
  margin-bottom: var(--space-2);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-3);
  transition: color 0.2s;
}
.back-link .icon {
  transition: transform 0.25s var(--ease);
}
.back-link:hover {
  color: var(--text-1);
}
.back-link:hover .icon {
  transform: translateX(-3px);
}

.detail-title {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}
.detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px var(--space-2);
  margin-bottom: var(--space-2);
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.detail-sub {
  margin-top: var(--space-2);
  font-size: var(--fs-lg);
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--text-2);
}
.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

/* ── Captures ── */
.detail-media {
  margin-bottom: clamp(var(--space-8), 5vw, var(--space-10));
}
.gallery-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}
.gallery-hint {
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.gallery-nav {
  display: flex;
  gap: var(--space-2);
}
.phone-shots {
  --edge: max(var(--gutter), calc((100% - var(--container)) / 2));
  display: flex;
  gap: var(--space-4);
  overflow-x: auto;
  padding: var(--space-2) var(--edge) var(--space-5);
  scroll-padding-inline: var(--edge);
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.phone-shots li {
  flex: 0 0 clamp(170px, 22vw, 236px);
  scroll-snap-align: start;
}
.shot {
  display: block;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  background: var(--surface);
  cursor: zoom-in;
  transition: border-color 0.2s, transform 0.3s var(--ease);
}
.shot:hover {
  border-color: var(--accent-line);
  transform: translateY(-3px);
}
.shot img {
  width: 100%;
  height: auto;
}
.phone-shots .shot {
  border-radius: 12% / 5.6%;
}

.wide-shots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}
.wide-shots li:first-child {
  grid-column: 1 / -1;
}
.wide-shots .shot {
  border-radius: var(--r-lg);
}

/* ── Chiffres ── */
.kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-bottom: clamp(var(--space-8), 5vw, var(--space-10));
  border-block: 1px solid var(--line);
}
.kpis > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: var(--space-1);
  padding: var(--space-6) var(--space-5);
}
.kpis > div:first-child {
  padding-left: 0;
}
.kpis > div + div {
  border-left: 1px solid var(--line);
}
.kpis dd {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 650;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: var(--text-1);
  font-variant-numeric: tabular-nums;
}
.kpis dt {
  font-size: var(--fs-sm);
  color: var(--text-3);
}

/* ── Contenu ── */
.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  align-items: start;
  gap: var(--space-9) clamp(var(--space-8), 6vw, 88px);
}
.detail-main {
  display: grid;
  gap: var(--space-9);
}
.detail-main .title-3 {
  margin-bottom: var(--space-4);
}

.points {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}
.points li {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4) var(--space-3) var(--space-3);
  border-radius: var(--r-md);
  border: 1px solid var(--line);
  background: var(--surface);
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--text-1);
}
.point-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent);
}

.history {
  display: grid;
  border-left: 1px solid var(--line-strong);
}
.history li {
  position: relative;
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-2) 0 var(--space-2) var(--space-6);
  color: var(--text-1);
}
.history li::before {
  content: '';
  position: absolute;
  left: -5px;
  top: 16px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  background: var(--bg);
}
.history li:last-child::before {
  background: var(--accent);
}
.history-year {
  font-weight: 600;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.credits {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--r-md);
  border: 1px solid var(--line);
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--text-3);
}
.credits .icon {
  margin-top: 3px;
  color: var(--text-2);
}
.credits strong {
  font-weight: 600;
  color: var(--text-2);
}

/* Fiche du projet */
.detail-aside {
  position: sticky;
  top: calc(var(--nav-h) + var(--space-6));
}
.sheet {
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
}
.sheet > div {
  display: grid;
  gap: 6px;
  padding: var(--space-4) var(--space-5);
}
.sheet > div + div {
  border-top: 1px solid var(--line);
}
.sheet dt {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-3);
}
.sheet dd {
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-1);
}
.sheet .tags {
  margin-top: 2px;
}

/* ── Navigation entre projets ── */
.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: clamp(var(--space-10), 8vw, 96px);
}
.pager-link {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-5) var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  transition: border-color 0.2s, background-color 0.2s;
}
.pager-link:hover {
  border-color: var(--line-hover);
  background: var(--fill-1);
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
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-3);
}
.pager-dir .icon {
  transition: transform 0.25s var(--ease);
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
  margin-top: clamp(var(--space-10), 8vw, 96px);
}
.related .title-3 {
  margin-bottom: var(--space-5);
}

@media (max-width: 960px) {
  .detail-layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .detail-aside {
    position: static;
  }
  .kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .kpis > div:nth-child(odd) {
    padding-left: 0;
    border-left: none;
  }
  .kpis > div:nth-child(n + 3) {
    border-top: 1px solid var(--line);
  }
}
@media (max-width: 640px) {
  .detail-title {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-4);
  }
  .points,
  .wide-shots {
    grid-template-columns: minmax(0, 1fr);
  }
  .gallery-nav {
    display: none;
  }
  .pager {
    grid-template-columns: minmax(0, 1fr);
  }
  .pager-next {
    grid-column: auto;
  }
}
</style>
