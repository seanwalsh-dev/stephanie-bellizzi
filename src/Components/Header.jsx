
import { useState } from 'react'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="header-minimal">

      {/* BRAND */}
      <div className="minimal-brand-container">
        <div className="minimal-divider"></div>

        <div className="minimal-brand">
          <h1>STEPHANIE BELLIZZI</h1>
          <p>THERAPY FOR GROWTH & HEALING</p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav
        id="header-navigation"
        className={`minimal-nav ${menuOpen ? 'open' : ''}`}
      >
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#resources" onClick={closeMenu}>Resources</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>

      {/* ACTIONS */}
      <div className="minimal-actions">

        <a href="#contact" className="minimal-button">
          Get in touch
        </a>

        <button
          className={`hamburger-button ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

    </header>
  )
}
