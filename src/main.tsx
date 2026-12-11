import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.tsx'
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
if (root.dataset.prerendered === path) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
