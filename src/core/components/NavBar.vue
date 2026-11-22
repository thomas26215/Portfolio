<template>
  <header class="site-header" :class="{ scrolled: scrolled || open, open }" @focusout="onFocusout">
    <a class="skip-link" href="#main">Aller au contenu</a>

    <div class="container bar">
      <RouterLink to="/" class="brand" :aria-label="`${profile.name}, accueil`">
        <BrandMark />
        <span class="brand-name">{{ profile.name }}</span>
      </RouterLink>

      <nav class="nav-desktop" aria-label="Navigation principale">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: isActive(link.to) }"
          :aria-current="isActive(link.to) ? 'page' : undefined"
        >{{ link.label }}</RouterLink>
      </nav>

      <div class="bar-actions">
        <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="social" aria-label="GitHub (nouvel onglet)">
          <Icon name="github" :size="18" />
        </a>
        <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="social" aria-label="LinkedIn (nouvel onglet)">
          <Icon name="linkedin" :size="18" />
        </a>
        <a v-if="profile.cv" :href="profile.cv" download class="btn btn-secondary bar-cv">
          <Icon name="download" :size="16" /> CV
        </a>
        <button
          ref="burger"
          type="button"
          class="burger"
          aria-controls="mobile-nav"
          :aria-expanded="open"
          :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="open = !open"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>

    <div id="mobile-nav" class="mobile-panel" :inert="!open">
      <div class="mobile-panel-inner">
        <nav class="container mobile-nav" aria-label="Navigation mobile">
          <RouterLink
            v-for="link in mobileLinks"
            :key="link.to"
            :to="link.to"
            class="mobile-link"
            :class="{ active: isActive(link.to) }"
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
            <Icon name="chevron-right" :size="18" />
          </RouterLink>
          <div class="mobile-social">
            <a :href="profile.github" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              <Icon name="github" :size="16" /> GitHub
            </a>
            <a :href="profile.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              <Icon name="linkedin" :size="16" /> LinkedIn
            </a>
            <a v-if="profile.cv" :href="profile.cv" download class="btn btn-secondary">
              <Icon name="download" :size="16" /> CV
            </a>
          </div>
        </nav>
      </div>
    </div>
  </header>

  <!-- Voile : bloque l'arrière-plan et ferme le menu au toucher -->
  <div class="scrim" :class="{ visible: open }" aria-hidden="true" @click="open = false"></div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Icon from './Icon.vue'
import BrandMark from './BrandMark.vue'
import { profile, navLinks } from '@/data'

const route = useRoute()
const burger = ref(null)
const open = ref(false)
const scrolled = ref(false)

const mobileLinks = [{ to: '/', label: 'Accueil' }, ...navLinks]
const isActive = to => (to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`))

let frame = 0
const update = () => {
  frame = 0
  scrolled.value = window.scrollY > 8
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update)
}

// Menu mobile : Échap, perte de focus, changement de route, passage en desktop
function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    burger.value?.focus()
  }
}
function onFocusout(e) {
  if (open.value && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) open.value = false
}
const desktop = window.matchMedia('(min-width: 820px)')
const onBreakpoint = e => {
  if (e.matches) open.value = false
}

// Défilement de la page bloqué tant que le menu est ouvert
watch(open, isOpen => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})
watch(() => route.fullPath, () => {
  open.value = false
})

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKeydown)
  desktop.removeEventListener('change', onBreakpoint)
  cancelAnimationFrame(frame)
  document.documentElement.style.overflow = ''
})
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  border-bottom: 1px solid transparent;
  transition: background-color 0.25s, border-color 0.25s;
}
.site-header.scrolled {
  background: var(--nav-bg);
  border-bottom-color: var(--line);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  backdrop-filter: blur(14px) saturate(140%);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: var(--nav-h);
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
.brand :deep(.brand-mark) {
  width: 30px;
  height: 30px;
}
.brand-name {
  font-size: 0.9375rem;
}

.nav-desktop {
  display: none;
  align-items: center;
  gap: var(--space-1);
  margin-left: auto;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  padding: 0 14px;
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-2);
  transition: color 0.2s;
}
.nav-link:hover,
.nav-link.active {
  color: var(--text-1);
}
.nav-link.active::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 6px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
}

.bar-actions {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}
.social {
  display: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--r-sm);
  color: var(--text-3);
  transition: color 0.2s, background-color 0.2s;
}
.social:hover {
  color: var(--text-1);
  background: var(--fill-2);
}
.bar-cv {
  display: none;
  min-height: 38px;
  margin-left: var(--space-2);
  padding: 0 14px;
}

/* Burger */
.burger {
  display: grid;
  place-content: center;
  gap: 6px;
  width: var(--tap);
  height: var(--tap);
  margin-right: -10px;
  border-radius: var(--r-sm);
}
.burger span {
  display: block;
  width: 18px;
  height: 1.5px;
  border-radius: 2px;
  background: var(--text-1);
  transition: transform 0.3s var(--ease);
}
.open .burger span:first-child { transform: translateY(3.75px) rotate(45deg); }
.open .burger span:last-child  { transform: translateY(-3.75px) rotate(-45deg); }

/* Menu mobile */
.mobile-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 0.3s var(--ease), visibility 0s 0.3s;
}
.open .mobile-panel {
  grid-template-rows: 1fr;
  visibility: visible;
  transition: grid-template-rows 0.3s var(--ease), visibility 0s;
}
.mobile-panel-inner {
  min-height: 0;
  overflow: hidden;
}
.mobile-nav {
  display: grid;
  padding-bottom: var(--space-5);
}
.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  border-top: 1px solid var(--line);
  font-size: var(--fs-lg);
  font-weight: 500;
  letter-spacing: -0.015em;
  color: var(--text-2);
}
.mobile-link .icon {
  color: var(--text-3);
}
.mobile-link.active {
  color: var(--text-1);
}
.mobile-link.active .icon {
  color: var(--accent);
}
.mobile-social {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding-top: var(--space-5);
  border-top: 1px solid var(--line);
}

.scrim {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: var(--scrim);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s, visibility 0s 0.3s;
}
.scrim.visible {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.3s, visibility 0s;
}

@media (min-width: 820px) {
  .nav-desktop { display: flex; }
  .social { display: grid; }
  .bar-cv { display: inline-flex; }
  .burger, .mobile-panel, .scrim { display: none; }
}
</style>
