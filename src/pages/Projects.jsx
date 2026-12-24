import Card from '../components/organisms/Card'
import kembangImage from '../assets/kembang-preview.webp'
import '../styles/pages/Projects.css'

const projects = [
  {
    title: 'Kembang',
    description: 'Tienda web de plantas y artículos de jardinería con una experiencia visual moderna.',
    image: kembangImage,
    technologies: ['React', 'Vite', 'JavaScript', 'Vercel', 'Neon', 'React Bootstrap'],
  },
]

function Projects() {
  return (
    <section id="proyectos" className="projects-section">
      <div className="projects-section__header">
        <p className="projects-section__eyebrow">Portafolio</p>
        <h1 className="projects-section__title">Proyectos realizados</h1>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <Card key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
