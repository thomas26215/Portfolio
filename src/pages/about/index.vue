<template>
  <div class="home">
    <!-- ── Hero ───────────────────────────────────────────────── -->
    <section class="hero container" aria-labelledby="hero-title">
      <p v-if="profile.status.label" v-reveal class="status-pill">
        <span class="live-dot" aria-hidden="true"></span>
        <span>{{ profile.status.label }}<span v-if="profile.status.detail" class="status-pill-detail"> · {{ profile.status.detail }}</span></span>
      </p>

      <div class="hero-grid">
        <h1 id="hero-title" v-reveal="60" class="hero-name">
          <span class="hero-first">{{ firstName }}</span> <em>{{ lastName }}</em><span class="sr-only">, {{ profile.title }}</span>
        </h1>

        <div v-reveal="180" class="hero-side">
          <p class="hero-role" aria-hidden="true">{{ profile.title }}</p>
          <p class="hero-pitch">{{ profile.pitch }}</p>
          <div class="hero-actions">
            <RouterLink to="/projets" class="btn btn-primary btn-lg">
              Voir mes projets <Icon name="arrow-right" :size="18" />
            </RouterLink>
            <RouterLink to="/contact" class="btn btn-ghost btn-lg">Me contacter</RouterLink>
            <a v-if="profile.cv" :href="profile.cv" download class="btn btn-ghost btn-lg" aria-label="Télécharger le CV">
              <Icon name="download" :size="18" /> CV
            </a>
          </div>
          <ul class="hero-links">
            <li>
              <a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="18" />GitHub</a>
            </li>
            <li>
              <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="18" />LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ── Profil en bento ────────────────────────────────────── -->
    <section id="profil" class="container" aria-labelledby="profile-title">
      <h2 id="profile-title" class="sr-only">Profil</h2>
      <div class="bento">
        <article v-spotlight v-reveal class="tile t-about">
          <h3 class="tile-label"><Icon name="user" :size="15" />À propos</h3>
          <p class="about-text">{{ profile.bio }}</p>
          <ul class="chip-list" aria-label="Centres d'intérêt">
            <li v-for="it in profile.interests" :key="it.label" class="chip">
              <Icon :name="it.icon" :size="14" />{{ it.label }}
            </li>
          </ul>
        </article>

        <figure v-reveal="80" class="tile t-portrait" :class="{ 'has-photo': profile.photo }">
          <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait de ${profile.name}`" width="800" height="1000" fetchpriority="high" />
          <span v-else class="monogram" aria-hidden="true">{{ firstName[0] }}<em>{{ lastName[0] }}</em></span>
          <figcaption class="portrait-caption">{{ profile.name }}</figcaption>
        </figure>

        <article v-spotlight v-reveal="140" class="tile t-place">
          <h3 class="tile-label"><Icon name="map-pin" :size="15" />Basé à</h3>
          <p class="place-city">{{ city }}</p>
          <p class="place-meta">{{ country }} · {{ profile.locationDetail }}</p>
          <p v-if="localTime" class="place-time">
            <Icon name="clock" :size="15" /><time>{{ localTime }}</time> heure locale
          </p>
          <ul class="langs" aria-label="Langues">
            <li v-for="l in profile.languages" :key="l.label"><strong>{{ l.label }}</strong> · {{ l.level }}</li>
          </ul>
          <span class="radar" aria-hidden="true"></span>
        </article>

        <article v-spotlight v-reveal class="tile t-path">
          <h3 class="tile-label"><Icon name="graduation" :size="15" />Parcours</h3>
          <ol class="path">
            <li>
              <span class="path-when">{{ profile.education.period }}</span>
              <span class="path-what"><strong>{{ profile.education.label }}</strong>{{ profile.education.school }}</span>
            </li>
            <li v-for="s in internships" :key="s.id">
              <span class="path-when">{{ s.period }}</span>
              <span class="path-what"><strong>{{ s.org.split(' · ')[0] }}</strong>Stage</span>
            </li>
          </ol>
          <RouterLink to="/parcours" class="link-arrow">Tout le parcours <Icon name="arrow-right" :size="16" /></RouterLink>
        </article>

        <article v-spotlight v-reveal="80" class="tile t-figures">
          <h3 class="tile-label"><Icon name="chart" :size="15" />En chiffres</h3>
          <dl class="figures">
            <div v-for="s in profile.stats" :key="s.label">
              <dt>{{ s.label }}<span>{{ s.sub }}</span></dt>
              <dd>{{ s.value }}</dd>
            </div>
          </dl>
        </article>

        <article v-spotlight v-reveal="80" class="tile t-stack">
          <h3 class="tile-label"><Icon name="layers" :size="15" />Stack &amp; outils</h3>
          <div class="stack">
            <div v-for="cat in profile.skillCategories" :key="cat.label" class="stack-group">
              <h4 class="stack-title">{{ cat.label }}</h4>
              <ul class="chip-list">
                <li v-for="s in cat.skills" :key="s" class="chip chip-sm">{{ s }}</li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ── Projet phare ───────────────────────────────────────── -->
    <section class="section container" aria-labelledby="flagship-title">
      <SectionHeader eyebrow="Projet phare" title="Mon *SaaS* en production" title-id="flagship-title" />
      <FlagshipProject v-reveal :project="flagship" heading-tag="h3" />
    </section>

    <!-- ── Projets sélectionnés ───────────────────────────────── -->
    <section class="section featured container" aria-labelledby="featured-title">
      <SectionHeader eyebrow="Sélection" title="Projets *sélectionnés*" title-id="featured-title">
        <RouterLink to="/projets" class="btn btn-ghost">
          Tous les projets ({{ projects.length }}) <Icon name="arrow-right" :size="16" />
        </RouterLink>
      </SectionHeader>
      <ProjectGrid :projects="featured" />
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import SectionHeader from '@/core/components/SectionHeader.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import FlagshipProject from '@/core/components/FlagshipProject.vue'
import { profile, projects, parcours } from '@/data'

const [firstName, ...rest] = profile.name.split(' ')
const lastName    = rest.join(' ')
const [city, country] = profile.location.split(',').map(s => s.trim())
const flagship    = projects.find(p => p.saas)
const featured    = projects.filter(p => p.featured && !p.saas)
const internships = parcours.filter(p => p.type === 'stage')

// Heure locale à Grenoble, utile aux recruteurs d'autres fuseaux
const formatTime = () => (profile.timezone
  ? new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone }).format(new Date())
  : '')
const localTime = ref(formatTime())
let clock
onMounted(() => { clock = setInterval(() => (localTime.value = formatTime()), 30_000) })
onBeforeUnmount(() => clearInterval(clock))
</script>

<style scoped>
/* ── Hero ── */
.hero {
  padding-top: calc(var(--nav-h) + clamp(var(--space-9), 9vw, 120px));
  padding-bottom: clamp(var(--space-9), 7vw, 88px);
}
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: var(--space-7);
  padding: 7px var(--space-4) 7px var(--space-3);
  border-radius: var(--r-lg);
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  font-size: var(--fs-sm);
  font-weight: 600;
  line-height: 1.4;
  color: var(--accent);
}
.status-pill-detail {
  font-weight: 500;
  color: var(--text-2);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 410px);
  align-items: end;
  gap: var(--space-8) var(--space-10);
}
.hero-name {
  font-size: var(--fs-display);
  font-weight: 700;
  line-height: 0.88;
  letter-spacing: -0.065em;
  color: var(--text-1);
}
.hero-first {
  display: block;
}
.hero-name em {
  display: block;
  margin-top: 0.02em;
  padding-right: 0.08em;
  font-family: var(--font-serif);
  font-size: 1.06em;
  font-style: italic;
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: -0.03em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-side {
  display: grid;
  gap: var(--space-5);
  padding-bottom: var(--space-3);
}
.hero-role {
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.03em;
  color: var(--text-1);
}
.hero-pitch {
  font-size: var(--fs-md);
  line-height: 1.7;
  color: var(--text-2);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-6);
}
.hero-links a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-3);
  transition: color 0.2s;
}
.hero-links a:hover {
  color: var(--text-1);
}

/* ── Bento ── */
.bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--space-4);
}
.t-about    { grid-column: span 5; }
.t-portrait { grid-column: span 3; grid-row: span 2; }
.t-place    { grid-column: span 4; }
.t-path     { grid-column: span 5; }
.t-figures  { grid-column: span 4; }
.t-stack    { grid-column: 1 / -1; }

.tile {
  display: grid;
  align-content: start;
  gap: var(--space-4);
}

.about-text {
  font-size: var(--fs-md);
  line-height: 1.7;
  color: var(--text-1);
}

/* Portrait ou monogramme */
.t-portrait {
  padding: 0;
  align-content: stretch;
  min-height: 320px;
  background:
    radial-gradient(90% 70% at 50% 0%, var(--accent-tint), transparent 70%),
    radial-gradient(80% 60% at 50% 100%, var(--glow-sky), transparent 70%),
    linear-gradient(170deg, var(--navy-700), var(--navy-900));
}
.t-portrait img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.monogram {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(6rem, 11vw, 9rem);
  font-weight: 700;
  letter-spacing: -0.07em;
  color: var(--text-1);
  background:
    repeating-radial-gradient(circle at 50% 50%, transparent 0 46px, var(--border) 46px 47px);
}
.monogram em {
  padding-right: 0.06em;
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.portrait-caption {
  position: absolute;
  left: var(--space-4);
  right: var(--space-4);
  bottom: var(--space-4);
  padding: 10px var(--space-4);
  border-radius: var(--r-full);
  border: 1px solid var(--border-strong);
  background: var(--nav-bg-solid);
  font-size: var(--fs-sm);
  font-weight: 600;
  text-align: center;
  color: var(--text-1);
}

/* Localisation */
.place-city {
  font-size: clamp(2rem, 3.4vw, 2.75rem);
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.045em;
  color: var(--text-1);
}
.place-meta {
  margin-top: calc(-1 * var(--space-2));
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.place-time {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--fs-sm);
  color: var(--text-2);
}
.place-time time {
  font-weight: 650;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
.place-time .icon {
  color: var(--accent);
}
.langs {
  display: grid;
  gap: 2px;
  padding-top: var(--space-3);
  border-top: 1px solid var(--border);
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.langs strong {
  font-weight: 600;
  color: var(--text-1);
}
.radar {
  position: absolute;
  z-index: -1;
  right: -70px;
  top: -70px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: repeating-radial-gradient(circle, transparent 0 26px, var(--accent-faint) 26px 27px);
  -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 70%);
  mask-image: radial-gradient(circle, #000 30%, transparent 70%);
}
.radar::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 10px;
  margin: -5px 0 0 -5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 6px var(--accent-soft), 0 0 24px var(--accent);
}

/* Parcours */
.path {
  position: relative;
  display: grid;
  gap: var(--space-4);
  padding-left: var(--space-5);
}
.path::before {
  content: '';
  position: absolute;
  left: 4px;
  top: 8px;
  bottom: 8px;
  width: 1px;
  background: linear-gradient(180deg, var(--accent-border), var(--border));
}
.path li {
  position: relative;
  display: grid;
  gap: 2px;
}
.path li::before {
  content: '';
  position: absolute;
  left: calc(-1 * var(--space-5) + 1px);
  top: 6px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  background: var(--surface);
}
.path-when {
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
.path-what {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-2);
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.path-what strong {
  font-size: var(--fs-base);
  font-weight: 600;
  color: var(--text-1);
}

/* Chiffres */
.figures {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5) var(--space-4);
}
.figures div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: var(--space-1);
}
.figures dd {
  font-size: clamp(2rem, 3.2vw, 2.5rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.05em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-variant-numeric: tabular-nums;
}
.figures dt {
  display: grid;
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}
.figures dt span {
  font-size: var(--fs-xs);
  font-weight: 400;
  color: var(--text-3);
}

/* Stack */
.stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: var(--space-6);
}
.stack-group {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}
.stack-title {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}

/* ── Sections ── */
.featured {
  padding-top: 0;
}

@media (max-width: 1000px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }
  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-flow: dense;
  }
  .t-about,
  .t-path,
  .t-stack    { grid-column: 1 / -1; }
  .t-portrait { grid-column: span 1; grid-row: span 2; }
  .t-place,
  .t-figures  { grid-column: span 1; }
}
@media (max-width: 640px) {
  .bento {
    grid-template-columns: minmax(0, 1fr);
  }
  .t-portrait,
  .t-place,
  .t-figures {
    grid-column: auto;
    grid-row: auto;
  }
  /* Sans photo, le monogramme décoratif disparaît sur mobile */
  .t-portrait:not(.has-photo) {
    display: none;
  }
  .t-portrait.has-photo {
    min-height: 0;
    aspect-ratio: 4 / 5;
  }
  .hero-actions .btn {
    flex: 1 1 auto;
  }
}
</style>
