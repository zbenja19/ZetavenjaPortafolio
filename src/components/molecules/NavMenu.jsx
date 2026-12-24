import NavLink from '../atoms/NavLink'
import '../../styles/components/molecules/NavMenu.css'

const links = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Mis proyectos', href: '/proyectos' },
  { label: 'Contacto', href: '/#contacto' },
]

function NavMenu({ isOpen, onNavigate }) {
  return (
    <nav
      id="primary-navigation"
      className={`nav-menu${isOpen ? ' nav-menu--open' : ''}`}
      onClick={onNavigate}
    >
      {links.map((link) => (
        <NavLink key={link.href} href={link.href}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default NavMenu