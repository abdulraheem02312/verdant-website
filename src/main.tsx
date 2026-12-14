import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'motion/react'
import './styles/index.css'
import './animations/gsap'
import { ShopProvider } from './context/ShopContext'
import App from './App'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// Development only: `?static` renders every animation in its final state. Used for layout
// screenshots when the preview browser is in the background and animation frames do not run.
if (import.meta.env.DEV && new URLSearchParams(location.search).has('static')) {
  ;(window as unknown as { __VERDANT_STATIC: boolean }).__VERDANT_STATIC = true
  MotionGlobalConfig.skipAnimations = true
}
// Development only: `?reduced` previews the reduced-motion experience without changing OS settings.
if (import.meta.env.DEV && new URLSearchParams(location.search).has('reduced')) {
  ;(window as unknown as { __VERDANT_REDUCED: boolean }).__VERDANT_REDUCED = true
  document.documentElement.classList.add('force-reduced-motion')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ShopProvider>
      <App />
    </ShopProvider>
  </StrictMode>,
)
