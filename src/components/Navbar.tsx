import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css'

const links = [
    { to: '/', label: 'Inicio'},
    { to: '/apartamentos', label: 'Apartamentos'},
    { to: '/favoritos', label: 'Favoritos'},
    { to: '/contacto', label: 'Contacto'},
];

function Navbar(){
    const [open, setOpen]= useState<boolean>(false);

    const closeMenu = ( ) => setOpen(false);

    return (
        <header className="navabar">
            <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
            Luxury Apartments
            </NavLink>

            <button
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? 'Cerrar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
            >
                {open ? '✕' : '☰'}
            </button>

            <nav
            id="main-menu"
            className={`navbar__menu ${open ? 'navbar__menu--open' : ''}`}
            >
                <ul>
                    {links.map((link) => (
                        <li key={link.to}>
                            <NavLink
                            to={link.to}
                            end={link.to === '/'}
                            className={({ isActive }) =>
                            isActive ? 'navbar__link navbar__link--active' : 'navbar__link'   
                            }
                            onClick={closeMenu}
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;