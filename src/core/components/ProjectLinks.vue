<!-- Boutons vers les stores, le site, le code source ou le téléchargement d'un projet -->
<template>
  <a
    v-for="l in links"
    :key="l.href"
    :href="l.href"
    target="_blank"
    rel="noopener noreferrer"
    class="btn btn-secondary plink"
    :class="{ 'btn-lg': large }"
  >
    <Icon :name="l.icon" :size="large ? 18 : 16" />
    {{ l.label }}
    <span class="sr-only">(nouvel onglet)</span>
  </a>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import { linksOf } from '@/data'

const props = defineProps({
  project: { type: Object, required: true },
  limit:   { type: Number, default: Infinity },
  large:   { type: Boolean, default: false },
})

const links = computed(() => linksOf(props.project).slice(0, props.limit))
</script>
