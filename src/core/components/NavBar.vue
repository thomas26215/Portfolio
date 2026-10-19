<template>
  <header class="site-header" :class="{ scrolled, open }" @focusout="onFocusout">
    <a class="skip-link" href="#main">Aller au contenu</a>

    <div class="island">
      <div class="bar">
        <RouterLink to="/" class="brand" :aria-label="`${profile.name}, accueil`">
          <BrandMark />
          <span class="brand-name">{{ profile.name }}</span>
        </RouterLink>

        <nav ref="desktopNav" class="nav-desktop" aria-label="Navigation principale">
          <span class="pill" :class="{ visible: pill.visible, animated: pill.animated }" :style="pillStyle" aria-hidden="true"></span>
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
          <RouterLink to="/contact" class="btn btn-primary bar-cta">
            <span class="cta-long">Me contacter</span><span class="cta-short">Contact</span>
          </RouterLink>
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
          <nav class="mobile-nav" aria-label="Navigation mobile">
            <RouterLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="mobile-link"
              :class="{ active: isActive(link.to) }"
              :aria-current="isActive(link.to) ? 'page' : undefined"
            >
              {{ link.label }}
              <Icon name="arrow-right" :size="16" />
            </RouterLink>
          </nav>
          <RouterLink to="/contact" class="btn btn-primary mobile-cta">Me contacter</RouterLink>
        </div>
      </div>

      <div class="progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }"></div>
    </div>
  </header>

  <!-- Voile : bloque l'arrière-plan et ferme le menu au toucher -->
  <div class="scrim" :class="{ visible: open }" aria-hidden="true" @click="open = false"></div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Icon from './Icon.vue'
import BrandMark from './BrandMark.vue'
import { profile, navLinks } from '@/data'

const route = useRoute()
const desktopNav = ref(null)
const burger = ref(null)
const open = ref(false)
const scrolled = ref(false)
const progress = ref(0)

const isActive = to => (to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`))

// ── Pastille du lien actif : position mesurée, recalculée au redimensionnement ──
const pill = reactive({ x: 0, width: 0, visible: false, animated: false })
const pillStyle = computed(() => ({ transform: `translateX(${pill.x}px)`, width: `${pill.width}px` }))
function placePill() {
  const active = desktopNav.value?.querySelector('.nav-link.active')
  pill.visible = !!active && active.offsetWidth > 0
  if (!pill.visible) return
  pill.x = active.offsetLeft
  pill.width = active.offsetWidth
}

// ── Défilement : état « scrollé » + barre de progression ──
let frame = 0
function update() {
  frame = 0
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = y > 8
  progress.value = max > 0 ? Math.min(1, y / max) : 0
}
const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update)
}

// ── Menu mobile : Échap, perte de focus, changement de route, passage en desktop ──
function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    burger.value?.focus()
  }
}
function onFocusout(e) {
  if (open.value && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) open.value = false
}
const desktop = window.matchMedia('(min-width: 768px)')
const onBreakpoint = e => {
  if (e.matches) open.value = false
}

// Blocage du défilement de la page tant que le menu est ouvert
watch(open, isOpen => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})

watch(() => route.path, async () => {
  open.value = false
  await nextTick()
  placePill()
  onScroll()
})

let resizeObserver
onMounted(() => {
  update()
  placePill()
  // Pas de glissement au premier affichage : la transition n'est activée qu'ensuite
  requestAnimationFrame(() => (pill.animated = true))
  resizeObserver = new ResizeObserver(placePill)
  resizeObserver.observe(desktopNav.value)
  document.fonts?.ready.then(placePill)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  document.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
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
  padding: 10px clamp(10px, 3vw, var(--space-6)) 0;
  pointer-events: none;
}

.island {
  position: relative;
  max-width: calc(var(--container) + var(--space-7));
  margin: 0 auto;
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  background: var(--nav-bg);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  backdrop-filter: blur(18px) saturate(150%);
  overflow: hidden;
  pointer-events: auto;
  transition: background-color 0.3s, border-color 0.3s, box-shadow 0.3s;
}
.scrolled .island,
.open .island {
  background: var(--nav-bg-solid);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-header);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  height: 64px;
  padding: 0 10px 0 var(--space-3);
}

.brand-name {
  font-size: 0.9375rem;
}

/* Liens desktop + pastille glissante */
.nav-desktop {
  position: relative;
  display: none;
  align-items: center;
  gap: var(--space-1);
}
.pill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: var(--r-full);
  background: var(--fill-3);
  box-shadow: inset 0 0 0 1px var(--border);
  opacity: 0;
}
.pill.animated {
  transition: transform 0.35s var(--ease-out), width 0.35s var(--ease-out), opacity 0.2s;
}
.pill.visible {
  opacity: 1;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: var(--tap);
  padding: 0 var(--space-4);
  border-radius: var(--r-full);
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
  left: 50%;
  bottom: 7px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  transform: translateX(-50%);
}

.bar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.bar-cta {
  padding: 0 var(--space-4);
}
.cta-short {
  display: none;
}

/* Burger */
.burger {
  display: grid;
  place-content: center;
  gap: 6px;
  width: var(--tap);
  height: var(--tap);
  border-radius: var(--r-md);
  transition: background-color 0.2s;
}
.burger:hover {
  background: var(--fill-3);
}
.burger span {
  display: block;
  width: 18px;
  height: 1.5px;
  border-radius: 2px;
  background: var(--text-1);
  transition: transform 0.3s var(--ease-out);
}
.open .burger span:first-child { transform: translateY(3.75px) rotate(45deg); }
.open .burger span:last-child  { transform: translateY(-3.75px) rotate(-45deg); }

/* Menu mobile (déroulant dans l'îlot) */
.mobile-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 0.35s var(--ease-out), visibility 0s 0.35s;
}
.open .mobile-panel {
  grid-template-rows: 1fr;
  visibility: visible;
  transition: grid-template-rows 0.35s var(--ease-out), visibility 0s;
}
.mobile-panel-inner {
  min-height: 0;
  overflow: hidden;
}
.mobile-nav {
  display: grid;
  gap: 2px;
  margin: 0 10px;
  padding: var(--space-2) 0;
  border-top: 1px solid var(--border);
}
.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  padding: 0 var(--space-3);
  border-radius: var(--r-md);
  font-weight: 500;
  color: var(--text-2);
  transition: background-color 0.2s, color 0.2s;
}
.mobile-link .icon {
  color: var(--text-3);
}
.mobile-link:hover,
.mobile-link.active {
  background: var(--fill-3);
  color: var(--text-1);
}
.mobile-link.active .icon {
  color: var(--accent);
}
/* Seulement quand le bouton de la barre est masqué (très petits écrans) */
.mobile-cta {
  display: none;
  width: calc(100% - 20px);
  margin: var(--space-1) 10px var(--space-3);
}

/* Progression de lecture */
.progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  transform-origin: 0 50%;
  background: var(--accent);
  opacity: 0;
  transition: opacity 0.3s;
}
.scrolled .progress {
  opacity: 0.6;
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

@media (min-width: 768px) {
  .nav-desktop { display: flex; }
  .burger, .mobile-panel, .scrim { display: none; }
  .bar { padding: 0 10px 0 var(--space-4); }
}
@media (max-width: 419px) {
  .cta-long  { display: none; }
  .cta-short { display: inline; }
}
@media (max-width: 374px) {
  .bar-cta    { display: none; }
  .mobile-cta { display: flex; }
}
</style>
