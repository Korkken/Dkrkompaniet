import { useEffect, useState } from 'react'
import './App.css'
import About from './pages/About'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import Services from './pages/Services'
import type { View } from './types'

const views: { id: View; label: string }[] = [
  { id: 'home', label: 'Hem' },
  { id: 'about', label: 'Om oss' },
  { id: 'services', label: 'Tjänster' },
  { id: 'gallery', label: 'Galleri' },
  { id: 'contact', label: 'Kontakta oss' },
]

function App() {
  const [activeView, setActiveView] = useState<View>(() => {
    const hash = window.location.hash.slice(1) as View
    return ['about', 'services', 'gallery', 'contact'].includes(hash) ? hash : 'home'
  })
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.history.replaceState(null, '', activeView === 'home' ? '#' : `#${activeView}`)
  }, [activeView])

  const navigate = (view: View) => {
    setActiveView(view)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={() => navigate('home')} aria-label="Dekorkompaniet hem">
          <span className="brand-mark">DK</span>
          <span>Dekor<span>kompaniet</span></span>
        </button>

        <nav className="main-nav" aria-label="Huvudmeny">
          <button className={activeView === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Hem</button>
          {views.slice(1, 4).map((view) => (
            <button key={view.id} className={activeView === view.id ? 'active' : ''} onClick={() => navigate(view.id)}>{view.label}</button>
          ))}
          <button className={`nav-cta ${activeView === 'contact' ? 'active' : ''}`} onClick={() => navigate('contact')}>Kontakta oss <span>↗</span></button>
        </nav>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Meny">
          <span /><span /><span />
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {views.map((view) => (
            <button key={view.id} className={activeView === view.id ? 'active' : ''} onClick={() => navigate(view.id)}>{view.label}</button>
          ))}
        </div>
      )}

      <main className="spa-main" aria-live="polite">
        {activeView === 'home' && <Home navigate={navigate} />}
        {activeView === 'about' && <About />}
        {activeView === 'services' && <Services navigate={navigate} />}
        {activeView === 'gallery' && <Gallery />}
        {activeView === 'contact' && <Contact />}
      </main>

      <footer>
        <button className="brand" onClick={() => navigate('home')}>
          <span className="brand-mark">DK</span>
          <span>Dekor<span>kompaniet</span></span>
        </button>
        <p>© 2024 Dekorkompaniet</p>
        <div>
          <a href="https://www.instagram.com/dekor.kompaniet/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/profile.php?id=100093523892681" target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </footer>
    </div>
  )
}

export default App