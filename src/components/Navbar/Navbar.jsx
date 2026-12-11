import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'
import logo from '../../assets/logo1.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
   { label: 'About', path: '/about' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className={open ? 'open' : ''}>
      <Link to="/">
        <img src={logo} className='logo' alt='logo' />
      </Link>

      <button onClick={() => setOpen(!open)} className="bars" aria-label="Toggle menu" aria-expanded={open}>
        <FontAwesomeIcon icon={faBars} />
      </button>

      <ul className='menu'>
        {links.map(link => (
          <li key={link.label}>
            <NavLink
              to={link.path}
              end={link.path === '/'}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <button className='contactUs'> Contact Us </button>
    </nav>
  )
}

export default Navbar