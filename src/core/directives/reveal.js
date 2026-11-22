// v-reveal : fait apparaître l'élément quand il entre dans le viewport.
// Usage : <div v-reveal> ou <div v-reveal="120"> (délai en ms, pour décaler une série).
// Sans IntersectionObserver ou avec « réduire les animations », l'élément reste simplement visible.

const DURATION = 600

let observer = null

function show(el) {
  el.classList.add('is-visible')
  const delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0
  // Une fois l'apparition terminée, on retire les classes pour rendre la main
  // aux transitions propres à l'élément (survol des cartes, etc.).
  el._revealTimer = setTimeout(() => {
    el.classList.remove('reveal', 'is-visible')
    el.style.removeProperty('--reveal-delay')
  }, DURATION + delay + 50)
}

function getObserver() {
  observer ??= new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        show(entry.target)
      }
    },
    { rootMargin: '0px 0px -40px 0px' },
  )
  return observer
}

export const vReveal = {
  mounted(el, { value }) {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    if (value) el.style.setProperty('--reveal-delay', `${value}ms`)
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
    clearTimeout(el._revealTimer)
  },
}
