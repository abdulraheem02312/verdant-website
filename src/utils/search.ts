import { products } from '../data/products'
import { categoryLabel } from '../data/categories'
import type { Product } from '../data/types'

/** Simple weighted search across name, latin name, category and description. Handles a few intent words. */
export function searchProducts(query: string, list: Product[] = products): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  const terms = q.split(/\s+/)

  return list
    .map((p) => {
      const hay = {
        name: p.name.toLowerCase(),
        latin: (p.latin ?? '').toLowerCase(),
        cat: `${categoryLabel(p.category)} ${p.category}`.toLowerCase(),
        body: `${p.short} ${p.description.join(' ')} ${p.features.join(' ')}`.toLowerCase(),
      }
      let score = 0
      if (/pet/.test(q) && p.care?.petSafe) score += 6
      if (/low.?light|dark|shade/.test(q) && p.care?.light.includes('low')) score += 6
      if (/gift/.test(q) && p.category === 'collections') score += 6
      if (/(pot|planter)/.test(q) && p.category === 'planters') score += 5
      for (const t of terms) {
        if (t.length < 2) continue
        if (hay.name.includes(t)) score += 5
        if (hay.latin.includes(t)) score += 3
        if (hay.cat.includes(t)) score += 2
        if (hay.body.includes(t)) score += 1
      }
      return { p, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p)
}
