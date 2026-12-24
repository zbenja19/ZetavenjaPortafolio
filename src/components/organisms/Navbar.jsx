import { Link } from 'react-router-dom'
import NavMenu from '../molecules/NavMenu'
import '../../styles/components/organisms/Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__container liquid-glass">
        <Link to="/" className="navbar__brand">
          Benjamín<span className="navbar__brand-accent">Trujillo</span>
        </Link>
        <NavMenu />
      </div>
    </header>
  )
}

export default Navbar