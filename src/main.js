import { createApp } from 'vue'
import '@/assets/main.css'
import App from './App.vue'
import router from './router/index.js'
import { vReveal } from '@/core/directives/reveal.js'
import { vSpotlight } from '@/core/directives/spotlight.js'

createApp(App).use(router).directive('reveal', vReveal).directive('spotlight', vSpotlight).mount('#app')
