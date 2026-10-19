<template>
  <div class="projects-page">
    <PageHero
      eyebrow="Portfolio"
      title="Mes *projets*"
      :lead="`${projects.length} projets personnels, de stage et académiques. Filtrez par catégorie ou par semestre, ou recherchez une technologie.`"
    />

    <div class="container">
      <div v-reveal="160" class="toolbar">
        <div class="search">
          <label for="project-search" class="sr-only">Rechercher un projet ou une technologie</label>
          <Icon name="search" class="search-icon" />
          <input
            id="project-search"
            v-model="search"
            type="search"
            class="input search-input"
            placeholder="Rechercher : Flutter, SQL…"
            enterkeyhint="search"
            autocomplete="off"
          />
          <button v-if="search" type="button" class="search-clear" aria-label="Effacer la recherche" @click="search = ''">
            <Icon name="x" :size="16" />
          </button>
        </div>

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

        <div v-if="cat === 'acad' && availableSems.length" class="filters" role="group" aria-label="Filtrer par semestre">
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
      </div>

      <p class="results" role="status">{{ resultsLabel }}</p>

      <!-- Vue d'ensemble : projets forts en tête, projets scolaires regroupés en dessous -->
      <template v-if="isOverview">
        <FlagshipProject v-reveal class="overview-flagship" :project="flagship" />

        <section class="group" aria-labelledby="g-featured">
          <h2 id="g-featured" class="group-title">Mis en avant</h2>
          <ProjectGrid :projects="featured" />
        </section>

        <section v-if="otherStrong.length" class="group" aria-labelledby="g-others">
          <h2 id="g-others" class="group-title">Autres projets personnels et stages</h2>
          <ProjectGrid :projects="otherStrong" />
        </section>

        <section class="group" aria-labelledby="g-acad">
          <h2 id="g-acad" class="group-title">Projets académiques <span class="group-count">{{ academic.length }}</span></h2>
          <div v-for="s in academicSems" :key="s" class="sem-group">
            <h3 class="sem-title">{{ semesterLabels[s] }}</h3>
            <ul class="rows">
              <li v-for="p in academicBySem[s]" :key="p.id" v-reveal><ProjectRow :project="p" /></li>
            </ul>
          </div>
        </section>
      </template>

      <!-- Académiques filtrés : regroupés par semestre -->
      <template v-else-if="cat === 'acad'">
        <section v-for="s in visibleSems" :key="s" class="group" :aria-labelledby="`g-${s}`">
          <h2 :id="`g-${s}`" class="group-title">
            {{ semesterLabels[s] }} <span class="group-count">{{ bySemester[s].length }}</span>
          </h2>
          <ul class="rows">
            <li v-for="p in bySemester[s]" :key="p.id" v-reveal><ProjectRow :project="p" /></li>
          </ul>
        </section>
      </template>

      <!-- Autres filtres et recherche -->
      <section v-else-if="results.length" class="group">
        <h2 class="sr-only">Résultats</h2>
        <ProjectGrid :projects="results" />
      </section>

      <div v-if="!results.length" class="empty">
        <Icon name="search" :size="28" />
        <p class="empty-title">Aucun projet ne correspond</p>
        <p>Essayez une autre technologie ou réinitialisez les filtres.</p>
        <button type="button" class="btn btn-ghost" @click="resetFilters">Réinitialiser les filtres</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import PageHero from '@/core/components/PageHero.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import ProjectRow from '@/core/components/ProjectRow.vue'
import FlagshipProject from '@/core/components/FlagshipProject.vue'
import { projects, orderedProjects, categoryLabels, semesterLabels, semesters, groupBySemester } from '@/data'

const route = useRoute()
const router = useRouter()

const categories = [
  { key: 'all',   label: 'Tous' },
  { key: 'perso', label: 'Personnels' },
  { key: 'stage', label: 'Stages' },
  { key: 'acad',  label: 'Académiques' },
]

// ── État des filtres, synchronisé avec l'URL (?cat=acad&sem=S3&q=flutter) ──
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

// ── Recherche (insensible à la casse et aux accents, tous les mots doivent correspondre) ──
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const haystacks = new Map(projects.map(p => [
  p.id,
  normalize([p.title, p.subtitle, p.desc, categoryLabels[p.category], p.semester, ...p.tech].filter(Boolean).join(' ')),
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
const isOverview  = computed(() => cat.value === 'all' && !search.value.trim())
const flagship    = orderedProjects.find(p => p.saas)
const featured    = orderedProjects.filter(p => p.featured && !p.saas)
const otherStrong = orderedProjects.filter(p => !p.featured && !p.saas && p.category !== 'acad')
const academic    = orderedProjects.filter(p => p.category === 'acad')
const academicBySem = groupBySemester(academic)
const academicSems  = semesters.filter(s => academicBySem[s])

// ── Académiques filtrés ──
const bySemester    = computed(() => groupBySemester(results.value))
const availableSems = computed(() => semesters.filter(s => matching.value.some(p => p.category === 'acad' && p.semester === s)))
const visibleSems   = computed(() => semesters.filter(s => bySemester.value[s]))

const resultsLabel = computed(() => {
  const n = results.value.length
  let label = `${n} projet${n > 1 ? 's' : ''}`
  if (search.value.trim()) label += ` pour « ${search.value.trim()} »`
  return label
})
</script>

<style scoped>
.projects-page {
  padding-bottom: var(--section-y);
}

.toolbar {
  display: grid;
  gap: 14px;
  margin-bottom: 22px;
}

.search {
  position: relative;
  max-width: 560px;
}
.search-icon {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
  pointer-events: none;
}
.search-input {
  padding-inline: 46px;
}
.search-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}
.search-clear {
  position: absolute;
  right: 2px;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: var(--tap);
  height: var(--tap);
  border-radius: 10px;
  color: var(--text-3);
  transition: color 0.2s, background-color 0.2s;
}
.search-clear:hover {
  color: var(--text-1);
  background: var(--fill-3);
}

.results {
  margin-bottom: 28px;
  font-size: var(--fs-sm);
  color: var(--text-3);
}

.overview-flagship {
  margin-bottom: clamp(var(--space-9), 7vw, 72px);
}

.group + .group {
  margin-top: clamp(var(--space-8), 6vw, var(--space-10));
}
.group-title {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: 18px;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-3);
}
.group-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}
.group-count {
  padding: 1px var(--space-2);
  border-radius: var(--r-full);
  background: var(--fill-3);
  letter-spacing: 0;
}

.sem-group + .sem-group {
  margin-top: var(--space-7);
}
.sem-title {
  margin-bottom: var(--space-3);
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-2);
}
.rows {
  display: grid;
  gap: var(--space-2);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-10) var(--space-6);
  border: 1px dashed var(--border-strong);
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
  margin-top: 14px;
}
</style>
