<!-- Couverture graphique d'un projet : dégradé selon la catégorie, motif de points, icône du domaine -->
<template>
  <div class="cover" :class="[`cover-${project.category}`, `cover-${size}`]" aria-hidden="true">
    <span class="cover-dots"></span>
    <Icon :name="project.icon" :size="size === 'lg' ? 260 : 150" :stroke-width="0.9" class="cover-watermark" />
    <span class="cover-badge">
      <Icon :name="project.icon" :size="size === 'lg' ? 30 : 22" :stroke-width="1.6" />
    </span>
  </div>
</template>

<script setup>
import Icon from './Icon.vue'

defineProps({
  project: { type: Object, required: true },
  size:    { type: String, default: 'md' },   // 'md' (cartes) ou 'lg' (page projet)
})
</script>

<style scoped>
.cover {
  --c1: var(--glow-mint);
  --c2: var(--glow-sky);
  position: relative;
  overflow: hidden;
  border-radius: calc(var(--r-lg) - 6px);
  border: 1px solid var(--border);
  background:
    radial-gradient(120% 100% at 0% 0%, var(--c1), transparent 60%),
    radial-gradient(110% 120% at 100% 100%, var(--c2), transparent 58%),
    linear-gradient(160deg, var(--navy-700), var(--navy-900));
}
.cover-md { height: 148px; }
.cover-lg { height: clamp(180px, 26vw, 280px); border-radius: var(--r-xl); }

/* Teinte selon la catégorie, dans la famille menthe / bleu */
.cover-perso { --c1: var(--accent-border); --c2: var(--glow-sky); }
.cover-stage { --c1: var(--glow-sky);    --c2: var(--accent-soft); }
.cover-acad  { --c1: var(--fill-3);      --c2: var(--glow-sky); }

.cover-dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(var(--border-hover) 1px, transparent 1.4px);
  background-size: 14px 14px;
  -webkit-mask-image: linear-gradient(120deg, transparent 25%, #000 85%);
  mask-image: linear-gradient(120deg, transparent 25%, #000 85%);
}

.cover-watermark {
  position: absolute;
  right: -6%;
  top: 50%;
  color: var(--text-1);
  opacity: 0.1;
  transform: translateY(-50%) rotate(-10deg);
  transition: transform 0.6s var(--ease-out);
}

.cover-badge {
  position: absolute;
  left: var(--space-5);
  bottom: var(--space-5);
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  border: 1px solid var(--border-hover);
  background: var(--fill-3);
  color: var(--text-1);
  box-shadow: var(--shadow-card);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}
.cover-lg .cover-badge {
  left: var(--space-7);
  bottom: var(--space-7);
  width: 68px;
  height: 68px;
  border-radius: 20px;
}
.cover-perso .cover-badge {
  color: var(--accent);
  border-color: var(--accent-border);
}
</style>
