<template>
  <article class="flagship" :class="{ 'has-shots': shots.length }">
    <div class="flagship-main">
      <div class="flagship-intro">
        <div class="flagship-meta">
          <span class="live-badge">
            <span v-if="project.status === 'prod'" class="live-dot" aria-hidden="true"></span>{{ statusLabels[project.status] }}
          </span>
          <span class="flagship-period">{{ project.year }}</span>
        </div>

        <component :is="headingTag" class="flagship-title">{{ project.title }}</component>
        <p class="flagship-tagline">{{ project.subtitle }}</p>
        <p class="flagship-desc">{{ project.desc }}</p>

        <ul class="chip-list" aria-label="Technologies">
          <li v-for="t in project.tech" :key="t" class="chip chip-sm chip-accent">{{ t }}</li>
        </ul>

        <div class="flagship-actions">
          <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Découvrir {{ hostname(project.link) }} <Icon name="arrow-up-right" :size="16" />
          </a>
          <RouterLink :to="`/projets/${project.id}`" class="btn btn-ghost">
            Voir le projet <Icon name="arrow-right" :size="16" />
          </RouterLink>
          <a v-for="s in storeLinks" :key="s.label" :href="s.href" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
            <Icon name="smartphone" :size="16" /> {{ s.label }}
          </a>
        </div>
      </div>

      <div v-if="shots.length" class="flagship-shots">
        <figure v-for="s in shots" :key="s.src" class="shot">
          <img :src="s.src" :alt="s.alt" loading="lazy" decoding="async" />
        </figure>
      </div>

      <ul v-if="project.highlights" class="features" aria-label="Fonctionnalités">
        <li v-for="h in project.highlights" :key="h.label" class="feature">
          <span class="feature-icon" aria-hidden="true"><Icon :name="h.icon" :size="20" /></span>
          {{ h.label }}
        </li>
      </ul>
    </div>

    <dl v-if="project.saasStats" class="flagship-stats">
      <div v-for="s in project.saasStats" :key="s.label">
        <dt>{{ s.label }}</dt>
        <dd>{{ s.value }}</dd>
      </div>
    </dl>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import { statusLabels, storeLinksOf } from '@/data'

const props = defineProps({
  project:    { type: Object, required: true },
  headingTag: { type: String, default: 'h2' },
})

const shots      = computed(() => (props.project.screenshots ?? []).slice(0, 3))
const storeLinks = computed(() => storeLinksOf(props.project))
const hostname   = url => new URL(url).hostname.replace(/^www\./, '')
</script>

<style scoped>
.flagship {
  position: relative;
  overflow: hidden;
  border-radius: var(--r-xl);
  border: 1px solid var(--accent-border);
  background:
    radial-gradient(70% 90% at 0% 0%, var(--accent-soft), transparent 60%),
    radial-gradient(60% 80% at 100% 100%, var(--glow-sky), transparent 60%),
    linear-gradient(160deg, var(--navy-600) 0%, var(--navy-900) 50%, var(--navy-850) 100%);
  box-shadow: var(--shadow-pop);
}
.flagship::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent) 30%, var(--sky) 70%, transparent);
}

.flagship-main {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  grid-template-areas: 'intro side';
  align-items: center;
  gap: clamp(var(--space-7), 5vw, var(--space-10));
  padding: clamp(28px, 5vw, var(--space-10));
}
.flagship-intro { grid-area: intro; }
.flagship-shots,
.features { grid-area: side; }
/* Avec des captures, les fonctionnalités passent sous l'ensemble, sur toute la largeur */
.has-shots .flagship-main {
  grid-template-areas:
    'intro side'
    'features features';
}
.has-shots .features {
  grid-area: features;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

.flagship-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}
.live-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 30px;
  padding: 0 var(--space-3);
  border-radius: var(--r-full);
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
/* text-2 : le coin menthe du dégradé ferait tomber text-3 sous 4,5:1 */
.flagship-period {
  font-size: var(--fs-sm);
  color: var(--text-2);
}

.flagship-title {
  margin-bottom: var(--space-3);
  padding-bottom: 0.06em;
  font-size: clamp(3rem, 7.5vw, 5.75rem);
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.055em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.flagship-tagline {
  margin-bottom: var(--space-4);
  font-size: var(--fs-lg);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--text-1);
}
.flagship-desc {
  max-width: 56ch;
  margin-bottom: var(--space-6);
  line-height: 1.7;
  color: var(--text-2);
}
.flagship-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-7);
}

/* Fonctionnalités en tuiles */
.features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}
.feature {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding: var(--space-5);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--fill-2);
  font-size: var(--fs-text);
  font-weight: 500;
  line-height: 1.45;
  color: var(--text-1);
}
.feature:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}
.feature-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent);
}

/* Captures (format portrait), présentées comme des écrans de téléphone */
.flagship-shots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
}
.shot {
  flex: 0 1 32%;
  max-width: 190px;
  aspect-ratio: 9 / 19.5;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid var(--border-strong);
  background: var(--navy-975);
  box-shadow: var(--shadow-pop);
}
.shot:nth-child(2) {
  transform: translateY(calc(-1 * var(--space-5)));
}
.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.flagship-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--accent-tint);
  background: var(--fill-1);
}
.flagship-stats > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 6px;
  padding: var(--space-6) clamp(var(--space-5), 3vw, var(--space-7));
}
.flagship-stats > div + div {
  border-left: 1px solid var(--accent-soft);
}
.flagship-stats dd {
  font-size: clamp(1.5rem, 2.6vw, 2.25rem);
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--accent);
  text-wrap: balance;
  font-variant-numeric: tabular-nums;
}
.flagship-stats dt {
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-3);
}

@media (max-width: 900px) {
  .flagship-main,
  .has-shots .flagship-main {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      'intro'
      'side'
      'features';
  }
  .features {
    grid-area: auto;
  }
  /* Captures : défilement horizontal aimanté */
  .flagship-shots {
    justify-content: flex-start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-block: var(--space-2);
    scrollbar-width: none;
  }
  .shot {
    flex: 0 0 min(44%, 190px);
    scroll-snap-align: start;
  }
  .shot:nth-child(2) {
    transform: none;
  }
}
@media (max-width: 640px) {
  .features {
    grid-template-columns: minmax(0, 1fr);
  }
  .flagship-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .flagship-stats > div:nth-child(3) {
    border-left: none;
  }
  .flagship-stats > div:nth-child(n + 3) {
    border-top: 1px solid var(--accent-soft);
  }
}
</style>
