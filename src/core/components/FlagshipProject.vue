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

        <!-- Avec captures, les fonctionnalités passent dans la colonne de texte -->
        <template v-if="shots.length">
          <ul v-if="project.highlights" class="flagship-features">
            <li v-for="h in project.highlights" :key="h">
              <Icon name="check" :size="16" :stroke-width="2.25" />{{ h }}
            </li>
          </ul>
          <ul class="chip-list flagship-tech" aria-label="Technologies">
            <li v-for="t in project.tech" :key="t" class="chip chip-sm chip-accent">{{ t }}</li>
          </ul>
        </template>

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

      <div v-else-if="project.highlights" class="flagship-side">
        <p class="mini-title">Fonctionnalités</p>
        <ul class="flagship-features">
          <li v-for="h in project.highlights" :key="h">
            <Icon name="check" :size="16" :stroke-width="2.25" />{{ h }}
          </li>
        </ul>
        <ul class="chip-list" aria-label="Technologies">
          <li v-for="t in project.tech" :key="t" class="chip chip-sm chip-accent">{{ t }}</li>
        </ul>
      </div>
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
    radial-gradient(90% 120% at 0% 0%, var(--accent-soft), transparent 55%),
    radial-gradient(60% 80% at 100% 100%, var(--glow-blue), transparent 60%),
    linear-gradient(160deg, var(--navy-600) 0%, var(--navy-850) 55%, var(--navy-900) 100%);
  box-shadow: var(--shadow-pop);
}
.flagship::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent) 30%, var(--accent-border) 70%, transparent);
}

.flagship-main {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: clamp(var(--space-7), 5vw, var(--space-10));
  padding: clamp(28px, 5vw, 56px);
}

.flagship-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-bottom: 22px;
}
.live-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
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
.live-dot {
  width: 7px;
  height: 7px;
}
.flagship-period {
  font-size: var(--fs-sm);
  color: var(--text-3);
}

.flagship-title {
  margin-bottom: 14px;
  padding-bottom: 0.06em;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(3rem, 7vw, 5rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  background: linear-gradient(120deg, var(--text-1) 25%, var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.flagship-tagline {
  margin-bottom: 14px;
  font-size: var(--fs-lg);
  font-weight: 600;
  color: var(--text-1);
}
.flagship-desc {
  max-width: 58ch;
  margin-bottom: 30px;
  line-height: 1.7;
  color: var(--text-2);
}
.flagship-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.flagship-side {
  align-self: center;
  padding: var(--space-6);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--fill-1);
}
.flagship-side .mini-title {
  margin-bottom: var(--space-4);
}
.flagship-features {
  display: grid;
  gap: var(--space-3);
  margin-bottom: 22px;
}
.flagship-features li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: var(--fs-text);
  line-height: 1.5;
  color: var(--text-1);
}
.flagship-features .icon {
  margin-top: 3px;
  color: var(--accent);
}
.flagship-tech {
  margin-bottom: 28px;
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
  border-radius: 22px;
  border: 1px solid var(--border-strong);
  background: var(--navy-950);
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
  padding: 22px clamp(var(--space-5), 3vw, var(--space-7));
}
.flagship-stats > div + div {
  border-left: 1px solid var(--accent-soft);
}
.flagship-stats dd {
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  line-height: 1.05;
  color: var(--accent);
  text-wrap: balance;
}
.flagship-stats dt {
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-3);
}

@media (max-width: 900px) {
  .flagship-main {
    grid-template-columns: minmax(0, 1fr);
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
