import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { isValidEmail } from '../../utils/format'
import { focusOnMount } from '../../hooks/useFocusTrap'

const KEY = 'verdant.newsletter.v1'

/** Email signup with inline validation and a success state. Stored only in this browser (demo). */
export function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v = email.trim()
    if (!v) return setError('Please enter your email address.')
    if (!isValidEmail(v)) return setError('That email does not look quite right. Please check it.')
    setError('')
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]') as string[]
      if (!list.includes(v)) localStorage.setItem(KEY, JSON.stringify([...list, v]))
    } catch {
      /* storage unavailable: still show success for the demo */
    }
    setDone(true)
  }

  const dark = tone === 'dark'

  return (
    <div className="w-full">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={`flex items-start gap-4 rounded-3xl p-5 outline-none ${dark ? 'bg-canvas/10' : 'bg-white'}`} role="status" ref={focusOnMount} tabIndex={-1}>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.1 }} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-forest">
              <Check size={20} strokeWidth={3} />
            </motion.span>
            <span>
              <span className="block font-serif text-[1.4rem] leading-tight">You are on the list.</span>
              <span className={`mt-1 block text-[0.9rem] ${dark ? 'text-canvas/75' : 'text-moss-ink'}`}>
                Thank you. This is a demo store, so no emails will actually be sent. Your address is saved only in this browser.
              </span>
              <button type="button" onClick={() => { setDone(false); setEmail('') }} className={`link-underline link-underline--static mt-3 text-[0.86rem] font-semibold ${dark ? 'text-canvas' : 'text-forest'}`}>
                Use a different email
              </button>
            </span>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div className={`flex flex-col gap-2 rounded-[22px] p-2 sm:flex-row sm:items-center sm:rounded-full ${dark ? 'bg-canvas/10' : 'bg-white shadow-[0_20px_50px_-30px_rgb(25_43_36/0.45)]'} ${error ? 'ring-2 ring-clay' : ''}`}>
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={!!error}
                aria-describedby={`${id}-help ${error ? `${id}-err` : ''}`}
                className={`min-h-[52px] min-w-0 flex-1 rounded-full bg-transparent px-5 text-[1rem] focus:outline-none ${dark ? 'text-canvas placeholder:text-canvas/55' : 'text-ink placeholder:text-moss-ink'}`}
              />
              <button type="submit" className="btn btn--accent">
                <span>Subscribe</span>
                <span className="btn__icon" aria-hidden="true">
                  <ArrowRight />
                  <ArrowRight />
                </span>
              </button>
            </div>
            <AnimatePresence>
              {error && (
                <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-3 px-2 text-[0.88rem] font-semibold ${dark ? 'text-clay' : 'text-ink'}`} role="alert">
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <p id={`${id}-help`} className={`mt-3 px-2 text-[0.82rem] ${dark ? 'text-canvas/60' : 'text-moss-ink'}`}>
              One thoughtful letter a month. No spam, unsubscribe anytime. Read our{' '}
              <Link to="/privacy-policy" className="link-underline link-underline--static font-semibold">
                Privacy Policy
              </Link>
              .
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
