import type { View } from '../types'

type HomeProps = {
  navigate: (view: View) => void
}

function Home({ navigate }: HomeProps) {
  return (
    <section className="page home-page">
      <div className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Dekorkompaniet</p>
          <h1>
            Välkommen till
            <br />
            <em>Dekorkompaniet</em>
          </h1>
          <p className="hero-text">
            Din partner för fordonsdekor och grafisk design. Hos Dekorkompaniet
            kombinerar vi kreativitet och expertis för att ge ditt företag eller
            din privata bil en unik och professionell profil.
          </p>
          <button
            className="button button-dark"
            onClick={() => navigate('contact')}
          >
            Kontakta oss <span>↗</span>
          </button>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img
              src={`${import.meta.env.BASE_URL}pictures/image1.jpeg`}
              alt="Detalj av en folierad bil"
            />
          </div>
        </div>
      </div>

      <div className="home-intro">
        <div className="section-label">Dekorkompaniet</div>
        <h2>
          Design som <em>rör</em> sig.
        </h2>
        <button className="text-link" onClick={() => navigate('about')}>
          Lär känna oss ↗
        </button>
      </div>
    </section>
  )
}

export default Home