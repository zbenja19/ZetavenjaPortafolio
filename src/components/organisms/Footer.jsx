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
        <div className="mx-auto w-[92%] max-w-4xl pt-10 pb-4">
          <div className="footer sm:footer-horizontal">
            <aside>
              <h5 className="text-lg font-bold">
                Benjamín<span className="text-primary">Trujillo</span>
              </h5>
              <p>Desarrollo web con React.</p>
              <div className="flex gap-4 text-xl">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="hover:text-primary">
                    <Icon />
                  </a>
                ))}
              </div>
            </aside>

            <nav>
              <h6 className="footer-title">Navegación</h6>
              <Link to="/#inicio" className="link link-hover">Inicio</Link>
              <Link to="/#sobre-mi" className="link link-hover">Sobre mí</Link>
              <Link to="/proyectos" className="link link-hover">Mis proyectos</Link>
            </nav>

            <nav>
              <h6 className="footer-title">Tecnologías</h6>
              <span>React + Vite</span>
              <span>JavaScript</span>
              <span>Tailwind + DaisyUI</span>
            </nav>

            <nav id="contacto">
              <h6 className="footer-title">Contacto</h6>
              <span>benjamintrujillo07@gmail.com</span>
              <span>Santiago, Chile</span>
            </nav>
          </div>

          <div className="divider" />
          <p className="text-center text-sm opacity-60">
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