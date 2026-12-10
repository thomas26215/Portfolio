<!--
  Visuel d'un projet :
  - captures de téléphone (trois écrans côte à côte, celui du milieu en avant),
  - image paysage (jeu, site),
  - à défaut, une couverture sobre avec l'icône du projet.
  variant : 'card' (vignette 16:10) ou 'feature' (grand format de l'accueil)
-->
<template>
  <div class="media" :class="[`media-${variant}`, `media-${kind}`]" aria-hidden="true">
    <template v-if="kind === 'phone'">
      <div class="phones">
        <img
          v-for="(shot, i) in phoneShots"
          :key="shot.src"
          class="screen"
          :class="{ 'screen-main': i === 1 }"
          :src="shot.src"
          alt=""
          :width="shot.w"
          :height="shot.h"
          loading="lazy"
          decoding="async"
        />
      </div>
    </template>

    <img
      v-else-if="kind === 'wide'"
      class="wide"
      :src="wideShot.src"
      alt=""
      :width="wideShot.w"
      :height="wideShot.h"
      loading="lazy"
      decoding="async"
    />

    <div v-else class="cover">
      <ProjectLogo :project="project" :size="variant === 'feature' ? 'xl' : 'lg'" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProjectLogo from './ProjectLogo.vue'

const props = defineProps({
  project: { type: Object, required: true },
  variant: { type: String, default: 'card' },
})

const items = computed(() => props.project.media?.items ?? [])
const kind  = computed(() => (items.value.length ? props.project.media.kind : 'cover'))
// Image paysage : l'affiche du projet si elle existe (ex. illustration des magasins), sinon la première capture
const wideShot = computed(() => props.project.media?.cover ?? items.value[0])
// Trois écrans (choisis par media.highlight), le principal au milieu : [2e, 1er, 3e]
const phoneShots = computed(() => {
  const pick = props.project.media?.highlight ?? [0, 1, 2]
  const [a, b, c] = pick.map(i => items.value[i])
  return [b, a, c].filter(Boolean)
})
</script>

<style scoped>
.media {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(120% 90% at 50% 0%, var(--accent-soft), transparent 60%),
    var(--surface-2);
}
.media-card {
  aspect-ratio: 16 / 10;
  border-radius: calc(var(--r-lg) - 5px);
}
.media-feature {
  height: 100%;
  min-height: 340px;
}

/* ── Captures de téléphone ── */
.phones {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 4%;
  padding-top: 9%;
}
.screen {
  width: 26%;
  height: auto;
  margin-top: 5%;
  border-radius: 12% / 5.6%;
  border: 1px solid var(--line-strong);
  background: var(--bg);
  box-shadow: var(--shadow-media);
}
.screen-main {
  margin-top: 0;
}

/* Grand format : écrans centrés, ceux des côtés légèrement plus bas
   (translate, indépendant de la transformation de survol) */
.media-feature .phones {
  align-items: center;
  gap: 5%;
  padding: 6% 6%;
}
.media-feature .screen {
  width: 28%;
  margin-top: 0;
  translate: 0 7%;
}
.media-feature .screen-main {
  width: 31%;
  translate: 0 -4%;
}

/* ── Image paysage ── */
.wide {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.media-card.media-wide {
  background: var(--bg);
}
.media-feature.media-wide {
  display: grid;
  place-items: center;
  padding: clamp(var(--space-5), 4vw, var(--space-8));
}
.media-feature .wide {
  height: auto;
  aspect-ratio: 16 / 9;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  box-shadow: var(--shadow-pop);
}

/* ── Couverture par défaut ── */
.cover {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}
.cover::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(var(--line-strong) 1px, transparent 1.3px);
  background-size: 16px 16px;
  -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 0%, transparent 70%);
  mask-image: radial-gradient(circle at 50% 50%, #000 0%, transparent 70%);
}
.cover :deep(.plogo) {
  background: var(--surface-3);
  color: var(--accent);
  box-shadow: var(--shadow-media);
}
</style>
