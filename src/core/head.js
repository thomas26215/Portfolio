// Titre d'onglet, description, URL canonique et indexation, mis à jour à chaque changement de page
import { profile } from '@/data'

const ORIGIN = 'https://thomas-venouil.fr'
const DEFAULT_DESCRIPTION = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''

const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)

export function setHead({ title, description, path, noindex = false }) {
  const fullTitle = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.title}`
  const desc = description || DEFAULT_DESCRIPTION
  const url = ORIGIN + path

  document.title = fullTitle
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
  setMeta('meta[name="description"]', desc)
  setMeta('meta[property="og:title"]', fullTitle)
  setMeta('meta[property="og:description"]', desc)
  setMeta('meta[property="og:url"]', url)
  setMeta('meta[name="twitter:title"]', fullTitle)
  setMeta('meta[name="twitter:description"]', desc)
  setMeta('meta[name="robots"]', noindex ? 'noindex' : 'index, follow')
}
