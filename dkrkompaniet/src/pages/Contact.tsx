function Contact() {
  return (
    <section className="page content-page contact-section">
      <div className="section-label">04 — Kontakta oss</div>

      <div className="contact-content">
        <h2>
          Har du en idé?
          <br />
          <em>Vi lyssnar.</em>
        </h2>

        <div>
          <p>
            Låt oss skapa något som sticker ut. Kontakta oss för en kostnadsfri
            konsultation.
          </p>

          <a className="button button-light" href="mailto:Dekor.komp@gmail.com">
            Dekor.komp@gmail.com <span>↗</span>
          </a>
        </div>
      </div>

      <a className="phone" href="tel:0793010978">
        079–301 09 78
      </a>
    </section>
  )
}

export default Contact