<template>
  <footer class="site-footer">
    <!-- Grand appel à l'action, sur toutes les pages sauf Contact -->
    <section v-if="route.name !== 'contact'" class="footer-cta container" aria-labelledby="footer-cta-title">
      <p v-reveal class="eyebrow">Contact</p>
      <h2 id="footer-cta-title" v-reveal="60" class="footer-cta-title">Travaillons <em>ensemble</em></h2>
      <p v-reveal="120" class="lead">{{ profile.availability.summary || 'Un projet, une opportunité ou simplement une question : écrivez-moi.' }}</p>
      <div v-reveal="180" class="footer-mail">
        <a :href="`mailto:${profile.email}`" class="footer-mail-link">{{ profile.email }}</a>
        <button
          type="button"
          class="icon-btn"
          :aria-label="copied ? 'Email copié' : 'Copier l’email'"
          :title="copied ? 'Email copié' : 'Copier l’email'"
          @click="copy(profile.email)"
        >
          <Icon :name="copied ? 'check' : 'copy'" :size="17" />
        </button>
      </div>
      <div v-reveal="240" class="footer-cta-actions">
        <RouterLink to="/contact" class="btn btn-primary btn-lg">
          Écrire un message <Icon name="arrow-right" :size="18" />
        </RouterLink>
        <a v-if="profile.cv" :href="profile.cv" download class="btn btn-ghost btn-lg">
          <Icon name="download" :size="18" /> Télécharger le CV
        </a>
      </div>
    </section>

    <div class="container footer-top">
      <div class="footer-brand">
        <RouterLink to="/" class="brand" :aria-label="`${profile.name}, accueil`">
          <BrandMark />
          <span>{{ profile.name }}</span>
        </RouterLink>
        <p class="footer-tagline">{{ profile.title }}<br />{{ profile.location }}</p>
      </div>

      <nav class="footer-col" aria-label="Plan du site">
        <p class="mini-title">Navigation</p>
        <ul>
          <li v-for="link in navLinks" :key="link.to">
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </nav>

      <div class="footer-col">
        <p class="mini-title">Me retrouver</p>
        <ul>
          <li>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="16" />LinkedIn</a>
          </li>
          <li>
            <a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="16" />GitHub</a>
          </li>
          <li>
            <a :href="profile.website" target="_blank" rel="noopener noreferrer"><Icon name="globe" :size="16" />{{ websiteHost }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} {{ profile.name }}</p>
      <a href="#main" class="to-top" @click.prevent="toTop">
        Haut de page <Icon name="arrow-up" :size="14" />
      </a>
    </div>

    <p class="sr-only" aria-live="polite">{{ copied ? 'Adresse email copiée dans le presse-papiers' : '' }}</p>
  </footer>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'
import Icon from './Icon.vue'
import BrandMark from './BrandMark.vue'
import { useCopy } from '@/core/composables/useCopy.js'
import { profile, navLinks } from '@/data'

const route = useRoute()
const year = new Date().getFullYear()
const websiteHost = new URL(profile.website).hostname
const { copied, copy } = useCopy()

function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.getElementById('main')?.focus({ preventScroll: true })
}
</script>

<style scoped>
.site-footer {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--border);
  background:
    radial-gradient(60% 50% at 50% 0%, var(--accent-faint), transparent 70%),
    var(--navy-975);
}
.site-footer::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent-border), transparent);
}

/* Appel à l'action */
.footer-cta {
  display: grid;
  justify-items: center;
  gap: var(--space-6);
  padding-block: clamp(var(--space-10), 11vw, 140px) clamp(var(--space-9), 8vw, 96px);
  text-align: center;
}
.footer-cta-title {
  font-size: clamp(3rem, 10vw, 8rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.06em;
}
.footer-cta-title em {
  padding-right: 0.06em;
  font-family: var(--font-serif);
  font-size: 1.06em;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.025em;
  background: var(--grad-text);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.footer-mail {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
  max-width: 100%;
}
.footer-mail-link {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  min-height: var(--tap);
  overflow-wrap: anywhere;
  font-size: clamp(1.25rem, 3.6vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--text-1);
  background: linear-gradient(var(--accent), var(--accent)) 0 100% / 0 2px no-repeat;
  transition: background-size 0.4s var(--ease-out), color 0.2s;
}
.footer-mail-link:hover {
  color: var(--accent);
  background-size: 100% 2px;
}
.footer-cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
}

/* Pied de page */
.footer-top {
  position: relative;
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: var(--space-8);
  padding-block: var(--space-9) var(--space-8);
}
/* Filet de séparation sous le grand appel à l'action (absent sur la page Contact) */
.footer-cta + .footer-top::before {
  content: '';
  position: absolute;
  top: 0;
  left: var(--gutter);
  right: var(--gutter);
  height: 1px;
  background: var(--border);
}
.footer-tagline {
  margin-top: var(--space-3);
  max-width: 36ch;
  font-size: var(--fs-sm);
  line-height: 1.7;
  color: var(--text-3);
}
.mini-title {
  margin-bottom: var(--space-2);
}
.footer-col a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: var(--tap);
  font-size: var(--fs-sm);
  color: var(--text-2);
  transition: color 0.2s;
}
.footer-col a .icon {
  color: var(--text-3);
  transition: color 0.2s;
}
.footer-col a:hover,
.footer-col a:hover .icon {
  color: var(--accent);
}

.footer-bottom {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-block: var(--space-3) var(--space-5);
  font-size: var(--fs-xs);
  color: var(--text-3);
}
/* Filet aligné sur le contenu (et non sur la marge du conteneur) */
.footer-bottom::before {
  content: '';
  position: absolute;
  top: 0;
  left: var(--gutter);
  right: var(--gutter);
  height: 1px;
  background: var(--border);
}
.to-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: var(--tap);
  transition: color 0.2s;
}
.to-top:hover {
  color: var(--text-1);
}

@media (max-width: 760px) {
  .footer-top {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-7) var(--space-6);
  }
  .footer-brand {
    grid-column: 1 / -1;
  }
}
@media (max-width: 400px) {
  .footer-top {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
