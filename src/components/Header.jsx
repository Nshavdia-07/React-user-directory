import { NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header__logo">
        UserHub
      </NavLink>

      <nav className="header__nav" aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `header__link${isActive ? ' header__link--active' : ''}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `header__link${isActive ? ' header__link--active' : ''}`
          }
        >
          Users
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
