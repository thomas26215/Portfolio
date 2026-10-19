// Titre d'onglet, URL canonique et indexation, mis à jour à chaque changement de page
import { profile } from '@/data'

const ORIGIN = 'https://thomas-venouil.fr'

export function setHead({ title, path, noindex = false }) {
  document.title = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.title}`
  const url = ORIGIN + path
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
  document.querySelector('meta[name="robots"]')?.setAttribute('content', noindex ? 'noindex' : 'index, follow')
}
