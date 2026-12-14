import { useCallback, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, RotateCcw, Plus } from 'lucide-react'
import { quizQuestions, type QuizAnswers } from '../../data/quiz'
import { recommendPlants } from '../../utils/plantFinder'
import { useShop } from '../../context/ShopContext'
import { formatPrice, pad2 } from '../../utils/format'
import { Img } from '../ui/Img'
import { QuizIcon } from './QuizIcon'
import { Button } from '../ui/Button'

const ease = [0.16, 1, 0.3, 1] as const
const total = quizQuestions.length

/** Five-question plant finder with animated steps and three rule-based recommendations. */
export function PlantQuiz({ tone = 'mint' }: { tone?: 'mint' | 'canvas' }) {
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const { addToCart } = useShop()
  const root = useRef<HTMLDivElement>(null)
  // Next, Back and Start again disappear or become disabled once pressed, so focus is moved to the new step.
  const moveFocus = useRef(false)
  const focusStep = useCallback((el: HTMLElement | null) => {
    if (!el || !moveFocus.current) return
    moveFocus.current = false
    const target = el.querySelector<HTMLElement>('input:checked') ?? el.querySelector<HTMLElement>('input') ?? el
    target.focus({ preventScroll: true })
  }, [])

  const done = step >= total
  const q = quizQuestions[Math.min(step, total - 1)]
  const current = answers[q.key]
  const results = useMemo(() => (done ? recommendPlants(answers) : []), [done, answers])

  const go = (next: number) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
    moveFocus.current = true
    // Keep the quiz in view on small screens when the content height changes.
    requestAnimationFrame(() => {
      const top = root.current?.getBoundingClientRect().top ?? 0
      if (top < 0) root.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    })
  }

  const choose = (value: string) => setAnswers((a) => ({ ...a, [q.key]: value }))

  const restart = () => {
    setAnswers({})
    go(0)
  }

  const cardBg = tone === 'mint' ? 'bg-canvas' : 'bg-white'

  return (
    <div ref={root} className="scroll-mt-28">
      {/* Progress */}
      <div className="flex items-center justify-between gap-6">
        <p className="eyebrow text-forest" aria-live="polite">
          {done ? 'Your matches' : `Question ${pad2(step + 1)} of ${pad2(total)}`}
        </p>
        <ol className="flex flex-1 max-w-[260px] gap-1.5" aria-hidden="true">
          {quizQuestions.map((_, i) => (
            <li key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-forest/15">
              <motion.span className="block h-full rounded-full bg-forest" initial={false} animate={{ width: i < step || done ? '100%' : i === step ? '45%' : '0%' }} transition={{ duration: 0.7, ease }} />
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-8 min-h-[420px]">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {!done ? (
            <motion.fieldset
              ref={focusStep}
              key={q.key}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 40 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -40 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease }}
            >
              <legend className="block w-full">
                <span className="eyebrow block text-moss-ink">{q.eyebrow}</span>
                <span className="mt-3 block font-serif text-[clamp(1.7rem,1.2rem+1.8vw,2.7rem)] leading-[1.08] text-ink">{q.title}</span>
              </legend>
              <div className={`mt-7 grid gap-3 ${q.options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
                {q.options.map((o, i) => {
                  const selected = current === o.value
                  return (
                    <motion.label
                      key={o.value}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease }}
                      className={`group relative flex cursor-pointer flex-col rounded-[22px] p-5 transition-[background-color,box-shadow,transform] duration-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest sm:min-h-[200px] ${
                        selected ? 'bg-forest text-canvas shadow-[0_18px_40px_-18px_rgb(24_61_50/0.7)]' : `${cardBg} text-ink hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgb(25_43_36/0.4)]`
                      }`}
                    >
                      <input type="radio" name={q.key} value={o.value} checked={selected} onChange={() => choose(o.value)} className="sr-only" />
                      <span className="flex items-start justify-between">
                        <QuizIcon name={o.icon} className={`h-12 w-12 transition-colors ${selected ? 'text-lime' : 'text-forest'}`} />
                        <span className={`grid h-7 w-7 place-items-center rounded-full transition-all duration-500 ${selected ? 'scale-100 bg-lime text-forest' : 'scale-90 bg-transparent text-transparent shadow-[inset_0_0_0_1.5px_rgb(25_43_36/0.18)]'}`}>
                          <Check size={15} strokeWidth={3} />
                        </span>
                      </span>
                      <span className="mt-auto block pt-6 font-serif text-[1.35rem] leading-tight">{o.label}</span>
                      <span className={`mt-1 block text-[0.86rem] leading-snug ${selected ? 'text-canvas/75' : 'text-moss-ink'}`}>{o.hint}</span>
                    </motion.label>
                  )
                })}
              </div>
            </motion.fieldset>
          ) : (
            <motion.div key="results" ref={focusStep} tabIndex={-1} className="outline-none" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.6, ease }}>
              <h3 className="font-serif text-[clamp(1.8rem,1.3rem+1.8vw,2.8rem)] leading-[1.06]">Three plants that will feel at home with you.</h3>
              <p className="mt-2 max-w-xl text-moss-ink">Matched on light, care time, size, air and pets. Every plant comes with a care card for its new spot.</p>
              <ul className="mt-7 grid gap-4 md:grid-cols-3">
                {results.map((r, i) => (
                  <motion.li
                    key={r.product.slug}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.1, duration: 0.7, ease }}
                    className={`group flex flex-col overflow-hidden rounded-[22px] ${cardBg}`}
                  >
                    <Link to={`/product/${r.product.slug}`} className="relative block" tabIndex={-1} aria-hidden="true">
                      <div className="frame zoom-on-hover aspect-[4/3] !rounded-none">
                        <Img src={r.product.image} alt="" sizes="(max-width: 768px) 90vw, 26vw" position="50% 30%" />
                      </div>
                      <span className="absolute left-3 top-3 rounded-full bg-lime px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-forest">
                        {i === 0 ? 'Best match' : `Match ${i + 1}`}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <Link to={`/product/${r.product.slug}`} className="link-underline font-serif text-[1.35rem] leading-tight">
                          {r.product.name}
                        </Link>
                        <span className="font-semibold">{formatPrice(r.product.price)}</span>
                      </div>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {r.reasons.map((reason) => (
                          <li key={reason} className="rounded-full bg-mint px-2.5 py-1 text-[0.74rem] font-semibold text-forest">
                            {reason}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5">
                        <button type="button" onClick={() => addToCart(r.product.slug)} className="btn btn--primary btn--sm" aria-label={`Add ${r.product.name} to bag`}>
                          <span>Add to bag</span>
                          <span className="btn__icon" aria-hidden="true">
                            <Plus />
                            <Plus />
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {done ? (
          <>
            <button type="button" onClick={restart} className="btn btn--secondary btn--sm">
              <span>Start again</span>
              <span className="btn__icon" aria-hidden="true">
                <RotateCcw />
                <RotateCcw />
              </span>
            </button>
            <Button to="/shop/indoor-plants" variant="primary" size="sm">
              Browse all plants
            </Button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => go(step - 1)}
              disabled={step === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.92rem] font-semibold text-forest transition-opacity hover:bg-forest/6 disabled:opacity-0"
            >
              <ArrowLeft size={17} /> Back
            </button>
            <button type="button" onClick={() => go(step + 1)} disabled={!current} className="btn btn--primary">
              <span>{step === total - 1 ? 'See my plants' : 'Next question'}</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowRight />
                <ArrowRight />
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
