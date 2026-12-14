import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Clock, MapPin, MessageCircle } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { Accordion } from '../components/ui/Accordion'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { isValidEmail } from '../utils/format'
import { focusOnMount } from '../hooks/useFocusTrap'

const topics = ['Plant care question', 'Help choosing a plant', 'Gifts and larger orders', 'Something else']

const faqs = [
  { title: 'How do you deliver plants safely?', content: 'Each plant is wrapped in recycled paper, braced upright in its box and sent with a care card. Delivery is complimentary on orders over $100. (VERDANT is a demo store, so no orders are actually shipped.)' },
  { title: 'What if my plant arrives damaged?', content: 'Send us a photo within 30 days of delivery and we will replace it or refund you. See our Shipping and Returns policy for the full details.' },
  { title: 'Which plants are safe for cats and dogs?', content: 'Look for the “Pet friendly” label on each product page, or use the pet filter in the shop. The plant finder only suggests pet-friendly plants if you tell it you have pets.' },
  { title: 'Can you help me choose a plant?', content: 'Yes. Start with the plant finder for three quick suggestions, or write to us using the form on this page with a description of your space and its light.' },
  { title: 'Do I need to repot my plant straight away?', content: 'No. Leave it in its nursery pot for two to four weeks while it settles. Most of our plants drop straight into our planters, nursery pot and all.' },
]

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export default function ContactPage() {
  useSeo({ title: 'Contact', description: 'Questions about plant care, choosing a plant or gifting? Write to the VERDANT studio.' })
  const [form, setForm] = useState({ name: '', email: '', topic: topics[0], message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = 'Please tell us your name.'
    if (!isValidEmail(form.email)) e.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) e.message = 'Please write a little more (at least 10 characters).'
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(`contact-${Object.keys(e)[0]}`)?.focus()
      return
    }
    try {
      const list = JSON.parse(localStorage.getItem('verdant.messages.v1') || '[]')
      localStorage.setItem('verdant.messages.v1', JSON.stringify([...list, { ...form, at: new Date().toISOString() }]))
    } catch {
      /* ignore */
    }
    setSent(true)
  }

  const field = (key: keyof typeof form) => ({
    id: `contact-${key}`,
    value: form[key],
    onChange: (e: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [key]: e.target.value }))
      if (errors[key as keyof Errors]) setErrors((x) => ({ ...x, [key]: undefined }))
    },
    'aria-invalid': !!errors[key as keyof Errors],
    'aria-describedby': errors[key as keyof Errors] ? `contact-${key}-err` : undefined,
  })

  const Err = ({ k }: { k: keyof Errors }) =>
    errors[k] ? (
      <p id={`contact-${k}-err`} className="mt-2 text-[0.84rem] font-semibold text-ink" role="alert">
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-clay" aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null

  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow="Contact"
        title="Write to the *studio.*"
        intro={<p>Questions about care, help choosing a plant, or planning a gift. A real person from our small team reads every note.</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <div className="container-x mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
        <div className="rounded-[var(--radius-panel)] bg-white p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} role="status" ref={focusOnMount} tabIndex={-1} className="py-10 outline-none">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-forest">
                  <Check size={24} strokeWidth={3} />
                </span>
                <p className="text-h3 mt-6">Thank you, {form.name.split(' ')[0]}.</p>
                <p className="mt-3 max-w-md text-moss-ink">
                  Your note has been saved in this browser. VERDANT is a demo store, so the message is not actually sent to anyone.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    icon={false}
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', topic: topics[0], message: '' })
                    }}
                  >
                    Write another note
                  </Button>
                  <Button to="/shop">Back to the shop</Button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2" aria-label="Contact form">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-[0.86rem] font-semibold">
                    Your name
                  </label>
                  <input {...field('name')} type="text" autoComplete="name" className="field" placeholder="e.g. Sara Ahmed" />
                  <Err k="name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-[0.86rem] font-semibold">
                    Email
                  </label>
                  <input {...field('email')} type="email" autoComplete="email" inputMode="email" className="field" placeholder="you@example.com" />
                  <Err k="email" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-topic" className="mb-2 block text-[0.86rem] font-semibold">
                    What is it about?
                  </label>
                  <select {...field('topic')} className="field cursor-pointer appearance-none">
                    {topics.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-2 block text-[0.86rem] font-semibold">
                    Message
                  </label>
                  <textarea {...field('message')} rows={6} className="field resize-y" placeholder="Tell us about your space, its light and what you are hoping for." />
                  <Err k="message" />
                </div>
                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.82rem] text-moss-ink">Demo form: your message stays in this browser and is not sent.</p>
                  <Button type="submit" className="shrink-0">Send message</Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className="flex flex-col gap-5 lg:col-span-5">
          <div className="frame aspect-[16/11] !rounded-[var(--radius-panel)]">
            <Img src="story/contact-studio" alt="The studio counter with wrapped plants waiting to be collected" sizes="(max-width: 1024px) 92vw, 38vw" position="50% 55%" />
          </div>
          <ul className="on-dark grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-canvas/10 text-canvas">
            {[
              { Icon: Clock, title: 'Studio hours', text: 'Monday to Saturday, 9:00 to 18:00' },
              { Icon: MessageCircle, title: 'Replies', text: 'Usually within one working day' },
              { Icon: MapPin, title: 'The glasshouse', text: 'Visits by appointment (fictional demo studio)' },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4 bg-forest p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime text-forest">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="text-[0.9rem] text-canvas/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <AnimatedSection className="container-x mt-20 md:mt-28" id="faq" aria-labelledby="faq-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-forest" data-reveal>
              FAQ
            </p>
            <h2 id="faq-title" className="text-h2 mt-4" data-reveal>
              Good to <span className="italic">know.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6" data-reveal>
            <Accordion items={faqs} />
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
