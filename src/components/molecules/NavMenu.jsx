import NavLink from '../atoms/NavLink'
import '../../styles/components/molecules/NavMenu.css'

const links = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Mis proyectos', href: '/proyectos' },
  { label: 'Contacto', href: '/#contacto' },
]

function NavMenu() {
  return (
    <nav className="nav-menu">
      {links.map((link) => (
        <NavLink key={link.href} href={link.href}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default NavMenu