<!-- Rend « Travaillons *ensemble* » avec le mot entre astérisques en <em> (accent serif italique) -->
<template>
  <template v-for="(part, i) in parts" :key="i">
    <em v-if="part.em">{{ part.text }}</em>
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ text: { type: String, required: true } })

const parts = computed(() => props.text.split('*').map((text, i) => ({ text, em: i % 2 === 1 })).filter(p => p.text))
</script>
