<template>
  <footer class="site-footer">
    <!-- Appel à l'action, sur toutes les pages sauf Contact -->
    <section v-if="route.name !== 'contact'" class="container cta" aria-labelledby="cta-title">
      <div class="cta-text">
        <p class="label label-accent">Contact</p>
        <h2 id="cta-title" class="title-2">Un projet, un poste à pourvoir&#8239;?</h2>
        <p class="lead">{{ profile.availability.summary || 'Une opportunité, un projet ou une simple question : écrivez-moi.' }}</p>
      </div>

      <div class="cta-actions">
        <div class="mail-box">
          <a :href="`mailto:${profile.email}`" class="mail-link">
            <Icon name="mail" :size="18" /><span>{{ profile.email }}</span>
          </a>
          <button
            type="button"
            class="icon-btn"
            :aria-label="copied ? 'Adresse copiée' : 'Copier l’adresse e-mail'"
            :title="copied ? 'Adresse copiée' : 'Copier l’adresse e-mail'"
            @click="copy(profile.email)"
          >
            <Icon :name="copied ? 'check' : 'copy'" :size="16" />
          </button>
        </div>
        <div class="cta-buttons">
          <RouterLink to="/contact" class="btn btn-primary btn-lg">
            Écrire un message <Icon name="arrow-right" :size="18" />
          </RouterLink>
          <a v-if="profile.cv" :href="profile.cv" download class="btn btn-secondary btn-lg">
            <Icon name="download" :size="18" /> CV
          </a>
        </div>
      </div>
    </section>

    <div class="container footer-main">
      <div class="footer-brand">
        <RouterLink to="/" class="brand" :aria-label="`${profile.name}, accueil`">
          <BrandMark />
          <span>{{ profile.name }}</span>
        </RouterLink>
        <p>{{ profile.title }} · {{ profile.location }}</p>
      </div>

      <nav class="footer-nav" aria-label="Plan du site">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>

      <ul class="footer-social" aria-label="Réseaux">
        <li><a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="16" />GitHub</a></li>
        <li><a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="16" />LinkedIn</a></li>
        <li><a :href="`mailto:${profile.email}`"><Icon name="mail" :size="16" />E-mail</a></li>
      </ul>
    </div>

    <div class="container footer-bottom">
      <p>© {{ year }} {{ profile.name }} · Conçu et développé avec Vue.js</p>
      <a href="#main" class="to-top" @click.prevent="toTop">Haut de page <Icon name="arrow-up" :size="14" /></a>
    </div>

    <p class="sr-only" aria-live="polite">{{ copied ? 'Adresse e-mail copiée dans le presse-papiers' : '' }}</p>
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
const { copied, copy } = useCopy()

function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.getElementById('main')?.focus({ preventScroll: true })
}
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--line);
  background: var(--bg-deep);
}

/* Appel à l'action */
.cta {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: end;
  gap: var(--space-8) var(--space-10);
  position: relative;
  padding-block: clamp(var(--space-10), 9vw, 112px);
}
.cta::after {
  content: '';
  position: absolute;
  left: var(--gutter);
  right: var(--gutter);
  bottom: 0;
  height: 1px;
  background: var(--line);
}
.cta-text {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
}
.cta-actions {
  display: grid;
  gap: var(--space-4);
}
.mail-box {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px 6px 6px var(--space-4);
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  background: var(--surface);
}
.mail-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex: 1;
  min-width: 0;
  min-height: var(--tap);
  font-size: var(--fs-md);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--text-1);
  transition: color 0.2s;
}
.mail-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mail-link .icon {
  color: var(--accent);
}
.mail-link:hover {
  color: var(--accent);
}
.cta-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
.cta-buttons .btn-primary {
  flex: 1 1 auto;
}

/* Pied de page */
.footer-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: start;
  gap: var(--space-7) var(--space-10);
  padding-block: var(--space-9) var(--space-7);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: var(--tap);
  color: var(--text-1);
  font-weight: 600;
  letter-spacing: -0.015em;
}
.footer-brand p {
  font-size: var(--fs-sm);
  color: var(--text-3);
}
.footer-nav,
.footer-social {
  display: grid;
  gap: 2px;
}
.footer-nav a,
.footer-social a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 36px;
  font-size: var(--fs-sm);
  color: var(--text-2);
  transition: color 0.2s;
}
.footer-social .icon {
  color: var(--text-3);
  transition: color 0.2s;
}
.footer-nav a:hover,
.footer-social a:hover,
.footer-social a:hover .icon {
  color: var(--text-1);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  padding-block: var(--space-4) var(--space-6);
  font-size: var(--fs-xs);
  color: var(--text-3);
}
.footer-bottom::before {
  content: '';
  flex-basis: 100%;
  height: 1px;
  margin-bottom: var(--space-2);
  background: var(--line);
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

@media (max-width: 860px) {
  .cta {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
  }
  .footer-main {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .footer-brand {
    grid-column: 1 / -1;
  }
}
</style>
