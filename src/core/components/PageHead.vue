<!-- En-tête des pages intérieures : étiquette, titre, introduction -->
<template>
  <header class="page-head container">
    <p v-if="label" v-reveal class="label label-accent">{{ label }}</p>
    <h1 v-reveal="60" class="title-1">{{ title }}</h1>
    <p v-if="lead" v-reveal="120" class="lead">{{ lead }}</p>
    <slot />
  </header>
</template>

<script setup>
defineProps({
  label: { type: String, default: '' },
  title: { type: String, required: true },
  lead:  { type: String, default: '' },
})
</script>
