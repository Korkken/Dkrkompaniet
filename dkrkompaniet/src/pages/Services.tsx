import type { View } from '../types'

const base = import.meta.env.BASE_URL

const services = [
  {
    number: '01',
    title: 'Foliering',
    text: 'Ge ditt fordon ett nytt utseende med våra folieringslösningar. Välj mellan olika färger och texturer för att skapa ett helt nytt utseende på din bil eller lastbil.',
    image: `${base}pictures/folieringimage.jpg`,
  },
  {
    number: '02',
    title: 'Skyddsfoliering',
    text: 'Skydda ditt fordon med högkvalitativ skyddsfoliering som bevarar lacken och håller den snygg över tid.',
    image: `${base}pictures/skyddsfolieringimage.jpg`,
  },
  {
    number: '03',
    title: 'Dekor / loggor',
    text: 'Vi designar och applicerar högkvalitativ dekor för alla typer av fordon – från personbilar och lastbilar till skåpbilar och båtar.',
    image: `${base}pictures/dekorloggorimage.jpg`,
  },
]

const reasons = [
  { title: 'Kreativitet och precision', text: 'Vårt erfarna team av designers och montörer skapar snygg och hållbar dekor, med ett öga för detaljer och ett fokus på kvalitet.' },
  { title: 'Högkvalitativa material', text: 'Vi använder endast material av högsta kvalitet för att säkerställa att din dekor håller sig snygg och hållbar, oavsett väderförhållanden.' },
  { title: 'Skräddarsydda lösningar', text: 'Vi förstår att varje projekt är unikt. Därför erbjuder vi anpassade lösningar som speglar din stil och dina affärsmål.' },
]

function Services({ navigate }: { navigate: (view: View) => void }) {
  return (
    <section className="page content-page services-section">
      <div className="services-header">
        <div className="section-label">Tjänster</div>
        <h2>Våra tjänster<br /><em>inkluderar:</em></h2>
      </div>

      <div className="services-list">
        {services.map((s, i) => (
          <div key={s.number} className={`service-row ${i % 2 === 1 ? 'reverse' : ''}`}>
            <div className="service-row-image">
              <img src={s.image} alt={s.title} />
            </div>
            <div className="service-row-content">
              <span className="service-row-number">{s.number}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="why-us-section">
        <h3>Varför välja oss?</h3>
        <div className="why-us-grid">
          {reasons.map((r) => (
            <div key={r.title} className="why-us-card">
              <strong>{r.title}</strong>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="services-cta">
        <p>Redo att sätta igång?</p>
        <button className="button button-dark" onClick={() => navigate('contact')}>Kontakta oss <span>↗</span></button>
      </div>
    </section>
  )
}

export default Services
