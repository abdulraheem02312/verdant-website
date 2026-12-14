import { lazy } from 'react'
import { MotionConfig } from 'motion/react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import HomePage from './pages/HomePage'

const ShopPage = lazy(() => import('./pages/ShopPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const PlantFinderPage = lazy(() => import('./pages/PlantFinderPage'))
const OurStoryPage = lazy(() => import('./pages/OurStoryPage'))
const JournalPage = lazy(() => import('./pages/JournalPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/shop', element: <ShopPage /> },
      { path: '/shop/:category', element: <ShopPage /> },
      { path: '/product/:slug', element: <ProductPage /> },
      { path: '/plant-finder', element: <PlantFinderPage /> },
      { path: '/our-story', element: <OurStoryPage /> },
      { path: '/journal', element: <JournalPage /> },
      { path: '/journal/:slug', element: <ArticlePage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/wishlist', element: <WishlistPage /> },
      { path: '/shipping-returns', element: <LegalPage page="shipping-returns" /> },
      { path: '/privacy-policy', element: <LegalPage page="privacy-policy" /> },
      { path: '/terms', element: <LegalPage page="terms" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  // "/" in development; "/verdant-website" on GitHub Pages.
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})

export default function App() {
  // "user" honours prefers-reduced-motion: transform and layout animations become instant fades.
  const reduced = import.meta.env.DEV && (window as unknown as { __VERDANT_REDUCED?: boolean }).__VERDANT_REDUCED
  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
      <RouterProvider router={router} />
    </MotionConfig>
  )
}
