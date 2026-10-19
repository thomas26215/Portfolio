<template>
  <footer class="site-footer">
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
            <a :href="`mailto:${profile.email}`"><Icon name="mail" :size="16" />{{ profile.email }}</a>
          </li>
          <li>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" :size="16" />LinkedIn</a>
          </li>
          <li>
            <a :href="profile.github" target="_blank" rel="noopener noreferrer"><Icon name="github" :size="16" />GitHub</a>
          </li>
          <li v-if="profile.cv">
            <a :href="profile.cv" download><Icon name="download" :size="16" />Télécharger le CV</a>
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
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from './Icon.vue'
import BrandMark from './BrandMark.vue'
import { profile, navLinks } from '@/data'

const year = new Date().getFullYear()

function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.getElementById('main')?.focus({ preventScroll: true })
}
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border);
  background: var(--navy-950);
}

.footer-top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: var(--space-8);
  padding-block: 56px var(--space-8);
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
