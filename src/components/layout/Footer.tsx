import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { Logo } from '../brand/Logo'
import { Magnetic } from '../motion/Magnetic'
import { useGsap } from '../../animations/useGsap'
import { gsap, EASE } from '../../animations/gsap'
import { socialLinks } from '../brand/SocialIcons'
import { footerNav } from '../../data/navigation'

function Column({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-lime">{title}</p>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="link-underline text-[0.95rem] text-canvas/80 transition-colors hover:text-canvas">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Forest-green footer with lime accents and a monumental wordmark. */
export function Footer() {
  const year = new Date().getFullYear()
  // The closing signature: the wordmark rises out of the ground line as you reach the end of the page.
  const scope = useGsap<HTMLElement>((_c, root) => {
    const mark = root.querySelector('.footer-wordmark text')
    if (mark) gsap.from(mark, { yPercent: 70, duration: 1.8, ease: EASE.grow, scrollTrigger: { trigger: mark, start: 'top 98%', once: true } })
  })
  return (
    <footer ref={scope} className="on-dark relative overflow-hidden bg-forest text-canvas" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        VERDANT footer
      </h2>
      <div className="container-x relative pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size="lg" className="text-canvas" />
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-canvas/70">
              VERDANT is a botanical lifestyle studio. We choose sculptural plants and timeless pieces, settle them in our glasshouse and send them out to make rooms feel more alive.
            </p>
            <div className="mt-8 flex gap-1.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn bg-canvas/6 text-canvas/85 hover:bg-lime hover:text-forest"
                  aria-label={`${label} (opens in a new tab)`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5 lg:col-start-6">
            <Column title="Shop" links={footerNav.shop} />
            <Column title="About" links={footerNav.about} />
            <Column title="Support" links={footerNav.support} />
          </div>
          <div className="lg:col-span-2 lg:col-start-11 lg:justify-self-end">
            <p className="eyebrow text-lime">Studio hours</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-canvas/80">
              Monday to Saturday
              <br />
              9:00 to 18:00
            </p>
            <Link to="/contact" className="link-underline link-underline--static mt-4 text-[0.95rem] text-canvas">
              Write to the studio
            </Link>
          </div>
        </div>

        {/* Monumental wordmark, fitted edge to edge of the grid at every width. */}
        <div className="mt-20 select-none md:mt-28" aria-hidden="true">
          <svg viewBox="0 0 1000 168" className="footer-wordmark block w-full text-canvas/[0.08]" fill="currentColor">
            <text x="0" y="164" textLength="1000" lengthAdjust="spacing" fontFamily="var(--font-serif)" fontSize="226">
              VERDANT
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-5 border-t border-canvas/12 py-7 text-[0.82rem] text-canvas/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} VERDANT. A fictional brand and demo store, built for portfolio purposes.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/privacy-policy" className="link-underline hover:text-canvas">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="link-underline hover:text-canvas">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/shipping-returns" className="link-underline hover:text-canvas">
                Shipping and Returns
              </Link>
            </li>
          </ul>
          <Magnetic className="self-start md:self-auto" strength={0.3}>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            className="group inline-flex items-center gap-2 font-semibold text-canvas"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest" data-magnetic-inner>
              <ArrowUp size={16} />
            </span>
          </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
