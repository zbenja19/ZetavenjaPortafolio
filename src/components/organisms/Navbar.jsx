import { useState } from 'react'
import { Link } from 'react-router-dom'
import { List, XLg } from 'react-bootstrap-icons'
import NavMenu from '../molecules/NavMenu'
import '../../styles/components/organisms/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-navbar">
      <div className={`navbar__container liquid-glass${menuOpen ? ' navbar__container--open' : ''}`}>
        <Link to="/" className="navbar__brand">
          Benjamín<span className="navbar__brand-accent">Trujillo</span>
        </Link>
        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <XLg aria-hidden="true" /> : <List aria-hidden="true" />}
        </button>
        <NavMenu
          isOpen={menuOpen}
          onNavigate={() => setMenuOpen(false)}
        />
      </div>
    </header>
  )
}

export default Navbar