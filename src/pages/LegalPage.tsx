import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'

type PageKey = 'shipping-returns' | 'privacy-policy' | 'terms'

const pages: Record<PageKey, { title: string; eyebrow: string; description: string; sections: { h: string; p: string[] }[] }> = {
  'shipping-returns': {
    title: 'Shipping and *returns.*',
    eyebrow: 'Support',
    description: 'How VERDANT delivers plants, delivery costs, and how returns work.',
    sections: [
      { h: 'A note on this demo', p: ['VERDANT is a fictional brand and a demonstration store. No orders are placed, charged or shipped. The policy below shows how a real botanical shop might work.'] },
      { h: 'Delivery', p: ['Delivery is complimentary on orders over $100. Below that, a flat delivery fee of $8 applies.', 'Plants are dispatched Monday to Wednesday so they never sit in a depot over the weekend. Each plant is wrapped in recycled paper and braced upright in its box.'] },
      { h: 'Arriving damaged', p: ['Plants are living things, and occasionally one has a rough journey. If yours arrives damaged, send a photo within 30 days and we will replace it or refund you in full.'] },
      { h: 'Returns', p: ['Unused planters and tools can be returned within 30 days in their original packaging. For hygiene and plant-health reasons, healthy plants cannot be returned once delivered.'] },
    ],
  },
  'privacy-policy': {
    title: 'Privacy *policy.*',
    eyebrow: 'Legal',
    description: 'How the VERDANT demo store handles your information.',
    sections: [
      { h: 'The short version', p: ['This demo store has no server, accounts or payments. Anything you enter stays in your own browser.'] },
      { h: 'What is stored, and where', p: ['Your bag, wishlist, newsletter email and contact messages are saved in your browser’s local storage so they are still there when you come back. Nothing is sent to us or to anyone else.', 'You can remove all of it at any time by clearing this site’s data in your browser settings.'] },
      { h: 'Cookies and tracking', p: ['The store does not use analytics, advertising cookies or third-party trackers.'] },
      { h: 'External links', p: ['Social links in the footer open the platforms’ own websites, which have their own privacy policies.'] },
    ],
  },
  terms: {
    title: 'Terms and *conditions.*',
    eyebrow: 'Legal',
    description: 'Terms for using the VERDANT demo store.',
    sections: [
      { h: 'About this site', p: ['VERDANT is a fictional botanical brand created as a design and development demonstration. Products, prices and reviews are illustrative and not offers for sale.'] },
      { h: 'No purchases', p: ['The checkout is a demo. No payment details are requested, nothing is charged and no contract of sale is formed.'] },
      { h: 'Content', p: ['VERDANT is a fictional brand. The product and room images on this site were generated with AI (ChatGPT) for this demo. They are not photographs of real stock. Plant care information is general guidance; always check the needs of your specific plant.'] },
    ],
  },
}

export default function LegalPage({ page }: { page: PageKey }) {
  const data = pages[page]
  useSeo({ title: data.title.replace(/\*/g, ''), description: data.description })
  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader eyebrow={data.eyebrow} title={data.title} crumbs={[{ label: 'Home', to: '/' }, { label: data.title.replace(/\*/g, '') }]} />
      <div className="container-x mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
        <p className="text-[0.86rem] text-moss-ink lg:col-span-3">Last updated 13 December 2026</p>
        <div className="prose-verdant max-w-[42rem] lg:col-span-7">
          {data.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
