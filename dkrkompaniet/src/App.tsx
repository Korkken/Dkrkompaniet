import { useEffect, useState } from 'react'
import './App.css'

type View = 'home' | 'about' | 'services' | 'gallery' | 'contact'

const views: { id: View; label: string }[] = [
  { id: 'about', label: 'Om oss' },
  { id: 'services', label: 'Tjänster' },
  { id: 'gallery', label: 'Galleri' },
]

function App() {
  const [activeView, setActiveView] = useState<View>(() => {
    const hash = window.location.hash.slice(1) as View
    return ['about', 'services', 'gallery', 'contact'].includes(hash) ? hash : 'home'
  })

  useEffect(() => {
    window.history.replaceState(null, '', activeView === 'home' ? '#' : `#${activeView}`)
  }, [activeView])

  const navigate = (view: View) => {
    setActiveView(view)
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
          {views.map((view) => <button key={view.id} className={activeView === view.id ? 'active' : ''} onClick={() => navigate(view.id)}>{view.label}</button>)}
          <button className={`nav-cta ${activeView === 'contact' ? 'active' : ''}`} onClick={() => navigate('contact')}>Kontakta oss <span>↗</span></button>
        </nav>
      </header>

      <main className="spa-main" aria-live="polite">
        {activeView === 'home' && <Home navigate={navigate} />}
        {activeView === 'about' && <About />}
        {activeView === 'services' && <Services navigate={navigate} />}
        {activeView === 'gallery' && <Gallery />}
        {activeView === 'contact' && <Contact />}
      </main>

      <footer>
        <button className="brand" onClick={() => navigate('home')}><span className="brand-mark">DK</span><span>Dekor<span>kompaniet</span></span></button>
        <p>© 2024 Dekorkompaniet</p>
        <div><a href="https://www.instagram.com/dekor.kompaniet/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/profile.php?id=100093523892681" target="_blank" rel="noreferrer">Facebook</a></div>
      </footer>
    </div>
  )
}

function Home({ navigate }: { navigate: (view: View) => void }) {
  return <section className="page home-page">
    <div className="hero-section">
      <div className="hero-copy"><p className="eyebrow">Dekorkompaniet</p><h1>Välkommen till<br /><em>Dekorkompaniet</em></h1><p className="hero-text">Din partner för fordonsdekor och grafisk design. Hos Dekorkompaniet kombinerar vi kreativitet och expertis för att ge ditt företag eller din privata bil en unik och professionell profil.</p><button className="button button-dark" onClick={() => navigate('contact')}>Kontakta oss <span>↗</span></button></div>
      <div className="hero-visual">
        <div className="hero-image">
          <img
            src={`${import.meta.env.BASE_URL}pictures/image1.jpeg`}
            alt="Detalj av en folierad bil"
          />
        </div>
      </div>
    </div>
    <div className="home-intro"><div className="section-label">Dekorkompaniet</div><h2>Design som <em>rör</em> sig.</h2><button className="text-link" onClick={() => navigate('about')}>Lär känna oss ↗</button></div>
  </section>
}

function About() {
  return <section className="page content-page intro-section"><div className="section-label">Om oss</div><div className="intro-content"><h2>Din partner för<br /><span>fordonsdekor</span> och grafisk design.</h2><div className="intro-body"><p>Hos Dekorkompaniet kombinerar vi kreativitet och expertis för att ge ditt företag eller din privata bil en unik och professionell profil. Vi specialiserar oss på fordonsdekor och grafisk design som hjälper dig att sticka ut från mängden.</p><p>Oavsett om du söker efter en imponerande företagslogotyp på din bil, en fullständig reklambeklädnad eller en personlig design för din bil, kan vi skapa den perfekta lösningen för dig.</p><p>Vårt mål är att hjälpa dig att göra ett starkt intryck på vägen eller i ditt marknadsföringsmaterial.</p></div></div></section>
}

function Services({ navigate }: { navigate: (view: View) => void }) {
  return <section className="page content-page services-section"><div className="section-heading"><div className="section-label">Tjänster</div><h2>Våra tjänster<br /><em>inkluderar:</em></h2></div><div className="service-grid">
    <Service number="01" icon="↗" title="Foliering" text="Ge ditt fordon ett nytt utseende med våra folieringslösningar. Välj mellan olika färger och texturer för att skapa ett helt nytt utseende på din bil eller lastbil." />
    <Service number="02" icon="✦" title="Skyddsfoliering" text="Skydda ditt fordon med högkvalitativ skyddsfoliering som bevarar lacken och håller den snygg över tid." featured />
    <Service number="03" icon="▱" title="Dekor / loggor" text="Vi designar och applicerar högkvalitativ dekor för alla typer av fordon – från personbilar och lastbilar till skåpbilar och båtar." />
  </div><div className="why-us"><h3>Varför välja oss?</h3><p><strong>Kreativitet och precision:</strong> Vårt erfarna team av designers och montörer skapar snygg och hållbar dekor, med ett öga för detaljer och ett fokus på kvalitet.</p><p><strong>Högkvalitativa material:</strong> Vi använder endast material av högsta kvalitet för att säkerställa att din dekor håller sig snygg och hållbar, oavsett väderförhållanden.</p><p><strong>Skräddarsydda lösningar:</strong> Vi förstår att varje projekt är unikt. Därför erbjuder vi anpassade lösningar som speglar din stil och dina affärsmål.</p></div><button className="button button-light service-contact" onClick={() => navigate('contact')}>Kontakta oss <span>↗</span></button></section>
}

function Service({ number, icon, title, text, featured = false }: { number: string; icon: string; title: string; text: string; featured?: boolean }) {
  return <article className={`service-card ${featured ? 'featured' : ''}`}><span className="service-number">{number}</span><div className="service-icon">{icon}</div><h3>{title}</h3><p>{text}</p><span className="service-more">Läs mer <span>→</span></span></article>
}

function Gallery() {
  const images = [
    `${import.meta.env.BASE_URL}pictures/audiimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/carimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/image0.jpeg`,
    `${import.meta.env.BASE_URL}pictures/image0(1).jpeg`,
    `${import.meta.env.BASE_URL}pictures/image2.jpeg`,
    `${import.meta.env.BASE_URL}pictures/image2.png`,
    `${import.meta.env.BASE_URL}pictures/image4.jpeg`,
    `${import.meta.env.BASE_URL}pictures/reklamimage.png`,
    `${import.meta.env.BASE_URL}pictures/scaniaimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/tractorimage.jpg`,
  ]

  return <section className="page content-page gallery-section">
    <div className="gallery-heading">
      <div><div className="section-label">03 — Galleri</div><h2>Några av våra<br /><em>favoriter.</em></h2></div>
      <a className="text-link" href="https://www.instagram.com/dekor.kompaniet/" target="_blank" rel="noreferrer">Följ oss på Instagram ↗</a>
    </div>
    <div className="pictures-grid">
      {images.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
    </div>
    <div className="gallery-instagram-cta">
      <p>Vill du se mer av vårt arbete?</p>
      <a className="button button-light" href="https://www.instagram.com/dekor.kompaniet/" target="_blank" rel="noreferrer">Se fler bilder på Instagram <span>↗</span></a>
    </div>
  </section>
}

function Contact() {
  return <section className="page content-page contact-section"><div className="section-label">04 — Kontakta oss</div><div className="contact-content"><h2>Har du en idé?<br /><em>Vi lyssnar.</em></h2><div><p>Låt oss skapa något som sticker ut. Kontakta oss för en kostnadsfri konsultation.</p><a className="button button-light" href="mailto:Dekor.komp@gmail.com">Dekor.komp@gmail.com <span>↗</span></a></div></div><a className="phone" href="tel:0793010978">079–301 09 78</a></section>
}

export default App