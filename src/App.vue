<template>
  <div class="bg-decor" aria-hidden="true"></div>
  <NavBar />
  <main id="main" ref="mainRef" tabindex="-1">
    <RouterView v-slot="{ Component, route: current }">
      <component :is="Component" :key="current.path" class="page-enter" />
    </RouterView>
  </main>
  <SiteFooter />
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import NavBar from '@/core/components/NavBar.vue'
import SiteFooter from '@/core/components/SiteFooter.vue'

const route = useRoute()
const router = useRouter()
const mainRef = ref(null)

// À chaque changement de page, le focus repart du contenu principal
// (lecteurs d'écran et navigation au clavier).
router.isReady().then(() => {
  watch(() => route.path, () => nextTick(() => mainRef.value?.focus({ preventScroll: true })))
})
</script>
