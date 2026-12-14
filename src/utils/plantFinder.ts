import { products } from '../data/products'
import type { QuizAnswers } from '../data/quiz'
import type { Product } from '../data/types'

export interface Recommendation {
  product: Product
  score: number
  reasons: string[]
}

const lightOrder = ['low', 'medium', 'bright'] as const
const sizeOrder = ['small', 'medium', 'large'] as const

/**
 * Rule-based plant matching. Each plant earns points for how well its needs fit the answers.
 * Pets are a hard filter: if the user has pets, plants that are not pet safe are excluded.
 */
export function recommendPlants(answers: QuizAnswers, count = 3): Recommendation[] {
  const plants = products.filter((p) => p.category === 'indoor-plants' && p.care)

  const scored = plants
    .filter((p) => !(answers.pets === 'yes' && !p.care!.petSafe))
    .map((product) => {
      const care = product.care!
      let score = 0
      const reasons: string[] = []

      if (answers.light) {
        if (care.light[0] === answers.light) {
          score += 4
          reasons.push(answers.light === 'low' ? 'Happy in low light' : answers.light === 'bright' ? 'Loves sunshine' : 'Made for bright, indirect light')
        } else if (care.light.includes(answers.light)) {
          score += 2.5
          reasons.push('Copes well with your light')
        } else {
          const gap = Math.abs(lightOrder.indexOf(care.light[0]) - lightOrder.indexOf(answers.light))
          score -= gap * 3
        }
      }

      if (answers.care) {
        const table = {
          minimal: { easy: 4, moderate: 0, expert: -4 },
          some: { easy: 2.5, moderate: 2.5, expert: -1 },
          devoted: { easy: 1, moderate: 2.5, expert: 3.5 },
        } as const
        score += table[answers.care][care.difficulty]
        if (answers.care === 'minimal' && care.difficulty === 'easy') reasons.push('Forgiving if you forget to water')
        if (answers.care === 'devoted' && care.difficulty === 'expert') reasons.push('Rewards a little extra attention')
      }

      if (answers.size) {
        const gap = Math.abs(sizeOrder.indexOf(care.size) - sizeOrder.indexOf(answers.size))
        score += gap === 0 ? 3 : gap === 1 ? 0.5 : -2
        if (gap === 0) reasons.push(answers.size === 'large' ? 'Statement scale' : answers.size === 'small' ? 'Sized for shelves and sills' : 'Floor-friendly size')
      }

      if (answers.humidity) {
        if (answers.humidity === 'humid') {
          score += care.humidity === 'loves-humid' ? 3 : care.humidity === 'adaptable' ? 1 : -0.5
          if (care.humidity === 'loves-humid') reasons.push('Thrives in humid air')
        } else if (answers.humidity === 'dry') {
          score += care.humidity === 'tolerates-dry' ? 3 : care.humidity === 'adaptable' ? 1 : -3
          if (care.humidity === 'tolerates-dry') reasons.push('Fine in dry, heated rooms')
        } else {
          score += care.humidity === 'adaptable' ? 1.5 : 0.5
        }
      }

      if (answers.pets === 'yes') reasons.unshift('Pet friendly')

      return { product, score, reasons: reasons.slice(0, 3) }
    })
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)

  return scored.slice(0, count)
}
