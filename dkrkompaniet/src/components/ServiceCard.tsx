type ServiceCardProps = {
  number: string
  icon: string
  title: string
  text: string
  featured?: boolean
}

function ServiceCard({
  number,
  icon,
  title,
  text,
  featured = false,
}: ServiceCardProps) {
  return (
    <article className={`service-card ${featured ? 'featured' : ''}`}>
      <span className="service-number">{number}</span>
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="service-more">
        Läs mer <span>→</span>
      </span>
    </article>
  )
}

export default ServiceCard