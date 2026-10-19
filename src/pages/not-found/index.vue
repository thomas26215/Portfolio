<template>
  <section class="not-found container">
    <p class="nf-code" aria-hidden="true">404</p>
    <h1 class="page-title"><Emphasis :text="title" /></h1>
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
import Emphasis from '@/core/components/Emphasis.vue'

defineProps({
  title:   { type: String, default: 'Page *introuvable*' },
  message: { type: String, default: "La page que vous cherchez n'existe pas ou a été déplacée." },
})
</script>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-5);
  padding-top: calc(var(--nav-h) + clamp(56px, 10vw, 120px));
  padding-bottom: var(--section-y);
  text-align: center;
}
.nf-code {
  font-size: clamp(6rem, 20vw, 12rem);
  font-weight: 700;
  line-height: 0.85;
  letter-spacing: -0.07em;
  background: var(--grad-text);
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
