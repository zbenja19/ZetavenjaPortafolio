import { Link } from 'react-router-dom'
import '../../styles/components/atoms/NavLink.css'

function NavLink({ href, children }) {
  return (
    <Link to={href} className="nav-link">
      {children}
    </Link>
  )
}

export default NavLink