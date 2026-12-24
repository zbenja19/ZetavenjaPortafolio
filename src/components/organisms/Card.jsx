import '../../styles/components/organisms/Card.css'

function Card({ title, description, image, technologies }) {
  return (
    <article className="project-card">
      <img
        src={image}
        alt={`Vista previa de ${title}`}
        className="project-card__image"
      />
      <div className="project-card__content">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">
          {description}
        </p>
        <div className="project-card__technologies">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="project-card__technology"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default Card