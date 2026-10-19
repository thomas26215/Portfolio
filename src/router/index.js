import { createRouter, createWebHistory } from 'vue-router'
import { setHead } from '@/core/head.js'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',            name: 'about',    component: () => import('@/pages/about/index.vue') },
    { path: '/projets',     name: 'projets',  component: () => import('@/pages/projets/index.vue'),  meta: { title: 'Projets' } },
    { path: '/projets/:id', name: 'projet-detail', component: () => import('@/pages/projets/detail.vue') },
    { path: '/parcours',    name: 'parcours', component: () => import('@/pages/parcours/index.vue'), meta: { title: 'Parcours' } },
    { path: '/contact',     name: 'contact',  component: () => import('@/pages/contact/index.vue'),  meta: { title: 'Contact' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/not-found/index.vue'), meta: { title: 'Page introuvable' } },
  ],
  // Retour en haut instantané, position restaurée avec précédent/suivant, ancres conservées
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96 }
    // Changement de filtres (?cat=…) sur la même page : on garde la position
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

// La page détail d'un projet gère elle-même son titre (nom du projet)
router.afterEach(to => {
  if (to.name === 'projet-detail') return
  setHead({ title: to.meta.title, path: to.path, noindex: to.name === 'not-found' })
})

export default router
