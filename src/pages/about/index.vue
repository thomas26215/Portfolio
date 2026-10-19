<template>
  <div class="home">
    <!-- ── Hero ───────────────────────────────────────────────── -->
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-text">
        <p v-if="profile.status.label" v-reveal class="status-pill">
          <span class="live-dot" aria-hidden="true"></span>
          <span>{{ profile.status.label }}<span v-if="profile.status.detail" class="status-pill-detail"> · {{ profile.status.detail }}</span></span>
        </p>

        <!-- Sur une seule ligne : l'espace entre les deux blocs sépare les mots pour les lecteurs d'écran -->
        <h1 id="hero-title" v-reveal="80" class="hero-title">
          <span class="hero-name">{{ firstName }} <em>{{ lastName }}</em></span> <span class="hero-role">{{ profile.title }}</span>
        </h1>

        <p v-reveal="180" class="hero-pitch">{{ profile.pitch }}</p>

        <div v-reveal="240" class="hero-actions">
          <RouterLink to="/projets" class="btn btn-primary btn-lg">
            Voir mes projets <Icon name="arrow-right" :size="18" />
          </RouterLink>
          <RouterLink to="/contact" class="btn btn-ghost btn-lg">Me contacter</RouterLink>
          <a v-if="profile.cv" :href="profile.cv" download class="btn btn-ghost btn-lg">
            <Icon name="download" :size="18" /> Télécharger le CV
          </a>
        </div>

        <ul v-reveal="300" class="hero-links">
          <li>
            <a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="18" />GitHub</a>
          </li>
          <li>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="18" />LinkedIn</a>
          </li>
        </ul>
      </div>

      <!-- Photo si fournie, sinon monogramme : la colonne n'est jamais vide -->
      <figure v-reveal="160" class="hero-visual" :class="{ 'has-photo': profile.photo }">
        <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait de ${profile.name}`" width="800" height="1000" fetchpriority="high" />
        <span v-else class="monogram" aria-hidden="true">{{ firstName[0] }}<em>{{ lastName[0] }}</em></span>
        <figcaption class="hero-visual-caption">
          <Icon name="map-pin" :size="16" />{{ profile.location }}
        </figcaption>
      </figure>
    </section>

    <!-- ── Chiffres clés ──────────────────────────────────────── -->
    <section class="container" aria-label="Chiffres clés">
      <ul class="stats">
        <li v-for="(s, i) in profile.stats" :key="s.label" v-reveal="i * 70" class="stat">
          <span class="stat-value">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
          <span class="stat-sub">{{ s.sub }}</span>
        </li>
      </ul>
    </section>

    <!-- ── Projet phare ───────────────────────────────────────── -->
    <section class="section container" aria-labelledby="flagship-title">
      <SectionHeader eyebrow="Projet phare" title="Mon SaaS en production" title-id="flagship-title" />
      <FlagshipProject v-reveal="80" :project="flagship" heading-tag="h3" />
    </section>

    <!-- ── Profil ─────────────────────────────────────────────── -->
    <section id="profil" class="section profile" aria-labelledby="profile-title">
      <div class="container">
        <SectionHeader eyebrow="Profil" title="Passionné de mobile & web" title-id="profile-title" />
        <div class="profile-grid">
          <div v-reveal>
            <p class="profile-bio">{{ profile.bio }}</p>

            <dl class="card profile-card">
              <div v-if="profile.status.label" class="profile-row">
                <dt><Icon name="briefcase" :size="17" />Situation</dt>
                <dd>
                  <strong>{{ profile.status.label }}</strong>
                  <span v-if="profile.status.detail">{{ profile.status.detail }}</span>
                </dd>
              </div>
              <div class="profile-row">
                <dt><Icon name="graduation" :size="17" />Formation</dt>
                <dd>
                  <strong>{{ profile.education.label }}</strong>
                  <span>{{ profile.education.detail }}</span>
                </dd>
              </div>
              <div class="profile-row">
                <dt><Icon name="briefcase" :size="17" />Stages</dt>
                <dd>
                  <template v-for="s in internships" :key="s.id">
                    <strong>{{ s.org.split(' · ')[0] }}</strong>
                    <span>{{ s.period }}</span>
                  </template>
                </dd>
              </div>
              <div class="profile-row">
                <dt><Icon name="map-pin" :size="17" />Localisation</dt>
                <dd>
                  <strong>{{ profile.location }}</strong>
                  <span>{{ profile.locationDetail }}</span>
                </dd>
              </div>
              <div class="profile-row">
                <dt><Icon name="languages" :size="17" />Langues</dt>
                <dd>
                  <span v-for="l in profile.languages" :key="l.label"><strong>{{ l.label }}</strong> · {{ l.level }}</span>
                </dd>
              </div>
              <div class="profile-row">
                <dt><Icon name="heart" :size="17" />Centres d'intérêt</dt>
                <dd>
                  <ul class="chip-list">
                    <li v-for="it in profile.interests" :key="it.label" class="chip">
                      <Icon :name="it.icon" :size="14" />{{ it.label }}
                    </li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          <div v-reveal="100">
            <h3 class="mini-title skills-title">Compétences</h3>
            <div class="skill-groups">
              <div v-for="cat in profile.skillCategories" :key="cat.label" class="skill-group card">
                <h4 class="skill-group-title">{{ cat.label }}</h4>
                <ul class="chip-list">
                  <li v-for="s in cat.skills" :key="s" class="chip chip-sm">{{ s }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Projets sélectionnés ───────────────────────────────── -->
    <section class="section container" aria-labelledby="featured-title">
      <SectionHeader eyebrow="Sélection" title="Projets mis en avant" title-id="featured-title">
        <RouterLink to="/projets" class="link-arrow">
          Tous les projets ({{ projects.length }}) <Icon name="arrow-right" :size="16" />
        </RouterLink>
      </SectionHeader>
      <ProjectGrid :projects="featured" />
    </section>

    <!-- ── Appel à l'action final ─────────────────────────────── -->
    <section class="section cta-section container">
      <div v-reveal class="cta-band">
        <p class="eyebrow">Contact</p>
        <h2 class="section-title">Travaillons ensemble</h2>
        <p class="lead">{{ profile.availability.summary || 'Un projet, une opportunité ou simplement une question : écrivez-moi.' }}</p>
        <div class="cta-actions">
          <RouterLink to="/contact" class="btn btn-primary btn-lg">
            Me contacter <Icon name="arrow-right" :size="18" />
          </RouterLink>
          <button type="button" class="btn btn-ghost btn-lg" @click="copy(profile.email)">
            <Icon :name="copied ? 'check' : 'copy'" :size="17" />
            {{ copied ? 'Email copié !' : 'Copier l’email' }}
          </button>
          <a v-if="profile.cv" :href="profile.cv" download class="btn btn-ghost btn-lg">
            <Icon name="download" :size="17" /> Télécharger le CV
          </a>
        </div>
      </div>
    </section>

    <p class="sr-only" aria-live="polite">{{ copied ? 'Adresse email copiée dans le presse-papiers' : '' }}</p>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import SectionHeader from '@/core/components/SectionHeader.vue'
import ProjectGrid from '@/core/components/ProjectGrid.vue'
import FlagshipProject from '@/core/components/FlagshipProject.vue'
import { useCopy } from '@/core/composables/useCopy.js'
import { profile, projects, parcours } from '@/data'

const [firstName, ...rest] = profile.name.split(' ')
const lastName    = rest.join(' ')
const flagship    = projects.find(p => p.saas)
const featured    = projects.filter(p => p.featured && !p.saas)
const internships = parcours.filter(p => p.type === 'stage')

const { copied, copy } = useCopy()
</script>

<style scoped>
/* ── Hero ── */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(var(--space-8), 6vw, 88px);
  padding-top: calc(var(--nav-h) + clamp(44px, 8vw, 96px));
  padding-bottom: clamp(var(--space-9), 7vw, 80px);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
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

.hero-title {
  margin-bottom: var(--space-5);
}
.hero-name {
  display: block;
  margin-bottom: var(--space-6);
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: var(--fs-display);
  line-height: 0.92;
  letter-spacing: -0.035em;
}
.hero-name em {
  display: block;
  padding-right: 0.1em;
  font-style: italic;
  background: linear-gradient(115deg, var(--text-1) 15%, var(--accent) 85%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-role {
  display: block;
  font-size: clamp(1.25rem, 2.4vw, 1.625rem);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--text-1);
}
.hero-pitch {
  max-width: 54ch;
  margin-bottom: 36px;
  font-size: clamp(var(--fs-base), 1.6vw, 1.125rem);
  line-height: 1.7;
  color: var(--text-2);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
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

/* Visuel du hero */
.hero-visual {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--r-xl);
  border: 1px solid var(--accent-border);
  background:
    radial-gradient(80% 60% at 70% 15%, var(--accent-soft), transparent 70%),
    linear-gradient(160deg, var(--navy-600), var(--navy-850) 60%, var(--navy-900));
  box-shadow: var(--shadow-pop);
}
.hero-visual::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--accent-faint) 1px, transparent 1px),
    linear-gradient(90deg, var(--accent-faint) 1px, transparent 1px);
  background-size: 32px 32px;
  -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 80%);
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 80%);
}
.hero-visual img {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.monogram {
  position: absolute;
  inset: 0 0 12% 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: clamp(8rem, 15vw, 12.5rem);
  line-height: 1;
  letter-spacing: -0.05em;
  color: var(--text-1);
}
.monogram em {
  padding-right: 0.08em;
  font-style: italic;
  background: linear-gradient(120deg, var(--text-1) 10%, var(--accent) 80%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-visual-caption {
  position: absolute;
  left: var(--space-4);
  right: var(--space-4);
  bottom: var(--space-4);
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--r-md);
  border: 1px solid var(--border);
  background: var(--nav-bg-solid);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-1);
}
.hero-visual-caption .icon {
  color: var(--accent);
}

/* ── Chiffres clés ── */
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  background: var(--fill-1);
}
.stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-6) clamp(18px, 2.5vw, 28px);
}
.stat + .stat {
  border-left: 1px solid var(--border);
}
.stat-value {
  margin-bottom: var(--space-2);
  font-family: var(--font-serif);
  font-size: clamp(2.25rem, 4vw, 3rem);
  line-height: 1;
  color: var(--text-1);
}
.stat-label {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}
.stat-sub {
  font-size: var(--fs-xs);
  color: var(--text-3);
}

/* ── Profil ── */
.profile {
  border-block: 1px solid var(--border);
  background: linear-gradient(180deg, var(--fill-1), var(--fill-2));
}
.profile-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(var(--space-8), 6vw, 80px);
}
.profile-bio {
  margin-bottom: var(--space-7);
  font-size: var(--fs-md);
  line-height: 1.8;
  color: var(--text-2);
}
.profile-card {
  padding: var(--space-2) var(--space-6);
}
.profile-row {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-4) 0;
}
.profile-row + .profile-row {
  border-top: 1px solid var(--border);
}
.profile-row dt {
  display: flex;
  align-items: center;
  gap: 10px;
  align-self: start;
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-3);
  line-height: 1.9;
}
.profile-row dt .icon {
  color: var(--accent);
}
.profile-row dd {
  display: grid;
  gap: 2px;
  font-size: var(--fs-text);
  color: var(--text-3);
}
.profile-row dd strong {
  font-weight: 600;
  color: var(--text-1);
}
.profile-row dd strong:not(:first-child) {
  margin-top: 6px;
}
.profile-row .chip-list {
  margin-top: 2px;
}
.skills-title {
  margin-bottom: 14px;
}
.skill-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}
.skill-group {
  padding: var(--space-5);
}
.skill-group:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}
.skill-group-title {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  font-size: var(--fs-sm);
}
.skill-group-title::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--accent);
}

/* ── Appel à l'action ── */
.cta-section {
  padding-top: 0;
}
.cta-band {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: clamp(var(--space-9), 8vw, 96px) clamp(var(--space-5), 5vw, var(--space-10));
  border-radius: var(--r-xl);
  border: 1px solid var(--border-strong);
  background:
    radial-gradient(70% 90% at 50% 0%, var(--accent-soft), transparent 70%),
    linear-gradient(180deg, var(--navy-700), var(--navy-850));
  text-align: center;
}
.cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: 10px;
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
  /* Sans photo, le monogramme décoratif est masqué sur mobile ; avec photo, petit portrait */
  .hero-visual {
    display: none;
  }
  .hero-visual.has-photo {
    display: block;
    order: -1;
    justify-self: start;
    width: 112px;
    aspect-ratio: 1;
    border-radius: 50%;
  }
  .hero-visual.has-photo .hero-visual-caption {
    display: none;
  }
  .profile-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 720px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .stat:nth-child(3) {
    border-left: none;
  }
  .stat:nth-child(n + 3) {
    border-top: 1px solid var(--border);
  }
}
@media (max-width: 560px) {
  .skill-groups {
    grid-template-columns: minmax(0, 1fr);
  }
  .profile-card {
    padding: var(--space-1) var(--space-5);
  }
  .profile-row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-2);
  }
  .hero-actions .btn,
  .cta-actions .btn {
    flex: 1 1 auto;
  }
}
</style>
