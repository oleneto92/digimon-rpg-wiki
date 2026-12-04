import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

// BrowserRouter keeps the page in sync with the URL (e.g. /water-space).
// Reloading a deep URL works on Cloudflare Pages because the build has no
// top-level 404.html: Pages then serves index.html for unknown paths and
// React Router picks the page. Do not add a public/404.html.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
