// v-spotlight : un reflet suit le pointeur sur la carte et sa bordure s'éclaire.
// Seulement sur les appareils à survol (souris, trackpad) ; rien sur écran tactile.

export const vSpotlight = {
  mounted(el) {
    if (!window.matchMedia('(hover: hover)').matches) return
    el.classList.add('spotlight')
    let frame = 0
    let x = 0
    let y = 0
    const move = e => {
      const rect = el.getBoundingClientRect()
      x = e.clientX - rect.left
      y = e.clientY - rect.top
      frame ||= requestAnimationFrame(() => {
        frame = 0
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
      })
    }
    el.addEventListener('pointermove', move, { passive: true })
    el._spotlightCleanup = () => {
      el.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  },
  unmounted(el) {
    el._spotlightCleanup?.()
  },
}
