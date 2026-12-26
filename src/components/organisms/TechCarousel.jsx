import {
  siAndroidstudio,
  siBootstrap,
  siDocker,
  siGit,
  siJavascript,
  siKotlin,
  siLua,
  siNeon,
  siPython,
  siReact,
  siRender,
  siTailwindcss,
  siVercel,
  siVite,
} from 'simple-icons'
import '../../styles/components/organisms/TechCarousel.css'

const techGroups = [
  {
    name: 'Frontend',
    techs: [
      { name: 'React', icon: siReact },
      { name: 'Vite', icon: siVite },
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Bootstrap', icon: siBootstrap },
    ],
  },
  {
    name: 'Lenguajes',
    techs: [
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Kotlin', icon: siKotlin },
      { name: 'Python', icon: siPython },
      { name: 'Java', wordmark: 'JAVA' },
      { name: 'Lua', icon: siLua },
    ],
  },
  {
    name: 'Desarrollo móvil',
    techs: [{ name: 'Android Studio', icon: siAndroidstudio }],
  },
  {
    name: 'Herramientas y despliegue',
    techs: [
      { name: 'Git', icon: siGit },
      { name: 'Vercel', icon: siVercel, color: '#fff' },
      { name: 'Render', icon: siRender },
      { name: 'Docker', icon: siDocker },
      { name: 'SQL Developer', wordmark: 'SQL' },
    ],
  },
  {
    name: 'Base de datos',
    techs: [
      { name: 'Neon', icon: siNeon },
      { name: 'Oracle', wordmark: 'ORACLE', wordmarkClass: 'tech-carousel__wordmark--oracle' },
    ],
  },
]

function TechCarousel() {
  return (
    <section className="tech-carousel" aria-labelledby="tech-carousel-title">
      <div className="tech-carousel__header">
        <p className="tech-carousel__eyebrow">Herramientas</p>
        <h2 id="tech-carousel-title" className="tech-carousel__title">
          Tecnologías que utilizo
        </h2>
      </div>
      <div className="tech-carousel__groups">
        {techGroups.map((group) => (
          <section
            className="tech-carousel__group liquid-glass"
            key={group.name}
            aria-label={group.name}
          >
            <h3 className="tech-carousel__group-title">{group.name}</h3>
            <ul className="tech-carousel__list">
              {group.techs.map((tech) => (
                <li key={tech.name}>
                  <span className="tech-carousel__badge">
                    {tech.icon ? (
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
                    ) : (
                      <span
                        className={`tech-carousel__wordmark ${tech.wordmarkClass ?? ''}`}
                        aria-hidden="true"
                      >
                        {tech.wordmark}
                      </span>
                    )}
                    <span>{tech.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  )
}

export default TechCarousel