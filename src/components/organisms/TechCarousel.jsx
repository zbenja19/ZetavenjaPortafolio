import {
  siGit,
  siJavascript,
  siReact,
  siTailwindcss,
  siVercel,
  siVite,
} from 'simple-icons'
import '../../styles/components/organisms/TechCarousel.css'

const techs = [
  { name: 'React', icon: siReact },
  { name: 'Vite', icon: siVite },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'Git', icon: siGit },
  { name: 'Vercel', icon: siVercel, color: '#fff' },
]

function TechCarousel() {
  const items = [...techs, ...techs]

  return (
    <section className="tech-carousel" aria-labelledby="tech-carousel-title">
      <div className="tech-carousel__header">
        <p className="tech-carousel__eyebrow">Herramientas</p>
        <h2 id="tech-carousel-title" className="tech-carousel__title">
          Tecnologías que utilizo
        </h2>
      </div>
      <ul className="tech-carousel__track">
        {items.map((tech, index) => (
          <li
            key={`${tech.name}-${index}`}
            className="tech-carousel__item"
            aria-hidden={index >= techs.length}
          >
            <span className="tech-carousel__badge liquid-glass">
              <svg
                className="tech-carousel__logo"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d={tech.icon.path}
                  fill={tech.color ?? `#${tech.icon.hex}`}
                />
              </svg>
              <span>{tech.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TechCarousel