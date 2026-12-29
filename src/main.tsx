import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
import { langFromPath } from './i18n/config'
import { loadLocale } from './i18n/locale'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
)

// Production pages are prerendered at build time (scripts/prerender.ts), and the root
// records which path its HTML belongs to. Hydrate only when that matches this URL; the
// shared 404.html (served for any unknown path) and the dev server render from scratch.
const path = window.location.pathname.replace(/\/+$/, '') || '/'

// The page's own language comes first (a separate file, preloaded by the prerendered HTML), so
// the first render already has every word and matches the server's.
void loadLocale(langFromPath(path)).then(() => {
  if (root.dataset.prerendered === path) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
})
