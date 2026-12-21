function Gallery() {
  const images = [
    `${import.meta.env.BASE_URL}pictures/audiimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/carimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/image0.jpeg`,
    `${import.meta.env.BASE_URL}pictures/image0(1).jpeg`,
    `${import.meta.env.BASE_URL}pictures/image2.jpeg`,
    `${import.meta.env.BASE_URL}pictures/image4.jpeg`,
    `${import.meta.env.BASE_URL}pictures/reklamimage.png`,
    `${import.meta.env.BASE_URL}pictures/scaniaimage.jpg`,
    `${import.meta.env.BASE_URL}pictures/tractorimage.jpg`,
  ]

  return (
    <section className="page content-page gallery-section">
      <div className="gallery-heading">
        <div>
          <div className="section-label">03 — Galleri</div>
          <h2>
            Några av våra
            <br />
            <em>favoriter.</em>
          </h2>
        </div>

        <a
          className="text-link"
          href="https://www.instagram.com/dekor.kompaniet/"
          target="_blank"
          rel="noreferrer"
        >
          Följ oss på Instagram ↗
        </a>
      </div>

      <div className="pictures-grid">
        {images.map((src) => (
          <img key={src} src={src} alt="" loading="lazy" />
        ))}
      </div>

      <div className="gallery-instagram-cta">
        <p>Vill du se mer av vårt arbete?</p>
        <a
          className="button button-light"
          href="https://www.instagram.com/dekor.kompaniet/"
          target="_blank"
          rel="noreferrer"
        >
          Se fler bilder på Instagram <span>↗</span>
        </a>
      </div>
    </section>
  )
}

export default Gallery