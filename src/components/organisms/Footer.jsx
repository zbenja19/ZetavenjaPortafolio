import { Link } from 'react-router-dom'
import { Github, Linkedin, Instagram, Whatsapp } from 'react-bootstrap-icons'
import '../../styles/components/organisms/Footer.css'

const socials = [
  { label: 'GitHub', href: 'https://github.com/Zbenja19', Icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/TU-USUARIO', Icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/_b.ignacioo', Icon: Instagram },
]

function Footer() {
  return (
    <>
      <footer className="footer-glass">
        <div className="footer-inner">
          <div className="footer-content">
            <section className="footer-column footer-profile">
              <h2 className="footer-brand">
                Benjamín<span className="text-primary">Trujillo</span>
              </h2>
              <p className="footer-description">Desarrollo web con React.</p>
              <div className="footer-socials">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-primary">
                    <Icon />
                  </a>
                ))}
              </div>
            </section>

            <nav className="footer-column">
              <h2 className="footer-heading">Navegación</h2>
              <Link to="/#inicio" className="link link-hover">Inicio</Link>
              <Link to="/#sobre-mi" className="link link-hover">Sobre mí</Link>
              <Link to="/proyectos" className="link link-hover">Mis proyectos</Link>
            </nav>

            <nav className="footer-column">
              <h2 className="footer-heading">Tecnologías</h2>
              <span>React + Vite</span>
              <span>JavaScript</span>
              <span>Tailwind + DaisyUI</span>
            </nav>

            <nav id="contacto" className="footer-column footer-contact">
              <h2 className="footer-heading">Contacto</h2>
              <a href="mailto:benjamintrujillo07@gmail.com">benjamintrujillo07@gmail.com</a>
              <span>Santiago, Chile</span>
            </nav>
          </div>

          <div className="footer-divider" />
          <p className="footer-legal">
            © 2026 Benjamín Trujillo. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <a href="https://wa.me/56977058522" target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="WhatsApp">
        <Whatsapp />
      </a>
    </>
  )
}

export default Footer