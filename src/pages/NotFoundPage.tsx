import { useSeo } from '../hooks/useSeo'
import { Button } from '../components/ui/Button'
import { LogoMark } from '../components/brand/Logo'

export default function NotFoundPage() {
  useSeo({ title: 'Page not found', description: 'This page could not be found. Explore the VERDANT collection instead.' })
  return (
    <section className="container-x grid min-h-[80vh] place-items-center pb-20 pt-[calc(var(--header-h)+var(--announce-h)+40px)] text-center">
      <div>
        <LogoMark className="mx-auto h-16 w-16 text-forest animate-leaf-sway" />
        <p className="eyebrow mt-8 text-moss-ink">Error 404</p>
        <h1 className="text-h1 mx-auto mt-4 max-w-[14ch]">
          This page has not <span className="italic">sprouted</span> yet.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-moss-ink">The link may be old, or the page may have moved. Let us get you back to something green.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/shop" variant="secondary">
            Shop all
          </Button>
        </div>
      </div>
    </section>
  )
}
