import '../../styles/components/organisms/TechCarousel.css'

const techs = ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'DaisyUI']

function TechCarousel() {
  const items = [...techs, ...techs, ...techs, ...techs]

  return (
    <section className="tech-carousel">
      <ul className="tech-carousel__track">
        {items.map((tech, i) => (
          <li key={i} className="tech-carousel__item" aria-hidden={i >= techs.length}>
            <span className="liquid-glass block rounded-full px-6 py-3">{tech}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TechCarousel