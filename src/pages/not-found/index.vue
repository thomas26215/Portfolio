<template>
  <section class="not-found container">
    <p class="label label-accent">Erreur 404</p>
    <h1 class="title-1">{{ title }}</h1>
    <p class="lead">{{ message }}</p>
    <div class="nf-actions">
      <RouterLink to="/" class="btn btn-primary">
        <Icon name="arrow-left" :size="16" /> Retour à l’accueil
      </RouterLink>
      <RouterLink to="/projets" class="btn btn-secondary">Voir les projets</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import Icon from '@/core/components/Icon.vue'

defineProps({
  title:   { type: String, default: 'Page introuvable' },
  message: { type: String, default: 'La page que vous cherchez n’existe pas ou a été déplacée.' },
})
</script>

<style scoped>
.not-found {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  padding-top: calc(var(--nav-h) + clamp(72px, 12vw, 160px));
  padding-bottom: var(--section-y);
}
.nf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-3);
}
</style>
