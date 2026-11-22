<!-- Visionneuse plein écran des captures : flèches du clavier, balayage, Échap pour fermer -->
<template>
  <dialog
    ref="dialog"
    class="lightbox"
    :class="`lb-${kind}`"
    aria-label="Visionneuse de captures"
    @close="onClose"
    @click="onClick"
    @keydown="onKey"
    @touchstart.passive="onTouchStart"
    @touchend="onTouchEnd"
  >
    <figure v-if="current" class="lb-figure">
      <img :key="current.src" :src="current.src" :alt="current.alt" :width="current.w" :height="current.h" />
      <figcaption>
        <span>{{ current.alt }}</span>
        <span v-if="items.length > 1" class="lb-count">{{ index + 1 }} / {{ items.length }}</span>
      </figcaption>
    </figure>

    <button type="button" class="lb-btn lb-close" aria-label="Fermer la visionneuse" @click="close">
      <Icon name="x" :size="20" />
    </button>
    <template v-if="items.length > 1">
      <button type="button" class="lb-btn lb-prev" aria-label="Capture précédente" @click="go(-1)">
        <Icon name="chevron-left" :size="22" />
      </button>
      <button type="button" class="lb-btn lb-next" aria-label="Capture suivante" @click="go(1)">
        <Icon name="chevron-right" :size="22" />
      </button>
    </template>
  </dialog>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'

const props = defineProps({
  items: { type: Array, required: true },
  kind:  { type: String, default: 'phone' },
})

const dialog = ref(null)
const index = ref(0)
const current = computed(() => props.items[index.value])

function open(i = 0) {
  index.value = i
  dialog.value?.showModal()
  document.documentElement.style.overflow = 'hidden'
}
function close() {
  dialog.value?.close()
}
function onClose() {
  document.documentElement.style.overflow = ''
}
function go(step) {
  const n = props.items.length
  index.value = (index.value + step + n) % n
}
function onKey(e) {
  if (e.key === 'ArrowLeft') go(-1)
  else if (e.key === 'ArrowRight') go(1)
}
// Un clic hors de l'image et des boutons ferme la visionneuse
function onClick(e) {
  if (e.target === dialog.value || e.target.classList?.contains('lb-figure')) close()
}

let startX = null
const onTouchStart = e => (startX = e.touches[0].clientX)
function onTouchEnd(e) {
  if (startX === null) return
  const dx = e.changedTouches[0].clientX - startX
  startX = null
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
}

onBeforeUnmount(() => (document.documentElement.style.overflow = ''))

defineExpose({ open })
</script>

<style scoped>
.lightbox {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--text-1);
}
.lightbox::backdrop {
  background: rgba(2, 6, 14, 0.92);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}
.lightbox[open] {
  display: grid;
  place-items: center;
  animation: lb-in 0.25s var(--ease);
}
@keyframes lb-in {
  from { opacity: 0; }
}

.lb-figure {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  width: 100%;
  height: 100%;
  padding: 64px 72px 24px;
  align-content: center;
}
.lb-figure img {
  max-width: 100%;
  max-height: calc(100dvh - 140px);
  width: auto;
  height: auto;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  box-shadow: var(--shadow-pop);
  animation: lb-in 0.25s var(--ease);
}
.lb-phone .lb-figure img {
  border-radius: 28px;
}
.lb-figure figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-1) var(--space-3);
  max-width: 60ch;
  font-size: var(--fs-sm);
  text-align: center;
  color: var(--text-2);
}
.lb-count {
  color: var(--text-3);
  font-variant-numeric: tabular-nums;
}

.lb-btn {
  position: fixed;
  display: grid;
  place-items: center;
  width: var(--tap);
  height: var(--tap);
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: rgba(12, 20, 38, 0.8);
  color: var(--text-1);
  transition: background-color 0.2s, border-color 0.2s;
}
.lb-btn:hover {
  background: var(--surface-3);
  border-color: var(--line-hover);
}
.lb-close { top: 16px; right: 16px; }
.lb-prev  { left: 16px;  top: 50%; transform: translateY(-50%); }
.lb-next  { right: 16px; top: 50%; transform: translateY(-50%); }

@media (max-width: 640px) {
  .lb-figure { padding: 64px 12px 84px; }
  .lb-prev, .lb-next { top: auto; bottom: 20px; transform: none; }
  .lb-prev { left: calc(50% - 52px); }
  .lb-next { right: calc(50% - 52px); }
}
</style>
