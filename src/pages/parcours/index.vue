<template>
  <div class="parcours-page">
    <PageHead
      label="Parcours"
      title="Formation et expériences"
      lead="Trois ans de BUT Informatique à l’IUT2 Grenoble, deux stages en entreprise et des projets personnels menés en parallèle, de l’application mobile au jeu vidéo."
    >
      <div v-reveal="180" class="head-actions">
        <a v-if="profile.cv" :href="profile.cv" download class="btn btn-primary">
          <Icon name="download" :size="16" /> Télécharger le CV
        </a>
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          <Icon name="linkedin" :size="16" /> Profil LinkedIn
        </a>
      </div>
    </PageHead>

    <div class="container">
      <!-- ── Expériences ── -->
      <section class="block" aria-labelledby="xp-title">
        <h2 id="xp-title" v-reveal class="block-title">Expériences professionnelles</h2>
        <ol class="entries">
          <li v-for="x in experiences" :key="x.id" v-reveal class="entry">
            <p class="entry-period">{{ x.period }}</p>
            <div class="entry-body">
              <h3 class="entry-title">{{ x.title }}</h3>
              <p class="entry-org">{{ x.org }} · {{ x.place }}</p>
              <p class="entry-desc">{{ x.desc }}</p>
              <ul class="tags" aria-label="Technologies">
                <li v-for="t in x.tech" :key="t" class="tag">{{ t }}</li>
              </ul>
              <RouterLink v-if="x.project" :to="`/projets/${x.project}`" class="link-arrow">
                Voir le projet réalisé <Icon name="arrow-right" :size="16" />
              </RouterLink>
            </div>
          </li>
        </ol>
      </section>

      <!-- ── Formation ── -->
      <section class="block" aria-labelledby="edu-title">
        <h2 id="edu-title" v-reveal class="block-title">Formation</h2>
        <ol class="entries">
          <li v-for="e in education" :key="e.id" v-reveal class="entry">
            <p class="entry-period">{{ e.period }}</p>
            <div class="entry-body">
              <h3 class="entry-title">{{ e.title }}</h3>
              <p class="entry-org">{{ e.org }}</p>
              <p class="entry-desc">{{ e.desc }}</p>

              <ol v-if="e.semesters" class="semesters">
                <li v-for="s in e.semesters" :key="s.sem" class="semester">
                  <span class="sem-badge">{{ s.sem }}</span>
                  <div class="sem-body">
                    <p class="sem-period">{{ s.period }}</p>
                    <p class="sem-desc">{{ s.desc }}</p>
                  </div>
                  <RouterLink
                    v-if="projectCount(s.sem)"
                    :to="{ path: '/projets', query: { cat: 'acad', sem: s.sem } }"
                    class="sem-link"
                    :aria-label="`${projectCount(s.sem)} projet${projectCount(s.sem) > 1 ? 's' : ''} du ${s.sem}`"
                  >
                    {{ projectCount(s.sem) }} projet{{ projectCount(s.sem) > 1 ? 's' : '' }} <Icon name="arrow-right" :size="14" />
                  </RouterLink>
                </li>
              </ol>
            </div>
          </li>
        </ol>
      </section>

      <!-- ── Compléments ── -->
      <div class="block extras">
        <section aria-labelledby="other-title">
          <h2 id="other-title" v-reveal class="block-title">Autres expériences</h2>
          <ul class="mini-list">
            <li v-for="o in otherExperiences" :key="o.id" v-reveal>
              <p class="mini-period">{{ o.period }}</p>
              <h3 class="mini-title">{{ o.title }}</h3>
              <p class="mini-org">{{ o.org }}</p>
              <p class="mini-desc">{{ o.desc }}</p>
            </li>
          </ul>
        </section>

        <section aria-labelledby="self-title">
          <h2 id="self-title" v-reveal class="block-title">Autoformation</h2>
          <ul class="mini-list">
            <li v-for="s in selfLearning" :key="s.id" v-reveal>
              <p class="mini-period">{{ s.period }}</p>
              <h3 class="mini-title">{{ s.title }}</h3>
              <p class="mini-desc">{{ s.desc }}</p>
            </li>
          </ul>
        </section>
      </div>

      <!-- ── Progression ── -->
      <section class="block" aria-labelledby="progress-title">
        <h2 id="progress-title" v-reveal class="block-title">Progression technique</h2>
        <ol v-reveal class="progress">
          <li v-for="step in skillTimeline" :key="step.label" class="progress-step">
            <p class="progress-label">{{ step.label }}</p>
            <ul class="tags">
              <li v-for="k in step.skills" :key="k" class="tag">{{ k }}</li>
            </ul>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'
import PageHead from '@/core/components/PageHead.vue'
import { profile, projects, experiences, education, otherExperiences, selfLearning, skillTimeline } from '@/data'

const projectCount = sem => projects.filter(p => p.semester === sem).length
</script>

<style scoped>
.parcours-page {
  padding-bottom: var(--section-y);
}
.head-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

/* Chaque bloc : titre à gauche, contenu à droite (comme un CV) */
.block {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: var(--space-5) var(--space-8);
  padding-block: var(--space-9);
  border-top: 1px solid var(--line);
}
.block-title {
  font-size: var(--fs-lg);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.entries {
  display: grid;
  gap: var(--space-9);
}
.entry {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  gap: var(--space-2) var(--space-6);
}
.entry-period {
  padding-top: 4px;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}
.entry-body {
  display: grid;
  justify-items: start;
  gap: var(--space-2);
}
.entry-title {
  font-size: var(--fs-lg);
  letter-spacing: -0.02em;
}
.entry-org {
  margin-top: -4px;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--accent);
}
.entry-desc {
  max-width: 68ch;
  line-height: 1.7;
}
.entry-body .tags {
  margin-top: var(--space-2);
}

/* Semestres du BUT */
.semesters {
  width: 100%;
  margin-top: var(--space-4);
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--surface);
}
.semester {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-5);
}
.semester + .semester {
  border-top: 1px solid var(--line);
}
.sem-badge {
  display: grid;
  place-items: center;
  width: 40px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--accent-line);
  background: var(--accent-soft);
  font-size: var(--fs-xs);
  font-weight: 650;
  color: var(--accent);
}
.sem-period {
  font-size: var(--fs-xs);
  font-weight: 500;
  color: var(--text-3);
}
.sem-desc {
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--text-2);
}
.sem-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  font-size: var(--fs-xs);
  font-weight: 600;
  white-space: nowrap;
  color: var(--accent);
}
.sem-link .icon {
  transition: transform 0.25s var(--ease);
}
.sem-link:hover .icon {
  transform: translateX(3px);
}

/* Compléments */
.extras {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-9) var(--space-8);
}
.extras .block-title {
  margin-bottom: var(--space-5);
}
.mini-list {
  display: grid;
  gap: var(--space-5);
}
.mini-period {
  font-size: var(--fs-xs);
  font-weight: 500;
  color: var(--text-3);
}
.mini-title {
  margin-top: 2px;
  font-size: var(--fs-base);
  letter-spacing: -0.01em;
}
.mini-org {
  font-size: var(--fs-sm);
  color: var(--accent);
}
.mini-desc {
  margin-top: var(--space-1);
  font-size: var(--fs-sm);
  line-height: 1.6;
}

/* Progression */
.progress {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--space-4);
}
.progress-step {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 2px solid var(--line-strong);
}
.progress-step:last-child {
  border-top-color: var(--accent);
}
.progress-label {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--text-1);
}

@media (max-width: 1000px) {
  .progress {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 860px) {
  .block {
    grid-template-columns: minmax(0, 1fr);
  }
  .extras {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 640px) {
  .entry {
    grid-template-columns: minmax(0, 1fr);
  }
  .semester {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .sem-link {
    grid-column: 2;
  }
  .progress {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
