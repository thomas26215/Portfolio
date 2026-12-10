<template>
  <div class="projects-page">
    <PageHead
      label="Projets"
      title="Tous mes projets"
      :lead="`${projects.length} projets : applications et jeux personnels, missions en entreprise et projets de formation. Filtrez par catégorie ou cherchez une technologie.`"
    />

    <div class="container">
      <div v-reveal="160" class="toolbar">
        <div class="filters" role="group" aria-label="Filtrer par catégorie">
          <button
            v-for="c in categories"
            :key="c.key"
            type="button"
            class="filter"
            :aria-pressed="cat === c.key"
            @click="setCategory(c.key)"
          >
            {{ c.label }} <span class="count">{{ countFor(c.key) }}</span>
          </button>
        </div>

        <div class="search">
          <label for="project-search" class="sr-only">Rechercher un projet ou une technologie</label>
          <Icon name="search" :size="18" class="search-icon" />
          <input
            id="project-search"
            v-model="search"
            type="search"
            class="input search-input"
            placeholder="Flutter, Vue, Python…"
            enterkeyhint="search"
            autocomplete="off"
          />
          <button v-if="search" type="button" class="search-clear" aria-label="Effacer la recherche" @click="search = ''">
            <Icon name="x" :size="16" />
          </button>
        </div>
      </div>

      <div v-if="cat === 'acad' && availableSems.length > 1" class="filters sem-filters" role="group" aria-label="Filtrer par semestre">
        <button type="button" class="filter" :aria-pressed="!sem" @click="setSemester(null)">Tous les semestres</button>
        <button
          v-for="s in availableSems"
          :key="s"
          type="button"
          class="filter"
          :aria-pressed="sem === s"
          @click="setSemester(s)"
        >{{ s }}</button>
      </div>

      <p class="results" role="status">{{ resultsLabel }}</p>

      <!-- Vue d'ensemble : une section par catégorie -->
      <template v-if="isOverview">
        <section class="group" aria-labelledby="g-perso">
          <h2 id="g-perso" class="group-title">Projets personnels <span class="group-count">{{ perso.length }}</span></h2>
          <!-- Projets phares (avec captures) en grand, deux par ligne, puis les autres -->
          <ProjectGrid :projects="persoFeatured" :columns="2" class="featured-grid" />
          <ProjectGrid :projects="persoOthers" />
        </section>

        <section class="group" aria-labelledby="g-stage">
          <h2 id="g-stage" class="group-title">En entreprise <span class="group-count">{{ stages.length }}</span></h2>
          <ProjectGrid :projects="stages" :columns="2" />
        </section>

        <section class="group" aria-labelledby="g-acad">
          <h2 id="g-acad" class="group-title">Formation — BUT Informatique <span class="group-count">{{ academic.length }}</span></h2>
          <div v-for="s in semestersOf(academic)" :key="s" class="sem-group">
            <h3 class="sem-title">{{ semesterLabels[s] }}</h3>
            <ul class="rows">
              <li v-for="p in bySemester(academic)[s]" :key="p.id"><ProjectRow :project="p" /></li>
            </ul>
          </div>
        </section>
      </template>

      <!-- Formation : regroupée par semestre -->
      <template v-else-if="cat === 'acad'">
        <section v-for="s in semestersOf(results)" :key="s" class="group" :aria-labelledby="`g-${s}`">
          <h2 :id="`g-${s}`" class="group-title">{{ semesterLabels[s] }} <span class="group-count">{{ bySemester(results)[s].length }}</span></h2>
          <ul class="rows">
            <li v-for="p in bySemester(results)[s]" :key="p.id"><ProjectRow :project="p" /></li>
          </ul>
        </section>
      </template>

      <!-- Autres filtres et recherche -->
      <section v-else-if="results.length" class="group">
        <h2 class="sr-only">Résultats</h2>
        <ProjectGrid :projects="results" :columns="cat === 'stage' ? 2 : 3" />
      </section>

      <div v-if="!results.length" class="empty">
        <Icon name="search" :size="26" />
        <p class="empty-title">Aucun projet ne correspond</p>
        <p>Essayez une autre technologie ou réinitialisez les filtres.</p>
        <button type="button" class="btn btn-secondary" @click="resetFilters">Réinitialiser les filtres</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import PageHead from '@/core/components/PageHead.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import ProjectRow from '@/core/components/ProjectRow.vue'
import { projects, orderedProjects, categoryLabels, statusLabels, semesterLabels, semesters, groupBySemester } from '@/data'

const route = useRoute()
const router = useRouter()

const categories = [
  { key: 'all',   label: 'Tous' },
  { key: 'perso', label: 'Personnels' },
  { key: 'stage', label: 'En entreprise' },
  { key: 'acad',  label: 'Formation' },
]

// ── Filtres synchronisés avec l'URL (?cat=acad&sem=S3&q=flutter) ──
const cat = computed(() => {
  const c = route.query.cat
  if (categories.some(x => x.key === c)) return c
  return semesters.includes(route.query.sem) ? 'acad' : 'all'
})
const sem = computed(() => (cat.value === 'acad' && semesters.includes(route.query.sem) ? route.query.sem : null))

const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
let searchTimer
watch(search, value => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => updateQuery({ q: value.trim() }), 250)
})
watch(() => route.query.q, q => {
  if ((q || '') !== search.value.trim()) search.value = q || ''
})
onBeforeUnmount(() => clearTimeout(searchTimer))

function updateQuery(patch) {
  const query = { ...route.query, ...patch }
  for (const key of Object.keys(query)) {
    if (!query[key] || query[key] === 'all') delete query[key]
  }
  router.replace({ query })
}
const setCategory = key => updateQuery({ cat: key, sem: null })
const setSemester = s => updateQuery({ cat: 'acad', sem: s })
function resetFilters() {
  clearTimeout(searchTimer)
  search.value = ''
  router.replace({ query: {} })
}

// ── Recherche : insensible à la casse et aux accents, tous les mots doivent correspondre ──
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const haystacks = new Map(projects.map(p => [
  p.id,
  normalize([
    p.title, p.subtitle, p.summary, categoryLabels[p.category], statusLabels[p.status], p.semester, p.year, ...p.tech,
  ].filter(Boolean).join(' ')),
]))

const matching = computed(() => {
  const words = normalize(search.value).split(/\s+/).filter(Boolean)
  if (!words.length) return orderedProjects
  return orderedProjects.filter(p => words.every(w => haystacks.get(p.id).includes(w)))
})

const countFor = key => (key === 'all' ? matching.value.length : matching.value.filter(p => p.category === key).length)

const results = computed(() => matching.value.filter(p =>
  (cat.value === 'all' || p.category === cat.value) && (!sem.value || p.semester === sem.value),
))

// ── Vue d'ensemble (aucun filtre, aucune recherche) ──
const isOverview = computed(() => cat.value === 'all' && !search.value.trim())
const perso    = orderedProjects.filter(p => p.category === 'perso')
const persoFeatured = perso.filter(p => p.featured)
const persoOthers   = perso.filter(p => !p.featured)
const stages   = orderedProjects.filter(p => p.category === 'stage')
const academic = orderedProjects.filter(p => p.category === 'acad')

const bySemester   = list => groupBySemester(list)
const semestersOf  = list => semesters.filter(s => list.some(p => p.semester === s))
const availableSems = computed(() => semestersOf(matching.value.filter(p => p.category === 'acad')))

const resultsLabel = computed(() => {
  const n = results.value.length
  let label = `${n} projet${n > 1 ? 's' : ''}`
  if (search.value.trim()) label += ` pour « ${search.value.trim()} »`
  return label
})
</script>

<style scoped>
.featured-grid {
  margin-bottom: var(--space-4);
}
.projects-page {
  padding-bottom: var(--section-y);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3) var(--space-6);
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--line);
}
.search {
  position: relative;
  flex: 0 1 320px;
}
.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
  pointer-events: none;
}
.search-input {
  min-height: 42px;
  padding-inline: 42px;
}
.search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}
.search-clear {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: var(--r-sm);
  color: var(--text-3);
  transition: color 0.2s;
}
.search-clear:hover {
  color: var(--text-1);
}

.sem-filters {
  margin-top: var(--space-4);
}

.results {
  margin: var(--space-4) 0 var(--space-8);
  font-size: var(--fs-sm);
  color: var(--text-3);
}

.group + .group {
  margin-top: clamp(var(--space-9), 6vw, 80px);
}
.group-title {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
  font-size: var(--fs-h3);
  font-weight: 600;
  letter-spacing: -0.025em;
}
.group-count {
  font-size: var(--fs-sm);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}

.sem-group + .sem-group {
  margin-top: var(--space-7);
}
.sem-title {
  margin-bottom: var(--space-3);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-3);
}
.rows {
  overflow: hidden;
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
}
.rows li + li {
  border-top: 1px solid var(--line);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-10) var(--space-6);
  border: 1px dashed var(--line-strong);
  border-radius: var(--r-lg);
  text-align: center;
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.empty-title {
  margin-top: 6px;
  font-size: var(--fs-md);
  font-weight: 600;
  color: var(--text-1);
}
.empty .btn {
  margin-top: var(--space-3);
}

@media (max-width: 720px) {
  .search {
    flex-basis: 100%;
  }
}
</style>
