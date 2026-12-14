import { useEffect } from 'react'
import { asset } from '../utils/asset'

type Seo = { title: string; description: string; image?: string }

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Sets the page title, meta description and Open Graph tags for the current route. */
export function useSeo({ title, description, image = '/images/og/verdant-og.jpg' }: Seo) {
  useEffect(() => {
    const full = title.includes('VERDANT') ? title : `${title} | VERDANT`
    document.title = full
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', new URL(asset(image), window.location.origin).href)
    setMeta('property', 'og:url', window.location.href)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.origin + window.location.pathname
  }, [title, description, image])
}
