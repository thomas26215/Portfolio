import { ref, onBeforeUnmount } from 'vue'

// Copie un texte dans le presse-papiers ; `copied` repasse à false après `timeout` ms.
export function useCopy(timeout = 2000) {
  const copied = ref(false)
  let timer

  async function copy(text) {
    let ok = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Repli pour les contextes non sécurisés (http) ou les vieux navigateurs
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      ta.remove()
    }
    if (!ok) return
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), timeout)
  }

  onBeforeUnmount(() => clearTimeout(timer))

  return { copied, copy }
}
