<template>
  <div class="home">
    <!-- ── Introduction ───────────────────────────────────────── -->
    <section class="container hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <p v-if="profile.status.label" v-reveal class="status-pill">
          <span class="live-dot" aria-hidden="true"></span>
          <strong>{{ profile.status.label }}</strong>
          <span v-if="profile.status.detail">· {{ profile.status.detail }}</span>
        </p>
        <p v-reveal class="label label-accent">{{ profile.name }} — {{ profile.title }}</p>
        <h1 id="hero-title" v-reveal="60" class="title-1 hero-title">{{ profile.headline }}</h1>
        <p v-reveal="120" class="lead hero-lead">{{ profile.pitch }}</p>

        <div v-reveal="180" class="hero-actions">
          <RouterLink to="/projets" class="btn btn-primary btn-lg">
            Voir les projets <Icon name="arrow-right" :size="18" />
          </RouterLink>
          <RouterLink to="/contact" class="btn btn-secondary btn-lg">Me contacter</RouterLink>
          <a v-if="profile.cv" :href="profile.cv" download class="btn btn-secondary btn-lg">
            <Icon name="download" :size="18" /> CV
          </a>
        </div>

        <ul v-reveal="240" class="hero-links">
          <li><a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="17" />GitHub</a></li>
          <li><a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="17" />LinkedIn</a></li>
          <li><span><Icon name="map-pin" :size="17" />{{ profile.location }}</span></li>
        </ul>
      </div>

      <RouterLink v-reveal="200" :to="`/projets/${flagship.id}`" class="hero-visual" :aria-label="`Voir le projet ${flagship.title}`">
        <img
          v-for="(shot, i) in heroShots"
          :key="shot.src"
          :src="shot.src"
          :alt="shot.alt"
          :width="shot.w"
          :height="shot.h"
          class="hero-screen"
          :class="`hero-screen-${i + 1}`"
          :fetchpriority="i === 0 ? 'high' : undefined"
          decoding="async"
        />
        <span class="hero-chip">
          <img :src="flagship.logo" alt="" width="28" height="28" />
          <span><strong>{{ flagship.title }}</strong> App Store · Google Play</span>
        </span>
      </RouterLink>
    </section>

    <!-- ── Repères ────────────────────────────────────────────── -->
    <section class="container" aria-label="En bref">
      <ul v-reveal class="facts">
        <li v-for="f in facts" :key="f.title">
          <Icon :name="f.icon" :size="20" />
          <div>
            <p class="fact-title">{{ f.title }}</p>
            <p class="fact-detail">{{ f.detail }}</p>
          </div>
        </li>
      </ul>
    </section>

    <!-- ── Projets phares ─────────────────────────────────────── -->
    <section id="projets" class="section container" aria-labelledby="featured-title">
      <SectionHead
        label="Projets phares"
        title="Des produits conçus de bout en bout"
        title-id="featured-title"
        lead="Conception, développement, tests et publication : quatre projets personnels, dont trois menés seul, du premier écran à la mise en ligne."
      >
        <RouterLink to="/projets" class="link-arrow">Tous les projets ({{ projects.length }}) <Icon name="arrow-right" :size="16" /></RouterLink>
      </SectionHead>

      <div class="features">
        <FeaturedProject v-for="(p, i) in featured" :key="p.id" v-reveal :project="p" :reverse="i % 2 === 1" />
      </div>
    </section>

    <!-- ── Autres projets ─────────────────────────────────────── -->
    <section class="section container" aria-labelledby="more-title">
      <SectionHead label="Autres projets" title="Outils, applications et expérimentations" title-id="more-title" />
      <ProjectGrid :projects="spotlight">
        <li v-reveal="(spotlight.length % 3) * 60">
          <RouterLink to="/projets" class="more-tile">
            <span class="more-count">{{ projects.length - featured.length - spotlight.length }}</span>
            <span class="more-text">autres projets : personnels, en entreprise et en formation</span>
            <span class="link-arrow">Voir tous les projets <Icon name="arrow-right" :size="16" /></span>
          </RouterLink>
        </li>
      </ProjectGrid>
    </section>

    <!-- ── Expérience ─────────────────────────────────────────── -->
    <section id="experience" class="section container" aria-labelledby="xp-title">
      <SectionHead label="Expérience" title="En entreprise et en formation" title-id="xp-title">
        <RouterLink to="/parcours" class="link-arrow">Tout le parcours <Icon name="arrow-right" :size="16" /></RouterLink>
      </SectionHead>

      <ol class="xp">
        <li v-for="x in timeline" :key="x.id" v-reveal class="xp-item">
          <p class="xp-period">{{ x.period }}</p>
          <div class="xp-body">
            <h3 class="xp-title">{{ x.title }}</h3>
            <p class="xp-org">{{ x.org }}<template v-if="x.place"> · {{ x.place }}</template></p>
            <p class="xp-desc">{{ x.desc }}</p>
            <ul v-if="x.tech" class="tags" aria-label="Technologies">
              <li v-for="t in x.tech" :key="t" class="tag">{{ t }}</li>
            </ul>
          </div>
          <RouterLink v-if="x.project" :to="`/projets/${x.project}`" class="link-arrow xp-link">
            Le projet <Icon name="arrow-right" :size="16" />
          </RouterLink>
        </li>
      </ol>
    </section>

    <!-- ── Compétences ────────────────────────────────────────── -->
    <section id="competences" class="section container" aria-labelledby="skills-title">
      <SectionHead label="Compétences" title="Technologies et outils" title-id="skills-title" />
      <div v-reveal class="skills">
        <div v-for="group in profile.skills" :key="group.label" class="skill-group">
          <h3 class="skill-title"><Icon :name="group.icon" :size="18" />{{ group.label }}</h3>
          <ul class="tags">
            <li v-for="s in group.items" :key="s" class="tag">{{ s }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ── À propos ───────────────────────────────────────────── -->
    <section id="a-propos" class="section container" aria-labelledby="about-title">
      <div class="about">
        <div v-reveal class="about-text">
          <p class="label label-accent">À propos</p>
          <h2 id="about-title" class="title-2">En quelques mots</h2>
          <div class="prose">
            <p v-for="(paragraph, i) in profile.bio" :key="i">{{ paragraph }}</p>
          </div>
        </div>

        <aside v-reveal="100" class="about-card card">
          <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait de ${profile.name}`" class="about-photo" width="600" height="600" loading="lazy" />
          <dl class="about-facts">
            <div>
              <dt><Icon name="map-pin" :size="16" />Localisation</dt>
              <dd>{{ profile.location }}<span>{{ profile.remote }}</span></dd>
            </div>
            <div>
              <dt><Icon name="graduation" :size="16" />Formation</dt>
              <dd>{{ profile.education.label }}<span>{{ profile.education.school }} · {{ profile.education.period }}</span></dd>
            </div>
            <div>
              <dt><Icon name="languages" :size="16" />Langues</dt>
              <dd v-for="l in profile.languages" :key="l.label">{{ l.label }}<span>{{ l.level }}</span></dd>
            </div>
            <div>
              <dt><Icon name="sparkles" :size="16" />En dehors du code</dt>
              <dd>{{ profile.interests.join(' · ') }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import SectionHead from '@/core/components/SectionHead.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import FeaturedProject from '@/core/components/FeaturedProject.vue'
import { profile, projects, orderedProjects, experiences, education } from '@/data'

const featured  = orderedProjects.filter(p => p.featured)
const spotlight = orderedProjects.filter(p => p.spotlight)
const flagship  = featured[0]
// Écran principal devant, écran de séance derrière
const heroShots = [flagship.media.items[0], flagship.media.items[1]]

const count = cat => projects.filter(p => p.category === cat).length
const facts = [
  { icon: 'smartphone', title: `${flagship.title} en production`, detail: 'Publiée sur l’App Store et Google Play' },
  { icon: 'briefcase',  title: `${experiences.length} stages en entreprise`, detail: experiences.map(x => x.org).reverse().join(' · ') },
  { icon: 'graduation', title: profile.education.label, detail: `${profile.education.school} · ${profile.education.period}` },
  { icon: 'layers',     title: `${projects.length} projets`, detail: `${count('perso')} personnels, ${count('stage')} en entreprise, ${count('acad')} en formation` },
]

const timeline = [...experiences, education[0]]
</script>

<style scoped>
/* ── Introduction ── */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: var(--space-9) var(--space-10);
  padding-top: calc(var(--nav-h) + clamp(48px, 7vw, 96px));
  padding-bottom: clamp(var(--space-9), 6vw, 80px);
}
.hero-text {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
}
.status-pill {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding: 6px 14px 6px 12px;
  border-radius: var(--r-full);
  border: 1px solid var(--accent-line);
  background: var(--accent-soft);
  font-size: var(--fs-sm);
  color: var(--text-2);
}
.status-pill strong {
  font-weight: 600;
  color: var(--accent);
}
.hero-title {
  max-width: 19ch;
  font-size: clamp(2.25rem, 4.6vw, 3.5rem);
}
.hero-lead {
  max-width: 54ch;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}
.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-6);
}
.hero-links a,
.hero-links span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--tap);
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.hero-links a {
  transition: color 0.2s;
}
.hero-links a:hover {
  color: var(--text-1);
}

/* Deux écrans de l'application phare, entièrement visibles */
.hero-visual {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1.16;
  border-radius: var(--r-xl);
  border: 1px solid var(--line);
  background:
    radial-gradient(70% 55% at 55% 40%, var(--accent-soft), transparent 70%),
    var(--surface);
  overflow: hidden;
}
.hero-screen {
  position: absolute;
  width: 42%;
  height: auto;
  border-radius: 12% / 5.6%;
  border: 1px solid var(--line-strong);
  box-shadow: var(--shadow-pop);
  transition: transform 0.6s var(--ease);
}
.hero-screen-1 {
  z-index: 2;
  left: 11%;
  top: 12%;
}
.hero-screen-2 {
  z-index: 1;
  right: 8%;
  top: 5%;
}
.hero-visual:hover .hero-screen-1 { transform: translateY(-6px); }
.hero-visual:hover .hero-screen-2 { transform: translateY(4px); }
.hero-chip {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: 3.5%;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 7px;
  border-radius: var(--r-full);
  border: 1px solid var(--line-strong);
  background: rgba(12, 20, 38, 0.92);
  font-size: var(--fs-xs);
  color: var(--text-2);
  white-space: nowrap;
  width: max-content;
  transform: translateX(-50%);
  box-shadow: var(--shadow-pop);
}
.hero-chip img {
  width: 28px;
  height: 28px;
  border-radius: 8px;
}
.hero-chip strong {
  margin-right: 6px;
  font-weight: 600;
  color: var(--text-1);
}

/* ── Repères ── */
.facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-block: 1px solid var(--line);
}
.facts li {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-6) var(--space-5);
}
.facts li:first-child {
  padding-left: 0;
}
.facts li + li {
  border-left: 1px solid var(--line);
}
.facts .icon {
  margin-top: 2px;
  color: var(--accent);
}
.fact-title {
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-1);
  line-height: 1.4;
}
.fact-detail {
  margin-top: 2px;
  font-size: var(--fs-sm);
  color: var(--text-3);
  line-height: 1.5;
}

/* ── Projets ── */
.features {
  display: grid;
  gap: var(--space-6);
}

.more-tile {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-3);
  height: 100%;
  min-height: 240px;
  padding: var(--space-7);
  border-radius: var(--r-lg);
  border: 1px dashed var(--line-strong);
  transition: border-color 0.25s, background-color 0.25s;
}
.more-tile:hover {
  border-color: var(--accent-line);
  background: var(--fill-1);
}
.more-count {
  font-size: 3rem;
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--text-1);
  font-variant-numeric: tabular-nums;
}
.more-text {
  max-width: 26ch;
  color: var(--text-2);
}
.more-tile .link-arrow {
  margin-top: var(--space-2);
}
.more-tile:hover .link-arrow .icon {
  transform: translateX(3px);
}

/* ── Expérience ── */
.xp {
  border-top: 1px solid var(--line);
}
.xp-item {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  gap: var(--space-2) var(--space-8);
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--line);
}
.xp-period {
  padding-top: 3px;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
.xp-body {
  display: grid;
  gap: var(--space-2);
}
.xp-title {
  font-size: var(--fs-lg);
  letter-spacing: -0.02em;
}
.xp-org {
  margin-top: -4px;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--accent);
}
.xp-desc {
  max-width: 70ch;
  line-height: 1.7;
}
.xp-body .tags {
  margin-top: var(--space-2);
}
.xp-link {
  align-self: start;
  min-height: 0;
  padding-top: 3px;
}

/* ── Compétences ── */
.skills {
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
}
.skill-group {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: center;
  gap: var(--space-3) var(--space-6);
  padding: var(--space-5) var(--space-6);
}
.skill-group + .skill-group {
  border-top: 1px solid var(--line);
}
.skill-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: var(--fs-base);
  letter-spacing: -0.01em;
}
.skill-title .icon {
  color: var(--accent);
}

/* ── À propos ── */
.about {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: start;
  gap: var(--space-9) var(--space-10);
}
.about-text {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
}
.about-text .prose {
  margin-top: var(--space-2);
}
.about-card {
  overflow: hidden;
}
.about-photo {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-bottom: 1px solid var(--line);
}
.about-facts {
  display: grid;
}
.about-facts > div {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-5) var(--space-6);
}
.about-facts > div + div {
  border-top: 1px solid var(--line);
}
.about-facts dt {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: 2px;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-3);
}
.about-facts dt .icon {
  color: var(--accent);
}
.about-facts dd {
  font-weight: 550;
  color: var(--text-1);
}
.about-facts dd span {
  display: block;
  font-size: var(--fs-sm);
  font-weight: 400;
  color: var(--text-3);
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
  .hero-visual {
    width: min(100%, 460px);
    justify-self: center;
  }
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .facts li:nth-child(odd) {
    padding-left: 0;
    border-left: none;
  }
  .facts li:nth-child(n + 3) {
    border-top: 1px solid var(--line);
  }
  .about {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 760px) {
  .xp-item {
    grid-template-columns: minmax(0, 1fr);
  }
  .xp-link {
    justify-self: start;
    min-height: var(--tap);
    padding-top: 0;
  }
}
@media (max-width: 620px) {
  .facts {
    grid-template-columns: minmax(0, 1fr);
  }
  .facts li {
    padding-inline: 0;
  }
  .facts li + li {
    border-left: none;
    border-top: 1px solid var(--line);
  }
  .skill-group {
    grid-template-columns: minmax(0, 1fr);
    padding: var(--space-5);
  }
  .hero-actions .btn {
    flex: 1 1 auto;
  }
}
</style>
