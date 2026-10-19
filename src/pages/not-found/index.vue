<template>
  <section class="not-found container">
    <p class="nf-code" aria-hidden="true">404</p>
    <h1 class="page-title">{{ title }}</h1>
    <p class="lead">{{ message }}</p>
    <div class="nf-actions">
      <RouterLink to="/" class="btn btn-primary">
        <Icon name="arrow-left" :size="16" /> Retour à l'accueil
      </RouterLink>
      <RouterLink to="/projets" class="btn btn-ghost">Voir les projets</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'

defineProps({
  title:   { type: String, default: 'Page introuvable' },
  message: { type: String, default: "La page que vous cherchez n'existe pas ou a été déplacée." },
})
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding-top: calc(var(--nav-h) + clamp(56px, 10vw, 120px));
  padding-bottom: var(--section-y);
  text-align: center;
}
.nf-code {
  padding-right: 0.08em;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(5rem, 16vw, 9rem);
  line-height: 0.9;
  background: linear-gradient(120deg, var(--text-1) 20%, var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
</style>
